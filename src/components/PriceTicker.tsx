import React, { useState } from "react";
import { Product, UserProfile } from "../types";
import { Plus, ArrowDownRight, Lock, Pause, Play, ExternalLink } from "lucide-react";

interface PriceTickerProps {
  products: Product[];
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onAddToCart?: (product: Product) => void;
}

export const PriceTicker: React.FC<PriceTickerProps> = ({
  products,
  currentUser,
  onOpenAuth,
  onAddToCart,
}) => {
  const [tickerSpeed, setTickerSpeed] = useState<"slow" | "normal" | "paused">("slow");

  const tickerProducts = products.length > 0 ? [...products, ...products] : [];
  const animationDuration = tickerSpeed === "slow" ? "220s" : "130s";

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-white overflow-hidden relative z-10 select-none">
      <div className="flex items-center h-11">
        {/* Compact Ticker Header */}
        <div className="bg-slate-950 text-slate-200 font-bold text-[11px] uppercase tracking-wider px-3.5 h-full flex items-center gap-2 shrink-0 z-20 border-r border-slate-800">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
          <span className="hidden sm:inline">Cotações do Dia</span>
          <span className="sm:hidden">Ofertas</span>
        </div>

        {/* Speed & Pause Controls (Desktop) */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-950/80 px-2.5 h-full border-r border-slate-800 z-20 text-[11px] shrink-0">
          <button
            type="button"
            onClick={() => setTickerSpeed("slow")}
            className={`px-2 py-1 rounded-md font-semibold transition cursor-pointer ${
              tickerSpeed === "slow"
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Lenta
          </button>
          <button
            type="button"
            onClick={() => setTickerSpeed("normal")}
            className={`px-2 py-1 rounded-md font-semibold transition cursor-pointer ${
              tickerSpeed === "normal"
                ? "bg-slate-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Normal
          </button>
          <button
            type="button"
            onClick={() =>
              setTickerSpeed((prev) => (prev === "paused" ? "slow" : "paused"))
            }
            className={`p-1.5 rounded-md transition cursor-pointer ${
              tickerSpeed === "paused"
                ? "bg-orange-600 text-white"
                : "text-slate-400 hover:text-white"
            }`}
            aria-label={tickerSpeed === "paused" ? "Retomar letreiro" : "Pausar letreiro"}
            title={tickerSpeed === "paused" ? "Retomar" : "Pausar"}
          >
            {tickerSpeed === "paused" ? (
              <Play className="w-3 h-3 fill-current" />
            ) : (
              <Pause className="w-3 h-3 fill-current" />
            )}
          </button>
        </div>

        {/* Marquee Track Container */}
        <div className="overflow-hidden whitespace-nowrap flex-1 relative group">
          <div
            className={`inline-flex items-center gap-4 ${
              tickerSpeed === "paused"
                ? "[animation-play-state:paused]"
                : "animate-ticker group-hover:[animation-play-state:paused]"
            }`}
            style={{ animationDuration }}
          >
            {tickerProducts.map((p, index) => {
              const discountPercent = Math.round(
                ((p.price - p.yammaPrice) / p.price) * 100
              );
              const isAffiliate = Boolean(p.affiliateUrl);
              const showPrice = Boolean(currentUser) || isAffiliate;

              const itemContent = (
                <>
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 object-contain bg-white rounded p-0.5 shrink-0"
                  />

                  <span className="font-semibold text-slate-200 max-w-[160px] truncate">
                    {p.name}
                  </span>

                  {showPrice ? (
                    <div className="flex items-center gap-1.5 border-l border-slate-800 pl-2">
                      <span className="text-[10px] text-slate-400 line-through font-mono tabular-nums">
                        R$ {p.price.toFixed(2).replace(".", ",")}
                      </span>
                      <span className="font-bold text-amber-300 text-xs font-mono tabular-nums">
                        R$ {p.yammaPrice.toFixed(2).replace(".", ",")}
                      </span>
                      {discountPercent > 0 && (
                        <span className="text-emerald-400 text-[10px] font-bold inline-flex items-center font-mono tabular-nums">
                          <ArrowDownRight className="w-3 h-3" />-{discountPercent}%
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-300 text-[11px] font-semibold border-l border-slate-800 pl-2">
                      <Lock className="w-3 h-3" />
                      <span>Liberar preço</span>
                    </span>
                  )}

                  {isAffiliate && p.affiliateUrl ? (
                    <span className="ml-0.5 px-2 py-0.5 bg-orange-600 text-white font-bold text-[10px] rounded inline-flex items-center gap-1 shrink-0">
                      <span>Shopee</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  ) : (
                    onAddToCart && (
                      <span className="ml-0.5 p-1 bg-slate-800 text-slate-200 rounded shrink-0">
                        {currentUser ? <Plus className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                      </span>
                    )
                  )}
                </>
              );

              if (isAffiliate && p.affiliateUrl) {
                return (
                  <a
                    key={`${p.id}-${index}`}
                    href={p.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Abrir oferta oficial na Shopee"
                    className="inline-flex items-center gap-2.5 px-3 py-1 rounded-lg transition text-xs border bg-orange-950/50 hover:bg-orange-900/60 border-orange-500/40"
                  >
                    {itemContent}
                  </a>
                );
              }

              return (
                <button
                  key={`${p.id}-${index}`}
                  type="button"
                  onClick={() => {
                    if (!currentUser) {
                      onOpenAuth();
                    } else if (onAddToCart) {
                      onAddToCart(p);
                    }
                  }}
                  title={
                    currentUser
                      ? `Clique para adicionar ${p.name} ao carrinho`
                      : "Faça login para ver o preço e comprar"
                  }
                  className="inline-flex items-center gap-2.5 px-3 py-1 rounded-lg transition text-xs border bg-slate-950/70 hover:bg-slate-800 border-slate-800 cursor-pointer"
                >
                  {itemContent}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ticker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-ticker {
          display: inline-flex;
          animation-name: ticker;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};
