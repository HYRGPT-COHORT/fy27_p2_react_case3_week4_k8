import { jsx as _jsx } from "react/jsx-runtime";
export function LoadingState({ message = 'Loading...' }) {
    return (_jsx("div", { className: "state-card", role: "status", "aria-live": "polite", children: _jsx("p", { children: message }) }));
}
