import { useEffect } from 'react';
export function useAdminTheme() {
    useEffect(() => {
        document.body.classList.add('admin-theme');
        return () => {
            document.body.classList.remove('admin-theme');
        };
    }, []);
}
