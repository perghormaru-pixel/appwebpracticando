// shared/utils/helpers.js

/**
 * Construye query string a partir de un objeto
 */
export function buildQuery(params = {}) {
    const query = Object.entries(params)
        .filter(([_, value]) => value !== undefined && value !== null && value !== '')
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join('&');

    return query ? `?${query}` : '';
}

/**
 * Maneja lógica de paginación
 */
export function handlePagination({ page, totalPages }, type) {
    if (type === 'prev' && page > 1) return page - 1;
    if (type === 'next' && page < totalPages) return page + 1;
    return page;
}

/**
 * Determina estado de botones de paginación
 */
export function getPaginationState(page, totalPages) {
    return {
        disablePrevBtn: page === 1,
        disableNextBtn: page === totalPages
    };
}

/**
 * Capitaliza texto
 */
export function capitalize(text = '') {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Fallback para imágenes
 */
export function getImageOrFallback(image, fallback = '/fallback.png') {
    return image || fallback;
}

/**
 * Extrae ID desde una URL (útil para API Rick & Morty)
 */
export function extractIdFromUrl(url = '') {
    const parts = url.split('/');
    return parts[parts.length - 1];
}