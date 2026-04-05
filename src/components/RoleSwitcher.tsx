import { useApp } from "../context/AppContext";

export default function RoleSwitcher() {
    const { state, dispatch } = useApp();

    return (
        <div className="inline-flex rounded-xl border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur-sm dark:border-slate-600 dark:bg-slate-800/80">
            <button
                type="button"
                onClick={() => dispatch({ type: "SET_ROLE", payload: "viewer" })}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${state.role === "viewer"
                    ? "bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-900"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
                    }`}
            >
                Viewer
            </button>
            <button
                type="button"
                onClick={() => dispatch({ type: "SET_ROLE", payload: "admin" })}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${state.role === "admin"
                    ? "bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-900"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
                    }`}
            >
                Admin
            </button>
        </div>
    );
}