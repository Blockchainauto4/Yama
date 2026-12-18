import React, { useRef, useState } from "react";
import { JobVacancy } from "../types";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  MapPin,
  Clock,
  Briefcase,
  Copy,
  Check,
  Navigation,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { safeCopyText } from "../utils/clipboard";

interface JobSlotsSliderProps {
  vacancies: JobVacancy[];
  onOpenRadar?: () => void;
  onOpenGroup?: () => void;
}

export const JobSlotsSlider: React.FC<JobSlotsSliderProps> = ({
  vacancies,
  onOpenRadar,
  onOpenGroup,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = 340;
    scrollContainerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleCopyJob = async (job: JobVacancy, e: React.MouseEvent) => {
    e.stopPropagation();
    const textToCopy =
      job.rawWhatsAppText ||
      `${job.title}\n${job.urgencyLevel}\n\nLocal: ${job.address} (${job.landmark})\nPagamento: ${job.pay}\nHorário: ${job.workingHours}\n\nContato: ${job.contactName} (${job.contactRole})\nWhatsApp: ${job.contactPhone}`;

    await safeCopyText(textToCopy);
    setCopiedId(job.id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const getWhatsAppHref = (job: JobVacancy) => {
    const cleanPhone = job.contactPhone.replace(/\D/g, "");
    const formattedPhone = cleanPhone.startsWith("55") ? cleanPhone : `55${cleanPhone}`;
    const text = encodeURIComponent(
      `Olá ${job.contactName}! Vi a vaga de ${job.title} (${job.landmark || job.region}) no Radar Yammá e quero me candidatar agora.`
    );
    return `https://wa.me/${formattedPhone}?text=${text}`;
  };

  return (
    <section className="w-full bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3.5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
            <span className="text-red-600 font-bold uppercase tracking-wider">Radar de Vagas</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{vacancies.length} vagas abertas</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Oportunidades e Diárias na Região</span>
          </h3>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center gap-2">
          {onOpenRadar && (
            <button
              type="button"
              onClick={onOpenRadar}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-2 rounded-xl border border-emerald-200 transition hidden sm:inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Ver Todas</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          )}

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className={`min-w-[40px] min-h-[40px] rounded-xl border transition inline-flex items-center justify-center cursor-pointer ${
                canScrollLeft
                  ? "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200"
                  : "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed opacity-50"
              }`}
              aria-label="Slide anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              className={`min-w-[40px] min-h-[40px] rounded-xl border transition inline-flex items-center justify-center cursor-pointer ${
                canScrollRight
                  ? "bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200"
                  : "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed opacity-50"
              }`}
              aria-label="Próximo slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Slides */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScrollability}
        className="flex items-stretch gap-3.5 overflow-x-auto scroll-smooth pb-1 scrollbar-none snap-x snap-mandatory"
      >
        {vacancies.map((job) => {
          const isUrgent = job.category === "urgente_agora" || job.urgencyLevel.includes("AGORA");
          return (
            <div
              key={job.id}
              className={`snap-start shrink-0 w-[285px] sm:w-[310px] rounded-2xl border transition bg-slate-50/70 hover:bg-white flex flex-col justify-between p-4 ${
                isUrgent
                  ? "border-red-200 hover:border-red-300"
                  : "border-slate-200 hover:border-emerald-300"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span
                    className={`font-bold uppercase tracking-wider ${
                      isUrgent ? "text-red-600" : "text-emerald-700"
                    }`}
                  >
                    {job.quantity}
                  </span>
                  <span className="text-slate-400 font-medium">{job.postedAt}</span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                    {job.title}
                  </h4>
                  <div className="text-xs font-bold text-emerald-700 mt-1 font-mono tabular-nums">
                    {job.pay}
                  </div>
                </div>

                <div className="space-y-1 text-[11px] text-slate-600 pt-1">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span className="font-semibold text-slate-800 line-clamp-1">
                      {job.landmark || job.region}
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span className="line-clamp-1 font-medium">{job.workingHours}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center gap-2">
                <a
                  href={getWhatsAppHref(job)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs min-h-[40px] px-3 rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>Candidatar</span>
                </a>

                <button
                  type="button"
                  onClick={(e) => handleCopyJob(job, e)}
                  className="min-w-[40px] min-h-[40px] bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl transition inline-flex items-center justify-center cursor-pointer"
                  title="Copiar dados da vaga"
                  aria-label="Copiar dados da vaga"
                >
                  {copiedId === job.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    job.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[40px] min-h-[40px] bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl transition inline-flex items-center justify-center"
                  title="Abrir no Google Maps"
                  aria-label="Abrir endereço no Google Maps"
                >
                  <Navigation className="w-3.5 h-3.5 text-slate-500" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Vagas verificadas · Contato direto com o RH</span>
        </div>

        {onOpenGroup && (
          <button
            type="button"
            onClick={onOpenGroup}
            className="text-emerald-700 hover:text-emerald-800 font-bold hover:underline transition inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Entrar no Grupo de Vagas</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        )}
      </div>
    </section>
  );
};
