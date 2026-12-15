import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  MessageCircle,
} from 'lucide-react';
import { buildCompanyWhatsAppUrl } from '../data/projects';

interface ConsultationValues {
  clientName: string;
  brandName: string;
  whatsappNumber: string;
  serviceType: string;
  customServiceType: string;
  projectNotes: string;
}

interface ConsultationErrors {
  clientName?: string;
  brandName?: string;
  whatsappNumber?: string;
  serviceType?: string;
  customServiceType?: string;
}

const SERVICE_TYPES = [
  'موقع متجر إلكتروني لبراند',
  'تطبيق موبايل (iOS و Android)',
  'موقع إلكتروني + تطبيق موبايل',
  'موقع تعريفي وهوية رقمية لشركة',
  'مجال آخر',
] as const;

const OTHER_SERVICE_TYPE = 'مجال آخر';

function sanitizePhoneDigits(value: string): string {
  return value.replace(/[^\d+]/g, '');
}

function buildConsultationMessage(values: ConsultationValues): string {
  const resolvedService =
    values.serviceType === OTHER_SERVICE_TYPE
      ? values.customServiceType.trim()
      : values.serviceType;

  const lines = [
    'مرحباً Code Force،',
    'أرغب في حجز استشارة برمجية مجانية لمناقشة مشروعي:',
    '',
    `الاسم: ${values.clientName.trim()}`,
    `اسم البراند أو المشروع: ${values.brandName.trim()}`,
    `رقم الواتساب: ${values.whatsappNumber.trim()}`,
    `الخدمة المطلوبة: ${resolvedService}`,
  ];

  if (values.projectNotes.trim()) {
    lines.push(`تفاصيل إضافية: ${values.projectNotes.trim()}`);
  }

  return lines.join('\n');
}

