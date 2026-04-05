import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import { useTransactions } from "../../hooks/useTransactions";
import { formatCurrency, formatDate } from "../../utils/helpers";

export default function BalanceTrendChart() {
    const { balanceTrend } = useTransactions();

    if (balanceTrend.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-500 dark:border-slate-600 dark:bg-slate-800/70 dark:text-slate-400">
                Balance trend will appear once transactions are available.
            </div>
        );
    }

    return (
        <div className="h-82 w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <p className="mb-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Balance Trend</p>
            <ResponsiveContainer width="100%" height="85%">
                <LineChart data={balanceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                    <XAxis
                        dataKey="date"
                        tickFormatter={(value) => formatDate(value).slice(0, 6)}
                        tick={{ fontSize: 12 }}
                        className="dark:text-slate-400"
                    />
                    <YAxis tickFormatter={(value: number) => `${Math.round(value / 1000)}k`} className="dark:text-slate-400" />
                    <Tooltip
                        formatter={(value) =>
                            formatCurrency(typeof value === "number" ? value : 0)
                        }
                        labelFormatter={(label) => formatDate(String(label))}
                        contentStyle={{ backgroundColor: "rgb(30, 41, 59)", border: "1px solid rgb(71, 85, 105)" }}
                        labelStyle={{ color: "rgb(226, 232, 240)" }}
                    />
                    <Line
                        type="monotone"
                        dataKey="balance"
                        stroke="#0f766e"
                        strokeWidth={3}
                        dot={{ r: 3 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
