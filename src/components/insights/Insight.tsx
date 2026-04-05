import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/helpers";

export default function Insights() {
    const { highestSpendingCategory, monthlySummary, metrics } = useTransactions();

    const latestMonth = monthlySummary[0];

    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">Insights</h2>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-sm text-slate-600">Highest Spending Category</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                        {highestSpendingCategory
                            ? `${highestSpendingCategory.name} (${formatCurrency(highestSpendingCategory.value)})`
                            : "No expense data yet"}
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-sm text-slate-600">Income vs Expenses</p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                        {formatCurrency(metrics.totalIncome)} / {formatCurrency(metrics.totalExpenses)}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        Net: {formatCurrency(metrics.totalBalance)}
                    </p>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="text-sm text-slate-600">Monthly Summary</p>
                    {latestMonth ? (
                        <>
                            <p className="mt-2 text-lg font-semibold text-slate-900">
                                {latestMonth.month}
                            </p>
                            <p className="mt-1 text-sm text-slate-600">
                                Income: {formatCurrency(latestMonth.income)}
                            </p>
                            <p className="text-sm text-slate-600">
                                Expenses: {formatCurrency(latestMonth.expense)}
                            </p>
                            <p className="text-sm text-slate-600">
                                Net: {formatCurrency(latestMonth.net)}
                            </p>
                        </>
                    ) : (
                        <p className="mt-2 text-sm text-slate-500">No monthly data yet.</p>
                    )}
                </article>
            </div>
        </section>
    );
}