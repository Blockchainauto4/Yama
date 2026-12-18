import React, { useState } from "react";
import { StoreUnit } from "../types";
import {
  MapPin,
  Navigation,
  Clock,
  Phone,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  LocateFixed,
} from "lucide-react";

interface LocalSeoFooterProps {
  stores: StoreUnit[];
  selectedStore: StoreUnit;
  onSelectStore: (store: StoreUnit) => void;
}

export const LocalSeoFooter: React.FC<LocalSeoFooterProps> = ({
  stores,
  selectedStore,
  onSelectStore,
}) => {
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [closestStoreId, setClosestStoreId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const calculateDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGeoError("Navegador não suporta geolocalização.");
      return;
    }

    setGeoLoading(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setUserCoords({ lat, lng });

        let minDistance = Infinity;
        let nearestId = stores[0].id;

        stores.forEach((store) => {
          if (store.latitude && store.longitude) {
            const dist = calculateDistanceKm(lat, lng, store.latitude, store.longitude);
            if (dist < minDistance) {
              minDistance = dist;
              nearestId = store.id;
            }
          }
        });

        setClosestStoreId(nearestId);
        const nearestStoreObj = stores.find((s) => s.id === nearestId);
        if (nearestStoreObj) {
          onSelectStore(nearestStoreObj);
        }
        setGeoLoading(false);
      },
      () => {
        setGeoLoading(false);
        setGeoError("Permissão de localização negada. Escolha sua unidade manualmente abaixo.");
      }
    );
  };

  const faqs = [
    {
      q: "O que é o Yammá / Super Yama Supermercados?",
      a: "O Yammá (Super Yama Supermercado) é o sistema de cotações em tempo real da Zona Sul de São Paulo, conectando unidades em Cidade Ipava, Chácara Santa Maria, Taquandava e regiões vizinhas com os menores preços garantidos.",
    },
    {
      q: "O Yama Supermercado faz entrega perto de mim?",
      a: "Sim. Realizamos entregas rápidas com frota própria de E-Bikes e integração via WhatsApp para Cidade Ipava, Chácara Santa Maria, Taquandava, Jardim Aracati, Vila de São Paulo, Jardim São Luís e M'Boi Mirim.",
    },
    {
      q: "Como comparar os preços do Yama com outros mercados da região?",
      a: "Você pode pesquisar qualquer produto ou escanear o código de barras (EAN). Comparamos os valores praticados por estabelecimentos da região como Supermercado Gideão, Super City, Supermercado Polvo, Avenida e Super Be.",
    },
    {
      q: "Como funciona o desconto de 50% para membros?",
      a: "Acesse o Clube 50% OFF pelo painel de busca ou menu de vagas para liberar os valores promocionais completos e condições exclusivas de entrega.",
    },
  ];

  const regionalSearchTerms = [
    "yama supermercado",
    "super yama supermercado",
    "supermercado yama cidade ipava",
    "mercado yama ipava",
    "supermercado gideão chácara santa maria",
    "mercado super city cotia",
    "supermercado polvo zona sul",
    "supermercado avenida vila de são paulo",
    "mercado que faz entrega perto de mim",
    "mercado delivery 24h",
    "cotação de preços supermercado",
    "consulta de preço código de barras",
  ];

  return (
    <section
      aria-label="Lojas físicas, localização e perguntas frequentes"
      className="mt-12 bg-white border border-slate-200 rounded-3xl text-slate-800 p-6 sm:p-10 space-y-10"
    >
      {/* GPS Locator Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-400">
            <MapPin className="w-3.5 h-3.5" />
            <span>Localizador de Unidades · Zona Sul SP</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-balance">
            Encontre a loja Yama mais próxima de você
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Compare ofertas nas unidades da região e confira disponibilidade para retirada ou entrega rápida.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGetLocation}
          disabled={geoLoading}
          className="w-full lg:w-auto bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs px-6 py-4 min-h-[44px] rounded-xl inline-flex items-center justify-center gap-2 transition whitespace-nowrap disabled:opacity-60 cursor-pointer shrink-0"
        >
          <LocateFixed className="w-4 h-4" />
          <span>{geoLoading ? "Localizando GPS..." : "Detectar Unidade via GPS"}</span>
        </button>
      </div>

      {geoError && (
        <div className="bg-amber-50 text-amber-900 border border-amber-200 p-4 rounded-2xl text-xs text-center font-semibold">
          {geoError}
        </div>
      )}

      {/* Store Directory Cards */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-red-600" />
              <span>Unidades na Zona Sul de SP</span>
            </h3>
            <p className="text-xs text-slate-500">
              Endereços, telefones e horários das nossas lojas físicas
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stores.map((store) => {
            const isSelected = store.id === selectedStore.id;
            const isClosest = store.id === closestStoreId;

            let liveDistanceStr = store.distance;
            if (userCoords && store.latitude && store.longitude) {
              const km = calculateDistanceKm(userCoords.lat, userCoords.lng, store.latitude, store.longitude);
              liveDistanceStr = `${km.toFixed(1).replace(".", ",")} km do seu GPS`;
            }

            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${store.name} ${store.address} ${store.neighborhood}`
            )}`;

            return (
              <div
                key={store.id}
                className={`bg-white border rounded-2xl p-5 space-y-4 flex flex-col justify-between transition ${
                  isSelected
                    ? "border-slate-900 ring-1 ring-slate-900"
                    : "border-slate-200 hover:border-slate-300"
                }`}
                itemScope
                itemType="https://schema.org/GroceryStore"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                        Loja Física
                      </span>
                      <h4 className="font-bold text-base text-slate-900 mt-0.5" itemProp="name">
                        {store.name}
                      </h4>
                    </div>
                    {isClosest && (
                      <span className="text-emerald-700 font-bold text-[11px] uppercase tracking-wider shrink-0">
                        Mais Próxima
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex items-start gap-2" itemProp="address">
                      <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-slate-800 font-semibold">{store.address}</div>
                        <div className="text-slate-500">{store.neighborhood}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>
                        <strong className="text-emerald-700">{store.status}</strong> até {store.closingTime}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                      <a
                        href={`tel:${store.phone.replace(/\D/g, "")}`}
                        className="hover:underline font-mono tabular-nums text-slate-700"
                        itemProp="telephone"
                      >
                        {store.phone}
                      </a>
                    </div>

                    <div className="text-xs font-semibold text-slate-700 pt-1">
                      Distância: <span className="font-mono tabular-nums">{liveDistanceStr}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectStore(store)}
                    className={`flex-1 min-h-[44px] px-3 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isSelected
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 hover:bg-slate-200 text-slate-800"
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    <span>{isSelected ? "Unidade Ativa" : "Selecionar Loja"}</span>
                  </button>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 min-w-[44px] min-h-[44px] rounded-xl inline-flex items-center justify-center transition"
                    title="Abrir no Google Maps"
                    aria-label={`Abrir ${store.name} no Google Maps`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Regional Coverage & Monitored Markets (Clean Typography Grid) */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">Delivery & Retirada</h4>
            <p className="text-slate-600 leading-relaxed">
              Entrega rápida via E-Bike e WhatsApp em Cidade Ipava, Chácara Santa Maria e Taquandava.
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">Adega & Bebidas</h4>
            <p className="text-slate-600 leading-relaxed">
              Cervejas geladas, vinhos, destilados e itens para churrasco com reposição diária.
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">Padaria & Açougue</h4>
            <p className="text-slate-600 leading-relaxed">
              Pão francês assado de hora em hora e cortes selecionados no açougue das unidades.
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-slate-900 text-sm">Comparativo Regional</h4>
            <p className="text-slate-600 leading-relaxed">
              Referência de preços em comparação com Gideão, Super City, Polvo, Avenida e Super Be.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200">
          <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
            Principais buscas na região
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-1.5 text-xs text-slate-600">
            {regionalSearchTerms.map((term) => (
              <li key={term} className="truncate">
                · {term}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-red-600" />
          <span>Perguntas Frequentes</span>
        </h3>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left p-4 font-bold text-sm text-slate-900 flex items-center justify-between gap-4 hover:bg-slate-50 transition cursor-pointer"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
              {openFaq === idx && (
                <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed font-medium">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Copyright Line */}
      <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <div>
          © {new Date().getFullYear()} <strong>Yammá Supermercado</strong> · Frete grátis, melhores preços e ofertas parceiras.
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span>Privacidade</span>
          <span aria-hidden="true">·</span>
          <span>Termos de Uso</span>
        </div>
      </div>
    </section>
  );
};
