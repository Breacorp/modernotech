import { ProductMetadata } from '@moderno/types';

export interface CommercialPlan {
  id: string;
  productId: string;
  name: string;
  description: string;
  priceUsdMonthly: number;
  priceUsdAnnual: number;
  currency: 'USD' | 'ARS';
  periodicity: 'monthly' | 'annual' | 'one-time';
  modality: 'saas' | 'one-time' | 'custom' | 'consultancy';
  status: 'active' | 'inactive' | 'coming_soon' | 'private_beta';
  entitlementTier: 'free' | 'pro' | 'enterprise';
  features: string[];
  limits?: {
    users?: number;
    storageGB?: number;
    transactionsPerMonth?: number;
    [key: string]: any;
  };
}

// Catálogo completo de planes comerciales autorizados
// Single source of truth para todos los dominios (moderno.com.ar, factory.moderno.com.ar, product pages, pay.moderno.com.ar)
export const COMMERCIAL_PLANS: CommercialPlan[] = [
  // ============================
  // Moderno Access Plans
  // ============================

  // Access Personal: gratuito con edificio adherido
  {
    id: 'access-personal',
    productId: 'access',
    name: 'Access Personal',
    description: 'Credencial virtual para smartphone, generación de pases QR para visitas',
    priceUsdMonthly: 0,
    priceUsdAnnual: 0,
    currency: 'USD',
    periodicity: 'one-time',
    modality: 'one-time',
    status: 'active',
    entitlementTier: 'free',
    features: [
      'Credencial virtual cifrada para smartphone',
      'Generación de pases QR para visitas',
      'Historial personal de entradas',
    ],
    limits: {
      users: 1,
      storageGB: 0,
    },
  },

  // Access Consorcios: suscripción mensual por edificio
  {
    id: 'access-consorcio',
    productId: 'access',
    name: 'Access Consorcios',
    description: 'Panel central para administradores: gestión de llaves RFID, altas/bajas inmediatas y compatibilidad hardware',
    priceUsdMonthly: 49.0,
    priceUsdAnnual: 39.0,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'pro',
    features: [
      'Hasta 150 unidades funcionales',
      'Soporte para Hikvision, Dahua, ZKTeco y PCT',
      'Aislamiento multi-tenant por consorcio con RLS',
    ],
    limits: {
      users: null,
      storageGB: null,
      transactionsPerMonth: null,
    },
  },

  // Access Enterprise: cotización a medida (modality custom)
  {
    id: 'access-enterprise',
    productId: 'access',
    name: 'Access Enterprise',
    description: 'Cotización personalizada para grandes empresas: sedes ilimitadas, miles de colaboradores, integración con ERP y Active Directory',
    priceUsdMonthly: 0,
    priceUsdAnnual: 0,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'custom',
    status: 'active',
    entitlementTier: 'enterprise',
    features: [
      'Sedes ilimitadas y miles de colaboradores',
      'Integración con ERP Moderno One y Active Directory',
      'SLA 99.99% y soporte telefónico 24/7',
    ],
    limits: {
      users: null,
      storageGB: null,
      transactionsPerMonth: null,
    },
  },

  // ============================
  // Moderno Hosting/Cloud Plans
  // ============================

  // Cloud Individual: bóveda privada para 1 usuario
  {
    id: 'cloud-individual',
    productId: 'hosting',
    name: 'Cloud Individual',
    description: 'Bóveda privada para fotos, documentos y copias de seguridad de hasta 2 dispositivos',
    priceUsdMonthly: 3.99,
    priceUsdAnnual: 2.99,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'pro',
    features: [
      '200 GB de almacenamiento seguro',
      'Backups automáticos para Mac, PC, iOS y Android',
      'Aislamiento lógico y cifrado AES-256',
    ],
    limits: {
      users: 1,
      storageGB: 200,
    },
  },

  // Cloud Family: bóveda familiar compartida
  {
    id: 'cloud-family',
    productId: 'hosting',
    name: 'Cloud Family',
    description: 'Hasta 5 cuentas familiares independientes con 2 TB de espacio total y bóvedas privadas por miembro',
    priceUsdMonthly: 9.99,
    priceUsdAnnual: 7.99,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'pro',
    features: [
      '2,000 GB (2 TB) compartidos entre 5 miembros',
      'Bóvedas 100% privadas para cada integrante',
      'Espacio común para álbumes familiares y documentos',
      'Gestión de cuota desde el portal de cuenta central',
    ],
    limits: {
      users: 5,
      storageGB: 2000,
    },
  },

  // Cloud Pro Studio: para power users y creadores de contenido
  {
    id: 'cloud-studio',
    productId: 'hosting',
    name: 'Cloud Pro Studio',
    description: 'Para fotógrafos, creadores de contenido 4K y flotas de trabajo pesado',
    priceUsdMonthly: 19.99,
    priceUsdAnnual: 15.99,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'enterprise',
    features: [
      '6,000 GB (6 TB) de almacenamiento de alta velocidad',
      'Historial de versiones de archivos ilimitado',
      'Enlaces de descarga personalizados y con clave',
      'Soporte prioritario y SLA de disponibilidad',
    ],
    limits: {
      users: null,
      storageGB: 6000,
    },
  },

  // ============================
  // Moderno Play Plans
  // ============================

  // Play Free Pass: gratuito (ja con cuenta registrada)
  {
    id: 'play-free',
    productId: 'moderno-play',
    name: 'Play Free Pass',
    description: 'Acceso instantáneo para cualquier usuario registrado al catálogo básico de juegos',
    priceUsdMonthly: 0,
    priceUsdAnnual: 0,
    currency: 'USD',
    periodicity: 'one-time',
    modality: 'one-time',
    status: 'active',
    entitlementTier: 'free',
    features: [
      'Acceso a títulos seleccionados arcade y clásicos',
      'Servidor de streaming en Buenos Aires',
      'Soporte para gamepad USB y Bluetooth',
    ],
    limits: {
      users: 1,
      storageGB: 0,
    },
  },

  // Play VIP Pass: suscripción mensual/anual
  {
    id: 'play-vip',
    productId: 'moderno-play',
    name: 'Play VIP Pass',
    description: 'Desbloqueo total de la biblioteca, streaming a 60 FPS, slots prioritarios y guardado en la nube',
    priceUsdMonthly: 4.99,
    priceUsdAnnual: 3.99,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'pro',
    features: [
      'Catálogo completo de títulos sin restricciones',
      'Streaming a 60 FPS en 1080p y 4K Ultra HD',
      'Sincronización de partidas en Moderno Cloud',
      'Acceso instantáneo sin colas de espera',
    ],
    limits: {
      users: 1,
      storageGB: null,
    },
  },

  // ============================
  // Moderno Cleaner Plans
  // ============================

  // Cleaner Pro: licencia única (lifetime)
  {
    id: 'cleaner-pro',
    productId: 'cleaner',
    name: 'Cleaner Pro',
    description: 'AI Optimizer, modo developer (Xcode/node_modules) y snapshots con rollback',
    priceUsdMonthly: 0,
    priceUsdAnnual: 0,
    currency: 'USD',
    periodicity: 'one-time',
    modality: 'one-time',
    status: 'active',
    entitlementTier: 'pro',
    features: [
      'AI Optimizer heurístico',
      'Snapshots atómicos y desinstalador profundo',
      'Actualizaciones continuas',
    ],
    limits: {
      users: 5,
      storageGB: 0,
    },
  },

  // Cleaner Studio: suscripción anual
  {
    id: 'cleaner-studio',
    productId: 'cleaner',
    name: 'Cleaner Studio',
    description: 'Panel central de licencias, despliegue Jamf / Munki para equipos de desarrollo con hasta 15 Macs',
    priceUsdMonthly: 0,
    priceUsdAnnual: 89.99,
    currency: 'USD',
    periodicity: 'annual',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'pro',
    features: [
      'Panel central de licencias',
      'Despliegue Jamf / Munki',
    ],
    limits: {
      users: null,
      storageGB: null,
    },
  },

  // ============================
  // Moderno Suite Bundle
  // ============================

  // Suite Bundle: suscripción unificada con varios productos
  {
    id: 'suite-bundle',
    productId: 'suite',
    name: 'Moderno Suite Bundle',
    description: 'Unificá tu vida digital, seguridad física y productividad bajo una sola suscripción mensual y una cuenta central de Moderno Tech',
    priceUsdMonthly: 19.99,
    priceUsdAnnual: 15.99,
    currency: 'USD',
    periodicity: 'monthly',
    modality: 'saas',
    status: 'active',
    entitlementTier: 'enterprise',
    features: [
      '☁️ Cloud Family: 2 TB Almacenamiento para 5 miembros',
      '🛡️ Access Personal: Credenciales móviles',
      '✨ Moderno AI: Inferencia prioritaria',
      '⚡ Cleaner Pro: 3 Macs incluidas',
    ],
    limits: {
      users: null,
      storageGB: null,
    },
  },
];