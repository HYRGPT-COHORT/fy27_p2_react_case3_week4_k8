import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Footer } from './Footer';
import { Header } from './Header';
import { MainContent } from './MainContent';
export function AppShell({ children }) {
    return (_jsxs("div", { className: "app-shell", children: [_jsx(Header, {}), _jsx(MainContent, { children: children }), _jsx(Footer, {})] }));
}
