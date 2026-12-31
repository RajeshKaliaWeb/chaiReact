// The frontend base and WordPress backend are separate paths.
const base = import.meta.env.BASE_URL;
const isDev = import.meta.env.DEV;

export const WORDPRESS_PATH = isDev ? '/reactwp/' : base + 'wp/';
export const ACCOUNT_API = isDev
    ? '/wp-account'
    : WORDPRESS_PATH + 'wp-admin/admin-ajax.php';

// Production uses WordPress's query-based REST route, so it does not depend
// on pretty permalink rewrites. Local development uses the existing Vite proxy.
export function wpApiUrl(route) {
    if (!isDev) {
        const queryIndex = route.indexOf('?');
        const endpoint = queryIndex === -1 ? route : route.slice(0, queryIndex);
        const query = new URLSearchParams(
            queryIndex === -1 ? '' : route.slice(queryIndex + 1)
        );
        query.set('rest_route', endpoint);
        return WORDPRESS_PATH + 'index.php?' + query.toString();
    }

    return '/wp-api' + route;
}

// Do not show HTML/PHP error pages as cryptic JSON.parse failures.
export async function readApiJson(response, label = 'WordPress API') {
    const body = await response.text();

    try {
        return JSON.parse(body);
    } catch {
        const type = response.headers.get('Content-Type') || 'unknown';
        console.error(label, { url: response.url, status: response.status, type });
        throw new Error(
            label + ' did not return JSON (HTTP ' + response.status +
            '). Check the WordPress URL, PHP error log and server configuration.'
        );
    }
}

export function appPath(pathname) {
    const prefix = base.replace(/\/$/, '');
    if (prefix && (pathname === prefix || pathname.startsWith(prefix + '/'))) {
        return pathname.slice(prefix.length) || '/';
    }
    return pathname;
}
