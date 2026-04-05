import { useState } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import SpendingChart from "../components/dashboard/SpendingChart";
import TransactionTable from "../components/transactions/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/insights/Insight";
import { useApp } from "../context/AppContext";
import AddTransactionModal from "../components/transactions/AddTransactionModal";

export default function Dashboard() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { state } = useApp();

    return (
        <main className="min-h-screen bg-gradient-to-b from-teal-50 via-slate-50 to-white p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Finance Dashboard
                        </h1>
                        <p className="text-sm text-slate-600">
                            Monitor balance, analyze expenses, and manage transactions.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <RoleSwitcher />
                        {state.role === "admin" && (
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-teal-800"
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