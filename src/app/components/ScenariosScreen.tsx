import { useNavigate } from "react-router";
import {
  Home,
  Plane,
  GraduationCap,
  Heart,
  Tv,
  Car,
  ChevronRight,
  Sparkles,
  Plus,
} from "lucide-react";

const scenarios = [
  {
    icon: Home,
    title: "Дом",
    desc: "ЖКХ, страховка, ремонт, накопления",
    path: "/scenarios/home",
    badge: "Платёж через 3 дня",
    iconColor: "var(--otp-lime)",
  },
  {
    icon: Plane,
    title: "Путешествия",
    desc: "Билеты, страховка, валюта, кэшбэк",
    path: "/scenarios/travel",
    badge: null,
    iconColor: "var(--otp-blue-deep)",
  },
  {
    icon: GraduationCap,
    title: "Образование",
    desc: "Оплата, накопления, кредит",
    path: "/scenarios/education",
    badge: "Оплата 20 марта",
    iconColor: "var(--otp-orange)",
  },
  {
    icon: Heart,
    title: "Здоровье",
    desc: "Страховка, клиники, фитнес",
    path: "/scenarios/health",
    badge: null,
    iconColor: "var(--otp-lime-deep)",
  },
  {
    icon: Tv,
    title: "Подписки и развлечения",
    desc: "Сервисы, подписки, управление",
    path: "/scenarios/entertainment",
    badge: null,
    iconColor: "var(--otp-blue-deep)",
  },
  {
    icon: Car,
    title: "Авто",
    desc: "Страховка, штрафы, ТО, топливо",
    path: "/scenarios/auto",
    badge: null,
    iconColor: "var(--otp-metal-deep)",
  },
];

export function ScenariosScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h1 className="text-lg mb-1" style={{ fontWeight: 700 }}>Сценарии</h1>
            <p className="text-xs text-muted-foreground">
              Финансовые инструменты для жизненных ситуаций
            </p>
          </div>
          <button
            onClick={() => navigate("/scenarios/create")}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-white shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span className="text-xs" style={{ fontWeight: 600 }}>Создать сценарий</span>
          </button>
        </div>

        <div className="bg-accent rounded-xl p-3 flex items-start gap-2 mb-5">
          <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div>
            <div className="text-xs" style={{ fontWeight: 500 }}>Персонализировано для вас</div>
            <div className="text-[11px] text-muted-foreground">
              Порядок сценариев адаптирован под ваши недавние действия и предстоящие платежи
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-3">
        {scenarios.map((s) => (
          <button
            key={s.title}
            onClick={() => navigate(s.path)}
            className="w-full flex items-center gap-4 p-4 bg-white border border-border rounded-2xl text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)] hover:shadow-[0_12px_26px_rgba(0,0,0,0.24)] transition-shadow"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "var(--otp-metal-soft)" }}
            >
              <s.icon className="w-7 h-7" style={{ color: s.iconColor }} strokeWidth={2.1} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm" style={{ fontWeight: 600 }}>{s.title}</div>
              <div className="text-[11px] text-muted-foreground">{s.desc}</div>
              {s.badge && (
                <span
                  className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: "rgba(158, 111, 195, 0.12)",
                    color: "var(--otp-purple-deep)",
                  }}
                >
                  {s.badge}
                </span>
              )}
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
