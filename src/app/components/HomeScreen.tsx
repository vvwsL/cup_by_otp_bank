import { useState, type ComponentType } from "react";
import { useNavigate } from "react-router";
import {
  Search,
  User,
  QrCode,
  Bell,
  MessageCircle,
  ChevronRight,
  Eye,
  EyeOff,
  Settings,
  Plane,
  GraduationCap,
  TrendingUp,
  Gift,
  AlertCircle,
  CreditCard,
  Wallet,
  PiggyBank,
  Landmark,
  LucideIcon,
  Home as HomeIcon,
  Plus,
} from "lucide-react";

const SbpIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M14 20L14 44L25 32L14 20Z" fill="#5F59A7" />
    <path d="M14 44L30 34L25 32L14 44Z" fill="#9952A0" />
    <path d="M28 10V28L34 24V16L28 10Z" fill="#E6B236" />
    <path d="M28 10L48 24H34L28 16V10Z" fill="#E17E3A" />
    <path d="M28 28L34 24H48L30 34L28 28Z" fill="#CC285A" />
    <path d="M28 34V54L34 42V34H28Z" fill="#79AF3C" />
    <path d="M34 42L48 38L28 54L34 42Z" fill="#348741" />
    <path d="M14 24L50 38L42 38L14 27V24Z" fill="#4287C8" />
    <path d="M25 32L14 20V24L42 38H50L25 32Z" fill="#4287C8" opacity="0.98" />
  </svg>
);

const quickActions: Array<{
  icon: ComponentType<{ className?: string }>;
  label: string;
  path: string;
  cardTone: string;
  iconTone: string;
  iconClassName?: string;
}> = [
  {
    icon: SbpIcon,
    label: "Перевести\nпо телефону",
    path: "/payments",
    cardTone: "var(--otp-surface-elevated)",
    iconTone: "rgba(158, 111, 195, 0.14)",
  },
  {
    icon: Plus,
    label: "Пополнить\nсчёт",
    path: "/products/account",
    cardTone: "var(--otp-surface-elevated)",
    iconTone: "rgba(158, 111, 195, 0.14)",
    iconClassName: "text-primary",
  },
  {
    icon: QrCode,
    label: "Сканировать\nQR-код",
    path: "/payments",
    cardTone: "var(--otp-surface-elevated)",
    iconTone: "rgba(127, 160, 200, 0.16)",
    iconClassName: "text-[var(--otp-blue)]",
  },
];

const scenarios = [
  { icon: HomeIcon, title: "Дом", desc: "Оплата ЖКХ через 3 дня", color: "bg-orange-50 text-orange-600", path: "/scenarios/home" },
  { icon: Plane, title: "Путешествия", desc: "Подготовьтесь к поездке", color: "bg-blue-50 text-blue-600", path: "/scenarios/travel" },
  { icon: GraduationCap, title: "Образование", desc: "Платёж 20 марта", color: "bg-purple-50 text-purple-600", path: "/scenarios/education" },
];

const balanceItems = [
  { label: "Счёт", amount: "189 400 ₽", path: "/products/account" },
  { label: "Карта", amount: "56 490 ₽", path: "/products/card-main" },
  { label: "Вклад", amount: "350 000 ₽", path: "/products/deposit" },
];

type HomeProductCard = {
  id: string;
  icon: LucideIcon;
  section: string;
  name: string;
  amount: string;
  note: string;
  path: string;
  iconBackground: string;
  panelTone: string;
};

const homeProductCards: HomeProductCard[] = [
  {
    id: "card-main",
    icon: CreditCard,
    section: "Карты",
    name: "OTP Green",
    amount: "56 490 ₽",
    note: "Кэшбэк 2 340 ₽ в этом месяце",
    path: "/products/card-main",
    iconBackground: "var(--otp-purple-gradient)",
    panelTone: "var(--otp-surface-alt)",
  },
  {
    id: "account",
    icon: Wallet,
    section: "Счета",
    name: "Основной счёт",
    amount: "189 400 ₽",
    note: "Доступно для платежей и переводов",
    path: "/products/account",
    iconBackground: "var(--otp-metal-gradient)",
    panelTone: "var(--otp-surface-alt)",
  },
  {
    id: "deposit",
    icon: PiggyBank,
    section: "Накопления",
    name: "Накопительный вклад",
    amount: "350 000 ₽",
    note: "Ставка 12% • до 01.09.2026",
    path: "/products/deposit",
    iconBackground: "var(--otp-blue-gradient)",
    panelTone: "var(--otp-surface-alt)",
  },
  {
    id: "credit",
    icon: Landmark,
    section: "Кредиты",
    name: "Потребительский",
    amount: "Остаток 245 000 ₽",
    note: "Платёж 12 400 ₽ • 18 марта",
    path: "/products/credit",
    iconBackground: "var(--otp-orange-gradient)",
    panelTone: "var(--otp-surface-alt)",
  },
];

