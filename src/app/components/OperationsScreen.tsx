import { useNavigate } from "react-router";
import {
  ArrowLeft,
  ChevronDown,
  ShoppingBasket,
  ArrowLeftRight,
  Car,
  Landmark,
  Coffee,
  PiggyBank,
  ChevronRight,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type OperationItem = {
  title: string;
  subtitle: string;
  counterparty?: string;
  amount: string;
  tone: "income" | "expense";
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  badge?: string;
};

type OperationGroup = {
  label: string;
  total?: string;
  items: OperationItem[];
};

const filterChips = [
  { label: "Дата", expandable: true },
  { label: "Счета и карты", expandable: true },
  { label: "Без переводов", expandable: false },
] as const;

const operationGroups: OperationGroup[] = [
  {
    label: "Сегодня",
    total: "+290 ₽",
    items: [
      {
        title: "Пятёрочка",
        subtitle: "Продукты",
        counterparty: "Дебетовая карта",
        amount: "-1 240 ₽",
        tone: "expense",
        icon: ShoppingBasket,
        iconBg: "rgba(255, 125, 50, 0.16)",
        iconColor: "var(--otp-orange)",
      },
      {
        title: "Перевод от Анны С.",
        subtitle: "Поступление по СБП",
        counterparty: "Основной счёт",
        amount: "+1 850 ₽",
        tone: "income",
        icon: ArrowLeftRight,
        iconBg: "rgba(193, 255, 5, 0.14)",
        iconColor: "var(--otp-lime)",
      },
      {
        title: "Яндекс Go",
        subtitle: "Транспорт",
        counterparty: "Дебетовая карта",
        amount: "-320 ₽",
        tone: "expense",
        icon: Car,
        iconBg: "var(--otp-blue-soft)",
        iconColor: "var(--otp-blue-deep)",
      },
    ],
  },
  {
    label: "14 марта",
    total: "+25 930 ₽",
    items: [
      {
        title: "Аванс",
        subtitle: "Зачисление зарплаты",
        counterparty: "Основной счёт",
        amount: "+24 000 ₽",
        tone: "income",
        icon: Landmark,
        iconBg: "var(--otp-purple-soft)",
        iconColor: "var(--otp-lime)",
      },
      {
        title: "Кэшбэк OTP Green",
        subtitle: "Бонусы банка",
        counterparty: "Дебетовая карта",
        amount: "+2 340 ₽",
        tone: "income",
        icon: TrendingUp,
        iconBg: "rgba(158, 111, 195, 0.18)",
        iconColor: "var(--otp-lime)",
      },
      {
        title: "Green Cup",
        subtitle: "Кофейня",
        counterparty: "Дебетовая карта",
        amount: "-410 ₽",
        tone: "expense",
        icon: Coffee,
        iconBg: "rgba(255, 125, 50, 0.16)",
        iconColor: "var(--otp-orange)",
      },
    ],
  },
  {
    label: "12 марта",
    total: "-2 780 ₽",
    items: [
      {
        title: "Перевод на накопления",
        subtitle: "Пополнение вклада",
        counterparty: "Накопительный вклад",
        amount: "-2 000 ₽",
        tone: "expense",
        icon: PiggyBank,
        iconBg: "rgba(127, 160, 200, 0.18)",
        iconColor: "var(--otp-blue-deep)",
      },
      {
        title: "Подписка Яндекс Плюс",
        subtitle: "Подписки",
        counterparty: "Дебетовая карта",
        amount: "-399 ₽",
        tone: "expense",
        icon: TrendingDown,
        iconBg: "rgba(186, 187, 186, 0.14)",
        iconColor: "var(--otp-metal-deep)",
      },
      {
        title: "Пополнение телефона",
        subtitle: "Связь",
        counterparty: "Основной счёт",
        amount: "-381 ₽",
        tone: "expense",
        icon: ArrowLeftRight,
        iconBg: "rgba(158, 111, 195, 0.16)",
        iconColor: "var(--otp-lime)",
      },
    ],
  },
];

export function OperationsScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-6">
      <div className="px-5 pt-3 pb-2">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-3">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <h1 className="text-lg mb-4" style={{ fontWeight: 700 }}>Все операции</h1>

        <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden mb-4">
          <div className="flex gap-2 w-max pr-5">
            {filterChips.map((chip) => (
              <button
                key={chip.label}
                className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-foreground"
              >
                <span>{chip.label}</span>
                {chip.expandable && <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="rounded-[24px] bg-muted p-4">
            <div className="text-[12px] text-muted-foreground mb-1">Траты</div>
            <div className="text-[18px] leading-none mb-4" style={{ fontWeight: 700 }}>66 000 ₽</div>
            <div className="h-4 rounded-full overflow-hidden flex" style={{ backgroundColor: "var(--otp-surface-alt)" }}>
              <div className="h-full" style={{ width: '36%', backgroundColor: 'var(--otp-purple)' }} />
              <div className="h-full" style={{ width: '22%', backgroundColor: 'var(--otp-blue-deep)' }} />
              <div className="h-full" style={{ width: '10%', backgroundColor: 'var(--otp-blue)' }} />
              <div className="h-full" style={{ width: '8%', backgroundColor: 'var(--otp-orange)' }} />
              <div className="h-full" style={{ width: '8%', backgroundColor: 'var(--otp-lime-deep)' }} />
              <div className="h-full" style={{ width: '5%', backgroundColor: 'var(--otp-metal-deep)' }} />
              <div className="h-full flex-1" style={{ backgroundColor: "rgba(255,255,255,0.10)" }} />
            </div>
          </div>
          <div className="rounded-[24px] bg-muted p-4">
            <div className="text-[12px] text-muted-foreground mb-1">Доходы</div>
            <div className="text-[18px] leading-none mb-4" style={{ fontWeight: 700 }}>87 500 ₽</div>
            <div className="h-4 rounded-full overflow-hidden" style={{ backgroundColor: "var(--otp-surface-alt)" }}>
              <div className="h-full rounded-full" style={{ width: '100%', backgroundColor: 'var(--otp-blue-deep)' }} />
            </div>
          </div>
        </div>

        <button className="w-full rounded-[24px] bg-muted px-4 py-4 text-left mb-5 transition-shadow hover:shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-base mb-1" style={{ fontWeight: 600 }}>Аналитика в карточках</div>
              <div className="text-sm text-muted-foreground">Показываем, на что чаще всего уходят деньги</div>
            </div>
            <div className="relative w-14 h-12 shrink-0">
              <div className="absolute right-0 top-1 w-10 h-10 rounded-2xl bg-primary/20" />
              <div className="absolute left-0 bottom-0 w-10 h-10 rounded-2xl bg-primary/35" />
            </div>
          </div>
        </button>

        {operationGroups.map((group) => (
          <section key={group.label} className="mb-5 last:mb-0">
            <div className="flex items-end justify-between mb-3">
              <h2 className="text-lg" style={{ fontWeight: 700 }}>{group.label}</h2>
              {group.total && <span className="text-sm text-muted-foreground">{group.total}</span>}
            </div>
            <div className="space-y-3">
              {group.items.map((item) => (
                <button
                  key={`${group.label}-${item.title}`}
                  className="w-full flex items-center gap-3 rounded-[22px] bg-white border border-border px-3 py-3 text-left transition-shadow hover:shadow-sm"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.iconBg }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.iconColor }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-base truncate" style={{ fontWeight: 600 }}>{item.title}</div>
                    <div className="text-sm text-muted-foreground truncate">{item.subtitle}</div>
                    {(item.badge || item.counterparty) && (
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        {item.badge && (
                          <span className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                            {item.badge}
                          </span>
                        )}
                        {item.counterparty && <span className="text-[11px] text-muted-foreground">{item.counterparty}</span>}
                      </div>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <div
                      className={`text-base ${item.tone === 'income' ? 'text-primary' : 'text-foreground'}`}
                      style={{ fontWeight: 700 }}
                    >
                      {item.amount}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto mt-1" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
