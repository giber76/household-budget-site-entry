// Hearth Ledger app: state, routing and actions. No framework, no network.
// The page is one hash-routed shell; every section is a link, every control
// updates the state and re-renders, and the state is saved in this browser.

import { HOUSEHOLD, INCOME_SOURCES, CATEGORIES, SAVINGS_PLAN, TRANSACTIONS, GOALS, BILLS, MONTHS, TIPS } from './data.js';
import { shell, renderDashboard, renderTransactions, renderBudgets, renderGoals, renderBills, renderReports } from './views.js';

const STORAGE_KEY = 'hearth-ledger-v1';

function freshState() {
  return {
    household: { ...HOUSEHOLD },
    incomeSources: INCOME_SOURCES.map((src) => ({ ...src })),
    categories: CATEGORIES.map((cat) => ({ ...cat })),
    savingsPlan: SAVINGS_PLAN,
    transactions: TRANSACTIONS.map((txn) => ({ ...txn })),
    goals: GOALS.map((goal) => ({ ...goal })),
    bills: BILLS.map((bill) => ({ ...bill })),
    months: MONTHS.map((month) => ({ ...month })),
    tips: TIPS.map((tip) => ({ ...tip })),
    filter: { q: '', cat: '' },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    const base = freshState();
    return { ...base, ...saved, filter: { q: '', cat: '' } };
  } catch {
    return freshState();
  }
}

function saveState(state) {
  try {
    const { filter, ...rest } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  } catch {
    // Private mode or no storage: the app still works for the visit.
  }
}

let state = loadState();
const root = document.getElementById('app');

const PAGES = {
  '/': renderDashboard,
  '/transactions': renderTransactions,
  '/budgets': renderBudgets,
  '/goals': renderGoals,
  '/bills': renderBills,
  '/reports': renderReports,
};

function currentPath() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return PAGES[hash] ? hash : '/';
}

function visibleTransactions() {
  const q = state.filter.q.trim().toLowerCase();
  const cat = state.filter.cat;
  return state.transactions.filter((txn) => {
    if (cat && txn.category !== cat) return false;
    if (q && !txn.payee.toLowerCase().includes(q)) return false;
    return true;
  });
}

function render() {
  const path = currentPath();
  const renderPage = PAGES[path];
  // The transactions page reads a filtered copy; other pages read state whole.
  const viewState = path === '/transactions' ? { ...state, transactions: visibleTransactions() } : state;
  root.innerHTML = shell(viewState, `#${path}`, renderPage(viewState));
  document.title = `Hearth Ledger — ${path === '/' ? 'Dashboard' : path.slice(1)[0].toUpperCase() + path.slice(2)}`;
  window.__shotReady = true;
}

function rerender() {
  saveState(state);
  render();
}

function formValues(form) {
  const values = {};
  for (const field of new FormData(form).entries()) values[field[0]] = field[1];
  return values;
}

root.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'add-txn') {
    event.preventDefault();
    const values = formValues(form);
    const amount = Number(values.amount);
    if (!values.payee || !Number.isFinite(amount) || amount <= 0) return;
    state.transactions.push({
      id: `t${Date.now()}`,
      date: values.date || '2026-11-26',
      payee: values.payee.trim(),
      category: values.category,
      amount,
    });
    rerender();
  }
  if (form.id === 'filter-txn') {
    event.preventDefault();
    const values = formValues(form);
    state.filter = { q: values.q || '', cat: values.cat || '' };
    render();
  }
  if (form.id === 'add-bill') {
    event.preventDefault();
    const values = formValues(form);
    const amount = Number(values.amount);
    if (!values.name || !Number.isFinite(amount) || amount <= 0) return;
    state.bills.push({
      id: `b${Date.now()}`,
      name: values.name.trim(),
      amount,
      due: values.due || '2026-11-30',
      paid: false,
      repeats: values.repeats,
    });
    rerender();
  }
  const actionForm = form.dataset.actionForm;
  if (actionForm === 'edit-budget') {
    event.preventDefault();
    const values = formValues(form);
    const planned = Number(values.planned);
    const cat = state.categories.find((item) => item.id === form.dataset.id);
    if (cat && Number.isFinite(planned) && planned >= 0) cat.planned = planned;
    rerender();
  }
  if (actionForm === 'add-to-goal') {
    event.preventDefault();
    const values = formValues(form);
    const amount = Number(values.amount);
    const goal = state.goals.find((item) => item.id === form.dataset.id);
    if (goal && Number.isFinite(amount) && amount > 0) goal.saved += amount;
    rerender();
  }
});

root.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === 'delete-txn') {
    state.transactions = state.transactions.filter((txn) => txn.id !== id);
    rerender();
  }
  if (action === 'pay-bill') {
    const bill = state.bills.find((item) => item.id === id);
    if (bill) bill.paid = true;
    rerender();
  }
  if (action === 'clear-filter') {
    state.filter = { q: '', cat: '' };
    render();
  }
});

window.addEventListener('hashchange', render);
render();
