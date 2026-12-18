import React, { useState } from "react";
import {
  Product,
  StoreUnit,
  UserProfile,
} from "../types";
import {
  ShoppingBag,
  MapPin,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

interface ProductDetailCardProps {
  product: Product;
  selectedStore: StoreUnit;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onReportPrice: (product: Product) => void;
}

export const ProductDetailCard: React.FC<ProductDetailCardProps> = ({
  product,
  selectedStore,
  currentUser,
  onOpenAuth,
  onAddToCart,
  onReportPrice,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);
  const [activeImage, setActiveImage] = useState(product.imageUrl);

  const discountPercent = Math.round(
    ((product.price - product.yammaPrice) / product.price) * 100
  );

  const isAffiliate = Boolean(product.affiliateUrl);
  const showUnlockedPricing = Boolean(currentUser) || isAffiliate;

  const handleAdd = () => {
    if (product.affiliateUrl) {
      window.open(product.affiliateUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    onAddToCart(product, quantity);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 text-slate-800 flex flex-col md:flex-row transition">
      {/* Product Image Section */}
      <div className="relative md:w-2/5 bg-slate-100 p-6 sm:p-8 flex flex-col items-center justify-center min-h-[260px] gap-4">
        <img
          src={activeImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="max-h-60 w-auto object-contain rounded-2xl shadow-inner bg-white p-2"
        />

        {product.galleryImages && product.galleryImages.length > 1 && (
          <div className="grid grid-cols-5 gap-1.5 w-full max-w-[260px]">
            {product.galleryImages.slice(0, 10).map((imgUrl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition cursor-pointer bg-white ${
                  activeImage === imgUrl
                    ? "border-orange-600"
                    : "border-slate-200 opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${product.name} - foto ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {product.inPromotion && (
          <span
            className={`absolute top-4 left-4 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow flex items-center gap-1 uppercase tracking-wider ${
              isAffiliate ? "bg-orange-600" : "bg-red-600"
            }`}
          >
            <Flame className="w-3.5 h-3.5 fill-current" />
            {product.promotionBadge || `${discountPercent}% OFF`}
          </span>
        )}

        <span className="text-slate-500 font-mono text-[11px] bg-white/90 px-2.5 py-1 rounded-lg border border-slate-200">
          SKU: {product.barcode}
        </span>
      </div>

      {/* Product Info Section */}
      <div className="p-6 sm:p-8 md:w-3/5 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs text-slate-500 font-medium">
            <span>
              {product.brand} · {product.category.toUpperCase()}
            </span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {product.stockQuantity} disponíveis
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight">
            {product.name}
          </h2>

          <p className="text-sm text-slate-500 mt-2 leading-relaxed">{product.description}</p>

          {/* Corridor / Affiliate Location */}
          <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl">
            <MapPin className="w-4 h-4 text-orange-600" />
            <span>{isAffiliate ? product.aisle : `Localização na loja: ${product.aisle} (${selectedStore.name})`}</span>
          </div>
        </div>

        {/* Pricing Box */}
        {showUnlockedPricing ? (
          <div className="space-y-4">
            <div className="flex items-end gap-3 flex-wrap">
              <span className="text-2xl font-bold text-slate-400 pb-2">R$</span>
              <span className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tighter font-mono tabular-nums">
                {product.yammaPrice.toFixed(2).replace(".", ",")}
              </span>
              <div className="mb-2 bg-orange-50 p-2.5 rounded-xl border border-orange-200">
                <p className="text-orange-700 text-xs font-bold uppercase">
                  {isAffiliate ? "Oferta Shopee" : "Oferta Yammá"}
                </p>
                <p className="text-slate-500 text-xs line-through decoration-slate-400 font-semibold font-mono tabular-nums">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100">
                <p className="text-emerald-700 text-xs font-bold uppercase mb-0.5">Economia Total</p>
                <p className="text-base font-bold text-emerald-900 font-mono tabular-nums">
                  R$ {(product.price - product.yammaPrice).toFixed(2).replace(".", ",")} ({discountPercent}% OFF)
                </p>
              </div>
              <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-100">
                <p className="text-amber-700 text-xs font-bold uppercase mb-0.5">Condição</p>
                <p className="text-base font-bold text-amber-900">{product.unitPriceRatio}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 border-2 border-dashed border-emerald-300 rounded-3xl p-6 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-extrabold text-emerald-950">
                Preço Exclusivo para Membros do Clube
              </h4>
              <p className="text-xs text-emerald-800 font-medium max-w-sm mx-auto mt-1">
                Faça seu <strong>Cadastro de Membro</strong> em segundos para visualizar todos os preços, garantir <strong>50% de desconto</strong> e frete grátis no delivery de bike.
              </p>
            </div>
            <button
              onClick={onOpenAuth}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-extrabold text-xs rounded-2xl transition shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>Fazer Cadastro de Membro & Liberar Preços</span>
            </button>
          </div>
        )}

        {/* Action Controls */}
        {product.affiliateUrl ? (
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition shadow-lg bg-orange-600 hover:bg-orange-500 text-white cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>COMPRAR NA SHOPEE AGORA</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            {product.affiliateNote && (
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{product.affiliateNote}</span>
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex items-center bg-slate-100 rounded-2xl border border-slate-200 p-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-9 h-9 rounded-xl bg-white hover:bg-slate-200 text-slate-900 font-bold flex items-center justify-center shadow-xs"
              >
                -
              </button>
              <span className="w-10 text-center font-bold text-sm text-slate-900">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-9 h-9 rounded-xl bg-white hover:bg-slate-200 text-slate-900 font-bold flex items-center justify-center shadow-xs"
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
              <button
                onClick={handleAdd}
                className={`w-full py-3 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition shadow-lg ${
                  addedNotice
                    ? "bg-emerald-600 text-white"
                    : "bg-red-600 hover:bg-red-700 text-white shadow-red-200"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {addedNotice ? "Adicionado ao Carrinho!" : "Adicionar ao Carrinho"}
              </button>

              <button
                onClick={() => onReportPrice(product)}
                className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-red-600 rounded-xl border border-slate-200 transition"
                title="Notificar divergência de preço na prateleira"
              >
                <AlertTriangle className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
