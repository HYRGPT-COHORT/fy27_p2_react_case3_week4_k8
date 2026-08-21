import { jsx as _jsx } from "react/jsx-runtime";
export function EmptyState({ message }) {
    return (_jsx("div", { className: "state-card", children: _jsx("p", { children: message }) }));
}
