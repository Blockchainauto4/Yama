import { Product } from "../types";

export const SHOPEE_AFFILIATE_URL = "https://s.shopee.com.br/2Vu9aySfLu";

export interface AffiliateSlideImage {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  tag: string;
  highlight: string;
  variantColor?: string;
}

export const AFFILIATE_PRODUCT_GALLERY: AffiliateSlideImage[] = [
  {
    id: 1,
    src: "/assets/aistudio/mfj4sbr-11134207-820lz-mvw4oa8pu9dtd6_946ccc0d.jpg",
    title: "Power Bank Solar 20.000mAh com Cabos Integrados",
    subtitle: "Visor Digital LED + Carregamento Solar + Múltiplas Conexões",
    tag: "Destaque Shopee",
    highlight: "20.000mAh Reais · Display Digital",
  },
  {
    id: 2,
    src: "/assets/aistudio/j0vgpbr-11134207-820ls-mtgz8kle0ow22e_3bc5a9d9.jpg",
    title: "Kapbom KA-9610 Original · Energia Sem Limites",
    subtitle: "Carregamento Solar, Duas Saídas USB e Corpo Robusto",
    tag: "Original Kapbom",
    highlight: "Modelo KA-9610 · Alta Durabilidade",
  },
  {
    id: 3,
    src: "/assets/aistudio/jdcsxsg-11134201-7rdxa-mdaz7rnwoxkp78_f9b874d9.jpg",
    title: "4 Cores Táticas Disponíveis com Mosquetão",
    subtitle: "Laranja, Preto, Azul e Verde com alça metálica inclusa",
    tag: "Cores Variadas",
    highlight: "Prenda na mochila durante trilhas e entregas",
  },
  {
    id: 4,
    src: "/assets/aistudio/gimq3sg-11134201-7req6-m8h3yds7665e1a_86d341ad.jpg",
    title: "Edição Laranja Tática · Lanterna + Bússola",
    subtitle: "Ideal para localização rápida em acampamentos ou apagões",
    tag: "Cor Laranja",
    highlight: "Painel Solar Frontal + Lanterna Dupla",
    variantColor: "Laranja",
  },
  {
    id: 5,
    src: "/assets/aistudio/lznm6sg-11134201-7rdyh-mdaz7rnwovny51_d0e87d7b.jpg",
    title: "Edição Azul Adventure · À Prova de Imprevistos",
    subtitle: "Proteção lateral reforçada contra impactos e respingos",
    tag: "Cor Azul",
    highlight: "Bússola de Precisão Integrada",
    variantColor: "Azul",
  },
  {
    id: 6,
    src: "/assets/aistudio/5g6zwsg-11134201-7rdxv-mdaz7rncr3ggf8_5ea0a60b.jpg",
    title: "Edição Black Stealth · Discreto e Resistente",
    subtitle: "Visual tático para uso urbano, entregas e emergências",
    tag: "Cor Preto",
    highlight: "Corpo Emborrachado Antiderrapante",
    variantColor: "Preto",
  },
  {
    id: 7,
    src: "/assets/aistudio/89asssg-11134201-7renq-m8h3yokxbum8d2_180f864e.jpg",
    title: "Sistema Quádruplo de Segurança Eletrônica",
    subtitle: "Proteção contra sobrecorrente, temperatura, sobrecarga e sobretensão",
    tag: "Segurança Avançada",
    highlight: "2 Saídas USB + Entrada USB-C Protegida",
  },
  {
    id: 8,
    src: "/assets/aistudio/3cd3bsg-11134201-7rdx8-mdaz7rl4vraece_ae5ac890.jpg",
    title: "Carga Rápida 5V/3A · Alcance de Luz de 80m",
    subtitle: "Carregue até 2 aparelhos simultaneamente com máxima velocidade",
    tag: "Alta Eficiência",
    highlight: "Até 100h de Lanterna em Uso Contínuo",
  },
  {
    id: 9,
    src: "/assets/aistudio/g54dwsg-11134201-7rdxi-mdaz7rkau606bb_8bb535b2.jpg",
    title: "Lanterna LED Dupla com 3 Modos de Operação",
    subtitle: "Modo Contínuo, Modo SOS de Emergência e Modo Strobo",
    tag: "Iluminação SOS",
    highlight: "Perfeito para emergências e quedas de luz",
  },
  {
    id: 10,
    src: "/assets/aistudio/kr9e0sg-11134201-7rdwy-mdaz7rpkmg1jd1_e3a36424.jpg",
    title: "Companheiro de Viagens, Entregas e Camping",
    subtitle: "Leve na mochila recarregando na luz solar enquanto se desloca",
    tag: "Uso Externo",
    highlight: "Viagens · Camping · Pesca · Entregas 24h",
  },
];

export const AFFILIATE_PRODUCT_SPECS = [
  { label: "Capacidade", value: "10.000mAh / 20.000mAh Solar" },
  { label: "Saídas", value: "2x USB 5V/3A + Cabos Integrados" },
  { label: "Lanterna", value: "LED Duplo (Contínuo, SOS, Strobo)" },
  { label: "Extras", value: "Bússola de precisão e Mosquetão" },
  { label: "Proteção", value: "Sobrecarga, sobretensão e térmica" },
  { label: "Envio", value: "Compra direta garantida na Shopee" },
];

export const AFFILIATE_POWERBANK_PRODUCT: Product = {
  id: "shopee-powerbank-solar-ka9610",
  barcode: "7899887709610",
  name: "Carregador Portátil Power Bank Solar 20.000mAh Kapbom KA-9610 c/ Lanterna LED e Bússola",
  brand: "Kapbom · Oferta Shopee",
  category: "bazar",
  price: 139.90,
  yammaPrice: 69.90,
  unitMeasure: "Unidade Completa + Mosquetão",
  unitPriceRatio: "Até 50% OFF na Shopee",
  aisle: "Achadinho Parceiro · Envio Direto Shopee",
  stockQuantity: 48,
  imageUrl: "/assets/aistudio/mfj4sbr-11134207-820lz-mvw4oa8pu9dtd6_946ccc0d.jpg",
  inPromotion: true,
  promotionBadge: "ACHADINHO SHOPEE",
  description:
    "Nunca fique sem bateria no celular, entregas ou viagens! Power Bank Solar Kapbom com painel fotovoltaico, lanterna dupla LED de longo alcance (modos Contínuo, SOS e Strobo), bússola integrada, mosquetão para mochila e proteção inteligente contra sobrecarga.",
  isPopular: true,
  affiliateUrl: SHOPEE_AFFILIATE_URL,
  galleryImages: AFFILIATE_PRODUCT_GALLERY.map((item) => item.src),
  affiliateNote:
    "Compra segura realizada diretamente no aplicativo/site oficial da Shopee através do link verificado de parceiro.",
};
