export type WigInventoryStatus = "IN STOCK" | "SOLD" | "IN PRODUCTION";

export interface WigInventoryItem {
  id: string;
  styleName: string;
  length: string;
  color: string;
  status: WigInventoryStatus;
}

export const inventorySummary = {
  totalUnits: 145,
  available: 89,
  soldLast30Days: 56,
};

export const wigInventory: WigInventoryItem[] = [
  {
    id: "NB-001",
    styleName: "The Amina Unit",
    length: '22"',
    color: "Natural Black",
    status: "IN STOCK",
  },
  {
    id: "NB-042",
    styleName: "The Chloe Bob",
    length: '12"',
    color: "Honey Blonde",
    status: "SOLD",
  },
  {
    id: "NB-087",
    styleName: "The Sienna Wave",
    length: '26"',
    color: "Chocolate Brown",
    status: "IN PRODUCTION",
  },
  {
    id: "NB-112",
    styleName: "The Luxe Straight",
    length: '30"',
    color: "Jet Black",
    status: "IN STOCK",
  },
  {
    id: "NB-118",
    styleName: "The Amina Unit",
    length: '22"',
    color: "Natural Black",
    status: "IN STOCK",
  },
  {
    id: "NB-129",
    styleName: "The Sienna Wave",
    length: '26"',
    color: "Chocolate Brown",
    status: "SOLD",
  },
];

export const mockOrders = [
  {
    id: "NB-ORD-1042",
    customerName: "Aisha Thompson",
    items: "The Amina Unit × 1",
    total: 450,
    status: "Processing" as const,
    date: "Jun 28, 2026",
  },
  {
    id: "NB-ORD-1038",
    customerName: "Danielle Brooks",
    items: "The Chloe Bob × 1",
    total: 380,
    status: "Shipped" as const,
    date: "Jun 25, 2026",
  },
  {
    id: "NB-ORD-1031",
    customerName: "Michelle Carter",
    items: "The Sienna Wave × 1, Silk Preservation Kit × 1",
    total: 485,
    status: "Delivered" as const,
    date: "Jun 20, 2026",
  },
  {
    id: "NB-ORD-1024",
    customerName: "Jordan Lee",
    items: "The Luxe Straight × 1",
    total: 480,
    status: "Processing" as const,
    date: "Jun 18, 2026",
  },
];
