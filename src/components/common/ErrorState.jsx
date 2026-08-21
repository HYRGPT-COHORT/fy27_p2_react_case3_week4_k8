import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function ErrorState({ message, onRetry }) {
    return (_jsxs("div", { className: "state-card state-card-error", role: "alert", children: [_jsx("p", { children: message }), onRetry ? (_jsx("button", { type: "button", className: "btn btn-secondary", onClick: onRetry, children: "Try Again" })) : null] }));
}
