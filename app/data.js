// Hearth Ledger seed data: the Hartley household, November 2026.
// Every figure is a real planned figure for this household; the app lets
// the household edit all of it, and every edit is saved in the browser.

export const HOUSEHOLD = {
  name: 'The Hartley Household',
  members: ['Maya', 'Daniel', 'June (9)', 'Theo (6)'],
  month: 'November 2026',
  currency: 'USD',
};

export const INCOME_SOURCES = [
  { id: 'inc-salary-maya', label: 'Maya — teaching salary', amount: 4200 },
  { id: 'inc-salary-daniel', label: 'Daniel — warehouse salary', amount: 2350 },
  { id: 'inc-freelance', label: 'Maya — weekend tutoring', amount: 300 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f', planned: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#c98a1b', planned: 720 },
  { id: 'utilities', label: 'Utilities', color: '#3d7ea6', planned: 310 },
  { id: 'transport', label: 'Transport', color: '#7a5fb0', planned: 380 },
  { id: 'dining', label: 'Dining out', color: '#c25e4b', planned: 260 },
  { id: 'kids', label: 'Kids & school', color: '#4a9b8e', planned: 340 },
  { id: 'health', label: 'Health', color: '#a64d7a', planned: 220 },
  { id: 'fun', label: 'Fun & streaming', color: '#5b8c3e', planned: 180 },
  { id: 'household', label: 'Household', color: '#8a6d4b', planned: 200 },
];

export const SAVINGS_PLAN = 1200;

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', payee: 'Maple Court Apartments — rent', category: 'housing', amount: 1850 },
  { id: 't02', date: '2026-11-01', payee: 'Maya — teaching salary', category: 'income', amount: -4200 },
  { id: 't03', date: '2026-11-02', payee: 'GreenMart weekly shop', category: 'groceries', amount: 108.6 },
  { id: 't04', date: '2026-11-02', payee: 'City Power & Light', category: 'utilities', amount: 132.4 },
  { id: 't05', date: '2026-11-03', payee: 'Daniel — warehouse salary', category: 'income', amount: -2350 },
  { id: 't06', date: '2026-11-03', payee: 'Shell — petrol', category: 'transport', amount: 46.2 },
  { id: 't07', date: '2026-11-04', payee: 'Bright Smiles Dental — Theo checkup', category: 'health', amount: 85 },
  { id: 't08', date: '2026-11-05', payee: 'Northside Pharmacy', category: 'health', amount: 32.75 },
  { id: 't09', date: '2026-11-06', payee: 'GreenMart weekly shop', category: 'groceries', amount: 122.35 },
  { id: 't10', date: '2026-11-07', payee: 'Riverside Pizzeria — family night', category: 'dining', amount: 54.8 },
  { id: 't11', date: '2026-11-08', payee: 'Metro Transit — monthly passes', category: 'transport', amount: 120 },
  { id: 't12', date: '2026-11-09', payee: 'Book Nook — June reading books', category: 'kids', amount: 41.2 },
  { id: 't13', date: '2026-11-10', payee: 'Maya — weekend tutoring', category: 'income', amount: -150 },
  { id: 't14', date: '2026-11-10', payee: 'GreenMart weekly shop', category: 'groceries', amount: 99.9 },
  { id: 't15', date: '2026-11-11', payee: 'StreamBox + MusicWave', category: 'fun', amount: 27.98 },
  { id: 't16', date: '2026-11-12', payee: 'FixIt Hardware — leaky tap parts', category: 'household', amount: 38.45 },
  { id: 't17', date: '2026-11-13', payee: 'Shell — petrol', category: 'transport', amount: 52.1 },
  { id: 't18', date: '2026-11-14', payee: 'GreenMart weekly shop', category: 'groceries', amount: 111.25 },
  { id: 't19', date: '2026-11-15', payee: 'Little Kickers — Theo football fees', category: 'kids', amount: 95 },
  { id: 't20', date: '2026-11-16', payee: 'BlueSky Internet', category: 'utilities', amount: 79 },
  { id: 't21', date: '2026-11-17', payee: 'Corner Bakery — lunch with gran', category: 'dining', amount: 28.4 },
  { id: 't22', date: '2026-11-18', payee: 'GreenMart weekly shop', category: 'groceries', amount: 88.7 },
  { id: 't23', date: '2026-11-19', payee: 'SafeDrive Car Insurance', category: 'transport', amount: 148 },
  { id: 't24', date: '2026-11-20', payee: 'Maya — weekend tutoring', category: 'income', amount: -150 },
  { id: 't25', date: '2026-11-20', payee: 'Cinema — family film night', category: 'fun', amount: 42 },
  { id: 't26', date: '2026-11-21', payee: 'GreenMart weekly shop', category: 'groceries', amount: 104.55 },
  { id: 't27', date: '2026-11-22', payee: 'School — June art supplies', category: 'kids', amount: 36.8 },
  { id: 't28', date: '2026-11-23', payee: 'City Water', category: 'utilities', amount: 64.2 },
  { id: 't29', date: '2026-11-24', payee: 'Phone plan — family bundle', category: 'utilities', amount: 96 },
  { id: 't30', date: '2026-11-25', payee: 'Noodle House — takeaway', category: 'dining', amount: 38.6 },
  { id: 't31', date: '2026-11-25', payee: 'GreenMart — top-up shop', category: 'groceries', amount: 57.3 },
  { id: 't33', date: '2026-11-15', payee: 'School lunches — November', category: 'kids', amount: 120 },
  { id: 't34', date: '2026-11-21', payee: 'Winter coats — June & Theo', category: 'kids', amount: 145 },
  { id: 't32', date: '2026-11-26', payee: 'Shell — petrol', category: 'transport', amount: 44.75 },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 8000, saved: 5240, note: 'Three months of bills, for the unexpected.' },
  { id: 'g2', name: 'Summer seaside trip', target: 2400, saved: 1150, note: 'A week by the coast in July, all four of us.' },
  { id: 'g3', name: 'Next car deposit', target: 6000, saved: 2300, note: 'Replace the old hatchback before winter 2027.' },
  { id: 'g4', name: 'Kids’ college pot', target: 10000, saved: 3750, note: 'A little every month, for June and Theo.' },
];

