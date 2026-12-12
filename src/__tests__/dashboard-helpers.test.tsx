import { getActiveProducts, getBillingSummary, getUsageSummary, getRecommendedProducts } from "../packages/dashboard";

// Mock data
const mockEntitlements = [
  { product_id: "access", tier: "pro", status: "active" },
  { product_id: "cloud", tier: "free", status: "active" },
];

const mockProducts = [
  { id: "access", name: "Moderno Access", pricingTier: "pro" },
  { id: "cloud", name: "Moderno Cloud", pricingTier: "free" },
  { id: "play", name: "Moderno Play", pricingTier: "pro" },
];

// Mock REGISTRO_PRODUCTOS for getActiveProducts
const originalRegistroProductos = globalThis.__PRODUCT_REGISTRO__;

// Test getActiveProducts
describe("getActiveProducts", () => {
  test("retorna productos con estado de suscripción activo", () => {
    const active = getActiveProducts("user-123", mockEntitlements);
    expect(active).toHaveLength(2); // access (pro active) + cloud (free)
    expect(active[0]?.isSubscribed).toBe(true); // access has active entitlement
    expect(active[1]?.isSubscribed).toBe(true); // cloud is free tier
  });

  test("marca productos sin entitlement como inactivos", () => {
    const noEntitlement = getActiveProducts("user-123", []);
    expect(noEntitlement).toHaveLength(3);
    expect(noEntitlement.every(p => !p.isSubscribed)).toBe(true);
  });
});

// Test getBillingSummary
describe("getBillingSummary", () => {
  test("calcula costo total y planes activos", () => {
    const summary = getBillingSummary("user-123", mockEntitlements);
    expect(summary).toHaveProperty("totalCost");
    expect(summary).toHaveProperty("activePlans");
    expect(Array.isArray(summary.activePlans)).toBe(true);
  });
});

// Test getUsageSummary
describe("getUsageSummary", () => {
  test("retorna métricas de consumo cuando hay entitlements de IA y Cloud", () => {
    const summary = getUsageSummary("user-123", mockEntitlements);
    expect(summary).toHaveLength(2); // Cloud + AI metrics
    expect(summary[0]?.metricName).toBe("Almacenamiento Cloud");
    expect(summary[1]?.metricName).toBe("Créditos de Procesamiento IA");
  });

  test("retorna lista vacía cuando no hay entitlements de IA o Cloud", () => {
    const empty = getUsageSummary("user-123", []);
    expect(empty).toHaveLength(0);
  });
});

// Test getRecommendedProducts
describe("getRecommendedProducts", () => {
  test("retorna productos sugeridos que el usuario no tiene contratados", () => {
    const recommendations = getRecommendedProducts("user-123", mockEntitlements);
    expect(recommendations).toHaveLength(3); // play + one + ai (no suscritos)
    expect(recommendations[0]?.reason).toContain("Mejora tu flujo de trabajo");
  });
});