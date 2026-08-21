import { jsx as _jsx } from "react/jsx-runtime";
export function FormError({ message }) {
    if (!message) {
        return null;
    }
    return _jsx("p", { className: "form-error", children: message });
}
