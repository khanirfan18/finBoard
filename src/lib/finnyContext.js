// Builds a compact, read-only snapshot of the signed-in user's data for Finny.
// Built in the browser per request and never stored anywhere.

const MAX_RECENT = 40;

function money(n, symbol) {
  const v = Math.round(Number(n) * 100) / 100;
  return `${v < 0 ? "-" : ""}${symbol}${Math.abs(v).toLocaleString("en-US")}`;
}

export function buildFinnyContext({ user, transactions = [], currency, budgets = [], goals = [] }) {
  const symbol = currency?.symbol || currency?.code || "";
  const name = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "User";
  const lines = [`Name: ${name}`, `Currency: ${currency?.code || "n/a"} (${symbol})`];

  const txs = Array.isArray(transactions) ? transactions : [];
  const income = txs.filter((t) => Number(t.Amount) > 0).reduce((s, t) => s + Number(t.Amount), 0);
  const expenses = txs.filter((t) => Number(t.Amount) < 0).reduce((s, t) => s + Math.abs(Number(t.Amount)), 0);
  lines.push(
    `Transactions: ${txs.length}`,
    `Total income: ${money(income, symbol)}`,
    `Total expenses: ${money(expenses, symbol)}`,
    `Net savings: ${money(income - expenses, symbol)}`
  );

  const byCategory = {};
  txs.forEach((t) => {
    const a = Number(t.Amount);
    if (a < 0) byCategory[t.category || "Other"] = (byCategory[t.category || "Other"] || 0) + Math.abs(a);
  });
  const cats = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
  if (cats.length) {
    lines.push("Spending by category: " + cats.map(([c, v]) => `${c} ${money(v, symbol)}`).join(", "));
  }

  if (budgets.length) {
    lines.push(
      "Budgets (category: limit, spent): " +
        budgets.map((b) => `${b.category}: ${money(b.amount, symbol)}, spent ${money(byCategory[b.category] || 0, symbol)}`).join("; ")
    );
  } else {
    lines.push("Budgets: none set");
  }

  if (goals.length) {
    lines.push(
      "Goals (name: saved/target, deadline): " +
        goals.map((g) => `${g.name}: ${money(g.saved_amount || 0, symbol)}/${money(g.target, symbol)}, ${g.deadline}`).join("; ")
    );
  } else {
    lines.push("Goals: none set");
  }

  const recent = txs.slice(-MAX_RECENT).reverse();
  if (recent.length) {
    lines.push(
      `Most recent ${recent.length} transactions (date | description | category | amount):`,
      ...recent.map((t) => `${t.Date} | ${String(t.Description).slice(0, 40)} | ${t.category || "Other"} | ${money(t.Amount, symbol)}`)
    );
  }

  return lines.join("\n");
}
