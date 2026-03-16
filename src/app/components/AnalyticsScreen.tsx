import { useNavigate } from "react-router";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import {
  CalendarClock,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  List,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

const categoryData = [
  { name: "Продукты", value: 28500, color: "var(--otp-purple)" },
  { name: "Транспорт", value: 12300, color: "var(--otp-blue-deep)" },
  { name: "Развлечения", value: 8900, color: "var(--otp-lime-deep)" },
  { name: "ЖКХ", value: 7200, color: "var(--otp-orange)" },
  { name: "Подписки", value: 3400, color: "var(--otp-metal-deep)" },
  { name: "Другое", value: 5700, color: "var(--otp-blue)" },
];

const subscriptions = [
  { name: "Яндекс Плюс", amount: "399 ₽", date: "20 марта" },
  { name: "Kaspersky", amount: "299 ₽", date: "1 апреля" },
  { name: "Яндекс360", amount: "299 ₽", date: "3 апреля" },
];

const filterButtons = ["Дата", "Счета и карты"] as const;

const totalExpense = categoryData.reduce((s, c) => s + c.value, 0);

const summaryCards = [
  {
    key: "income",
    title: "Доходы",
    amount: "87 500 ₽",
    tone: "rgba(193, 255, 5, 0.10)",
    icon: TrendingUp,
    iconColor: "var(--otp-lime)",
    path: "/analytics/income",
  },
  {
    key: "expenses",
    title: "Расходы",
    amount: "66 000 ₽",
    tone: "rgba(255, 125, 50, 0.12)",
    icon: TrendingDown,
    iconColor: "var(--otp-orange)",
    path: "/analytics/expenses",
  },
] as const;

export function AnalyticsScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-5 pt-4 pb-2">
        <h1 className="text-lg" style={{ fontWeight: 700 }}>Аналитика</h1>
        <div className="mt-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-2 w-max pr-5">
            {filterButtons.map((label) => (
              <button
                key={label}
                className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-foreground"
              >
                <span>{label}</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="grid grid-cols-2 gap-3">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.key}
                onClick={() => navigate(card.path)}
                className="rounded-[24px] px-4 py-4 text-left transition-shadow hover:shadow-sm"
                style={{ backgroundColor: card.tone }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4 shrink-0" style={{ color: card.iconColor }} />
                      <span className="text-sm text-muted-foreground">{card.title}</span>
                    </div>
                    <div className="text-[22px] leading-none text-foreground" style={{ fontWeight: 700 }}>
                      {card.amount}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0 mt-5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-5 mb-5">
        <h3 className="text-sm mb-3" style={{ fontWeight: 600 }}>Куда уходят деньги</h3>
        <div className="flex items-center gap-4">
          <div className="w-28 h-28">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={50}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="var(--otp-surface)"
                >
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 space-y-1.5">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.color }} />
                  <span className="text-[11px]">{c.name}</span>
                </div>
                <span className="text-[11px]" style={{ fontWeight: 500 }}>
                  {Math.round((c.value / totalExpense) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 mb-5">
        <button
          onClick={() => navigate("/analytics/operations")}
          className="w-full rounded-[24px] bg-muted px-4 py-4 text-left transition-shadow hover:shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-[16px] bg-accent flex items-center justify-center border border-border shrink-0">
                <List className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <div className="text-sm" style={{ fontWeight: 600 }}>Все операции</div>
                <div className="text-[11px] text-muted-foreground">История списаний и поступлений по счетам и картам</div>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
          </div>
        </button>
      </div>

      <div className="mx-5 mb-5 p-3 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span className="text-xs text-amber-800" style={{ fontWeight: 600 }}>Прогноз расходов</span>
        </div>
        <div className="text-sm">Обязательные расходы до конца месяца: <span style={{ fontWeight: 600 }}>24 650 ₽</span></div>
        <div className="text-[11px] text-amber-700 mt-1">Кредит, ЖКХ, подписки</div>
      </div>

      <div className="px-5 mb-5">
        <div className="flex items-center gap-2 mb-3">
          <CalendarClock className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm" style={{ fontWeight: 600 }}>Скоро спишется</h3>
        </div>
        <div className="space-y-2.5">
          {subscriptions.map((s, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-xl">
              <div>
                <div className="text-sm">{s.name}</div>
                <div className="text-[11px] text-muted-foreground">{s.date}</div>
              </div>
              <span className="text-sm" style={{ fontWeight: 500 }}>{s.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-5">
        <h3 className="text-sm mb-3" style={{ fontWeight: 600 }}>Лимиты по категориям</h3>
        <div className="space-y-3">
          {[
            { name: "Продукты", spent: 28500, limit: 35000, color: "var(--otp-purple)" },
            { name: "Развлечения", spent: 8900, limit: 10000, color: "var(--otp-lime-deep)" },
            { name: "Транспорт", spent: 12300, limit: 12000, color: "var(--otp-orange)" },
          ].map((l) => (
            <div key={l.name}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs">{l.name}</span>
                <span className="text-[11px] text-muted-foreground">
                  {(l.spent / 1000).toFixed(1)}k / {(l.limit / 1000).toFixed(1)}k ₽
                </span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min((l.spent / l.limit) * 100, 100)}%`,
                    backgroundColor: l.spent > l.limit ? "var(--otp-orange)" : l.color,
                  }}
                />
              </div>
              {l.spent > l.limit && (
                <div className="text-[10px] text-destructive mt-0.5">Лимит превышен</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
