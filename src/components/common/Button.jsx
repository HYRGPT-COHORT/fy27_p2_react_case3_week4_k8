import { jsx as _jsx } from "react/jsx-runtime";
export function Button({ variant = 'primary', className = '', ...props }) {
    return _jsx("button", { className: `btn btn-${variant} ${className}`.trim(), ...props });
}
