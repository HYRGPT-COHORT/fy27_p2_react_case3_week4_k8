const AUTH_TOKEN_KEY = 'swiftshop.auth.token';
export const storage = {
    getToken() {
        return window.localStorage.getItem(AUTH_TOKEN_KEY);
    },
    setToken(token) {
        window.localStorage.setItem(AUTH_TOKEN_KEY, token);
    },
    clearToken() {
        window.localStorage.removeItem(AUTH_TOKEN_KEY);
    },
};

// React state disappears on page refresh, so we need to store the token in localStorage to persist it across sessions.
//  The storage object provides methods to get, set, and clear the authentication token from localStorage.