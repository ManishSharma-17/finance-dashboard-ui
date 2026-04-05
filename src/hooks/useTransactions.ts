import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import type { MonthlySummary, Transaction } from "../types";

type ExpenseCategoryTotal = {
    name: string;
    value: number;
};

type TrendPoint = {
    date: string;
    balance: number;
};

function compareValues(
    a: Transaction,
    b: Transaction,
    sortBy: "date" | "amount",
    sortOrder: "asc" | "desc"
): number {
    if (sortBy === "amount") {
        return sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount;
    }

    const aTs = new Date(a.date).getTime();
    const bTs = new Date(b.date).getTime();
    return sortOrder === "asc" ? aTs - bTs : bTs - aTs;
}

export function useTransactions() {
    const { state } = useApp();

    const metrics = useMemo(() => {
        const totalIncome = state.transactions
            .filter((t) => t.type === "income")
            .reduce((sum, item) => sum + item.amount, 0);

        const totalExpenses = state.transactions
            .filter((t) => t.type === "expense")
            .reduce((sum, item) => sum + item.amount, 0);

        return {
            totalIncome,
            totalExpenses,
            totalBalance: totalIncome - totalExpenses,
        };
    }, [state.transactions]);

    const categories = useMemo(() => {
        return Array.from(new Set(state.transactions.map((item) => item.category))).sort(
            (a, b) => a.localeCompare(b)
        );
    }, [state.transactions]);

    const filteredTransactions = useMemo(() => {
        const search = state.filters.search.trim().toLowerCase();

        return state.transactions
            .filter((item) => {
                const matchType =
                    state.filters.type === "all" || item.type === state.filters.type;
                const matchCategory =
                    state.filters.category === "all" ||
                    item.category === state.filters.category;
                const matchSearch =
                    search.length === 0 ||
                    item.category.toLowerCase().includes(search) ||
                    item.type.toLowerCase().includes(search);

                return matchType && matchCategory && matchSearch;
            })
            .sort((a, b) =>
                compareValues(a, b, state.filters.sortBy, state.filters.sortOrder)
            );
    }, [state.filters, state.transactions]);

    const balanceTrend = useMemo<TrendPoint[]>(() => {
        const sorted = [...state.transactions].sort((a, b) => {
            return new Date(a.date).getTime() - new Date(b.date).getTime();
        });

        const result: TrendPoint[] = [];
        let balance = 0;

        sorted.forEach((item) => {
            balance += item.type === "income" ? item.amount : -item.amount;
            result.push({
                date: item.date,
                balance,
            });
        });

        return result;
    }, [state.transactions]);

    const expenseBreakdown = useMemo<ExpenseCategoryTotal[]>(() => {
        const grouped = state.transactions
            .filter((item) => item.type === "expense")
            .reduce<Record<string, number>>((acc, current) => {
                acc[current.category] = (acc[current.category] ?? 0) + current.amount;
                return acc;
            }, {});

        return Object.entries(grouped)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [state.transactions]);

    const highestSpendingCategory = useMemo<ExpenseCategoryTotal | null>(() => {
        if (expenseBreakdown.length === 0) {
            return null;
        }
        return expenseBreakdown[0];
    }, [expenseBreakdown]);

    const monthlySummary = useMemo<MonthlySummary[]>(() => {
        const grouped = state.transactions.reduce<Record<string, MonthlySummary>>(
            (acc, current) => {
                const date = new Date(current.date);
                const month = date.toLocaleString("en-US", {
                    month: "short",
                    year: "numeric",
                });

                if (!acc[month]) {
                    acc[month] = {
                        month,
                        income: 0,
                        expense: 0,
                        net: 0,
                    };
                }

                if (current.type === "income") {
                    acc[month].income += current.amount;
                } else {
                    acc[month].expense += current.amount;
                }

                acc[month].net = acc[month].income - acc[month].expense;
                return acc;
            },
            {}
        );

        return Object.values(grouped).sort((a, b) => {
            const aDate = new Date(a.month).getTime();
            const bDate = new Date(b.month).getTime();
            return bDate - aDate;
        });
    }, [state.transactions]);

    return {
        metrics,
        categories,
        filteredTransactions,
        balanceTrend,
        expenseBreakdown,
        highestSpendingCategory,
        monthlySummary,
    };
}
