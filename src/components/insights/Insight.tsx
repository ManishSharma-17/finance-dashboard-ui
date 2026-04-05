import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/helpers";

export default function Insights() {
    const { highestSpendingCategory, monthlySummary, metrics } = useTransactions();

    const latestMonth = monthlySummary[0];

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Insights</h2>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Highest Spending Category</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                        {highestSpendingCategory
                            ? `${highestSpendingCategory.name} (${formatCurrency(highestSpendingCategory.value)})`
                            : "No expense data yet"}
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Income vs Expenses</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                        {formatCurrency(metrics.totalIncome)} / {formatCurrency(metrics.totalExpenses)}
                    </p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Net: {formatCurrency(metrics.totalBalance)}
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400">Monthly Summary</p>
                    {latestMonth ? (
                        <>
                            <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                                {latestMonth.month}
                            </p>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                Income: {formatCurrency(latestMonth.income)}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                                Expenses: {formatCurrency(latestMonth.expense)}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                                Net: {formatCurrency(latestMonth.net)}
                            </p>
                        </>
                    ) : (
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No monthly data yet.</p>
                    )}
                </article>
            </div>
        </section>
    );
}