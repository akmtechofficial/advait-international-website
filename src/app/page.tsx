import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  BarChart3,
  Handshake,
  MapPin,
  Phone,
  Mail,
  Clock,
  LineChart,
  Users,
  HeartHandshake,
  ClipboardCheck,
  Building2,
  Monitor,
  Calendar,
  Search,
  BookOpen,
  UserCheck,
  Layers,
} from 'lucide-react';
import { getSiteSettings, listCollection } from '@/lib/data/store';
import { GeneralEnquiryForm } from '@/components/forms/GeneralEnquiryForm';
import { ContactMapToggle } from '@/components/home/ContactMapToggle';
import { HeroSlideshow } from '@/components/home/HeroSlideshow';
import {
  EcosystemDiagramSvg,
  PartnershipHierarchySvg,
} from '@/components/graphics/EnterpriseSvg';

export const dynamic = 'force-dynamic';

const PROJECT_STATUS_STYLES: Record<string, string> = {
  proposed: 'text-[#64748B] border-[#CBD5E1] bg-[#F4F6F8]',
  upcoming: 'text-[#087E8B] border-[#087E8B]/30 bg-[#087E8B]/5',
  ongoing: 'text-[#10243A] border-[#10243A]/30 bg-[#10243A]/5',
  completed: 'text-emerald-800 border-emerald-200 bg-emerald-50',
};

const DIVISION_ICONS = [
  LineChart,
  GraduationCap,
  Users,
  HeartHandshake,
  ClipboardCheck,
  Building2,
];

