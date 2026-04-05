import { useApp } from "../../context/AppContext";
import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency, formatDate } from "../../utils/helpers";

export default function TransactionTable() {
    const { state, dispatch } = useApp();
    const { categories, filteredTransactions } = useTransactions();

    return (
        <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-slate-900">Transactions</h2>
                <button
                    type="button"
                    onClick={() => dispatch({ type: "RESET_FILTERS" })}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
                >
                    Clear filters
                </button>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 xl:grid-cols-5">
                <input
                    value={state.filters.search}
                    onChange={(event) =>
                        dispatch({ type: "SET_SEARCH", payload: event.target.value })
                    }
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                    placeholder="Search by category or type"
                />

                <select
                    value={state.filters.type}
                    onChange={(event) =>
                        dispatch({
                            type: "SET_TYPE_FILTER",
                            payload: event.target.value as "all" | "income" | "expense",
                        })
                    }
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                >
                    <option value="all">All types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <select
                    value={state.filters.category}
                    onChange={(event) =>
                        dispatch({
                            type: "SET_CATEGORY_FILTER",
                            payload: event.target.value,
                        })
                    }
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                >
                    <option value="all">All categories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select
                    value={state.filters.sortBy}
                    onChange={(event) =>
                        dispatch({
                            type: "SET_SORT",
                            payload: {
                                sortBy: event.target.value as "date" | "amount",
                                sortOrder: state.filters.sortOrder,
                            },
                        })
                    }
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                >
                    <option value="date">Sort by date</option>
                    <option value="amount">Sort by amount</option>
                </select>

                <select
                    value={state.filters.sortOrder}
                    onChange={(event) =>
                        dispatch({
                            type: "SET_SORT",
                            payload: {
                                sortBy: state.filters.sortBy,
                                sortOrder: event.target.value as "asc" | "desc",
                            },
                        })
                    }
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-teal-600"
                >
                    <option value="desc">Descending</option>
                    <option value="asc">Ascending</option>
                </select>
            </div>

            {filteredTransactions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
                    No transactions found for the selected filters.
                </div>
            ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                    <table className="w-full min-w-[520px] text-left">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-sm text-slate-600">
                                <th className="px-4 py-3 font-medium">Date</th>
                                <th className="px-4 py-3 font-medium">Category</th>
                                <th className="px-4 py-3 font-medium">Amount</th>
                                <th className="px-4 py-3 font-medium">Type</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map((transaction) => (
                                <tr
                                    key={transaction.id}
                                    className="border-b border-slate-100 text-sm last:border-b-0"
                                >
                                    <td className="px-4 py-3 text-slate-700">
                                        {formatDate(transaction.date)}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-slate-800">
                                        {transaction.category}
                                    </td>
                                    <td className="px-4 py-3 text-slate-900">
                                        {formatCurrency(transaction.amount)}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${transaction.type === "income"
                                                    ? "bg-emerald-100 text-emerald-800"
                                                    : "bg-rose-100 text-rose-800"
                                                }`}
                                        >
                                            {transaction.type}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}