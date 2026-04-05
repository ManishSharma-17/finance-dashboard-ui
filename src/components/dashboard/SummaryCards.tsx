import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/helpers";

export default function SummaryCards() {
    const { metrics } = useTransactions();

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Card
                title="Total Balance"
                value={metrics.totalBalance}
                tone="from-emerald-100 to-emerald-50"
            />
            <Card
                title="Total Income"
                value={metrics.totalIncome}
                tone="from-blue-100 to-blue-50"
            />
            <Card
                title="Total Expenses"
                value={metrics.totalExpenses}
                tone="from-rose-100 to-rose-50"
            />
        </div>
    );
}

function Card({
    title,
    value,
    tone,
}: {
    title: string;
    value: number;
    tone: string;
}) {
    return (
        <article
            className={`rounded-2xl border border-slate-200/70 bg-gradient-to-br ${tone} p-5 shadow-sm dark:border-slate-700/70`}
        >
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{title}</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                {formatCurrency(value)}
            </h2>
        </article>
    );
}