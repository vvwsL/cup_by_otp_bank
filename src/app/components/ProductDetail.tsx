import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  CreditCard,
  Wallet,
  PiggyBank,
  Landmark,
  Shield,
  Copy,
  Lock,
  Settings,
  ChevronRight,
  TrendingUp,
  Calendar,
  Snowflake,
  RefreshCcw,
  SlidersHorizontal,
  LucideIcon,
} from "lucide-react";

const balanceGradient = "var(--otp-hero-gradient)";

type ProductConfig = {
  icon: LucideIcon;
  type: string;
  name: string;
  balance: string;
  gradient: string;
  details: { label: string; value: string }[];
  actions: { icon: LucideIcon; label: string }[];
  recommendation?: string;
};

const productsData: Record<string, ProductConfig> = {
  "card-main": {
    icon: CreditCard,
    type: "Дебетовая карта",
    name: "OTP Green",
    balance: "56 490 ₽",
    gradient: balanceGradient,
    details: [
      { label: "Номер", value: "•••• 4523" },
      { label: "Срок", value: "08/28" },
      { label: "Кэшбэк", value: "2 340 ₽ в этом месяце" },
      { label: "Лимит снятия", value: "300 000 ₽/день" },
    ],
    actions: [
      { icon: Snowflake, label: "Заморозить карту" },
      { icon: Lock, label: "Заблокировать карту" },
      { icon: RefreshCcw, label: "Перевыпустить карту" },
      { icon: SlidersHorizontal, label: "Установить лимит карты" },
    ],
  },
  account: {
    icon: Wallet,
    type: "Текущий счёт",
    name: "Основной счёт",
    balance: "189 400 ₽",
    gradient: "var(--otp-blue-gradient)",
    details: [
      { label: "Номер счёта", value: "407•••••3456" },
      { label: "БИК", value: "044525000" },
      { label: "Валюта", value: "RUB" },
    ],
    actions: [
      { icon: Copy, label: "Скопировать реквизиты" },
      { icon: Settings, label: "Настройки счёта" },
    ],
  },
  deposit: {
    icon: PiggyBank,
    type: "Вклад",
    name: "Накопительный",
    balance: "350 000 ₽",
    gradient: "var(--otp-purple-gradient)",
    details: [
      { label: "Ставка", value: "12% годовых" },
      { label: "Срок", value: "до 01.09.2026" },
      { label: "Начислено %", value: "14 580 ₽" },
      { label: "Капитализация", value: "Ежемесячно" },
    ],
    actions: [
      { icon: TrendingUp, label: "Пополнить вклад" },
      { icon: Settings, label: "Условия вклада" },
    ],
    recommendation: "Установите цель накопления, чтобы отслеживать прогресс",
  },
  credit: {
    icon: Landmark,
    type: "Кредит",
    name: "Потребительский",
    balance: "Остаток: 245 000 ₽",
    gradient: "var(--otp-orange-gradient)",
    details: [
      { label: "Сумма кредита", value: "500 000 ₽" },
      { label: "Ставка", value: "11.9% годовых" },
      { label: "Ежемесячный платёж", value: "12 400 ₽" },
      { label: "Следующий платёж", value: "18 марта 2026" },
      { label: "Остаток долга", value: "245 000 ₽" },
    ],
    actions: [
      { icon: Calendar, label: "График платежей" },
      { icon: TrendingUp, label: "Досрочное погашение" },
      { icon: Settings, label: "Детали кредита" },
    ],
  },
  insurance: {
    icon: Shield,
    type: "Страховка",
    name: "Жизнь и здоровье",
    balance: "Активна",
    gradient: "var(--otp-metal-gradient)",
    details: [
      { label: "Тип", value: "Комплексная" },
      { label: "Покрытие", value: "2 000 000 ₽" },
      { label: "Стоимость", value: "890 ₽/мес" },
      { label: "Продление", value: "15.06.2026" },
    ],
    actions: [{ icon: Settings, label: "Условия полиса" }],
  },
};

export function ProductDetail() {
  const navigate = useNavigate();
  const { productId } = useParams<{ productId: string }>();
  const product = productsData[productId || "card-main"];

  if (!product) {
    return (
      <div className="p-5">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <p className="text-muted-foreground">Продукт не найден</p>
      </div>
    );
  }

  const Icon = product.icon;

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>

        <div
          className="p-5 rounded-[28px] text-white mb-5 shadow-[0_18px_36px_rgba(0,0,0,0.34)]"
          style={{ background: product.gradient }}
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-white/14 border border-white/20 flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="text-white/72 text-xs">{product.type}</div>
              <div className="text-lg" style={{ fontWeight: 700 }}>
                {product.name}
              </div>
            </div>
          </div>
          <div className="text-2xl" style={{ fontWeight: 700 }}>
            {product.balance}
          </div>
        </div>

        <div className="space-y-3 mb-5">
          {product.details.map((d, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <span className="text-xs text-muted-foreground">{d.label}</span>
              <span className="text-sm" style={{ fontWeight: 500 }}>
                {d.value}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-1 mb-5">
          {product.actions.map((a, i) => (
            <button key={i} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left">
              <a.icon className="w-4 h-4 text-primary" />
              <span className="text-sm flex-1">{a.label}</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        {product.recommendation && (
          <div className="p-4 bg-accent rounded-xl">
            <div className="text-xs text-primary mb-1" style={{ fontWeight: 500 }}>
              💡 Совет
            </div>
            <div className="text-sm">{product.recommendation}</div>
          </div>
        )}
      </div>
    </div>
  );
}
