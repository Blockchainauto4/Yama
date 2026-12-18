export type CategoryType =
  | "café da manhã"
  | "hortifruti"
  | "açougue"
  | "padaria"
  | "laticínios"
  | "bebidas"
  | "mercearia"
  | "limpeza"
  | "higiene"
  | "congelados"
  | "bazar"
  | "utensílios domésticos"
  | "churrasco";

export interface Product {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  category: CategoryType;
  price: number;
  yammaPrice: number;
  unitMeasure: string;
  unitPriceRatio: string; // e.g. "R$ 14,90/kg"
  aisle: string; // e.g. "Corredor 4 - Laticínios"
  stockQuantity: number;
  imageUrl: string;
  inPromotion: boolean;
  promotionBadge?: string;
  description: string;
  isPopular?: boolean;
  affiliateUrl?: string;
  galleryImages?: string[];
  affiliateNote?: string;
}

export interface StoreUnit {
  id: string;
  name: string;
  address: string;
  neighborhood: string;
  distance: string;
  rating: number;
  reviewCount: number;
  status: "Aberto" | "Fechado";
  closingTime: string;
  phone: string;
  services: string[];
  latitude?: number;
  longitude?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PriceReport {
  id: string;
  productId: string;
  productName: string;
  foundPrice: number;
  systemPrice: number;
  storeId: string;
  notes: string;
  timestamp: string;
  status: "Pendente" | "Verificado" | "Corrigido";
}

export interface PriceChangeLog {
  productId: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
  oldClubePrice: number;
  newClubePrice: number;
  timestamp: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  neighborhood?: string;
  cpf?: string;
  welcomeDiscountActive: boolean; // 50% off on total purchase
  discountPercent: number; // 50
  freeBikeDelivery?: boolean;
  membershipTier?: "Membro VIP" | "Clube Yammá";
}

export type BikeType = "ebike" | "mechanical_bike";

export interface DelivererProfile {
  id: string;
  name: string;
  phone: string;
  cpf: string;
  bikeType: BikeType;
  bikeModel: string;
  neighborhood: string;
  availability: "24h" | "diurno" | "noturno";
  status: "Aprovado" | "Em Análise" | "Ativo no Radar";
  rating: number;
  totalDeliveries: number;
  avatarUrl: string;
  pixKey?: string;
}

export type DeliveryStatusStep =
  | "aguardando_aceite"
  | "no_estabelecimento"
  | "mercadoria_coletada"
  | "em_transito_bike"
  | "entregue";

export interface ActiveDeliveryOrder {
  id: string;
  orderNumber: string;
  storeName: string;
  storeAddress: string;
  customerAddress: string;
  customerName: string;
  neighborhood: string;
  deliverer?: DelivererProfile;
  itemsCount: number;
  totalValue: number;
  deliveryFee: number; // Baixo custo R$ 3,90
  status: DeliveryStatusStep;
  estimatedMinutes: number;
  currentLat: number;
  currentLng: number;
  targetLat: number;
  targetLng: number;
  otpCode: string;
  createdAt: string;
  is24hExpress: boolean;
}

export type AppMode =
  | "consulta"
  | "radar_vagas"
  | "totem"
  | "encarte"
  | "carrinho"
  | "gestor"
  | "ia_assistente"
  | "rastreio"
  | "cadastro_entregador";

export interface JobVacancy {
  id: string;
  title: string;
  category: "urgente_agora" | "diaria" | "clt" | "eventos_restaurante" | "logistica_supermercado";
  urgencyLevel: string;
  quantity: string;
  pay: string;
  address: string;
  landmark: string;
  region: string;
  workingHours: string;
  requirements: string[];
  contactName: string;
  contactRole: string;
  contactPhone: string;
  notes?: string;
  postedAt: string;
  isVerified: boolean;
  rawWhatsAppText?: string;
}

