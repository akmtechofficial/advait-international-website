'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import type { JobPosting } from '@/types';

export function CareersClient({ jobs }: { jobs: JobPosting[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [locationFilter, setLocationFilter] = useState('');

  const categories = useMemo(() => Array.from(new Set(jobs.map((j) => j.category))), [jobs]);
  const types = useMemo(() => Array.from(new Set(jobs.map((j) => j.employmentType))), [jobs]);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const matchesQuery =
        !query.trim() ||
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.summary.toLowerCase().includes(query.toLowerCase()) ||
        job.qualification.toLowerCase().includes(query.toLowerCase());
      const matchesCat = category === 'All' || job.category === category;
      const matchesType = type === 'All' || job.employmentType === type;
      const matchesLoc =
        !locationFilter.trim() ||
        job.location.toLowerCase().includes(locationFilter.toLowerCase());
      return matchesQuery && matchesCat && matchesType && matchesLoc;
    });
  }, [jobs, query, category, type, locationFilter]);

  return (
    <div className="space-y-8">
      <div className="bg-[#F4F6F8] border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3.5">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            aria-label="Search jobs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, skill, or qualification..."
            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          />
        </div>
        <div className="md:col-span-3">
          <input
            type="text"
            aria-label="Filter by location"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            placeholder="Location (e.g., Madhubani)"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          />
        </div>
        <div className="md:col-span-3">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <select
            aria-label="Filter by employment type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          >
            <option value="All">All Types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[#E2E8F0] rounded-[6px] p-10 text-center space-y-2">
          <p className="font-heading text-base font-semibold text-[#10243A]">
            No matching vacancies found
          </p>
          <p className="text-sm text-[#64748B]">
            Adjust your filters or{' '}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setType('All');
                setLocationFilter('');
              }}
              className="text-[#087E8B] font-medium hover:underline"
            >
              reset search
            </button>
            .
          </p>
        </div>
      ) : (
        <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#087E8B]">{job.employmentType}</span>
                  <span>•</span>
                  <span>{job.category}</span>
                  <span>•</span>
                  <span>{job.location}</span>
                  {job.deadline && (
                    <>
                      <span>•</span>
                      <span>Apply by: {job.deadline}</span>
                    </>
                  )}
                </div>
                <h2 className="font-heading text-xl font-semibold text-[#10243A]">
                  <Link href={`/careers/${job.slug}`} className="hover:text-[#087E8B]">
                    {job.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">{job.summary}</p>
                <p className="text-xs text-[#17212B]">
                  <strong>Qualification:</strong> {job.qualification} &nbsp;|&nbsp;{' '}
                  <strong>Experience:</strong> {job.experience}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Link
                  href={`/careers/${job.slug}`}
                  className="px-4 py-2 border border-[#E2E8F0] text-sm font-medium text-[#10243A] rounded-[4px] hover:border-[#10243A] transition-colors"
                >
                  View Details
                </Link>
                <Link
                  href={`/careers/apply/${job.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors"
                >
                  <span>Apply Now</span>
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
