import React, { useState } from "react";
import { ShoppingBag, ExternalLink, Menu, X } from "lucide-react";
import { AppMode, StoreUnit, UserProfile } from "../types";
import { SHOPEE_AFFILIATE_URL } from "../data/affiliateProduct";

interface HeaderProps {
  currentMode: AppMode;
  setMode: (mode: AppMode) => void;
  selectedStore: StoreUnit;
  setSelectedStore: (store: StoreUnit) => void;
  stores: StoreUnit[];
  cartCount: number;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: AppMode; label: string }[] = [
  { id: "consulta", label: "Ofertas" },
  { id: "encarte", label: "Encarte" },
  { id: "carrinho", label: "Carrinho" },
  { id: "rastreio", label: "Rastreio" },
  { id: "radar_vagas", label: "Vagas" },
];

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  setMode,
  cartCount,
  currentUser,
  onOpenAuth,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (mode: AppMode) => {
    setMode(mode);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md text-slate-900 sticky top-0 z-40 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick("consulta")}
          className="text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 rounded"
        >
          Yama<span className="text-orange-600">.</span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? "text-slate-950 font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <span>
                  {item.label}
                  {item.id === "carrinho" && cartCount > 0 ? ` (${cartCount})` : ""}
                </span>
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-orange-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action (+ Compact Mobile Controls) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick("carrinho")}
            aria-label="Abrir carrinho"
            className="md:hidden relative p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-orange-600 text-white text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-mono tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href={SHOPEE_AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition cursor-pointer shadow-xs"
          >
            <span>Power Bank Shopee</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            className="md:hidden p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = currentMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                  {item.id === "carrinho" && cartCount > 0 ? ` (${cartCount})` : ""}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="px-3 py-2.5 rounded-xl text-xs font-semibold text-left bg-slate-50 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              {currentUser ? currentUser.name : "Clube 50% OFF"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
