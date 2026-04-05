import { useState } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import SpendingChart from "../components/dashboard/SpendingChart";
import TransactionTable from "../components/transactions/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import ThemeSwitcher from "../components/ThemeSwitcher";
import Insights from "../components/insights/Insight";
import { useApp } from "../context/AppContext";
import AddTransactionModal from "../components/transactions/AddTransactionModal";

export default function Dashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { state } = useApp();

    return (
        <main className="min-h-screen bg-gradient-to-b from-teal-50 via-slate-50 to-white p-4 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                            Finance Dashboard
                        </h1>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Monitor balance, analyze expenses, and manage transactions.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <ThemeSwitcher />
                        <RoleSwitcher />
                        {state.role === "admin" && (
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700"
                            >
                                Add Transaction
                            </button>
                        )}
                    </div>
                </header>

                <SummaryCards />
                <SpendingChart />
                <TransactionTable />
                <Insights />
            </div>

            <AddTransactionModal
                open={isModalOpen && state.role === "admin"}
                onClose={() => setIsModalOpen(false)}
            />
        </main>
    );
}