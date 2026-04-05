import { useApp } from "../context/AppContext";
import { Moon, Sun } from "lucide-react";

export default function ThemeSwitcher() {
    const { state, dispatch } = useApp();

    const toggleTheme = () => {
        const newTheme = state.theme === "dark" ? "light" : "dark";
        dispatch({ type: "SET_THEME", payload: newTheme });
    };

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            title={`Switch to ${state.theme === "dark" ? "light" : "dark"} mode`}
            aria-label={`Switch to ${state.theme === "dark" ? "light" : "dark"} mode`}
        >
            {state.theme === "dark" ? (
                <Sun className="h-5 w-5" />
            ) : (
                <Moon className="h-5 w-5" />
            )}
        </button>
    );
}
