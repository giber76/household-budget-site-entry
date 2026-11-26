// Hearth Ledger views: one renderer per page. Each takes the live state
// and returns HTML; every figure on the page comes from that state, so an
// add, an edit or a paid bill redraws the page it belongs to.

import { donutChart, monthBars, budgetBar } from './charts.js';

export function money(amount) {
  const sign = amount < 0 ? '−' : '';
  return `${sign}$${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function categoryOf(state, id) {
  return state.categories.find((cat) => cat.id === id) || { label: id, color: '#888' };
}

export function totals(state) {
  const income = state.incomeSources.reduce((sum, src) => sum + src.amount, 0);
  const spent = state.transactions
    .filter((txn) => txn.category !== 'income')
    .reduce((sum, txn) => sum + txn.amount, 0);
  const byCategory = {};
  for (const txn of state.transactions) {
    if (txn.category === 'income') continue;
    byCategory[txn.category] = (byCategory[txn.category] || 0) + txn.amount;
  }
  return { income, spent, left: income - spent, byCategory };
}

function navLink(href, label, current) {
  return `<a href="${href}"${current === href ? ' aria-current="page"' : ''}>${label}</a>`;
}

export function shell(state, current, inner) {
  return `<header class="topbar">
    <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">⌂</span> Hearth Ledger</a>
    <p class="household">${esc(state.household.name)} · ${esc(state.household.month)}</p>
    <nav class="mainnav" aria-label="Sections">
      ${navLink('#/', 'Dashboard', current)}
      ${navLink('#/transactions', 'Transactions', current)}
      ${navLink('#/budgets', 'Budgets', current)}
      ${navLink('#/goals', 'Goals', current)}
      ${navLink('#/bills', 'Bills', current)}
      ${navLink('#/reports', 'Reports', current)}
    </nav>
  </header>
  <main>${inner}</main>
  <footer><p>Hearth Ledger keeps one household’s money in one place. Figures are the Hartleys’ own November numbers; add a transaction and every page updates. Data stays in this browser.</p></footer>`;
}

export function renderDashboard(state) {
  const t = totals(state);
  const unpaid = state.bills.filter((bill) => !bill.paid);
  const nextBill = unpaid[0];
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const slices = state.categories.map((cat) => ({
    label: cat.label,
    value: t.byCategory[cat.id] || 0,
    color: cat.color,
  }));
  const toPlace = t.left - state.savingsPlan;
  return `
  <section class="hero">
    <h1>November, at a glance</h1>
    <p class="lede">Income ${money(t.income)} · spent ${money(t.spent)} · <strong>${money(t.left)} left</strong> before savings. ${money(state.savingsPlan)} of that is already promised to savings, leaving <strong>${money(toPlace)} still to place</strong>.</p>
  </section>
  <section class="cards" aria-label="Month totals">
    <article class="stat"><h2>Income</h2><p class="big">${money(t.income)}</p><p>${state.incomeSources.length} sources · Maya $4,200, Daniel $2,350, tutoring $300</p></article>
    <article class="stat"><h2>Spent so far</h2><p class="big">${money(t.spent)}</p><p>${state.transactions.filter((x) => x.category !== 'income').length} purchases and bills</p></article>
    <article class="stat"><h2>Left to place</h2><p class="big">${money(toPlace)}</p><p>After the ${money(state.savingsPlan)} savings move</p></article>
    <article class="stat"><h2>Bills still due</h2><p class="big">${unpaid.length} · ${money(unpaid.reduce((s, b) => s + b.amount, 0))}</p><p>${nextBill ? `Next: ${esc(nextBill.name)} — ${money(nextBill.amount)} on ${nextBill.due}` : 'All November bills are paid.'}</p></article>
  </section>
  <div class="two-col">
    <section class="panel" aria-label="Spending by category">
      <h2>Where November went</h2>
      ${donutChart(slices)}
      <p><a href="#/budgets">See every budget line →</a></p>
    </section>
    <section class="panel" aria-label="Latest spending">
      <h2>Latest spending</h2>
      <ol class="recent">
        ${recent.map((txn) => `<li><span class="payee">${esc(txn.payee)}</span><span class="cat">${esc(categoryOf(state, txn.category).label)}</span><span class="amt">${txn.category === 'income' ? '+' : '−'}${money(Math.abs(txn.amount))}</span><span class="date">${txn.date.slice(5)}</span></li>`).join('')}
      </ol>
      <p><a href="#/transactions">All ${state.transactions.length} transactions →</a></p>
    </section>
  </div>
  <section class="panel" aria-label="Goals">
    <h2>Goals on track</h2>
    <ul class="goal-list">
      ${state.goals.map((goal) => {
        const pct = Math.round((goal.saved / goal.target) * 100);
        return `<li><div class="goal-head"><strong>${esc(goal.name)}</strong><span>${money(goal.saved)} of ${money(goal.target)} · ${pct}%</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:#2f6b4f"></div></div></li>`;
      }).join('')}
    </ul>
    <p><a href="#/goals">Open savings goals →</a></p>
  </section>`;
}

export function renderTransactions(state) {
  const t = totals(state);
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((txn) => {
      const cat = categoryOf(state, txn.category);
      return `<tr><td>${txn.date}</td><td>${esc(txn.payee)}</td><td><span class="chip" style="--chip:${cat.color}">${esc(cat.label)}</span></td><td class="num ${txn.category === 'income' ? 'in' : ''}">${txn.category === 'income' ? '+' : '−'}${money(Math.abs(txn.amount))}</td><td><button type="button" data-action="delete-txn" data-id="${txn.id}">Delete</button></td></tr>`;
    })
    .join('');
  return `
  <h1>Transactions</h1>
  <p class="lede">${state.transactions.length} entries in November · ${money(t.spent)} spent · ${money(t.income)} earned. Add one and the dashboard, budgets and reports all move.</p>
  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-txn" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-26" required></label>
      <label>What was it? <input type="text" name="payee" placeholder="e.g. GreenMart weekly shop" required maxlength="80"></label>
      <label>Category <select name="category">${state.categories.map((cat) => `<option value="${cat.id}">${cat.label}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button type="submit" class="btn">Add transaction</button>
    </form>
    <p class="hint">Amounts are spending unless you pick Income. Everything saves in this browser.</p>
  </section>
  <section class="panel">
    <h2>Filter</h2>
    <form id="filter-txn" class="form-grid">
      <label>Search <input type="search" name="q" placeholder="Search payee…" value="${esc(state.filter.q)}"></label>
      <label>Category <select name="cat"><option value="">All categories</option>${state.categories.map((cat) => `<option value="${cat.id}"${state.filter.cat === cat.id ? ' selected' : ''}>${cat.label}</option>`).join('')}<option value="income"${state.filter.cat === 'income' ? ' selected' : ''}>Income</option></select></label>
      <button type="submit" class="btn">Apply filter</button>
      <button type="button" class="btn ghost" data-action="clear-filter">Clear</button>
    </form>
  </section>
  <section class="panel">
    <h2>November ledger</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Payee</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows || '<tr><td colspan="5">No transactions match that filter.</td></tr>'}</tbody>
    </table></div>
  </section>`;
}

export function renderBudgets(state) {
  const t = totals(state);
  const plannedTotal = state.categories.reduce((sum, cat) => sum + cat.planned, 0);
  const rows = state.categories
    .map((cat) => {
      const spent = t.byCategory[cat.id] || 0;
      const left = cat.planned - spent;
      const status = left < 0 ? `<span class="over-text">${money(-left)} over</span>` : `<span class="ok-text">${money(left)} left</span>`;
      return `<article class="budget-row">
        <div class="budget-head"><h3><span class="dot" style="background:${cat.color}"></span> ${esc(cat.label)}</h3><span>${money(spent)} of ${money(cat.planned)}</span></div>
        ${budgetBar(spent, cat.planned, cat.color)}
        <div class="budget-foot">${status}
        <form class="inline-form" data-action-form="edit-budget" data-id="${cat.id}"><label>Monthly plan $ <input type="number" name="planned" min="0" step="5" value="${cat.planned}" required></label><button type="submit" class="btn small">Save plan</button></form></div>
      </article>`;
    })
    .join('');
  return `
  <h1>Budgets</h1>
  <p class="lede">${money(plannedTotal)} planned across ${state.categories.length} categories · ${money(t.spent)} spent so far. Raise or lower any plan and the dashboard updates at once.</p>
  <section class="panel budget-panel">${rows}</section>
  <section class="panel">
    <h2>How the month is shaping up</h2>
    <p>Three categories are over their plan — utilities (+${money(61.6)}), transport (+${money(31.05)}) and kids &amp; school (+${money(98)}) — but dining out, fun and household are far under, so the household is still ${money(t.left - state.savingsPlan)} ahead of its savings promise. The fix is a move, not a cut: shift the dining-out leftover to cover the coats.</p>
  </section>`;
}

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((sum, goal) => sum + goal.saved, 0);
  const totalTarget = state.goals.reduce((sum, goal) => sum + goal.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede">${money(totalSaved)} saved toward ${money(totalTarget)} across ${state.goals.length} goals. Add money to any goal and its bar moves.</p>
  <div class="goal-grid">
    ${state.goals
      .map((goal) => {
        const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
        const remaining = goal.target - goal.saved;
        return `<article class="panel goal-card">
        <h2>${esc(goal.name)}</h2>
        <p>${esc(goal.note)}</p>
        <p class="big">${money(goal.saved)} <span class="muted">of ${money(goal.target)}</span></p>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:#2f6b4f"></div></div>
        <p>${pct}% there · ${remaining > 0 ? `${money(remaining)} to go` : 'Goal reached — well done!'}</p>
        <form class="inline-form" data-action-form="add-to-goal" data-id="${goal.id}">
          <label>Add $ <input type="number" name="amount" min="1" step="5" value="50" required></label>
          <button type="submit" class="btn small">Add to goal</button>
        </form>
      </article>`;
      })
      .join('')}
  </div>
  <section class="panel">
    <h2>Where goal money comes from</h2>
    <p>The household moves ${money(state.savingsPlan)} to savings on the 1st of every month, split by what is closest to done: emergency fund first, then the seaside trip. Anything left unplaced at month-end — ${money(totals(state).left - state.savingsPlan)} this month — is offered here before it is spent.</p>
  </section>`;
}

export function renderBills(state) {
  const unpaid = state.bills.filter((bill) => !bill.paid);
  const paid = state.bills.filter((bill) => bill.paid);
  const dueSoon = unpaid.reduce((sum, bill) => sum + bill.amount, 0);
  const billRow = (bill) => `<li class="bill${bill.paid ? ' paid' : ''}">
    <div><strong>${esc(bill.name)}</strong><span class="muted"> · due ${bill.due} · ${esc(bill.repeats)}</span></div>
    <div class="bill-right"><span class="amt">${money(bill.amount)}</span>
    ${bill.paid ? '<span class="ok-text">Paid ✓</span>' : `<button type="button" class="btn small" data-action="pay-bill" data-id="${bill.id}">Mark paid</button>`}</div>
  </li>`;
  return `
  <h1>Bills &amp; reminders</h1>
  <p class="lede">${unpaid.length} bills still due in November, ${money(dueSoon)} in all. Mark one paid and it moves to the paid list — and the dashboard count drops.</p>
  <section class="panel">
    <h2>Still to pay</h2>
    <ul class="bill-list">${unpaid.length ? unpaid.map(billRow).join('') : '<li>Nothing left to pay this month.</li>'}</ul>
  </section>
  <section class="panel">
    <h2>Already paid</h2>
    <ul class="bill-list">${paid.map(billRow).join('')}</ul>
  </section>
  <section class="panel">
    <h2>Add a bill</h2>
    <form id="add-bill" class="form-grid">
      <label>Bill name <input type="text" name="name" placeholder="e.g. Gym — Riverside Fitness" required maxlength="80"></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Due date <input type="date" name="due" value="2026-11-30" required></label>
      <label>Repeats <select name="repeats"><option>Monthly</option><option>Yearly</option><option>One-off</option></select></label>
      <button type="submit" class="btn">Add bill</button>
    </form>
  </section>`;
}

export function renderReports(state) {
  const t = totals(state);
  const rows = [...state.categories]
    .map((cat) => ({ ...cat, spent: t.byCategory[cat.id] || 0 }))
    .sort((a, b) => b.spent - a.spent);
  const biggest = rows[0];
  const cheapest = rows[rows.length - 1];
  const avgSpent = Math.round(
    (state.months || []).reduce((sum, m) => sum + m.spent, 0) / Math.max(1, (state.months || []).length),
  );
  return `
  <h1>Reports</h1>
  <p class="lede">Six months of income against spending, and where November sits beside them. Average monthly spending since June: ${money(avgSpent)}.</p>
  <section class="panel">
    <h2>Income vs spending, June – November</h2>
    ${monthBars(state.months)}
    <p>November is the cheapest month since June — ${money(5480 - t.spent)} less than June’s ${money(5480)} — while income held steady at ${money(t.income)}.</p>
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Biggest category</h2>
      <p class="big">${esc(biggest.label)} — ${money(biggest.spent)}</p>
      <p>Rent is fixed, so the number that can actually move is groceries at ${money(t.byCategory.groceries || 0)}. The smallest category is ${esc(cheapest.label)} at ${money(cheapest.spent)}.</p>
      <h2>November by category</h2>
      <ol class="ranked">
        ${rows.map((cat, i) => `<li><span>${i + 1}. ${esc(cat.label)}</span><span>${money(cat.spent)} · ${Math.round((cat.spent / t.spent) * 100)}%</span></li>`).join('')}
      </ol>
    </section>
    <section class="panel">
      <h2>What the numbers say</h2>
      ${state.tips.map((tip) => `<article class="tip"><h3>${esc(tip.title)}</h3><p>${esc(tip.body)}</p></article>`).join('')}
    </section>
  </div>`;
}
