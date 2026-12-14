import React, { useState } from 'react';
import { Award, Calendar, GraduationCap, ImagePlus, MapPin, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { Reveal, SectionHeader } from '../ui/Reveal';

export const Education: React.FC = () => {
  const { education, certifications } = portfolioConfig;
  const [uploadedCerts, setUploadedCerts] = useState<Record<string, string>>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleCertUpload = (certId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUploadedCerts((prev) => ({ ...prev, [certId]: objectUrl }));
  };

  return (
    <section id="education" className="relative z-20 py-20 sm:py-28">
      <div className="gold-divider mx-auto mb-20 max-w-5xl opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Academic & Credentials"
          title="Education & Certifications"
          subtitle="Formal computer science engineering foundations paired with continuous learning in applied AI and modern software systems."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <Reveal className="lg:col-span-6">
            <div className="luxury-glass luxury-glass-hover flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10">
                    <GraduationCap className="h-6 w-6 text-[#38BDF8]" />
                  </div>
                  <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1 font-mono text-[11px] tracking-[0.16em] text-[#E0F2FE] uppercase">
                    {education.period}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                  {education.degree}
                </h3>
                <p className="mt-2 text-base font-medium text-gold-gradient">
                  {education.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-[#E0F2FE]">
                  {education.graduated}
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{education.location}</span>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {education.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A1A1AA]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#38BDF8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Certification Cards */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {certifications.map((cert, idx) => {
              const imgSrc = uploadedCerts[cert.id] || cert.certificateImageUrl;
              return (
                <Reveal key={cert.id} delay={0.1 * (idx + 1)} className="h-full">
                  <div className="luxury-glass luxury-glass-hover flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
                    <div>
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10">
                          <Award className="h-6 w-6 text-[#38BDF8]" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3.5 py-1 font-mono text-[11px] text-[#E0F2FE]">
                          <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-gold-gradient">
                        {cert.issuer}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {cert.description}
                      </p>
                    </div>

                    {/* Certificate Image Preview / Upload Option */}
                    <div className="mt-6 border-t border-white/10 pt-5">
                      {imgSrc ? (
                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => setPreviewUrl(imgSrc)}
                            className="group relative block w-full overflow-hidden rounded-2xl border border-[#38BDF8]/30"
                          >
                            <img
                              src={imgSrc}
                              alt={`${cert.title} certificate`}
                              loading="lazy"
                              className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                            />
                            <span className="absolute right-3 bottom-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-medium tracking-wider text-[#E0F2FE] uppercase backdrop-blur-md">
                              Click to enlarge
                            </span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-[#38BDF8]/30 bg-[#0A0A0A]/80 p-4 sm:flex-row sm:items-center">
                          <div className="text-xs text-[#A1A1AA]">
                            <p className="font-medium text-[#E0F2FE]">Certificate Image Slot</p>
                            <p className="mt-0.5">
                              Preview an image now or set <code className="text-[#38BDF8]">certificateImageUrl</code> in config.
                            </p>
                          </div>
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-xs font-semibold text-[#E0F2FE] transition-colors hover:bg-[#38BDF8]/20">
                            <ImagePlus className="h-3.5 w-3.5 text-[#38BDF8]" />
                            <span>Preview Image</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleCertUpload(cert.id, e)}
                              className="sr-only"
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Preview */}
      {previewUrl && (
        <div
          onClick={() => setPreviewUrl(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Certificate Preview"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-[#38BDF8]/40 bg-[#0A0A0A] p-2"
          >
            <button
              type="button"
              onClick={() => setPreviewUrl(null)}
              aria-label="Close certificate preview"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white hover:text-[#38BDF8]"
            >
              <X className="h-4 w-4" />
            </button>
            <img src={previewUrl} alt="Certificate" className="max-h-[85vh] w-auto rounded-xl object-contain" />
          </div>
        </div>
      )}
    </section>
  );
};
