import { useNavigate, useParams } from "react-router";
import { ArrowLeft, TrendingUp, TrendingDown, ChevronRight, Briefcase, Landmark, Gift, ShoppingBasket, Car, Home, Tv, Receipt } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type DetailItem = {
  title: string;
  subtitle: string;
  amount: string;
  icon: LucideIcon;
  tone: "income" | "expense";
};

type DetailConfig = {
  title: string;
  summary: string;
  chip: string;
  tone: "income" | "expense";
  items: DetailItem[];
};

const detailConfig: Record<string, DetailConfig> = {
  income: {
    title: "Доходы",
    summary: "87 500 ₽ за март",
    chip: "3 поступления",
    tone: "income",
    items: [
      { title: "Зарплата", subtitle: "05 марта · ООО Ромашка", amount: "+82 000 ₽", icon: Briefcase, tone: "income" },
      { title: "Кэшбэк", subtitle: "12 марта · Бонусы OTP Green", amount: "+2 340 ₽", icon: Gift, tone: "income" },
      { title: "Проценты по вкладу", subtitle: "15 марта · Накопительный", amount: "+3 160 ₽", icon: Landmark, tone: "income" },
    ],
  },
  expenses: {
    title: "Расходы",
    summary: "66 000 ₽ за март",
    chip: "6 категорий",
    tone: "expense",
    items: [
      { title: "Продукты", subtitle: "28 500 ₽ · супермаркеты и доставка", amount: "28 500 ₽", icon: ShoppingBasket, tone: "expense" },
      { title: "Транспорт", subtitle: "12 300 ₽ · такси и бензин", amount: "12 300 ₽", icon: Car, tone: "expense" },
      { title: "Развлечения", subtitle: "8 900 ₽ · кино и кафе", amount: "8 900 ₽", icon: Tv, tone: "expense" },
      { title: "ЖКХ", subtitle: "7 200 ₽ · квартира", amount: "7 200 ₽", icon: Home, tone: "expense" },
      { title: "Подписки", subtitle: "3 400 ₽ · сервисы", amount: "3 400 ₽", icon: Receipt, tone: "expense" },
    ],
  },
};

export function AnalyticsDetailScreen() {
  const navigate = useNavigate();
  const { detailType } = useParams<{ detailType: string }>();
  const detail = detailConfig[detailType || "expenses"] || detailConfig.expenses;
  const positive = detail.tone === "income";

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>

        <div
          className="rounded-[28px] p-5 text-white mb-5 shadow-[0_18px_36px_rgba(0,0,0,0.34)]"
          style={{
            background: positive
              ? "var(--otp-hero-gradient)"
              : "var(--otp-warning-gradient)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
              {positive ? <TrendingUp className="w-6 h-6 text-white" /> : <TrendingDown className="w-6 h-6 text-white" />}
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/15 text-white/90">{detail.chip}</span>
          </div>
          <div className="text-white/75 text-xs mb-1">Раздел аналитики</div>
          <div className="text-lg mb-2" style={{ fontWeight: 700 }}>{detail.title}</div>
          <div className="text-2xl" style={{ fontWeight: 700 }}>{detail.summary}</div>
        </div>

        <div className="space-y-3">
          {detail.items.map((item) => (
            <button
              key={item.title}
              className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white border border-border text-left hover:shadow-sm transition-shadow"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.tone === "income" ? "bg-primary/10" : "bg-orange-50"}`}>
                <item.icon className={`w-5 h-5 ${item.tone === "income" ? "text-primary" : "text-[#FF7D32]"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm" style={{ fontWeight: 600 }}>{item.title}</div>
                <div className="text-[11px] text-muted-foreground">{item.subtitle}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-sm ${item.tone === "income" ? "text-primary" : "text-foreground"}`} style={{ fontWeight: 600 }}>
                  {item.amount}
                </span>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
