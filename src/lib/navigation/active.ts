import type { NavTopItem } from "./menu";

const trimSlash = (path: string) => path.replace(/\/+$/, "") || "/";

const isWithin = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

export function isCurrentPage(pathname: string, href: string) {
    return trimSlash(pathname) === href;
}

export function activeNavId(pathname: string, items: NavTopItem[]) {
    const path = trimSlash(pathname);
    const listed = items.find((item) => item.href === path || item.items?.some((entry) => entry.href === path));
    if (listed) return listed.id;
    return items.find((item) => isWithin(path, item.href))?.id;
}
