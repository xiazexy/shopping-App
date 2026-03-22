// Pantry items — zone: 'red' | 'yellow' | 'green'
// daysLeft: 0 = expires today, 1 = tomorrow, etc.
// perishable maps to kiosk's useFirst flag

export const PANTRY_ITEMS = [
  {
    id: 1,
    name: 'Baby Spinach',
    variant: '100g · Washed & Ready to Eat',
    price: 1.80,
    qty: 1,
    grams: 100,
    perishable: true,
    daysLeft: 0,
    zone: 'red',
    emoji: '🥬',
    status: 'in_pantry',
  },
  {
    id: 2,
    name: 'Chicken Breast Fillets',
    variant: '2 pack · 340g · British',
    price: 5.50,
    qty: 1,
    grams: 340,
    perishable: true,
    daysLeft: 1,
    zone: 'red',
    emoji: '🍗',
    status: 'in_pantry',
  },
  {
    id: 3,
    name: 'British Strawberries',
    variant: '400g punnet · Kent',
    price: 3.50,
    qty: 1,
    grams: 400,
    perishable: true,
    daysLeft: 3,
    zone: 'yellow',
    emoji: '🍓',
    status: 'in_pantry',
    discount: { original: 4.50, saved: 1.00 },
  },
  {
    id: 4,
    name: 'Whole Milk Yogurt',
    variant: '500g',
    price: 2.20,
    qty: 1,
    grams: 500,
    perishable: true,
    daysLeft: 5,
    zone: 'yellow',
    emoji: '🥛',
    status: 'in_pantry',
  },
  {
    id: 5,
    name: 'Sourdough Bread',
    variant: '800g · Pre-sliced',
    price: 2.00,
    qty: 1,
    grams: 800,
    perishable: false,
    daysLeft: 6,
    zone: 'yellow',
    emoji: '🍞',
    status: 'in_pantry',
  },
  {
    id: 6,
    name: 'Basmati Rice',
    variant: '1kg · Long Grain',
    price: 2.50,
    qty: 1,
    grams: 1000,
    perishable: false,
    daysLeft: 365,
    zone: 'green',
    emoji: '🍚',
    status: 'in_pantry',
  },
  {
    id: 7,
    name: 'Extra Virgin Olive Oil',
    variant: '500ml · Cold Pressed',
    price: 4.50,
    qty: 1,
    grams: 500,
    perishable: false,
    daysLeft: 180,
    zone: 'green',
    emoji: '🫒',
    status: 'in_pantry',
  },
]

export function getUrgencyLabel(daysLeft) {
  if (daysLeft === 0) return 'Best before tonight'
  if (daysLeft === 1) return 'Expires tomorrow'
  return `${daysLeft} days left`
}

export function getZoneItems(items, zone) {
  return items.filter(i => i.zone === zone && i.status !== 'used')
}
