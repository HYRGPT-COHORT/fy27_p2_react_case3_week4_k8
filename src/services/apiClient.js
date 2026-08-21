import axios from 'axios';
import { storage } from '../utils/storage';
class ApiError extends Error {
    status;
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}
let tokenProvider = null;
let unauthorizedHandler = null;
export function setAuthTokenProvider(provider) {
    tokenProvider = provider;
}
export function setUnauthorizedHandler(handler) {
    unauthorizedHandler = handler;
}
const baseUrl = import.meta.env.VITE_API_BASE_URL;
const DEFAULT_TIMEOUT_MS = 10000;
const DEFAULT_GET_RETRY_COUNT = 2;
const RETRYABLE_STATUS_CODES = new Set([408, 429, 500, 502, 503, 504]);
const api = axios.create({
    baseURL: baseUrl,
    headers: {
        Accept: 'application/json',
    },
});
function wait(ms) {
    return new Promise((resolve) => {
        window.setTimeout(resolve, ms);
    });
}
function getApiErrorMessage(error) {
    const responseData = error.response?.data;
    if (typeof responseData === 'object' && responseData !== null && 'detail' in responseData) {
        return responseData.detail ?? 'Request failed';
    }
    if (typeof responseData === 'string' && responseData.trim()) {
        return responseData;
    }
    return error.message || 'Request failed';
}
export async function apiRequest(path, options = {}) {
    const method = options.method ?? 'GET';
    const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    const retryCount = options.retryCount ?? (method === 'GET' ? DEFAULT_GET_RETRY_COUNT : 0);
    const headers = {
        ...(options.headers ?? {}),
    };
    const shouldAttachToken = options.requiresAuth !== false;
    if (shouldAttachToken && tokenProvider) {
        const token = tokenProvider() ?? storage.getToken();
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }
    else if (shouldAttachToken) {
        const token = storage.getToken();
        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }
    }
    let data;
    if (options.body !== undefined) {
        const isBodyInit = options.body instanceof FormData ||
            options.body instanceof URLSearchParams ||
            options.body instanceof Blob ||
            typeof options.body === 'string';
        if (isBodyInit) {
            data = options.body;
        }
        else {
            headers['Content-Type'] = 'application/json';
            data = options.body;
        }
    }
    for (let attempt = 0; attempt <= retryCount; attempt += 1) {
        try {
            const response = await api.request({
                url: path,
                method,
                headers,
                data,
                timeout: timeoutMs,
            });
            return response.data ?? null;
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                const status = error.response?.status ?? 0;
                const isNetworkError = !error.response;
                const isRetryableStatus = RETRYABLE_STATUS_CODES.has(status);
                const canRetry = attempt < retryCount && (isNetworkError || isRetryableStatus);
                if (canRetry) {
                    await wait(250 * (attempt + 1));
                    continue;
                }
                if (status === 401 && unauthorizedHandler) {
                    unauthorizedHandler();
                }
                if (error.code === 'ECONNABORTED') {
                    throw new ApiError(408, 'Request timed out. Please try again.');
                }
                throw new ApiError(status, getApiErrorMessage(error));
            }
            const canRetry = attempt < retryCount;
            if (canRetry) {
                await wait(250 * (attempt + 1));
                continue;
            }
            if (error instanceof ApiError) {
                throw error;
            }
            if (error instanceof Error) {
                throw new Error(error.message, { cause: error });
            }
            throw new Error('Unexpected network error', { cause: error });
        }
    }
    throw new Error('Request failed after retries');
}
export function toApiErrorMessage(error) {
    if (error instanceof ApiError) {
        return error.message;
    }
    if (error instanceof Error) {
        return error.message;
    }
    return 'Something went wrong. Please try again.';
}
export function isUnauthorizedError(error) {
    return error instanceof ApiError && error.status === 401;
}
