import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  Sun,
} from "lucide-react";
import {
  AFFILIATE_PRODUCT_GALLERY,
  AFFILIATE_POWERBANK_PRODUCT,
  SHOPEE_AFFILIATE_URL,
} from "../data/affiliateProduct";

interface VideoPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  programUrl?: string;
  delaySeconds?: number;
  onOpenPolicyModal?: () => void;
}

const COOKIE_STORAGE_KEY = "yamma_cookie_consent_v1";

export const VideoPopupModal: React.FC<VideoPopupModalProps> = ({
  isOpen,
  onClose,
  programUrl = SHOPEE_AFFILIATE_URL,
  delaySeconds = 8,
  onOpenPolicyModal,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [redirectCountdown, setRedirectCountdown] = useState<number>(delaySeconds);
  const [isRedirectPaused, setIsRedirectPaused] = useState<boolean>(false);
  const [redirectTriggered, setRedirectTriggered] = useState<boolean>(false);
  const progressRef = useRef<number>(0);
  const [progressPercent, setProgressPercent] = useState<number>(0);

  const SLIDE_INTERVAL_MS = 3500;
  const currentSlide = AFFILIATE_PRODUCT_GALLERY[currentIndex];

  // Verifica se o usuário desativou explicitamente redirecionamento nos cookies
  const isRedirectAllowedByCookies = () => {
    try {
      const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!raw) return true;
      const parsed = JSON.parse(raw);
      return parsed?.categories?.redirect !== false;
    } catch {
      return true;
    }
  };

  // Reset countdown when opened
  useEffect(() => {
    if (isOpen) {
      setRedirectCountdown(delaySeconds);
      setRedirectTriggered(false);
      setIsRedirectPaused(!isRedirectAllowedByCookies());
    }
  }, [isOpen, delaySeconds]);

  // Automatic strategic redirect countdown
  useEffect(() => {
    if (!isOpen || isRedirectPaused || redirectTriggered) return;

    const interval = setInterval(() => {
      setRedirectCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setRedirectTriggered(true);
          try {
            window.open(programUrl, "_blank", "noopener,noreferrer");
          } catch {
            window.location.assign(programUrl);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, isRedirectPaused, redirectTriggered, programUrl]);

  // Auto-slide through the 10 Power Bank images
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const stepMs = 50;
    const stepPercent = (stepMs / SLIDE_INTERVAL_MS) * 100;

    const interval = setInterval(() => {
      progressRef.current += stepPercent;
      if (progressRef.current >= 100) {
        progressRef.current = 0;
        setCurrentIndex((prev) => (prev + 1) % AFFILIATE_PRODUCT_GALLERY.length);
      }
      setProgressPercent(progressRef.current);
    }, stepMs);

    return () => clearInterval(interval);
  }, [isOpen, isPlaying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleNextSlide = () => {
    progressRef.current = 0;
    setProgressPercent(0);
    setCurrentIndex((prev) => (prev + 1) % AFFILIATE_PRODUCT_GALLERY.length);
  };

  const handlePrevSlide = () => {
    progressRef.current = 0;
    setProgressPercent(0);
    setCurrentIndex(
      (prev) => (prev - 1 + AFFILIATE_PRODUCT_GALLERY.length) % AFFILIATE_PRODUCT_GALLERY.length
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Oferta Shopee Power Bank Solar"
    >
      <button
        type="button"
        onClick={onClose}
        className="fixed top-4 right-4 z-50 p-2.5 rounded-full text-white/80 hover:text-white bg-white/15 hover:bg-white/25 transition cursor-pointer"
        title="Fechar oferta"
        aria-label="Fechar oferta"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="relative w-full max-w-[380px] bg-slate-900 border border-slate-700/80 rounded-3xl p-4 sm:p-5 flex flex-col items-center gap-4 shadow-2xl text-white">
        {/* Quiet top metadata */}
        <div className="w-full flex items-center justify-between text-xs text-slate-300">
          <span className="font-bold text-orange-400 flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5" />
            Achadinho Shopee · Kapbom KA-9610
          </span>
          <span className="font-mono tabular-nums text-[11px] text-slate-400">
            {currentIndex + 1}/{AFFILIATE_PRODUCT_GALLERY.length}
          </span>
        </div>

        {/* Square / 4:3 Product Showcase Image */}
        <div className="relative w-full aspect-square bg-white rounded-2xl overflow-hidden border border-slate-700">
          <div className="absolute top-0 inset-x-0 h-1 bg-slate-200 z-40">
            <div
              className="h-full bg-orange-500 transition-all duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <img
            src={currentSlide.src}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain p-2 select-none"
          />

          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3.5 pt-8 text-left z-20">
            <p className="text-orange-300 font-bold text-[11px]">
              {currentSlide.tag} · {currentSlide.highlight}
            </p>
            <p className="text-white text-xs font-bold truncate">
              {currentSlide.title}
            </p>
          </div>

          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label="Foto anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/20 cursor-pointer transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNextSlide}
            aria-label="Próxima foto"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/20 cursor-pointer transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Controls & Price Row */}
        <div className="w-full flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-slate-400 line-through font-mono tabular-nums mr-2">
              R$ {AFFILIATE_POWERBANK_PRODUCT.price.toFixed(2).replace(".", ",")}
            </span>
            <span className="text-2xl font-black text-orange-400 font-mono tabular-nums">
              R$ {AFFILIATE_POWERBANK_PRODUCT.yammaPrice.toFixed(2).replace(".", ",")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition cursor-pointer border border-white/15"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pausar</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-orange-400 fill-current" />
                <span>Play</span>
              </>
            )}
          </button>
        </div>

        {/* Redirect Status & Action Controls */}
        <div className="w-full space-y-2.5">
          <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-slate-300">
                {isRedirectPaused
                  ? "Redirecionamento automático pausado"
                  : redirectTriggered
                  ? "Oferta aberta na Shopee"
                  : "Abrindo oferta oficial na Shopee em:"}
              </span>
              <span className="text-orange-400 font-mono tabular-nums font-bold">
                {redirectTriggered ? "Concluído" : `${redirectCountdown}s`}
              </span>
            </div>

            {!redirectTriggered && !isRedirectPaused && (
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-orange-500 h-full transition-all duration-1000 ease-linear"
                  style={{
                    width: `${((delaySeconds - redirectCountdown) / delaySeconds) * 100}%`,
                  }}
                />
              </div>
            )}

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <button
                type="button"
                onClick={() => setIsRedirectPaused((prev) => !prev)}
                className="hover:text-white underline cursor-pointer"
              >
                {isRedirectPaused ? "Retomar redirecionamento" : "Pausar redirecionamento"}
              </button>
              <a
                href={programUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 font-bold underline"
              >
                Abrir agora
              </a>
            </div>
          </div>

          <a
            href={programUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-2xl font-black text-white bg-orange-600 hover:bg-orange-500 shadow-lg transition flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>COMPRAR NA SHOPEE AGORA</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Link seguro oficial Shopee</span>
            {onOpenPolicyModal && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={onOpenPolicyModal}
                  className="text-slate-300 hover:text-orange-400 underline cursor-pointer"
                >
                  Políticas & Cookies
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
