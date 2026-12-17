'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Phone, Mail, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import type { SiteSettings, ServiceDivision } from '@/types';
import { MAIN_NAV_LINKS } from '@/config/site';

interface SiteHeaderProps {
  settings: SiteSettings;
  services: ServiceDivision[];
}

export function SiteHeader({ settings, services }: SiteHeaderProps) {
  const pathname = usePathname();
  const [openMenuKey, setOpenMenuKey] = useState<string | null>(null);
  const [mobileExpertiseOpen, setMobileExpertiseOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  const megaOpen = openMenuKey === `mega:${pathname}`;
  const mobileOpen = openMenuKey === `mobile:${pathname}`;
  const setMegaOpen = (val: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof val === 'function' ? val(megaOpen) : val;
    setOpenMenuKey(next ? `mega:${pathname}` : null);
  };
  const setMobileOpen = (val: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof val === 'function' ? val(mobileOpen) : val;
    setOpenMenuKey(next ? `mobile:${pathname}` : null);
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenuKey(null);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setOpenMenuKey(null);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0]">
      {/* Compact Utility Bar */}
      <div className="bg-[#10243A] text-white/90 text-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#087E8B]" />
              <span>{settings.phone}</span>
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 text-[#087E8B]" />
              <span>{settings.email}</span>
            </a>
          </div>
          <nav aria-label="Utility Navigation" className="flex items-center gap-5 shrink-0">
            <Link href="/careers" className="hover:text-white transition-colors">
              Careers
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </nav>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div ref={megaRef} className="relative">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-4">
          {/* Brand Mark */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <Image
              src="/images/advait-logo.png"
              alt="ADVAIT International Research & Institute Logo"
              width={56}
              height={56}
              priority
              unoptimized
              className="w-12 h-12 lg:w-14 lg:h-14 object-contain shrink-0"
            />
            <div className="leading-tight">
              <span className="block font-heading font-bold text-[#10243A] text-base tracking-tight">
                ADVAIT
              </span>
              <span className="hidden sm:block text-[11px] text-[#64748B] tracking-wide uppercase">
                International Research &amp; Institute
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {MAIN_NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

              if ('hasMegaMenu' in item && item.hasMegaMenu) {
                return (
                  <div key={item.href} className="relative">
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="expertise-mega-menu"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 text-[13.5px] xl:text-[14.5px] font-medium py-2 whitespace-nowrap transition-colors ${
                        isActive || megaOpen
                          ? 'text-[#087E8B]'
                          : 'text-[#17212B] hover:text-[#087E8B]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                          megaOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13.5px] xl:text-[14.5px] font-medium py-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#087E8B] border-b-2 border-[#087E8B]'
                      : 'text-[#17212B] hover:text-[#087E8B]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13.5px] xl:text-[14px] font-medium whitespace-nowrap bg-[#10243A] text-white rounded-[4px] hover:bg-[#087E8B] transition-colors"
            >
              Get in Touch
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#17212B] border border-[#E2E8F0] rounded-[4px] hover:bg-[#F4F6F8]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Structured Enterprise Mega Menu */}
        {megaOpen && (
          <div
            id="expertise-mega-menu"
            role="region"
            aria-label="Our Expertise Divisions"
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-t border-[#E2E8F0] shadow-sm z-50"
          >
            <div className="max-w-[1280px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              <div className="col-span-4 pr-6 border-r border-[#E2E8F0] flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#087E8B] mb-2">
                    Core Business Divisions
                  </p>
                  <h3 className="font-heading text-xl font-semibold text-[#10243A] mb-3">
                    Multidisciplinary Capabilities
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    Integrated research, skill development, recruitment, social development, and
                    project implementation tailored for institutions and enterprises.
                  </p>
                </div>
                <Link
                  href="/expertise"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#10243A] hover:text-[#087E8B] mt-6"
                >
                  <span>View All Divisions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="col-span-8 grid grid-cols-2 gap-x-8 gap-y-5">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    href={`/expertise/${service.slug}`}
                    onClick={() => setMegaOpen(false)}
                    className="group block py-1.5 border-b border-transparent hover:border-[#E2E8F0] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-[15px] font-semibold text-[#10243A] group-hover:text-[#087E8B] transition-colors">
                        {service.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-[#64748B] mt-1 line-clamp-2 leading-relaxed">
                      {service.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white">
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
              {MAIN_NAV_LINKS.map((item) => {
                if ('hasMegaMenu' in item && item.hasMegaMenu) {
                  return (
                    <div key={item.href} className="border-b border-[#E2E8F0] pb-2">
                      <button
                        type="button"
                        onClick={() => setMobileExpertiseOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between py-2.5 text-[15px] font-medium text-[#17212B]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileExpertiseOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {mobileExpertiseOpen && (
                        <div className="pl-3 space-y-1.5 pb-2">
                          <Link
                            href="/expertise"
                            className="block py-1.5 text-sm font-medium text-[#087E8B]"
                          >
                            All Divisions Overview
                          </Link>
                          {services.map((srv) => (
                            <Link
                              key={srv.id}
                              href={`/expertise/${srv.slug}`}
                              className="block py-1.5 text-sm text-[#64748B] hover:text-[#10243A]"
                            >
                              {srv.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-2.5 text-[15px] font-medium text-[#17212B] border-b border-[#E2E8F0]"
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 flex flex-col gap-2">
                <Link
                  href="/contact"
                  className="w-full text-center py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px]"
                >
                  Get in Touch
                </Link>
                <Link
                  href="/employers"
                  className="w-full text-center py-2.5 border border-[#E2E8F0] text-[#10243A] text-sm font-medium rounded-[4px]"
                >
                  Employer Workforce Desk
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
