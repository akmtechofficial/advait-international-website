import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { listCollection } from '@/lib/data/store';
import { ORGANIZATION_INFO } from '@/config/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const articles = await listCollection('articles');
  const article = articles.find((a) => a.slug === slug && a.status === 'published');
  if (!article) return { title: 'Insight Not Found' };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = await listCollection('articles');
  const article = articles.find((a) => a.slug === slug && a.status === 'published');

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    datePublished: article.publishedDate,
    description: article.summary,
    publisher: {
      '@type': 'Organization',
      name: ORGANIZATION_INFO.name,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Insights & Updates', href: '/insights' },
              { label: article.title },
            ]}
          />
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-xs text-[#64748B]">
              <span className="font-semibold text-[#087E8B] uppercase tracking-wider">
                {article.category}
              </span>
              <span>•</span>
              <time dateTime={article.publishedDate}>{article.publishedDate}</time>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A] leading-tight">
              {article.title}
            </h1>
            {article.authorNote && (
              <p className="text-xs text-[#64748B]">{article.authorNote}</p>
            )}
          </div>
        </div>
      </section>

      <article className="bg-white py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {article.imageUrl && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[#E2E8F0]">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          <div className="space-y-5 text-[16px] text-[#17212B] leading-relaxed">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-[#E2E8F0]">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Insights &amp; Updates</span>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
