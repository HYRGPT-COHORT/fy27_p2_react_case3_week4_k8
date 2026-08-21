import { productImageUrls } from '../config/productImageUrls';
const LOCAL_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];
const FALLBACK_IMAGE = '/images/products/placeholder.svg';
function normalizeProductUrl(productUrl) {
    const trimmed = productUrl?.trim();
    if (!trimmed) {
        return null;
    }
    return trimmed;
}
function localImageCandidates(productId) {
    return LOCAL_IMAGE_EXTENSIONS.map((extension) => `/images/products/${productId}.${extension}`);
}
export function getInitialProductImage(productId, productUrl) {
    const normalizedProductUrl = normalizeProductUrl(productUrl);
    const overrideProductUrl = normalizeProductUrl(productImageUrls[productId] ?? null);
    if (normalizedProductUrl) {
        return normalizedProductUrl;
    }
    if (overrideProductUrl) {
        return overrideProductUrl;
    }
    return localImageCandidates(productId)[0];
}
export function resolveFallbackProductImage(productId, currentSrc, productUrl) {
    const normalizedProductUrl = normalizeProductUrl(productUrl);
    const overrideProductUrl = normalizeProductUrl(productImageUrls[productId] ?? null);
    const candidates = normalizedProductUrl
        ? [normalizedProductUrl, ...(overrideProductUrl ? [overrideProductUrl] : []), ...localImageCandidates(productId)]
        : overrideProductUrl
            ? [overrideProductUrl, ...localImageCandidates(productId)]
            : localImageCandidates(productId);
    const currentPath = (() => {
        try {
            return new URL(currentSrc, window.location.origin).pathname;
        }
        catch {
            return currentSrc;
        }
    })();
    const currentIndex = candidates.findIndex((candidate) => candidate === currentPath);
    const nextIndex = currentIndex + 1;
    if (nextIndex >= 0 && nextIndex < candidates.length) {
        return candidates[nextIndex];
    }
    return FALLBACK_IMAGE;
}
