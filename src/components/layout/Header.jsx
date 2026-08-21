import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { Button } from '../common/Button';
import { Menu } from './Menu';
export function Header() {
    const { token, user, logout } = useAuth();
    const { itemCount } = useCart();
    return (_jsxs("header", { className: "header", children: [_jsxs("div", { className: "header-top", children: [_jsxs(Link, { to: "/products", className: "brand", "aria-label": "K-Mart home", children: [_jsx("span", { className: "brand-swift", children: "K-" }), _jsx("span", { className: "brand-shop", children: "Mart" })] }), _jsx("div", { className: "header-actions", children: token ? (_jsxs(_Fragment, { children: [_jsxs("span", { className: "user-chip", children: [user?.name ?? 'Customer', user?.role ? ` (${user.role})` : ''] }), user?.role === 'customer' ? (_jsxs(Link, { to: "/cart", className: "cart-chip", children: ["Cart (", itemCount, ")"] })) : null, _jsx(Button, { type: "button", variant: "ghost", onClick: logout, children: "Logout" })] })) : (_jsxs(_Fragment, { children: [_jsx(Link, { to: "/login", className: "menu-link", children: "Login" }), _jsx(Link, { to: "/register", className: "menu-link", children: "Register" })] })) })] }), _jsx(Menu, {})] }));
}
