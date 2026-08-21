import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function InputField({ label, error, id, className = '', ...props }) {
    const fieldId = id ?? label.toLowerCase().replace(/\s+/g, '-');
    return (_jsxs("label", { className: "field", htmlFor: fieldId, children: [_jsx("span", { className: "field-label", children: label }), _jsx("input", { id: fieldId, className: `field-input ${className}`.trim(), ...props }), error ? _jsx("span", { className: "field-error", children: error }) : null] }));
}
