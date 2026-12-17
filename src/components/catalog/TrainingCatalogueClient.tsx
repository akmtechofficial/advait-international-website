'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import type { Course } from '@/types';
import { COURSE_CATEGORIES } from '@/config/site';

export function TrainingCatalogueClient({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [mode, setMode] = useState('All');

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesQuery =
        !query.trim() ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.summary.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'All' || c.category === category;
      const matchesMode = mode === 'All' || c.mode === mode;
      return matchesQuery && matchesCategory && matchesMode;
    });
  }, [courses, query, category, mode]);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="bg-[#F4F6F8] border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            aria-label="Search training programs"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs by title or keyword..."
            className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          />
        </div>
        <div className="md:col-span-4">
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          >
            <option value="All">All Categories</option>
            {COURSE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            aria-label="Filter by training mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E2E8F0] rounded-[4px]"
          >
            <option value="All">All Modes</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="border border-[#E2E8F0] rounded-[6px] p-10 text-center space-y-2">
          <p className="font-heading text-base font-semibold text-[#10243A]">
            No matching programs found
          </p>
          <p className="text-sm text-[#64748B]">
            Try clearing your search filter or{' '}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setMode('All');
              }}
              className="text-[#087E8B] font-medium hover:underline"
            >
              reset all filters
            </button>
            .
          </p>
        </div>
      ) : (
        <div className="border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0] bg-white">
          {filtered.map((course) => (
            <div
              key={course.id}
              className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-[#F4F6F8]/40 transition-colors"
            >
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-semibold text-[#087E8B]">{course.category}</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="text-[#64748B]">Mode: {course.mode}</span>
                  <span className="text-[#CBD5E1]">•</span>
                  <span className="text-[#64748B]">Duration: {course.duration}</span>
                  {course.isDemo && (
                    <span className="px-2 py-0.5 text-[11px] bg-[#F4F6F8] border border-[#E2E8F0] rounded-[4px] text-[#64748B]">
                      Sample Program Structure
                    </span>
                  )}
                </div>
                <h2 className="font-heading text-xl font-semibold text-[#10243A]">
                  <Link href={`/training/${course.slug}`} className="hover:text-[#087E8B]">
                    {course.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#64748B] leading-relaxed">{course.summary}</p>
                <p className="text-xs text-[#17212B]">
                  <strong>Eligibility:</strong> {course.eligibility}
                </p>
              </div>
              <div className="shrink-0 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
                <span className="px-2.5 py-1 text-xs font-medium border border-[#E2E8F0] rounded-[4px] bg-[#F4F6F8] text-[#10243A]">
                  {course.enrollmentStatus}
                </span>
                <Link
                  href={`/training/${course.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors"
                >
                  <span>Program Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
