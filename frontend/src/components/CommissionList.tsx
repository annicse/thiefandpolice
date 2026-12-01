import type { Commission } from "../api";
import { formatMoney } from "../money";
import { ROLE_INFO } from "../roles";

// This round's public commission for every outlaw role in play.
// Stake = rate x loot of that role. If the King picks it as the target:
// right guess = he earns the stake, wrong guess = he loses it.
export default function CommissionList({ commissions }: { commissions: Commission[] }) {
  return (
    <section aria-label="Commission rates" className="space-y-2 rounded-xl bg-slate-800 p-3">
      <h3 className="text-sm font-semibold">Commission rates this round</h3>
      <ul className="space-y-1 text-sm">
        {commissions.map((c) => (
          <li key={c.role} className="flex items-center justify-between gap-2">
            <span>{ROLE_INFO[c.role].title}</span>
            <span className="font-mono text-slate-300">
              {c.ratePercent}% · stake {formatMoney(c.stake)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
