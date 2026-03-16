import { useNavigate } from "react-router";
import {
  CreditCard,
  Wallet,
  PiggyBank,
  Landmark,
  Shield,
  Plus,
  ChevronRight,
  TrendingUp,
  LucideIcon,
} from "lucide-react";

const balanceGradient = "var(--otp-hero-gradient)";

type ProductItem = {
  id: string;
  icon: LucideIcon;
  type: string;
  name: string;
  balance: string;
  action: string | null;
  iconBackground: string;
  accentColor: string;
};

const myProducts: ProductItem[] = [
  {
    id: "card-main",
    icon: CreditCard,
    type: "Дебетовая карта",
    name: "OTP Green",
    balance: "56 490 ₽",
    action: "Кэшбэк 2 340 ₽",
    iconBackground: balanceGradient,
    accentColor: "#9E6FC3",
  },
  {
    id: "account",
    icon: Wallet,
    type: "Текущий счёт",
    name: "Основной счёт",
    balance: "189 400 ₽",
    action: null,
    iconBackground: "var(--otp-blue-gradient)",
    accentColor: "#5F8FC7",
  },
  {
    id: "deposit",
    icon: PiggyBank,
    type: "Вклад",
    name: "Накопительный",
    balance: "350 000 ₽",
    action: "Ставка 12% • до 01.09.2026",
    iconBackground: "var(--otp-purple-gradient)",
    accentColor: "#9E6FC3",
  },
  {
    id: "credit",
    icon: Landmark,
    type: "Кредит",
    name: "Потребительский",
    balance: "Остаток: 245 000 ₽",
    action: "Платёж 12 400 ₽ • 18 марта",
    iconBackground: "var(--otp-orange-gradient)",
    accentColor: "#FF7D32",
  },
  {
    id: "insurance",
    icon: Shield,
    type: "Страховка",
    name: "Жизнь и здоровье",
    balance: "Активна",
    action: "Продление 15.06.2026",
    iconBackground: "var(--otp-metal-gradient)",
    accentColor: "#7C8690",
  },
];

const newProducts = [
  {
    icon: CreditCard,
    name: "Дебетовая карта",
    desc: "Бесплатное обслуживание и кэшбэк",
    tag: "OTP Green",
    iconBackground: balanceGradient,
  },
  {
    icon: CreditCard,
    name: "Кредитная карта",
    desc: "до 120 дней без %",
    tag: "Популярное",
    iconBackground: "var(--otp-purple-gradient)",
  },
  {
    icon: PiggyBank,
    name: "Вклад «Максимум»",
    desc: "до 14% годовых",
    tag: "Выгодно",
    iconBackground: "var(--otp-blue-gradient)",
  },
  {
    icon: Shield,
    name: "Страховка жилья",
    desc: "от 350 ₽/мес",
    tag: null,
    iconBackground: "var(--otp-orange-gradient)",
  },
  {
    icon: TrendingUp,
    name: "Инвестиции",
    desc: "Брокерский счёт",
    tag: "Новое",
    iconBackground: "var(--otp-metal-gradient)",
  },
];

function ProductIconTile({
  icon: Icon,
  background,
  size = "w-14 h-14",
  iconSize = "w-6 h-6",
}: {
  icon: LucideIcon;
  background: string;
  size?: string;
  iconSize?: string;
}) {
  return (
    <div
      className={`${size} rounded-2xl flex items-center justify-center shrink-0 border border-white/10 shadow-[0_10px_22px_rgba(0,0,0,0.25)]`}
      style={{ background }}
    >
      <Icon className={`${iconSize} text-white`} />
    </div>
  );
}

export function ProductsScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-5 pt-4 pb-2">
        <h1 className="text-lg" style={{ fontWeight: 700 }}>
          Продукты
        </h1>
        <p className="text-xs text-muted-foreground mb-4">
          Управление и новые возможности
        </p>
      </div>

      <div className="px-5 mb-5">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>
          МОИ ПРОДУКТЫ
        </h3>
        <div className="space-y-3">
          {myProducts.map((p) => (
            <button
              key={p.id}
              onClick={() => navigate(`/products/${p.id}`)}
              className="w-full flex items-center gap-4 p-4 bg-white border border-border rounded-[24px] text-left shadow-[0_12px_28px_rgba(0,0,0,0.24)] transition-shadow hover:shadow-[0_16px_34px_rgba(0,0,0,0.30)]"
            >
              <ProductIconTile icon={p.icon} background={p.iconBackground} />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-muted-foreground mb-0.5">{p.type}</div>
                <div className="text-sm text-foreground" style={{ fontWeight: 600 }}>
                  {p.name}
                </div>
                <div className="text-xs text-muted-foreground">{p.balance}</div>
                {p.action && (
                  <div className="text-[10px] mt-1" style={{ color: p.accentColor, fontWeight: 600 }}>
                    {p.action}
                  </div>
                )}
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mb-5">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>
          ЕЩЁ ПРОДУКТЫ ОТ ОТП БАНКА
        </h3>
        <div className="space-y-2">
          {newProducts.map((p, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-3 p-3 bg-muted rounded-xl text-left"
            >
              <ProductIconTile
                icon={p.icon}
                background={p.iconBackground}
                size="w-11 h-11"
                iconSize="w-5 h-5"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm" style={{ fontWeight: 500 }}>
                    {p.name}
                  </span>
                  {p.tag && (
                    <span className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
                      {p.tag}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-muted-foreground">{p.desc}</div>
              </div>
              <Plus className="w-4 h-4 text-primary" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