export function HomeScreen() {
  const navigate = useNavigate();
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="min-w-0 flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Оплатить свет, перевести маме..."
              className="w-full bg-muted rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none"
            />
          </div>
          <button className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
            <Bell className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => navigate("/support")}
            className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate("/customization")}
            className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <User className="w-4 h-4 text-primary" />
          </button>
        </div>
      </div>

      <div
        className="mx-5 p-4 rounded-2xl text-white mb-4 shadow-[0_14px_36px_rgba(126,86,161,0.18)]"
        style={{
          background: "var(--otp-hero-gradient)",
        }}
      >
        <div className="flex items-center justify-between mb-1">
          <span className="text-white/80 text-xs">Общий баланс</span>
          <button onClick={() => setBalanceVisible(!balanceVisible)}>
            {balanceVisible ? <Eye className="w-4 h-4 text-white/70" /> : <EyeOff className="w-4 h-4 text-white/70" />}
          </button>
        </div>
        <div className="text-2xl mb-3" style={{ fontWeight: 700 }}>
          {balanceVisible ? "245 890,50 ₽" : "••• ••• ₽"}
        </div>
        <div className="flex gap-3">
          {balanceItems.map((item) => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="bg-white/20 rounded-lg px-3 py-1.5 text-xs text-left min-w-0 transition-colors hover:bg-white/25"
            >
              <span className="text-white/70">{item.label}</span>
              <div style={{ fontWeight: 500 }}>{item.amount}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="flex items-start justify-between gap-2.5">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="w-[104px] shrink-0 appearance-none border-0 bg-transparent p-0 text-center shadow-none outline-none"
            >
              <div
                className="h-[68px] rounded-[16px] flex items-center justify-center"
                style={{
                  backgroundColor: action.cardTone,
                  border: `1px solid ${action.cardTone}`,
                  backgroundImage: "none",
                  background: action.cardTone,
                  boxShadow: "none",
                  WebkitAppearance: "none",
                  appearance: "none",
                }}
              >
                <div
                  className="w-[42px] h-[42px] rounded-[14px] flex items-center justify-center"
                  style={{
                    backgroundColor: action.iconTone,
                    backgroundImage: "none",
                    background: action.iconTone,
                    boxShadow: "none",
                    WebkitAppearance: "none",
                    appearance: "none",
                  }}
                >
                  <action.icon className={`w-[22px] h-[22px] ${action.iconClassName ?? "text-primary"}`} />
                </div>
              </div>
              <span className="mt-1.5 block whitespace-pre-line text-[10px] text-center text-foreground leading-tight">
                {action.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span className="text-xs text-amber-800" style={{ fontWeight: 600 }}>Важно сегодня</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-amber-900">Платёж по кредиту 18 марта</span>
              <span className="text-xs text-amber-700" style={{ fontWeight: 500 }}>12 400 ₽</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-amber-900">Оплата ЖКХ до 20 марта</span>
              <span className="text-xs text-amber-700" style={{ fontWeight: 500 }}>4 850 ₽</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="flex gap-3">
          <div className="flex-1 bg-muted rounded-xl p-3">
            <div className="flex items-center gap-1 mb-2">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              <span className="text-[11px] text-muted-foreground">Цель «Отпуск»</span>
            </div>
            <div className="text-sm mb-1" style={{ fontWeight: 600 }}>45 000 / 100 000 ₽</div>
            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "45%" }} />
            </div>
          </div>
          <div className="flex-1 bg-muted rounded-xl p-3">
            <div className="flex items-center gap-1 mb-2">
              <Gift className="w-3.5 h-3.5 text-purple-500" />
              <span className="text-[11px] text-muted-foreground">Кэшбэк</span>
            </div>
            <div className="text-sm mb-1" style={{ fontWeight: 600 }}>2 340 ₽</div>
            <div className="text-[10px] text-muted-foreground">В этом месяце</div>
          </div>
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm" style={{ fontWeight: 600 }}>Мои продукты</h3>
          <button onClick={() => navigate("/products")} className="text-xs text-primary">Все</button>
        </div>
        <div className="space-y-3">
          {homeProductCards.map((product) => (
            <button
              key={product.id}
              onClick={() => navigate(product.path)}
              className="w-full overflow-hidden rounded-[22px] border border-border bg-white text-left shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition-shadow hover:shadow-[0_14px_28px_rgba(0,0,0,0.28)]"
            >
              <div className="flex items-start gap-3 px-4 pt-3 pb-2.5">
                <div
                  className="w-11 h-11 rounded-[18px] flex items-center justify-center shrink-0 border border-white/10 shadow-[0_10px_18px_rgba(0,0,0,0.24)]"
                  style={{ background: product.iconBackground }}
                >
                  <product.icon className="w-[18px] h-[18px] text-white" />
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="text-[10px] text-muted-foreground mb-0.5">{product.section}</div>
                  <div className="text-[15px] text-foreground leading-tight mb-0.5" style={{ fontWeight: 600 }}>
                    {product.name}
                  </div>
                  <div className="text-[13px] text-foreground" style={{ fontWeight: 600 }}>{product.amount}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
              </div>
              <div className="px-4 py-2.5 text-[13px] text-foreground/80 border-t border-border" style={{ background: product.panelTone }}>
                {product.note}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm" style={{ fontWeight: 600 }}>Для вас</h3>
          <button className="flex items-center gap-0.5">
            <Settings className="w-3.5 h-3.5 text-muted-foreground" />
          </button>
        </div>
        <div className="space-y-2.5">
          {scenarios.map((s) => (
            <button
              key={s.title}
              onClick={() => navigate(s.path)}
              className="w-full flex items-center gap-3 p-3 bg-muted rounded-xl text-left"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="text-sm" style={{ fontWeight: 500 }}>{s.title}</div>
                <div className="text-[11px] text-muted-foreground">{s.desc}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
