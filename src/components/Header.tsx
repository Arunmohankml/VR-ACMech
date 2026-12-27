'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { Lock, Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO, getWhatsAppUrl } from '../config/business';
import {
  ADMIN_AUTH_EVENT,
  getStoredAdminFlag,
  getStoredRole,
  setStoredAuthState,
} from '../lib/adminClientAuth';
import type { UserRole } from '../lib/adminAuth';
import { firebaseAuth } from '../lib/firebaseClient';
import { resolveUserAccess } from '../lib/firebaseDb';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'AMC', href: '/amc' },
  { label: 'Track', href: '/track' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
];

export function Header() {
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const pathname = usePathname();
  const mobileOpen = openedPath === pathname;

  useEffect(() => {
    const syncFlag = () => {
      setIsAdmin(getStoredAdminFlag());
      setUserRole(getStoredRole());
    };
    syncFlag();

    const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
      if (!user || !user.email) {
        setStoredAuthState(false, null);
        setIsAdmin(false);
        setUserRole(null);
        return;
      }
      resolveUserAccess(user.email)
        .then((access) => {
          setStoredAuthState(access.authorized, access.role);
          setIsAdmin(access.authorized);
          setUserRole(access.authorized ? access.role : null);
        })
        .catch(() => {
          // Keep current state on transient network failure
        });
    });

    window.addEventListener(ADMIN_AUTH_EVENT, syncFlag);
    window.addEventListener('storage', syncFlag);
    return () => {
      unsubscribe();
      window.removeEventListener(ADMIN_AUTH_EVENT, syncFlag);
      window.removeEventListener('storage', syncFlag);
    };
  }, []);

  const toggleMobile = () => {
    setOpenedPath((prev) => (prev === pathname ? null : pathname));
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenedPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="hidden border-b border-slate-800 bg-navy-dark text-white lg:block">
        <div className="site-container flex h-10 items-center justify-end text-sm">
          <div className="flex items-center gap-6">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-white no-underline hover:text-slate-200"
            >
              <Phone className="h-4 w-4 text-slate-300" strokeWidth={2} aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-200 no-underline hover:text-white"
            >
              <WhatsAppIcon variant="brand" className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      <div className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-3 lg:hidden">
        <Link href="/" aria-label={`${BUSINESS_INFO.name} Home`} className="no-underline">
          <BrandLogo />
        </Link>

        <div className="flex items-center gap-2">
          {isAdmin && (
            <Link
              href="/admin"
              aria-label="Admin Panel"
              className="vr-pill-sweep inline-flex h-9 w-9 items-center justify-center rounded border border-navy-dark bg-steel-soft text-navy-dark no-underline hover:text-white"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <button
            type="button"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="vr-pill-sweep inline-flex h-9 w-9 items-center justify-center rounded border border-slate-300 bg-white text-navy-dark [--btn-fill:var(--color-steel-soft)]"
          >
            <span className="transition-transform duration-200 ease-out">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </span>
          </button>
        </div>
      </div>

      <div className="hidden border-b border-slate-200 bg-white lg:block">
        <div className="site-container">
          <div className="flex h-[72px] items-center justify-between gap-3">
            <Link href="/" aria-label={`${BUSINESS_INFO.name} Home`} className="shrink-0 no-underline">
              <BrandLogo />
            </Link>

            <nav aria-label="Main navigation" className="flex items-center gap-0.5 xl:gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`site-nav-link whitespace-nowrap !px-2.5 !py-1.5 !text-[15px] xl:!px-3 ${
                      isActive ? 'site-nav-link-active' : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="site-btn-outline !min-h-[40px] !border-navy-dark !bg-steel-soft !px-3 !py-1.5 !text-sm"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>{userRole === 'staff' ? 'Staff' : 'Admin'}</span>
                </Link>
              )}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="site-btn-whatsapp !min-h-[40px] !px-3.5 !py-1.5 !text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="site-btn-warm !min-h-[40px] !px-4 !py-1.5 !text-sm"
              >
                <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`lg:hidden ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`site-mobile-drawer-backdrop ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpenedPath(null)}
          aria-hidden="true"
        />
        <aside
          className={`site-mobile-drawer ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
          role="dialog"
          aria-modal={mobileOpen}
          aria-label="Mobile menu"
        >
          <div className="flex items-start justify-between border-b border-slate-200 bg-ice-bg px-5 py-4">
            <div>
              <p className="text-lg font-bold text-navy-dark">{BUSINESS_INFO.name}</p>
              <p className="mt-0.5 text-sm text-slate-600">
                {BUSINESS_INFO.shortTagline} · {BUSINESS_INFO.city}
              </p>
            </div>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setOpenedPath(null)}
              aria-label="Close menu"
              className="vr-pill-sweep inline-flex h-10 w-10 items-center justify-center rounded border border-slate-300 bg-white text-slate-700 [--btn-fill:var(--color-steel-soft)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex-1 divide-y divide-slate-100 overflow-y-auto px-4 py-3">
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setOpenedPath(null)}
                  style={{ transitionDelay: mobileOpen ? `${idx * 35}ms` : '0ms' }}
                  className={`vr-surface-hover flex min-h-[48px] items-center px-3 py-3 text-base font-semibold no-underline transition-all duration-300 ${
                    mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                  } ${isActive ? 'text-steel' : 'text-navy-dark'}`}
                >
                  {item.label}
                </Link>
              );
            })}

              {isAdmin && (
                <Link
                  href="/admin"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setOpenedPath(null)}
                  className="vr-surface-hover flex min-h-[48px] items-center gap-2 px-3 py-3 text-base font-bold text-navy-dark no-underline"
                >
                  <Lock className="h-4 w-4 text-steel" aria-hidden="true" />
                  <span>{userRole === 'staff' ? 'Staff Receipt Panel' : 'Admin Panel'}</span>
                </Link>
              )}

            <div className="mt-4 space-y-3 border-t border-slate-200 pt-5">
              <a
                href={BUSINESS_INFO.phoneHref}
                tabIndex={mobileOpen ? 0 : -1}
                className="site-btn-warm w-full"
              >
                <Phone className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? 0 : -1}
                className="site-btn-whatsapp w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </nav>
        </aside>
      </div>
    </header>
  );
}
