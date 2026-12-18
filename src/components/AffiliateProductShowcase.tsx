import React, { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Sun,
  Zap,
  Compass,
  Flashlight,
  ShoppingBag,
  Maximize2,
  X,
  Pause,
  Play,
  Share2,
  Check,
  Copy,
} from "lucide-react";
import {
  AFFILIATE_PRODUCT_GALLERY,
  AFFILIATE_PRODUCT_SPECS,
  AFFILIATE_POWERBANK_PRODUCT,
  SHOPEE_AFFILIATE_URL,
} from "../data/affiliateProduct";
import { safeCopyText } from "../utils/clipboard";

interface AffiliateProductShowcaseProps {
  onOpenPopup?: () => void;
}

const COLOR_VARIANTS = [
  { id: "padrao", label: "Preto & Laranja (Digital)", slideIdx: 0, dot: "bg-orange-500" },
  { id: "laranja", label: "Laranja Tático", slideIdx: 3, dot: "bg-amber-500" },
  { id: "azul", label: "Azul Adventure", slideIdx: 4, dot: "bg-sky-500" },
  { id: "preto", label: "Preto Fosco", slideIdx: 5, dot: "bg-slate-800" },
];

export const AffiliateProductShowcase: React.FC<AffiliateProductShowcaseProps> = ({
  onOpenPopup,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState("padrao");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const progressRef = useRef(0);
  const [progressPercent, setProgressPercent] = useState(0);

  const SLIDE_DURATION_MS = 4500;
  const activeSlide = AFFILIATE_PRODUCT_GALLERY[currentIndex];

  useEffect(() => {
    if (!isPlaying || isHovered || isLightboxOpen) return;

    const intervalTime = 50;
    const step = (intervalTime / SLIDE_DURATION_MS) * 100;

    const interval = setInterval(() => {
      progressRef.current += step;
      if (progressRef.current >= 100) {
        progressRef.current = 0;
        setCurrentIndex((prev) => (prev + 1) % AFFILIATE_PRODUCT_GALLERY.length);
      }
      setProgressPercent(progressRef.current);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isPlaying, isHovered, isLightboxOpen]);

  const handleSelectSlide = (idx: number) => {
    progressRef.current = 0;
    setProgressPercent(0);
    setCurrentIndex(idx);
  };

  const handlePrev = () => {
    handleSelectSlide(
      (currentIndex - 1 + AFFILIATE_PRODUCT_GALLERY.length) %
        AFFILIATE_PRODUCT_GALLERY.length
    );
  };

  const handleNext = () => {
    handleSelectSlide((currentIndex + 1) % AFFILIATE_PRODUCT_GALLERY.length);
  };

  const handleSelectVariant = (variantId: string, slideIdx: number) => {
    setSelectedVariant(variantId);
    handleSelectSlide(slideIdx);
  };

  const handleCopyAffiliate = async () => {
    await safeCopyText(SHOPEE_AFFILIATE_URL);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleShareWhatsApp = () => {
    const text = `Olha esse achadinho que está salvando meu celular: Power Bank Solar 20.000mAh com Lanterna LED Dupla e Bússola por menos da metade do preço na Shopee! Garanta aqui: ${SHOPEE_AFFILIATE_URL}`;
    window.open(
      `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const discountPct = Math.round(
    ((AFFILIATE_POWERBANK_PRODUCT.price - AFFILIATE_POWERBANK_PRODUCT.yammaPrice) /
      AFFILIATE_POWERBANK_PRODUCT.price) *
      100
  );

  return (
    <section
      className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm text-slate-900"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Oferta em Destaque Shopee: Power Bank Solar"
    >
      {/* Top quiet header row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
            <span className="font-bold text-orange-600">Parceiro Oficial Shopee</span>
            <span aria-hidden="true">·</span>
            <span>Kapbom KA-9610</span>
            <span aria-hidden="true">·</span>
            <span>Envio para todo o Brasil</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 text-balance">
            Power Bank Solar 20.000mAh com Lanterna LED Dupla e Bússola
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-slate-600" />
                <span>Pausar galeria</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-orange-600 fill-current" />
                <span>Reproduzir galeria</span>
              </>
            )}
          </button>
          <span className="text-xs font-mono tabular-nums text-slate-500 bg-slate-100 px-2.5 py-1.5 rounded-lg border border-slate-200">
            {currentIndex + 1} / {AFFILIATE_PRODUCT_GALLERY.length}
          </span>
        </div>
      </div>

      {/* 2-Column Split: Sticky Gallery Left + Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-stretch">
        {/* Left Column: Main Image + 10 Thumbnails */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="relative aspect-square w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 group">
            {/* Progress top bar */}
            <div className="absolute top-0 inset-x-0 h-1 bg-slate-200/70 z-30">
              <div
                className="h-full bg-orange-600 transition-all duration-75"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <img
              src={activeSlide.src}
              alt={activeSlide.title}
              referrerPolicy="no-referrer"
              onClick={() => setIsLightboxOpen(true)}
              className="w-full h-full object-contain p-3 cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {/* Measured bottom contrast scrim */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 pt-10 text-white z-20 pointer-events-none">
              <p className="text-[11px] font-semibold text-orange-300">
                {activeSlide.tag} · {activeSlide.highlight}
              </p>
              <p className="text-sm font-bold leading-snug line-clamp-1">
                {activeSlide.title}
              </p>
            </div>

            {/* Gallery Controls */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 border border-slate-200 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próxima foto"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 border border-slate-200 shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Ampliar foto do produto"
              className="absolute top-3 right-3 z-30 px-2.5 py-1.5 rounded-lg bg-white/90 hover:bg-white text-slate-800 border border-slate-200 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Ampliar</span>
            </button>
          </div>

          {/* 10-photo Strip */}
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {AFFILIATE_PRODUCT_GALLERY.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSelectSlide(idx)}
                title={slide.title}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition cursor-pointer bg-slate-50 ${
                  idx === currentIndex
                    ? "border-orange-600 ring-2 ring-orange-200"
                    : "border-slate-200 opacity-75 hover:opacity-100 hover:border-slate-400"
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            {/* Value Proposition & Active Slide Description */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span>Avaliação 4,9/5</span>
                <span aria-hidden="true">·</span>
                <span>+4.200 vendidos</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-700 font-semibold">Estoque em promoção</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {AFFILIATE_POWERBANK_PRODUCT.description}
              </p>
            </div>

            {/* Pricing Row (Tabular Numerals) */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Preço de tabela</span>
                <span className="line-through font-mono tabular-nums">
                  R$ {AFFILIATE_POWERBANK_PRODUCT.price.toFixed(2).replace(".", ",")}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tabular-nums tracking-tight">
                    R$ {AFFILIATE_POWERBANK_PRODUCT.yammaPrice.toFixed(2).replace(".", ",")}
                  </span>
                  <span className="text-xs font-bold text-orange-600">
                    à vista na Shopee
                  </span>
                </div>
                <span className="text-xs font-bold text-emerald-700 font-mono tabular-nums">
                  Economia de {discountPct}%
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Frete grátis com cupom Shopee · Parcele sem juros direto no app oficial
              </p>
            </div>

            {/* Color Variants */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">
                Escolha o modelo para visualizar:
              </span>
              <div className="grid grid-cols-2 gap-2">
                {COLOR_VARIANTS.map((variant) => (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => handleSelectVariant(variant.id, variant.slideIdx)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center gap-2 transition cursor-pointer text-left ${
                      selectedVariant === variant.id
                        ? "border-orange-600 bg-orange-50/70 text-slate-900"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full shrink-0 ${variant.dot}`} />
                    <span className="truncate">{variant.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Key Technical Highlights */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-2 border-t border-slate-100 text-xs">
              <div className="flex items-start gap-2">
                <Sun className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Painel Solar</span>
                  <span className="text-slate-500">Recarga auxiliar ao sol</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">2x USB 5V/3A</span>
                  <span className="text-slate-500">Cabos embutidos + USB-C</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Flashlight className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Lanterna LED Dupla</span>
                  <span className="text-slate-500">Modos Contínuo, SOS, Strobo</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Compass className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Bússola + Mosquetão</span>
                  <span className="text-slate-500">Ideal p/ entregas e viagens</span>
                </div>
              </div>
            </div>

            {/* Compact Specs Table */}
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 text-xs">
              {AFFILIATE_PRODUCT_SPECS.slice(0, 4).map((spec) => (
                <div key={spec.label} className="flex items-center justify-between px-3 py-2">
                  <span className="text-slate-500 font-medium">{spec.label}</span>
                  <span className="font-semibold text-slate-800 text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Primary Affiliate CTA & Utility Actions */}
          <div className="space-y-3 pt-2">
            <a
              href={SHOPEE_AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-2xl bg-orange-600 hover:bg-orange-500 active:scale-[0.99] text-white font-black text-sm sm:text-base shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2.5 transition whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>GARANTIR NA SHOPEE COM DESCONTO</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Link oficial Shopee verificado</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Enviar no WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyAffiliate}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Link copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar link</span>
                    </>
                  )}
                </button>
                {onOpenPopup && (
                  <button
                    type="button"
                    onClick={onOpenPopup}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-orange-600" />
                    <span>Ver Slide</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Fechar visualização"
            className="fixed top-4 right-4 z-50 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-lg w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeSlide.src}
              alt={activeSlide.title}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-auto object-contain rounded-2xl bg-white p-2 shadow-2xl"
            />
            <div className="text-center text-white space-y-2">
              <p className="text-base font-bold">{activeSlide.title}</p>
              <p className="text-xs text-slate-300">{activeSlide.subtitle}</p>
              <a
                href={SHOPEE_AFFILIATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-sm transition"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Comprar na Shopee Agora</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

interface AffiliateInlineBannerProps {
  context?: "cart" | "flyer" | "tracker" | "radar";
}

export const AffiliateInlineBanner: React.FC<AffiliateInlineBannerProps> = ({
  context = "cart",
}) => {
  const copyByContext = {
    cart: {
      title: "Vai sair às compras ou fazer entregas? Não fique sem bateria",
      desc: "Garanta o Power Bank Solar 20.000mAh com Lanterna LED Dupla e cabos embutidos com até 50% de desconto na Shopee.",
      cta: "Ver Oferta na Shopee",
    },
    flyer: {
      title: "Achadinho Oficial da Semana no Bazar Shopee",
      desc: "Power Bank Solar Kapbom com bússola, mosquetão e proteção contra sobrecarga — envio rápido para sua casa.",
      cta: "Comprar na Shopee",
    },
    tracker: {
      title: "Bateria infinita para seu celular durante entregas e deslocamentos",
      desc: "Carregador portátil solar 20.000mAh com 2 saídas USB 5V/3A e lanterna SOS de longo alcance.",
      cta: "Garantir na Shopee",
    },
    radar: {
      title: "Equipamento essencial para quem trabalha na rua ou faz bicos",
      desc: "Power Bank Solar Kapbom KA-9610 com mosquetão de mochila e cabos integrados. Aproveite o preço promocional.",
      cta: "Conferir na Shopee",
    },
  };

  const copy = copyByContext[context];

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <img
          src={AFFILIATE_POWERBANK_PRODUCT.imageUrl}
          alt={AFFILIATE_POWERBANK_PRODUCT.name}
          referrerPolicy="no-referrer"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover bg-white p-1 shrink-0 border border-slate-700"
        />
        <div className="space-y-1 min-w-0">
          <div className="text-[11px] text-orange-400 font-semibold">
            Oferta Parceiro Shopee · Frete Grátis c/ Cupom
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
            {copy.title}
          </h4>
          <p className="text-xs text-slate-300 line-clamp-2">{copy.desc}</p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
        <div className="text-left sm:text-right">
          <span className="text-[11px] text-slate-400 line-through font-mono tabular-nums block">
            R$ {AFFILIATE_POWERBANK_PRODUCT.price.toFixed(2).replace(".", ",")}
          </span>
          <span className="text-lg font-black text-orange-400 font-mono tabular-nums">
            R$ {AFFILIATE_POWERBANK_PRODUCT.yammaPrice.toFixed(2).replace(".", ",")}
          </span>
        </div>

        <a
          href={SHOPEE_AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs flex items-center gap-1.5 transition whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{copy.cta}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
