import { useState } from 'react';
import { ArrowUpLeft, MessageCircle } from 'lucide-react';
import { BlogModal } from './components/BlogModal';
import { RegistrationForm } from './components/RegistrationForm';
import {
  APP_PROJECTS,
  buildCompanyWhatsAppUrl,
  ProjectCaseStudy,
  WEBSITE_PROJECTS,
} from './data/projects';

type FilterOption = 'all' | 'candles-perfumes' | 'beauty-fashion' | 'food-footwear';

const FILTER_TABS: Array<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'كل المواقع' },
  { id: 'candles-perfumes', label: 'شموع وعطور' },
  { id: 'beauty-fashion', label: 'تجميل وملابس' },
  { id: 'food-footwear', label: 'شوكولاتة وأحذية' },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(
    null
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleWebsites =
    activeFilter === 'all'
      ? WEBSITE_PROJECTS
      : WEBSITE_PROJECTS.filter((item) => item.filterGroup === activeFilter);

  const heroWhatsAppUrl = buildCompanyWhatsAppUrl(
    'مرحباً Code Force، أرغب في تصميم وبرمجة موقع أو تطبيق احترافي لبراند خاص بي.'
  );

  const renderProjectCard = (project: ProjectCaseStudy, techLabel: string) => {
    const imageFailed = brokenImages[project.id];

    return (
      <article
        key={project.id}
        className="bg-[#0C0D13] border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          {/* Real Design Showcase Visual */}
          <div className="overflow-hidden rounded-xl border border-white/8 bg-[#07080C] aspect-[4/3]">
            {project.image && !imageFailed ? (
              <img
                src={project.image}
                alt={`تصميم ${project.brandName} — ${project.category}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setBrokenImages((prev) => ({
                    ...prev,
                    [project.id]: true,
                  }))
                }
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#090A0F]">
                <span className="font-display text-2xl font-bold text-white">
                  {project.brandName}
                </span>
                <span className="text-xs text-[#A3A3B8] mt-1">
                  {project.category}
                </span>
              </div>
            )}
          </div>

          {/* Unboxed Metadata + Color Identity */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#A3A3B8] min-w-0">
              <span className="font-semibold text-[#C4B5FD]">
                {project.brandName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.category}</span>
            </div>

            <div
              className="flex items-center gap-1.5 shrink-0"
              aria-label="ألوان الهوية"
            >
              {project.palette.map((color) => (
                <span
                  key={color.hex}
                  title={`${color.name} (${color.hex})`}
                  className="w-3.5 h-3.5 rounded-sm border border-white/20"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold text-white leading-snug">
              {project.brandSubtitle}
            </h3>
            <p className="text-sm text-[#B2B2C5] leading-relaxed">
              {project.shortSummary}
            </p>
          </div>

          {/* Tools Summary */}
          <div className="border-t border-white/8 pt-3">
            <p className="text-[11px] text-[#7E7E96] mb-1">{techLabel}</p>
            <p
              dir="ltr"
              className="text-xs font-medium text-[#D4D4E0] text-right truncate"
            >
              {project.stackSummary}
            </p>
          </div>
        </div>

        {/* Single Clean Action Button: استكشف */}
        <button
          type="button"
          onClick={() => setSelectedProject(project)}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-[#7C3AED] border border-white/10 hover:border-[#7C3AED] text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF]"
        >
          <span>استكشف</span>
          <ArrowUpLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F7] relative overflow-x-hidden">
      {/* Subtle violet ambient glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-[600px] h-[520px] bg-[#7C3AED]/[0.09] blur-[160px] rounded-full -translate-y-1/3 -translate-x-1/4"
      />

      <main className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16 space-y-20 sm:space-y-24">
        {/* Balanced Split Hero with Logo on the Side */}
        <section className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Right Column (RTL): Headline, Copy & Primary WhatsApp CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#A3A3B8]">
                <span>Code Force للبرمجيات</span>
                <span aria-hidden="true">·</span>
                <span>تطوير مواقع وتطبيقات</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.2] text-white">
                نبرمج مواقع وتطبيقات بهوية مخصصة ترفع مبيعات براندك
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#B2B2C5] max-w-xl">
                شركة برمجيات متخصصة في تصميم وبناء المتاجر الإلكترونية وتطبيقات
                الموبايل بأحدث التقنيات، مع هوية بصرية حقيقية مصممة خصيصاً
                لمنتجك.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.99] text-white font-semibold text-base transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>ابدأ مشروعك عبر واتساب</span>
                </a>
              </div>
            </div>

            {/* Left Column (RTL Side): Logo Blended Seamlessly Into Background */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                dir="ltr"
                className="relative py-8 sm:py-10 px-4 flex flex-col items-center justify-center text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.22),transparent_65%)] blur-xl"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <svg
                    viewBox="0 0 88 56"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-28 sm:w-32 h-auto mb-5 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    aria-hidden="true"
                  >
                    <path
                      d="M28 11L9 28L28 45"
                      stroke="#FFFFFF"
                      strokeWidth="6.2"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                    <path
                      d="M50.5 7L37.5 49"
                      stroke="#FFFFFF"
                      strokeWidth="6.2"
                      strokeLinecap="square"
                    />
                    <path
                      d="M60 11L79 28L60 45"
                      stroke="#FFFFFF"
                      strokeWidth="6.2"
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                    />
                  </svg>

                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-none flex items-center gap-2.5">
                    <span className="text-white">Code</span>
                    <span className="text-[#8B3DFF]">Force</span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wider text-[#B2B2C5]">
                    <span>Code</span>
                    <span className="text-[#8B3DFF]" aria-hidden="true">
                      •
                    </span>
                    <span>Build</span>
                    <span className="text-[#8B3DFF]" aria-hidden="true">
                      •
                    </span>
                    <span>Innovate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Capabilities Strip without vertical dividers touching numbers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 py-6 border-y border-white/10">
            <div>
              <p className="font-display text-base font-bold text-white mb-1.5">
                01. متاجر إلكترونية للبراندات
              </p>
              <p className="text-sm text-[#A3A3B8] leading-relaxed">
                تصميم واجهات بيع متكاملة للشموع، التجميل، العطور، الملابس،
                الشوكولاتة، والأحذية الرياضية.
              </p>
            </div>
            <div>
              <p className="font-display text-base font-bold text-white mb-1.5">
                02. تطبيقات iOS و Android
              </p>
              <p className="text-sm text-[#A3A3B8] leading-relaxed">
                برمجة تطبيقات موبايل حقيقية وسريعة للطلب والتوصيل وبرامج الولاء
                وحجوزات الإصدارات.
              </p>
            </div>
            <div>
              <p className="font-display text-base font-bold text-white mb-1.5">
                03. شفافية الأدوات الهندسية
              </p>
              <p className="text-sm text-[#A3A3B8] leading-relaxed">
                اضغط استكشف في أي مشروع لقراءة مقال تقني كامل يشرح أسلوب البرمجة،
                نظام الألوان، والأدوات المستخدمة.
              </p>
            </div>
          </div>
        </section>

        {/* Websites Portfolio & Engineering Blogs */}
        <section id="websites" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                تصميمات مواقع البراندات
              </h2>
              <p className="text-sm sm:text-base text-[#A3A3B8] mt-2 max-w-xl">
                نماذج حقيقية بهوية كاملة وألوان مدروسة، وكل موقع مزوّد ببلوج
                تقنية تشرح الأدوات التي بُني بها.
              </p>
            </div>

            <div
              role="group"
              aria-label="تصفية مواقع البراندات"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0C0D13] border border-white/10 rounded-xl self-start"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF] ${
                      isActive
                        ? 'bg-[#7C3AED] text-white'
                        : 'text-[#A3A3B8] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleWebsites.map((project) =>
              renderProjectCard(project, 'الأدوات البرمجية')
            )}
          </div>
        </section>

        {/* Realistic Mobile App Designs & Engineering Blogs */}
        <section id="apps" className="space-y-8 pt-14 border-t border-white/10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              تصميم وبرمجة تطبيقات الموبايل
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3B8] mt-2 max-w-xl">
              تصميمات تطبيقات iOS و Android حقيقية مخصصة للبراندات لزيادة ولاء
              العملاء وتكرار الطلبات.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {APP_PROJECTS.map((appProject) =>
              renderProjectCard(appProject, 'تقنيات التطبيق')
            )}
          </div>
        </section>

        {/* Direct Brand Registration Form (Sends to 01060542834) */}
        <RegistrationForm />
      </main>

      {/* Engineering Blog Reader Modal */}
      <BlogModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
