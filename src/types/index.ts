export type Transaction = {
    id: string;
    date: string;
    amount: number;
    category: string;
    type: "income" | "expense";
};

export type UserRole = "viewer" | "admin";

export type ThemeMode = "light" | "dark";

export type TransactionTypeFilter = "all" | "income" | "expense";

export type SortBy = "date" | "amount";

export type SortOrder = "asc" | "desc";

export type TransactionFilters = {
    search: string;
    type: TransactionTypeFilter;
    category: string;
    sortBy: SortBy;
    sortOrder: SortOrder;
};

export type MonthlySummary = {
    month: string;
    income: number;
    expense: number;
    net: number;
};