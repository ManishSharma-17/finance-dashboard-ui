import BalanceTrendChart from "./BalanceTrendChart";
import ExpenseBreakdownChart from "./ExpenseBreakdownChart";

export default function SpendingChart() {
    return (
        <section className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Charts</h2>
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                <BalanceTrendChart />
                <ExpenseBreakdownChart />
            </div>
        </section>
    );
}