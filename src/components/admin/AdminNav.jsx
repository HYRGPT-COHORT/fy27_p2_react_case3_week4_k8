import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink } from 'react-router-dom';
export function AdminNav() {
    return (_jsxs("nav", { className: "admin-nav", "aria-label": "Admin navigation", children: [_jsx(NavLink, { className: "admin-nav-link", to: "/admin/products", children: "Products" }), _jsx(NavLink, { className: "admin-nav-link", to: "/admin/categories", children: "Categories" }), _jsx(NavLink, { className: "admin-nav-link", to: "/admin/orders", children: "Orders" })] }));
}
