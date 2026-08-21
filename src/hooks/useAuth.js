import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
// This custom hook provides access to the authentication context,
// Its only job is to make AuthContext easier and safer to use.
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}
