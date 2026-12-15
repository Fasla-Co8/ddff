import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildCompanyWhatsAppUrl, ProjectCaseStudy } from '../data/projects';

interface BlogModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function BlogModal({ project, onClose }: BlogModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const whatsappUrl = buildCompanyWhatsAppUrl(project.whatsappInquiry);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0C0D13] border border-white/12 rounded-2xl p-6 sm:p-8 text-right shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#A3A3B8] mb-2">
              <span>{project.brandName}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.readTime}</span>
            </div>
            <h2
              id="blog-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-white leading-snug"
            >
              {project.blogTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق المقال"
            className="w-10 h-10 shrink-0 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-[#E4E4EC] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Visual Showcase */}
        <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#07080C] aspect-[4/3]">
          {project.image && !imageFailed ? (
            <img
              src={project.image}
              alt={`تصميم ${project.brandName}`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover"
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

        {/* Brand Color Identity */}
        <div className="border-b border-white/10 pb-6 mb-6">
          <h3 className="text-sm font-semibold text-white mb-3">
            نظام الألوان وهوية البراند
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {project.palette.map((swatch) => (
              <div
                key={swatch.hex}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#07080C] border border-white/10"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-lg border border-white/15 shrink-0"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-white truncate">
                    {swatch.name}
                  </p>
                  <p
                    dir="ltr"
                    className="text-[11px] text-[#A3A3B8] tabular-nums text-right"
                  >
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Article Prose */}
        <div className="space-y-5 mb-8">
          <p className="text-[15px] leading-relaxed text-[#D4D4E0]">
            {project.blogIntro}
          </p>

          {project.blogSections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h3 className="font-display text-base font-bold text-white">
                {section.heading}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#B2B2C5]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Stack Table */}
        <div className="border-t border-white/10 pt-6 mb-7">
          <h3 className="font-display text-base font-bold text-white mb-4">
            الأدوات والتقنيات المستخدمة في البرمجة
          </h3>
          <div className="divide-y divide-white/8 border border-white/10 rounded-xl bg-[#07080C]">
            {project.techStack.map((item) => (
              <div
                key={item.layer}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-4 py-3"
              >
                <span className="text-xs font-medium text-[#A3A3B8]">
                  {item.layer}
                </span>
                <span
                  dir="ltr"
                  className="text-sm font-medium text-white text-right sm:text-left"
                >
                  {item.tools}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.99] text-white font-semibold text-sm sm:text-base transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>اطلب تصميم وبرمجة مشابهة عبر واتساب</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-[#E4E4EC] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF]"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
