import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
export function Menu() {
    const { token, user } = useAuth();
    return (_jsxs("nav", { className: "menu", "aria-label": "Main navigation", children: [_jsx(NavLink, { to: "/products", className: "menu-link", children: "Products" }), token && user?.role === 'customer' ? (_jsxs(_Fragment, { children: [_jsx(NavLink, { to: "/cart", className: "menu-link", children: "Cart" }), _jsx(NavLink, { to: "/orders", className: "menu-link", children: "Order History" })] })) : null, token && user?.role === 'admin' ? (_jsx(NavLink, { to: "/admin/products", className: "menu-link", children: "Admin Panel" })) : null] }));
}
