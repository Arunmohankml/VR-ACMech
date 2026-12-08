'use client';

export const ADMIN_STORAGE_KEY = 'vr_admin_logged_in';
export const ADMIN_AUTH_EVENT = 'vr-admin-auth-change';

export function getStoredAdminFlag(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(ADMIN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setStoredAdminFlag(loggedIn: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (loggedIn) {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(ADMIN_STORAGE_KEY);
    }
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