export function RegistrationForm() {
  const [values, setValues] = useState<ConsultationValues>({
    clientName: '',
    brandName: '',
    whatsappNumber: '',
    serviceType: '',
    customServiceType: '',
    projectNotes: '',
  });

  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    url: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const brandInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const serviceSelectRef = useRef<HTMLSelectElement>(null);
  const customServiceInputRef = useRef<HTMLInputElement>(null);
  const hiddenRedirectLinkRef = useRef<HTMLAnchorElement>(null);

  const validate = (current: ConsultationValues): ConsultationErrors => {
    const nextErrors: ConsultationErrors = {};

    if (current.clientName.trim().length < 2) {
      nextErrors.clientName = 'يرجى إدخال الاسم بشكل صحيح (حرفان على الأقل).';
    }

    if (current.brandName.trim().length < 2) {
      nextErrors.brandName = 'يرجى إدخال اسم البراند أو المشروع.';
    }

    const digitsOnly = current.whatsappNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.whatsappNumber =
        'يرجى إدخال رقم واتساب صحيح (مثال: 01012345678 أو +201012345678).';
    }

    if (!current.serviceType) {
      nextErrors.serviceType = 'يرجى اختيار الخدمة المطلوبة.';
    } else if (
      current.serviceType === OTHER_SERVICE_TYPE &&
      current.customServiceType.trim().length < 2
    ) {
      nextErrors.customServiceType = 'يرجى توضيح نوع المشروع.';
    }

    return nextErrors;
  };

  const focusFirstError = (nextErrors: ConsultationErrors) => {
    if (nextErrors.clientName) {
      nameInputRef.current?.focus();
    } else if (nextErrors.brandName) {
      brandInputRef.current?.focus();
    } else if (nextErrors.whatsappNumber) {
      phoneInputRef.current?.focus();
    } else if (nextErrors.serviceType) {
      serviceSelectRef.current?.focus();
    } else if (nextErrors.customServiceType) {
      customServiceInputRef.current?.focus();
    }
  };

  const handleFieldChange = <K extends keyof ConsultationValues>(
    field: K,
    value: ConsultationValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors && errors[field as keyof ConsultationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      focusFirstError(validationErrors);
      return;
    }

    const message = buildConsultationMessage(values);
    const url = buildCompanyWhatsAppUrl(message);

    setSubmittedPayload({ message, url });
    setCopied(false);

    if (hiddenRedirectLinkRef.current) {
      hiddenRedirectLinkRef.current.href = url;
      hiddenRedirectLinkRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="consultation"
      className="pt-14 sm:pt-20 border-t border-white/10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-4">
            احجز استشارة مجانية لمشروعك
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#B2B2C5] mb-6">
            ناقش فكرة موقعك أو تطبيقك مع فريق Code Force مجاناً لنحدد معاً
            الهوية المناسبة، التقنيات الأنسب، وخطة التنفيذ الكاملة.
          </p>

          <div className="border-t border-white/10 pt-5 space-y-3 text-sm">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[#A3A3B8]">الجلسة الاستشارية</span>
              <span className="font-semibold text-white">مجانية بالكامل</span>
            </div>
            <div className="border-t border-white/8 pt-3 flex items-baseline justify-between gap-4">
              <span className="text-[#A3A3B8]">مخرجات الجلسة</span>
              <span className="font-semibold text-[#C4B5FD]">
                خطة تقنية وتسعير واضح
              </span>
            </div>
            <div className="border-t border-white/8 pt-3 flex items-baseline justify-between gap-4">
              <span className="text-[#A3A3B8]">التواصل المباشر</span>
              <span dir="ltr" className="font-medium text-white tabular-nums">
                01060542834
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#0C0D13] border border-white/10 rounded-2xl p-6 sm:p-8">
          <a
            ref={hiddenRedirectLinkRef}
            href={buildCompanyWhatsAppUrl('مرحباً Code Force')}
            target="_blank"
            rel="noopener noreferrer"
            className="sr-only"
            aria-hidden="true"
            tabIndex={-1}
          >
            فتح واتساب
          </a>

          {submittedPayload ? (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#A78BFA] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    تم تجهيز طلب الاستشارة المجانية
                  </h3>
                  <p className="text-sm text-[#A3A3B8] mt-1 leading-relaxed">
                    تم توجيهك إلى واتساب بالرسالة المجهّزة. في حال لم تفتح نافذة
                    واتساب تلقائياً، اضغط الزر أدناه.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <span className="text-xs font-medium text-[#A3A3B8]">
                    نص الرسالة المجهّزة
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4B5FD] hover:text-white transition-colors duration-150 py-1 px-2 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>نسخ الرسالة</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#E4E4EC] bg-[#07080C] border border-white/10 rounded-xl p-4">
                  {submittedPayload.message}
                </pre>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={submittedPayload.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.99] text-white font-semibold text-base transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>فتح واتساب الآن</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-[#E4E4EC] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B3DFF]"
                >
                  <ArrowLeft className="w-4 h-4 rotate-180" aria-hidden="true" />
                  <span>تعديل البيانات</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="clientName"
                    className="block text-sm font-medium text-[#E4E4EC] mb-2"
                  >
                    الاسم
                  </label>
                  <input
                    ref={nameInputRef}
                    id="clientName"
                    name="clientName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.clientName}
                    onChange={(e) =>
                      handleFieldChange('clientName', e.target.value)
                    }
                    placeholder="مثال: أحمد محمد"
                    aria-invalid={Boolean(errors.clientName)}
                    aria-describedby={
                      errors.clientName ? 'clientName-error' : undefined
                    }
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#07080C] text-white placeholder-[#68687E] text-sm border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
                      errors.clientName
                        ? 'border-red-400/80 focus:border-red-400'
                        : 'border-white/12 focus:border-[#8B3DFF]'
                    }`}
                  />
                  {errors.clientName && (
                    <p
                      id="clientName-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.clientName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brandName"
                    className="block text-sm font-medium text-[#E4E4EC] mb-2"
                  >
                    اسم البراند أو المشروع
                  </label>
                  <input
                    ref={brandInputRef}
                    id="brandName"
                    name="brandName"
                    type="text"
                    required
                    value={values.brandName}
                    onChange={(e) =>
                      handleFieldChange('brandName', e.target.value)
                    }
                    placeholder="مثال: Lumina Candles"
                    aria-invalid={Boolean(errors.brandName)}
                    aria-describedby={
                      errors.brandName ? 'brandName-error' : undefined
                    }
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#07080C] text-white placeholder-[#68687E] text-sm border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
                      errors.brandName
                        ? 'border-red-400/80 focus:border-red-400'
                        : 'border-white/12 focus:border-[#8B3DFF]'
                    }`}
                  />
                  {errors.brandName && (
                    <p
                      id="brandName-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.brandName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="whatsappNumber"
                    className="block text-sm font-medium text-[#E4E4EC] mb-2"
                  >
                    رقم الواتساب
                  </label>
                  <input
                    ref={phoneInputRef}
                    id="whatsappNumber"
                    name="whatsappNumber"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    required
                    value={values.whatsappNumber}
                    onChange={(e) =>
                      handleFieldChange(
                        'whatsappNumber',
                        sanitizePhoneDigits(e.target.value)
                      )
                    }
                    placeholder="01012345678"
                    aria-invalid={Boolean(errors.whatsappNumber)}
                    aria-describedby={
                      errors.whatsappNumber
                        ? 'whatsappNumber-error'
                        : undefined
                    }
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#07080C] text-white text-left tabular-nums placeholder-[#68687E] text-sm border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
                      errors.whatsappNumber
                        ? 'border-red-400/80 focus:border-red-400'
                        : 'border-white/12 focus:border-[#8B3DFF]'
                    }`}
                  />
                  {errors.whatsappNumber && (
                    <p
                      id="whatsappNumber-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.whatsappNumber}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="block text-sm font-medium text-[#E4E4EC] mb-2"
                  >
                    الخدمة المطلوبة
                  </label>
                  <div className="relative">
                    <select
                      ref={serviceSelectRef}
                      id="serviceType"
                      name="serviceType"
                      required
                      value={values.serviceType}
                      onChange={(e) =>
                        handleFieldChange('serviceType', e.target.value)
                      }
                      aria-invalid={Boolean(errors.serviceType)}
                      aria-describedby={
                        errors.serviceType ? 'serviceType-error' : undefined
                      }
                      className={`w-full min-h-[46px] appearance-none pl-10 pr-4 py-2.5 rounded-xl bg-[#07080C] text-sm border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
                        values.serviceType ? 'text-white' : 'text-[#68687E]'
                      } ${
                        errors.serviceType
                          ? 'border-red-400/80 focus:border-red-400'
                          : 'border-white/12 focus:border-[#8B3DFF]'
                      }`}
                    >
                      <option value="" disabled className="text-[#68687E]">
                        اختر نوع الخدمة
                      </option>
                      {SERVICE_TYPES.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-[#0C0D13] text-white"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none w-4 h-4 text-[#A3A3B8] absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.serviceType && (
                    <p
                      id="serviceType-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.serviceType}</span>
                    </p>
                  )}
                </div>
              </div>

              {values.serviceType === OTHER_SERVICE_TYPE && (
                <div>
                  <label
                    htmlFor="customServiceType"
                    className="block text-sm font-medium text-[#E4E4EC] mb-2"
                  >
                    وضح نوع المشروع
                  </label>
                  <input
                    ref={customServiceInputRef}
                    id="customServiceType"
                    name="customServiceType"
                    type="text"
                    required
                    value={values.customServiceType}
                    onChange={(e) =>
                      handleFieldChange('customServiceType', e.target.value)
                    }
                    placeholder="مثال: لوحة تحكم أو نظام حجوزات خاص"
                    aria-invalid={Boolean(errors.customServiceType)}
                    aria-describedby={
                      errors.customServiceType
                        ? 'customServiceType-error'
                        : undefined
                    }
                    className={`w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#07080C] text-white placeholder-[#68687E] text-sm border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
                      errors.customServiceType
                        ? 'border-red-400/80 focus:border-red-400'
                        : 'border-white/12 focus:border-[#8B3DFF]'
                    }`}
                  />
                  {errors.customServiceType && (
                    <p
                      id="customServiceType-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle
                        className="w-3.5 h-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.customServiceType}</span>
                    </p>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="projectNotes"
                  className="block text-sm font-medium text-[#E4E4EC] mb-2"
                >
                  تفاصيل مختصرة عن الفكرة (اختياري)
                </label>
                <textarea
                  id="projectNotes"
                  name="projectNotes"
                  rows={3}
                  value={values.projectNotes}
                  onChange={(e) =>
                    handleFieldChange('projectNotes', e.target.value)
                  }
                  placeholder="اكتب نبذة سريعة عن البراند أو الموعد المناسب للتواصل..."
                  className="w-full px-4 py-3 rounded-xl bg-[#07080C] text-white placeholder-[#68687E] text-sm border border-white/12 focus:border-[#8B3DFF] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 resize-none"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-[0.99] text-white font-semibold text-base transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0D13]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>احجز استشارة مجانية عبر واتساب</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
