import { useApp } from "../context/AppContext";

export default function RoleSwitcher() {
    const { state, dispatch } = useApp();

    return (
        <div className="inline-flex rounded-xl border border-slate-200 bg-white/80 p-1 shadow-sm backdrop-blur-sm">
            <button
                type="button"
                onClick={() => dispatch({ type: "SET_ROLE", payload: "viewer" })}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${state.role === "viewer"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
            >
                Viewer
            </button>
            <button
                type="button"
                onClick={() => dispatch({ type: "SET_ROLE", payload: "admin" })}
                className={`rounded-lg px-3 py-1.5 text-sm transition ${state.role === "admin"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
            >
                Admin
            </button>
        </div>
    );
}