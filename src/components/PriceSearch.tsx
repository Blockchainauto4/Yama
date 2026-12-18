import React, { useState, useMemo } from "react";
import {
  AppMode,
  Product,
  CategoryType,
  StoreUnit,
  UserProfile,
  JobVacancy,
} from "../types";
import {
  Search,
  QrCode,
  SlidersHorizontal,
  ShoppingBag,
  Info,
  Lock,
  ExternalLink,
  MapPin,
  Sparkles,
  Monitor,
  Settings2,
  LogOut,
  UserCheck,
  Flame,
} from "lucide-react";
import { ProductDetailCard } from "./ProductDetailCard";
import { JobSlotsSlider } from "./JobSlotsSlider";
import { AffiliateProductShowcase } from "./AffiliateProductShowcase";

interface PriceSearchProps {
  products: Product[];
  stores: StoreUnit[];
  selectedStore: StoreUnit;
  setSelectedStore: (store: StoreUnit) => void;
  setMode: (mode: AppMode) => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onReportPrice: (product: Product) => void;
  onOpenScanner: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenRadar?: () => void;
  vacancies?: JobVacancy[];
  onOpenVideoPopup?: () => void;
}

export const PriceSearch: React.FC<PriceSearchProps> = ({
  products,
  stores,
  selectedStore,
  setSelectedStore,
  setMode,
  currentUser,
  onOpenAuth,
  onLogout,
  onAddToCart,
  onReportPrice,
  onOpenScanner,
  searchQuery,
  setSearchQuery,
  onOpenRadar,
  vacancies = [],
  onOpenVideoPopup,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | "tudo">("tudo");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories: { id: CategoryType | "tudo"; label: string }[] = [
    { id: "tudo", label: "Todos" },
    { id: "café da manhã", label: "Café da Manhã" },
    { id: "mercearia", label: "Mercearia" },
    { id: "açougue", label: "Açougue" },
    { id: "hortifruti", label: "Hortifruti" },
    { id: "laticínios", label: "Laticínios" },
    { id: "padaria", label: "Padaria" },
    { id: "bebidas", label: "Bebidas" },
    { id: "congelados", label: "Congelados" },
    { id: "limpeza", label: "Limpeza" },
    { id: "higiene", label: "Higiene" },
    { id: "bazar", label: "Bazar & Tech" },
    { id: "churrasco", label: "Churrasco" },
    { id: "utensílios domésticos", label: "Utensílios" },
  ];

  const isBreakfastItem = (p: Product) =>
    p.category === "café da manhã" ||
    p.aisle.toLowerCase().includes("matinais") ||
    p.aisle.toLowerCase().includes("café") ||
    p.name.toLowerCase().includes("café") ||
    p.name.toLowerCase().includes("pão") ||
    p.name.toLowerCase().includes("toddy") ||
    p.name.toLowerCase().includes("leite") ||
    p.name.toLowerCase().includes("iogurte") ||
    p.name.toLowerCase().includes("margarina") ||
    p.name.toLowerCase().includes("manteiga") ||
    p.name.toLowerCase().includes("requeijão") ||
    p.name.toLowerCase().includes("torrada") ||
    p.name.toLowerCase().includes("bisnaga") ||
    p.name.toLowerCase().includes("sucrilhos") ||
    p.name.toLowerCase().includes("geleia");

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.barcode.includes(searchQuery) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "tudo"
          ? true
          : selectedCategory === "café da manhã"
          ? isBreakfastItem(p)
          : p.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* 1. Vitrine Principal no Topo: Power Bank Solar Shopee */}
      <AffiliateProductShowcase onOpenPopup={onOpenVideoPopup} />

      {/* 2. Busca de Preços e Ferramentas do Supermercado Logo Abaixo */}
      <section
        aria-label="Busca de preços e seleção de unidade"
        className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
      >
        {/* Barra de Unidade, Conta e Ferramentas Secundárias */}
        <div className="bg-slate-50/80 border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-red-600 shrink-0" />
            <label htmlFor="store-unit-select" className="text-slate-500 font-medium hidden sm:inline">
              Unidade:
            </label>
            <select
              id="store-unit-select"
              value={selectedStore.id}
              onChange={(e) => {
                const found = stores.find((s) => s.id === e.target.value);
                if (found) setSelectedStore(found);
              }}
              className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 font-semibold text-slate-800 focus:outline-none focus:border-slate-400 cursor-pointer max-w-[230px] sm:max-w-xs truncate"
            >
              {stores.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.neighborhood.split("/")[0].trim()})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMode("ia_assistente")}
              className="px-2.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 font-medium inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Assistente</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("totem")}
              className="px-2.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 font-medium inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <Monitor className="w-3.5 h-3.5 text-slate-500" />
              <span>Totem</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("gestor")}
              className="px-2.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 font-medium inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <Settings2 className="w-3.5 h-3.5 text-slate-500" />
              <span>Gestor</span>
            </button>

            <span className="h-4 w-px bg-slate-200 hidden sm:inline-block mx-1" aria-hidden="true" />

            {currentUser ? (
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-xl font-semibold">
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span className="max-w-[110px] truncate">{currentUser.name}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sair da conta"
                  aria-label="Sair da conta"
                  className="text-emerald-700 hover:text-red-600 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-orange-400" />
                <span>Clube 50% OFF</span>
              </button>
            )}
          </div>
        </div>

        {/* Bloco Principal de Busca */}
        <div className="p-6 sm:p-10 text-center">
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Frete grátis & melhores preços · Compre online e receba
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
                Consulte ofertas em {selectedStore.name}
              </h2>
              <p className="text-sm text-slate-500 max-w-lg mx-auto">
                Pesquise por produto, marca ou código de barras para comparar preços do dia e montar sua cesta com entrega rápida.
              </p>
            </div>

            {/* Search Inputs & Camera Scanner */}
            <div className="flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl bg-slate-50 border border-slate-200 focus-within:border-slate-400 focus-within:bg-white transition">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (selectedProduct) setSelectedProduct(null);
                  }}
                  placeholder="Busque por produto ou código de barras..."
                  className="w-full pl-11 pr-16 py-3 bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none text-sm sm:text-base font-medium min-h-[44px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] bg-slate-200/80 hover:bg-slate-300 text-slate-700 px-2.5 py-1 rounded-lg font-semibold transition cursor-pointer"
                  >
                    Limpar
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={onOpenScanner}
                className="px-6 py-3 min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Ler Código</span>
              </button>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600">
              <span className="text-slate-400 font-semibold mr-1">Sugestões:</span>
              {[
                { label: "Power Bank Solar", code: "7899887709610" },
                { label: "Café Pilão 500g", code: "7896006710116" },
                { label: "Pão Francês kg", code: "7896006750099" },
                { label: "Leite Itambé 1L", code: "7891025100010" },
                { label: "Arroz Camil 5kg", code: "7891000100103" },
              ].map((chip) => (
                <button
                  key={chip.code}
                  type="button"
                  onClick={() => {
                    setSearchQuery(chip.code);
                    const found = products.find((p) => p.barcode === chip.code);
                    if (found) setSelectedProduct(found);
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg font-medium transition cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Categorias & Grade de Produtos */}
      <section aria-label="Catálogo de ofertas" className="space-y-5">
        {/* Categories Filter Menu Bar */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
            <span className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500" />
              Categorias
            </span>
            {selectedCategory !== "tudo" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("tudo")}
                className="text-orange-600 hover:underline font-bold cursor-pointer"
              >
                Ver todas
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const itemCount =
                cat.id === "tudo"
                  ? products.length
                  : cat.id === "café da manhã"
                  ? products.filter(isBreakfastItem).length
                  : products.filter((p) => p.category === cat.id).length;

              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition border cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isActive ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    ({itemCount})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Product Detail Card or List View */}
        {selectedProduct ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-orange-600" /> Detalhes do produto
              </h3>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="text-xs text-orange-600 hover:underline font-bold cursor-pointer"
              >
                Voltar para o catálogo
              </button>
            </div>
            <ProductDetailCard
              product={selectedProduct}
              selectedStore={selectedStore}
              currentUser={currentUser}
              onOpenAuth={onOpenAuth}
              onAddToCart={onAddToCart}
              onReportPrice={onReportPrice}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Mostrando <strong className="text-slate-900 font-mono tabular-nums">{filteredProducts.length}</strong>{" "}
                itens em <strong className="text-slate-900">{selectedStore.name}</strong>
              </span>
              {currentUser ? (
                <span className="text-emerald-700 font-semibold">
                  Preços do Clube liberados (50% OFF ativo)
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="text-slate-900 hover:text-orange-600 font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-orange-600" />
                  <span>Liberar preços de mercado no Clube 50% OFF</span>
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500 space-y-3">
                <Search className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-800">Nenhum produto encontrado</h3>
                <p className="text-xs max-w-sm mx-auto text-slate-500">
                  Não encontramos itens para "{searchQuery}". Tente buscar por "Power Bank", "Café", "Arroz" ou pelo código de barras.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("tudo");
                  }}
                  className="inline-block px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProducts.map((p) => {
                  const isAffiliate = Boolean(p.affiliateUrl);
                  const showPrice = Boolean(currentUser) || isAffiliate;

                  return (
                    <article
                      key={p.id}
                      onClick={() => {
                        if (!showPrice) {
                          onOpenAuth();
                        } else {
                          setSelectedProduct(p);
                        }
                      }}
                      className={`bg-white border rounded-2xl p-5 transition-colors cursor-pointer group flex flex-col justify-between ${
                        isAffiliate
                          ? "border-orange-300 hover:border-orange-500"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      <div>
                        {/* Clean Metadata Line (no stacked pills) */}
                        <div className="flex items-center justify-between gap-2 mb-3 text-[11px]">
                          <span className="font-semibold text-slate-500 uppercase tracking-wider truncate">
                            {p.brand} · {p.unitMeasure}
                          </span>
                          {p.inPromotion && (
                            <span
                              className={`font-bold inline-flex items-center gap-1 shrink-0 ${
                                isAffiliate ? "text-orange-600" : "text-red-600"
                              }`}
                            >
                              <Flame className="w-3 h-3 fill-current" />
                              {p.promotionBadge || "OFERTA"}
                            </span>
                          )}
                        </div>

                        {/* Image & Title */}
                        <div className="space-y-3.5 mb-4">
                          <div className="aspect-[4/3] w-full flex items-center justify-center bg-slate-50 rounded-xl p-4 border border-slate-100">
                            <img
                              src={p.imageUrl}
                              alt={p.name}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                              loading="lazy"
                            />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-slate-900 group-hover:text-orange-600 transition-colors line-clamp-2 leading-snug">
                              {p.name}
                            </h4>
                            <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-1">
                              EAN {p.barcode}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Pricing Footer */}
                      <div className="pt-3.5 border-t border-slate-100 flex items-end justify-between gap-3">
                        {showPrice ? (
                          <div>
                            <div className="text-[11px] text-slate-400 line-through font-mono tabular-nums">
                              R$ {p.price.toFixed(2).replace(".", ",")}
                            </div>
                            <div className="text-xl font-extrabold text-slate-900 tracking-tight font-mono tabular-nums">
                              R$ {p.yammaPrice.toFixed(2).replace(".", ",")}
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenAuth();
                            }}
                            className="flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3.5 py-2.5 min-h-[44px] rounded-xl transition w-full cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5 text-orange-600" />
                            <span>Liberar Preço</span>
                          </button>
                        )}

                        {isAffiliate && p.affiliateUrl ? (
                          <a
                            href={p.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-4 py-2.5 min-h-[44px] bg-orange-600 hover:bg-orange-500 text-white rounded-xl transition inline-flex items-center gap-1.5 text-xs font-bold whitespace-nowrap shrink-0"
                            title="Comprar na Shopee"
                          >
                            <span>Shopee</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          currentUser && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onAddToCart(p, 1);
                              }}
                              className="min-w-[44px] min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white rounded-xl transition inline-flex items-center justify-center shrink-0 cursor-pointer"
                              title="Adicionar ao carrinho"
                              aria-label={`Adicionar ${p.name} ao carrinho`}
                            >
                              <ShoppingBag className="w-4 h-4" />
                            </button>
                          )
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. Radar de Vagas Resumido (Movido para baixo do catálogo para preservar o fluxo principal) */}
      {vacancies && vacancies.length > 0 && (
        <JobSlotsSlider
          vacancies={vacancies}
          onOpenRadar={onOpenRadar}
          onOpenGroup={onOpenAuth}
        />
      )}
    </div>
  );
};
