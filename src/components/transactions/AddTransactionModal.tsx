import { useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import type { Transaction } from "../../types";

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function AddTransactionModal({ open, onClose }: Props) {
    const { dispatch } = useApp();

    const [amount, setAmount] = useState<number>(0);
    const [date, setDate] = useState<string>(new Date().toISOString().split("T")[0]);
    const [category, setCategory] = useState<string>("");
    const [type, setType] = useState<"income" | "expense">("expense");

    const canSubmit = useMemo(() => {
        return amount > 0 && category.trim().length > 0 && date.length > 0;
    }, [amount, category, date]);

    if (!open) {
        return null;
    }

    const onSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (!canSubmit) {
            return;
        }

        const payload: Transaction = {
            id: crypto.randomUUID(),
            amount,
            category: category.trim(),
            type,
            date,
        };

        dispatch({ type: "ADD_TRANSACTION", payload });
        onClose();

        setAmount(0);
        setCategory("");
        setType("expense");
        setDate(new Date().toISOString().split("T")[0]);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-800">
                <div className="mb-4 flex items-start justify-between">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Add Transaction</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md px-2 py-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
                    >
                        Close
                    </button>
                </div>

                <form onSubmit={onSubmit} className="space-y-3">
                    <label className="block text-sm text-slate-700 dark:text-slate-300">
                        Amount
                        <input
                            type="number"
                            min={1}
                            value={amount || ""}
                            onChange={(event) => setAmount(Number(event.target.value))}
                            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-600 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-400 dark:focus:border-teal-500"
                            placeholder="Enter amount"
                            required
                        />
                    </label>

                    <label className="block text-sm text-slate-700 dark:text-slate-300">
                        Date
                        <input
                            type="date"
                            value={date}
                            onChange={(event) => setDate(event.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-600 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:focus:border-teal-500"
                            required
                        />
                    </label>

                    <label className="block text-sm text-slate-700 dark:text-slate-300">
                        Category
                        <input
                            type="text"
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-600 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:placeholder-slate-400 dark:focus:border-teal-500"
                            placeholder="Food, Salary, Rent..."
                            required
                        />
                    </label>

                    <label className="block text-sm text-slate-700 dark:text-slate-300">
                        Type
                        <select
                            value={type}
                            onChange={(event) => setType(event.target.value as "income" | "expense")}
                            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-600 dark:border-slate-600 dark:bg-slate-700 dark:text-white dark:focus:border-teal-500"
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </label>

                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="w-full rounded-lg bg-teal-700 px-4 py-2 font-medium text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-teal-600 dark:hover:bg-teal-700 dark:disabled:bg-slate-600"
                    >
                        Save Transaction
                    </button>
                </form>
            </div>
        </div>
    );
}
