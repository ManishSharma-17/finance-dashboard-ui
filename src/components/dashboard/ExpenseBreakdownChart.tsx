import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/helpers";

const COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#22c55e", "#8b5cf6", "#14b8a6"];

export default function ExpenseBreakdownChart() {
    const { expenseBreakdown } = useTransactions();

    if (expenseBreakdown.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-800/70 dark:text-slate-400">
                Expense breakdown will appear once expense transactions are added.
            </div>
        );
    }

    return (
        <div className="h-82 w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <p className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Expense Breakdown</p>
            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie
                        data={expenseBreakdown}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={90}
                        label={({ name }) => name}
                    >
                        {expenseBreakdown.map((entry, index) => (
                            <Cell
                                key={entry.name}
                                fill={COLORS[index % COLORS.length]}
                                stroke="#ffffff"
                                strokeWidth={2}
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value) =>
                            formatCurrency(typeof value === "number" ? value : 0)
                        }
                        contentStyle={{ backgroundColor: "rgb(30, 41, 59)", border: "1px solid rgb(71, 85, 105)" }}
                        labelStyle={{ color: "rgb(226, 232, 240)" }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}
