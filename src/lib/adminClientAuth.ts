'use client';

import type { UserRole } from './adminAuth';

export const ADMIN_STORAGE_KEY = 'vr_admin_logged_in';
export const ADMIN_ROLE_STORAGE_KEY = 'vr_admin_role';
export const ADMIN_AUTH_EVENT = 'vr-admin-auth-change';

export function getStoredAdminFlag(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(ADMIN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function getStoredRole(): UserRole | null {
  if (typeof window === 'undefined') return null;
  try {
    const role = window.localStorage.getItem(ADMIN_ROLE_STORAGE_KEY);
    return role === 'admin' || role === 'staff' ? role : null;
  } catch {
    return null;
  }
}

export function setStoredAuthState(loggedIn: boolean, role?: UserRole | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (loggedIn && role) {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, 'true');
      window.localStorage.setItem(ADMIN_ROLE_STORAGE_KEY, role);
    } else {
      window.localStorage.removeItem(ADMIN_STORAGE_KEY);
      window.localStorage.removeItem(ADMIN_ROLE_STORAGE_KEY);
    }
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