export default async function HomePage() {
  const [settings, allServices, allProjects, allCourses, allJobs, allArticles] =
    await Promise.all([
      getSiteSettings(),
      listCollection('services'),
      listCollection('projects'),
      listCollection('courses'),
      listCollection('jobs'),
      listCollection('articles'),
    ]);

  const services = allServices
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.order - b.order);
  const projects = allProjects.filter((p) => p.status === 'published').slice(0, 3);
  const courses = allCourses.filter((c) => c.status === 'published').slice(0, 4);
  const jobs = allJobs.filter((j) => j.status === 'published').slice(0, 6);
  const articles = allArticles
    .filter((a) => a.status === 'published')
    .sort((a, b) => b.publishedDate.localeCompare(a.publishedDate))
    .slice(0, 3);

  const featuredProject = projects[0];
  const secondaryProjects = projects.slice(1);
  const leadArticle = articles[0];
  const sideArticles = articles.slice(1);

  return (
    <div>
      {/* Section 1: Editorial Split Hero with Interactive Slideshow */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087E8B]">
                {settings.heroLabel}
              </p>
              <h1 className="font-heading text-[34px] sm:text-[42px] lg:text-[50px] font-bold text-[#10243A] leading-[1.12]">
                {settings.heroTitle}
              </h1>
              <p className="text-[15px] sm:text-[17px] text-[#64748B] leading-relaxed max-w-xl">
                {settings.heroSubtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/expertise"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors"
                >
                  <span>Explore Our Expertise</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#10243A] text-[#10243A] text-sm font-medium rounded-[4px] hover:bg-[#F4F6F8] transition-colors"
                >
                  <span>Partner With Us</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <HeroSlideshow />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Visitor Pathways */}
      <section aria-label="Visitor Pathways" className="bg-[#F4F6F8] border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {[
              {
                icon: Briefcase,
                title: 'Find a Job',
                desc: 'Explore current openings and submit your application.',
                href: '/careers',
              },
              {
                icon: GraduationCap,
                title: 'Explore Training Programs',
                desc: 'Industry-oriented skill cohorts across BFSI, IT, and operations.',
                href: '/training',
              },
              {
                icon: BarChart3,
                title: 'Business & Research Solutions',
                desc: 'Primary surveys, feasibility studies, and project support.',
                href: '/expertise/research-business-consulting',
              },
              {
                icon: Handshake,
                title: 'Become a Partner',
                desc: 'State, district, block, NGO, and institutional collaborations.',
                href: '/partners',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-3 hover:bg-white/60 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-9 h-9 rounded-[4px] border border-[#E2E8F0] bg-white flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#087E8B]" strokeWidth={1.75} />
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#10243A] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div>
                    <h2 className="font-heading text-[15px] font-semibold text-[#10243A]">
                      {item.title}
                    </h2>
                    <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: About ADVAIT + Operating Ecosystem SVG */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
                About the Organization
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#10243A] leading-tight">
                A Multidisciplinary Platform Connecting Talent, Research, and Execution
              </h2>
              <p className="text-[15.5px] text-[#17212B] leading-relaxed">
                {settings.aboutSummary}
              </p>
              <p className="text-[15px] text-[#64748B] leading-relaxed">
                Headquartered in Madhubani, Bihar, we bridge employers, educational institutions,
                NGOs, and regional businesses through structured research, practical skill programs,
                workforce mobilization, and disciplined field implementation.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#087E8B] transition-colors"
                >
                  <span>Discover Our Organization</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-[#64748B]">{settings.establishedNote}</span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="border border-[#E2E8F0] rounded-[6px] p-2 bg-[#F4F6F8]">
                <EcosystemDiagramSvg />
              </div>
              <p className="text-xs text-[#64748B] text-center">
                Integrated operating model linking primary research, skill readiness, employer
                sourcing, and regional field delivery.
              </p>
            </div>
          </div>

          {/* 4-Stage Operating Workflow Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-[#E2E8F0]">
            {[
              {
                step: '01',
                icon: Search,
                title: 'Research & Mapping',
                desc: 'Field surveys and employer demand analysis.',
              },
              {
                step: '02',
                icon: BookOpen,
                title: 'Skill Readiness',
                desc: 'Targeted vocational and digital training cohorts.',
              },
              {
                step: '03',
                icon: UserCheck,
                title: 'Workforce Alignment',
                desc: 'Candidate screening and hiring coordination.',
              },
              {
                step: '04',
                icon: Layers,
                title: 'Field & MIS Delivery',
                desc: 'District/block execution and structured reporting.',
              },
            ].map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="p-4 border border-[#E2E8F0] rounded-[4px] bg-[#F4F6F8]/60 flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-[4px] bg-[#10243A] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-[#087E8B] font-semibold">
                      STAGE {stage.step}
                    </p>
                    <h3 className="font-heading text-sm font-semibold text-[#10243A]">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-[#64748B] mt-0.5">{stage.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Our Expertise (Editorial Index Rows with Icons) */}
      <section className="bg-[#F4F6F8] py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
                Our Expertise
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A] leading-tight">
                Six Integrated Business Divisions
              </h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Each division operates with dedicated processes while sharing regional insights,
                training pipelines, and institutional partnerships.
              </p>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white">
                <Image
                  src="/images/about-research.jpg"
                  alt="ADVAIT analysts reviewing research reports and division deliverables"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="pt-1">
                <Link
                  href="/expertise"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
                >
                  <span>View Division Overview</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0]">
              {services.map((srv, idx) => {
                const Icon = DIVISION_ICONS[idx % DIVISION_ICONS.length];
                return (
                  <Link
                    key={srv.id}
                    href={`/expertise/${srv.slug}`}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 hover:bg-[#F4F6F8]/60 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F8] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#087E8B] transition-colors">
                        <Icon className="w-4 h-4 text-[#10243A] group-hover:text-[#087E8B]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#087E8B]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h3 className="font-heading text-base sm:text-lg font-semibold text-[#10243A] group-hover:text-[#087E8B] transition-colors">
                            {srv.title}
                          </h3>
                        </div>
                        <p className="text-sm text-[#64748B] mt-1 leading-relaxed max-w-xl">
                          {srv.summary}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#10243A] shrink-0 self-end sm:self-center" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Projects & Initiatives */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B] mb-2">
                Projects &amp; Initiatives
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
                Program Pipeline &amp; Regional Initiatives
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
            >
              <span>Explore All Initiatives</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {featuredProject && (
              <div className="lg:col-span-6 border border-[#E2E8F0] rounded-[6px] overflow-hidden flex flex-col">
                <div className="relative aspect-[16/9] w-full bg-[#F4F6F8] border-b border-[#E2E8F0]">
                  <Image
                    src={featuredProject.imageUrl || '/images/training-workshop.jpg'}
                    alt={featuredProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 border rounded-[4px] font-medium capitalize ${
                          PROJECT_STATUS_STYLES[featuredProject.projectStatus] || ''
                        }`}
                      >
                        {featuredProject.projectStatus}
                      </span>
                      <span className="text-[#64748B]">{featuredProject.category}</span>
                      <span className="text-[#CBD5E1]">•</span>
                      <span className="inline-flex items-center gap-1 text-[#64748B]">
                        <MapPin className="w-3 h-3 text-[#087E8B]" />
                        {featuredProject.location}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-[#10243A]">
                      {featuredProject.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">
                      {featuredProject.summary}
                    </p>
                  </div>
                  <Link
                    href={`/projects/${featuredProject.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}

            <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-[6px]">
              {secondaryProjects.map((proj) => (
                <div key={proj.id} className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 border rounded-[4px] font-medium capitalize ${
                          PROJECT_STATUS_STYLES[proj.projectStatus] || ''
                        }`}
                      >
                        {proj.projectStatus}
                      </span>
                      <span className="text-[#64748B]">{proj.category}</span>
                      <span className="text-[#CBD5E1]">•</span>
                      <span className="inline-flex items-center gap-1 text-[#64748B]">
                        <MapPin className="w-3 h-3 text-[#087E8B]" />
                        {proj.location}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-[#10243A]">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{proj.summary}</p>
                  </div>
                  <div className="flex items-center justify-between pt-1 text-xs text-[#64748B]">
                    <span>Scope: {proj.scope}</span>
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
              <div className="p-5 bg-[#F4F6F8] text-xs text-[#64748B] mt-auto">
                Note: Proposed and upcoming initiatives are open for institutional alignment and do
                not represent awarded government contracts.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Training & Career Development (Structured Catalogue Table) */}
      <section className="bg-[#F4F6F8] py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B] mb-2">
                Training &amp; Career Development
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
                Structured Skill Development Programs
              </h2>
              <p className="text-sm text-[#64748B] mt-2">
                Practical training modules across BFSI, digital workflows, customer operations, and
                social sector management.
              </p>
            </div>
            <Link
              href="/training"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors shrink-0"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[6px] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 bg-[#F4F6F8] border-b border-[#E2E8F0] text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              <div className="col-span-5">Program Title &amp; Category</div>
              <div className="col-span-2">Mode</div>
              <div className="col-span-2">Duration</div>
              <div className="col-span-2">Enrollment</div>
              <div className="col-span-1 text-right">Details</div>
            </div>
            <div className="divide-y divide-[#E2E8F0]">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 py-5 items-center hover:bg-[#F4F6F8]/50 transition-colors"
                >
                  <div className="md:col-span-5 flex items-start gap-3">
                    <GraduationCap className="w-4 h-4 text-[#087E8B] shrink-0 mt-1" />
                    <div>
                      <span className="text-xs font-medium text-[#087E8B]">{course.category}</span>
                      <h3 className="font-heading text-base font-semibold text-[#10243A] mt-0.5">
                        {course.title}
                      </h3>
                    </div>
                  </div>
                  <div className="md:col-span-2 inline-flex items-center gap-1.5 text-sm text-[#17212B]">
                    <Monitor className="w-3.5 h-3.5 text-[#64748B]" />
                    <span>{course.mode}</span>
                  </div>
                  <div className="md:col-span-2 inline-flex items-center gap-1.5 text-sm text-[#64748B]">
                    <Clock className="w-3.5 h-3.5 text-[#64748B]" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="inline-block px-2.5 py-0.5 text-xs font-medium border border-[#E2E8F0] rounded-[4px] bg-[#F4F6F8] text-[#10243A]">
                      {course.enrollmentStatus}
                    </span>
                  </div>
                  <div className="md:col-span-1 md:text-right">
                    <Link
                      href={`/training/${course.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Employment Opportunities (Horizontal Job Rows) */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B] mb-2">
                Employment Opportunities
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
                Latest Vacancies &amp; Field Roles
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/employers"
                className="text-sm font-medium text-[#64748B] hover:text-[#10243A]"
              >
                Employer Desk
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
              >
                <span>Explore All {allJobs.filter((j) => j.status === 'published').length} Vacancies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="border-t border-b border-[#E2E8F0] divide-y divide-[#E2E8F0]">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#087E8B]">
                      <Briefcase className="w-3.5 h-3.5" />
                      {job.employmentType}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />
                      {job.location}
                    </span>
                    {job.deadline && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#94A3B8]" />
                        Deadline: {job.deadline}
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#10243A]">
                    {job.title}
                  </h3>
                  <p className="text-sm text-[#64748B]">
                    Qualification: {job.qualification} &nbsp;|&nbsp; Experience: {job.experience}
                  </p>
                </div>
                <div className="shrink-0">
                  <Link
                    href={`/careers/${job.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-[#E2E8F0] text-sm font-medium text-[#10243A] rounded-[4px] hover:border-[#10243A] hover:bg-[#F4F6F8] transition-colors"
                  >
                    <span>View Job</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Partnership Opportunities (Full-Width Navy Band + Network SVG) */}
      <section className="bg-[#10243A] text-white py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
                Partnership Opportunities
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold leading-tight">
                Institutional, District &amp; Block-Level Collaboration
              </h2>
              <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                {settings.partnershipSummary}
              </p>
              <div className="pt-1">
                <PartnershipHierarchySvg />
              </div>
              <div className="pt-2">
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#087E8B] text-white text-sm font-medium rounded-[4px] hover:bg-white hover:text-[#10243A] transition-colors"
                >
                  <span>Submit Institutional Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-white/15">
              {[
                {
                  title: 'State-Level Franchise Partners',
                  desc: 'Regional coordination and multi-district program oversight.',
                },
                {
                  title: 'District-Level Vendor Partners',
                  desc: 'District operations, center delivery, and local employer liaison.',
                },
                {
                  title: 'Block-Level Partners',
                  desc: 'Grassroots candidate mobilization and field survey execution.',
                },
                {
                  title: 'Training Institutions & Colleges',
                  desc: 'Joint vocational cohorts, workshops, and career readiness.',
                },
                {
                  title: 'NGOs & Social Organizations',
                  desc: 'Community research, CSR implementation, and outreach.',
                },
                {
                  title: 'Recruitment & Business Associates',
                  desc: 'Employer hiring networks and institutional project referrals.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="py-5 sm:px-5 border-b border-white/15 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <Handshake className="w-4 h-4 text-[#087E8B] shrink-0" />
                    <h3 className="font-heading text-[15px] font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Insights & Updates */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B] mb-2">
                Insights &amp; Updates
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
                Research Notes &amp; Organizational Announcements
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
            >
              <span>All Insights</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {leadArticle && (
              <article className="lg:col-span-6 border border-[#E2E8F0] rounded-[6px] overflow-hidden flex flex-col">
                <div className="relative aspect-[16/9] w-full bg-[#F4F6F8] border-b border-[#E2E8F0]">
                  <Image
                    src={leadArticle.imageUrl || '/images/community-project.jpg'}
                    alt={leadArticle.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#087E8B]">{leadArticle.category}</span>
                      <span>•</span>
                      <time dateTime={leadArticle.publishedDate}>{leadArticle.publishedDate}</time>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-[#10243A]">
                      <Link href={`/insights/${leadArticle.slug}`} className="hover:text-[#087E8B]">
                        {leadArticle.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{leadArticle.summary}</p>
                  </div>
                  <Link
                    href={`/insights/${leadArticle.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10243A] hover:text-[#087E8B]"
                  >
                    <span>Read Note</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            )}

            <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-[6px]">
              {sideArticles.map((art) => (
                <article key={art.id} className="p-6 flex-1 space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#087E8B]">{art.category}</span>
                    <span>•</span>
                    <time dateTime={art.publishedDate}>{art.publishedDate}</time>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#10243A]">
                    <Link href={`/insights/${art.slug}`} className="hover:text-[#087E8B]">
                      {art.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{art.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Contact */}
      <section className="bg-[#F4F6F8] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B] mb-2">
                  Contact Us
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
                  Connect With Our Team
                </h2>
                <p className="text-sm text-[#64748B] mt-2 leading-relaxed">
                  Reach out for research engagements, institutional training partnerships, employer
                  hiring support, or general organizational enquiries.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#E2E8F0] text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#087E8B] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#10243A]">Head Office</p>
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
                {settings.showMap && <ContactMapToggle mapEmbedUrl={settings.mapEmbedUrl} />}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-[6px] p-6 sm:p-8">
              <h3 className="font-heading text-lg font-semibold text-[#10243A] mb-5">
                General Enquiry Form
              </h3>
              <GeneralEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
