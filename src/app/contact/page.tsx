import type { Metadata } from 'next';
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { GeneralEnquiryForm } from '@/components/forms/GeneralEnquiryForm';
import { ContactMapToggle } from '@/components/home/ContactMapToggle';
import { getSiteSettings } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact ADVAIT International Research & Institute in Madhubani, Bihar for research, training, recruitment, and partnership enquiries.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const [{ subject }, settings] = await Promise.all([searchParams, getSiteSettings()]);

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Get in Touch
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Contact ADVAIT International Research &amp; Institute
            </h1>
            <p className="text-base text-[#64748B]">
              Submit an enquiry below or reach our head office directly during business hours.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 space-y-5 bg-[#F4F6F8]/60">
              <h2 className="font-heading text-lg font-semibold text-[#10243A]">
                Head Office Details
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#087E8B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#10243A]">Address</p>
                    <p className="text-[#64748B] leading-relaxed">{settings.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#087E8B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#10243A]">Phone</p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="text-[#64748B] hover:text-[#10243A]"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#087E8B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#10243A]">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[#64748B] hover:text-[#10243A]"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#087E8B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#10243A]">Business Hours</p>
                    <p className="text-[#64748B]">{settings.businessHours}</p>
                  </div>
                </div>
              </div>
              {settings.showMap && <ContactMapToggle mapEmbedUrl={settings.mapEmbedUrl} />}
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#E2E8F0] rounded-[6px] p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-[#10243A] mb-6">
              Send an Enquiry
            </h2>
            <GeneralEnquiryForm defaultSubject={subject || ''} />
          </div>
        </div>
      </section>
    </div>
  );
}
