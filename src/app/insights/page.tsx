import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Insights & Updates',
  description:
    'Research notes, skill development perspectives, and official announcements from ADVAIT International Research & Institute.',
};

export default async function InsightsPage() {
  const [allArticles, allAnnouncements] = await Promise.all([
    listCollection('articles'),
    listCollection('announcements'),
  ]);

  const articles = allArticles
    .filter((a) => a.status === 'published')
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
  const announcements = allAnnouncements
    .filter((a) => a.status === 'published')
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Insights & Updates' }]} />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Knowledge &amp; Updates
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Insights &amp; Organizational Announcements
            </h1>
            <p className="text-base text-[#64748B]">
              Briefings on regional skill development, workforce research, and institutional
              announcements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {articles.map((art) => (
              <article key={art.id} className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                <div className="sm:col-span-4">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F8]">
                    <Image
                      src={art.imageUrl || '/images/about-research.jpg'}
                      alt={art.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="sm:col-span-8 space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#087E8B]">{art.category}</span>
                    <span>•</span>
                    <time dateTime={art.publishedDate}>{art.publishedDate}</time>
                  </div>
                  <h2 className="font-heading text-xl font-semibold text-[#10243A]">
                    <Link href={`/insights/${art.slug}`} className="hover:text-[#087E8B]">
                      {art.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#64748B] leading-relaxed">{art.summary}</p>
                  <Link
                    href={`/insights/${art.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10243A] hover:text-[#087E8B] pt-1"
                  >
                    <span>Read Full Note</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 bg-[#F4F6F8]/60 space-y-4">
              <h2 className="font-heading text-base font-semibold text-[#10243A] border-b border-[#E2E8F0] pb-2">
                Announcements
              </h2>
              <ul className="divide-y divide-[#E2E8F0]">
                {announcements.map((ann) => (
                  <li key={ann.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                    <p className="text-xs text-[#087E8B] font-mono">{ann.date}</p>
                    <h3 className="font-heading text-sm font-semibold text-[#10243A]">
                      {ann.title}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">{ann.summary}</p>
                    {ann.linkUrl && (
                      <Link
                        href={ann.linkUrl}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#10243A] hover:text-[#087E8B]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