export const BILLS = [
  { id: 'b1', name: 'Rent — Maple Court Apartments', amount: 1850, due: '2026-11-01', paid: true, repeats: 'Monthly' },
  { id: 'b2', name: 'City Power & Light', amount: 132.4, due: '2026-11-02', paid: true, repeats: 'Monthly' },
  { id: 'b3', name: 'BlueSky Internet', amount: 79, due: '2026-11-16', paid: true, repeats: 'Monthly' },
  { id: 'b4', name: 'SafeDrive Car Insurance', amount: 148, due: '2026-11-19', paid: true, repeats: 'Monthly' },
  { id: 'b5', name: 'City Water', amount: 64.2, due: '2026-11-23', paid: true, repeats: 'Monthly' },
  { id: 'b6', name: 'Phone plan — family bundle', amount: 96, due: '2026-11-24', paid: true, repeats: 'Monthly' },
  { id: 'b7', name: 'Gym — Riverside Fitness', amount: 45, due: '2026-11-27', paid: false, repeats: 'Monthly' },
  { id: 'b8', name: 'Home insurance — annual', amount: 312, due: '2026-11-30', paid: false, repeats: 'Yearly' },
];

// Six months of income vs spending, for the reports page.
export const MONTHS = [
  { month: 'Jun', income: 6720, spent: 5480 },
  { month: 'Jul', income: 6850, spent: 5920 },
  { month: 'Aug', income: 6700, spent: 5310 },
  { month: 'Sep', income: 6850, spent: 5660 },
  { month: 'Oct', income: 6900, spent: 5745 },
  { month: 'Nov', income: 6850, spent: 4111 },
];

export const TIPS = [
  { title: 'Groceries are $27 under plan', body: 'Seven shops came to $693 of the $720 budget. Keep the same list and the leftover can go to the seaside trip.' },
  { title: 'Kids & school ran $98 over', body: 'Winter coats ($145) were the cause, not everyday spending. Move $98 from the dining-out leftover to cover it.' },
  { title: 'Transport is $31 over its budget', body: 'Three fill-ups plus the transit passes pushed it past $380. Car-share the school run twice a week to pull it back.' },
  { title: '$1,539 is still unplaced', body: 'After the $1,200 savings move, $1,539 of November income has no job yet. Send $500 to the emergency fund and it reaches its goal by February.' },
];
