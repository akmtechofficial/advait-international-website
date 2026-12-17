import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import type { SiteSettings, ServiceDivision } from '@/types';

interface SiteFooterProps {
  settings: SiteSettings;
  services: ServiceDivision[];
}

export function SiteFooter({ settings, services }: SiteFooterProps) {
  return (
    <footer className="bg-[#10243A] text-white border-t border-[#1E3A5F]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Organization Introduction */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/advait-logo.png"
                alt="ADVAIT International Research & Institute Logo"
                width={42}
                height={42}
                className="w-10 h-10 object-contain shrink-0"
              />
              <span className="font-heading font-semibold text-base tracking-tight">
                {settings.organizationName}
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {settings.footerIntro}
            </p>
            <p className="text-xs text-white/60">{settings.establishedNote}</p>
          </div>

          {/* Our Expertise */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#087E8B]">
              Our Expertise
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {services.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/expertise/${srv.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {srv.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Training, Careers & Partnerships */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#087E8B]">
              Programs &amp; Network
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>
                <Link href="/training" className="hover:text-white transition-colors">
                  Training &amp; Programs
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers &amp; Vacancies
                </Link>
              </li>
              <li>
                <Link href="/employers" className="hover:text-white transition-colors">
                  Employer Solutions
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects &amp; Initiatives
                </Link>
              </li>
              <li>
                <Link href="/partners" className="hover:text-white transition-colors">
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-white transition-colors">
                  Insights &amp; Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.12em] text-[#087E8B]">
              Head Office
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{settings.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#087E8B] shrink-0" />
                  <span>{settings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#087E8B] shrink-0" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
                >
                  <span>Instagram: {settings.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {settings.organizationName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
