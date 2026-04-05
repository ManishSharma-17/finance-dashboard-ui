import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import type {
    SortBy,
    SortOrder,
    Transaction,
    TransactionFilters,
    TransactionTypeFilter,
    UserRole,
} from "../types";
import { mockTransactions } from "../data/mockData";

type AppState = {
    transactions: Transaction[];
    role: UserRole;
    filters: TransactionFilters;
};

type AppAction =
    | { type: "SET_ROLE"; payload: UserRole }
    | { type: "ADD_TRANSACTION"; payload: Transaction }
    | { type: "SET_SEARCH"; payload: string }
    | { type: "SET_TYPE_FILTER"; payload: TransactionTypeFilter }
    | { type: "SET_CATEGORY_FILTER"; payload: string }
    | { type: "SET_SORT"; payload: { sortBy: SortBy; sortOrder: SortOrder } }
    | { type: "RESET_FILTERS" };

type AppContextValue = {
    state: AppState;
    dispatch: React.Dispatch<AppAction>;
};

const TRANSACTIONS_STORAGE_KEY = "finance-dashboard-transactions";

const defaultFilters: TransactionFilters = {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortOrder: "desc",
};

function getInitialTransactions(): Transaction[] {
    if (typeof window === "undefined") {
        return mockTransactions;
    }

    const raw = window.localStorage.getItem(TRANSACTIONS_STORAGE_KEY);
    if (!raw) {
        return mockTransactions;
    }

    try {
        const parsed = JSON.parse(raw) as Transaction[];
        if (Array.isArray(parsed)) {
            return parsed;
        }
        return mockTransactions;
    } catch {
        return mockTransactions;
    }
}

const initialState: AppState = {
    transactions: getInitialTransactions(),
    role: "viewer",
    filters: defaultFilters,
};

function reducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case "SET_ROLE":
            return { ...state, role: action.payload };
        case "ADD_TRANSACTION":
            return {
                ...state,
                transactions: [action.payload, ...state.transactions],
            };
        case "SET_SEARCH":
            return {
                ...state,
                filters: { ...state.filters, search: action.payload },
            };
        case "SET_TYPE_FILTER":
            return {
                ...state,
                filters: { ...state.filters, type: action.payload },
            };
        case "SET_CATEGORY_FILTER":
            return {
                ...state,
                filters: { ...state.filters, category: action.payload },
            };
        case "SET_SORT":
            return {
                ...state,
                filters: {
                    ...state.filters,
                    sortBy: action.payload.sortBy,
                    sortOrder: action.payload.sortOrder,
                },
            };
        case "RESET_FILTERS":
            return {
                ...state,
                filters: defaultFilters,
            };
        default:
            return state;
    }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        window.localStorage.setItem(
            TRANSACTIONS_STORAGE_KEY,
            JSON.stringify(state.transactions)
        );
    }, [state.transactions]);

    const value = useMemo(() => ({ state, dispatch }), [state]);

    return (
        <AppContext.Provider value={value}>{children}</AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useApp must be used within AppProvider");
    }
    return context;
};