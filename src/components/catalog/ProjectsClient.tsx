'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import type { ProjectInitiative } from '@/types';

const STATUS_FILTERS = ['All', 'proposed', 'upcoming', 'ongoing', 'completed'] as const;

export function ProjectsClient({ projects }: { projects: ProjectInitiative[] }) {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    [projects]
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesStatus = statusFilter === 'All' || p.projectStatus === statusFilter;
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      return matchesStatus && matchesCategory;
    });
  }, [projects, statusFilter, categoryFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-[4px] capitalize border transition-colors ${
                statusFilter === status
                  ? 'bg-[#10243A] text-white border-[#10243A]'
                  : 'bg-white text-[#17212B] border-[#E2E8F0] hover:bg-[#F4F6F8]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter projects by category"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3.5 py-2 text-xs bg-white border border-[#E2E8F0] rounded-[4px]"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#E2E8F0] rounded-[6px] p-10 text-center text-sm text-[#64748B]">
          No projects match the selected filters.
        </div>
      ) : (
        <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-[6px] bg-white">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F8]">
                  <Image
                    src={proj.imageUrl || '/images/community-project.jpg'}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 border border-[#E2E8F0] bg-[#F4F6F8] rounded-[4px] font-medium capitalize text-[#10243A]">
                    {proj.projectStatus}
                  </span>
                  <span className="font-medium text-[#087E8B]">{proj.category}</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="text-[#64748B]">{proj.location}</span>
                </div>
                <h2 className="font-heading text-xl font-semibold text-[#10243A]">
                  <Link href={`/projects/${proj.slug}`} className="hover:text-[#087E8B]">
                    {proj.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">{proj.summary}</p>
                <p className="text-xs text-[#64748B]">Scope: {proj.scope}</p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <Link
                  href={`/projects/${proj.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#10243A] text-sm font-medium text-[#10243A] rounded-[4px] hover:bg-[#10243A] hover:text-white transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
