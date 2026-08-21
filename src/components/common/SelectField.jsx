import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function SelectField({ label, options, error, id, className = '', ...props }) {
    const fieldId = id ?? label.toLowerCase().replace(/\s+/g, '-');
    return (_jsxs("label", { className: "field", htmlFor: fieldId, children: [_jsx("span", { className: "field-label", children: label }), _jsx("select", { id: fieldId, className: `field-select ${className}`.trim(), ...props, children: options.map((option) => (_jsx("option", { value: option.value, children: option.label }, option.value))) }), error ? _jsx("span", { className: "field-error", children: error }) : null] }));
}
