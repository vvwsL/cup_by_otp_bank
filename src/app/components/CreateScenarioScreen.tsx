import { useNavigate } from "react-router";
import { ArrowLeft, PlusCircle, BellRing, Wallet, Target, ChevronRight } from "lucide-react";

const templates = [
  { icon: BellRing, title: "Регулярные платежи", desc: "Напоминания и автоконтроль" },
  { icon: Wallet, title: "Накопления", desc: "Цель, срок и ежемесячный взнос" },
  { icon: Target, title: "Личный сценарий", desc: "Соберите нужные действия вручную" },
];

export function CreateScenarioScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>

        <div className="rounded-[28px] p-5 text-white mb-5 shadow-[0_16px_34px_rgba(126,86,161,0.18)]"
          style={{ background: "var(--otp-hero-gradient)" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
              <PlusCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-white/75 text-xs">Новый сценарий</div>
              <div className="text-lg" style={{ fontWeight: 700 }}>Создать сценарий</div>
            </div>
          </div>
          <p className="text-sm text-white/85 leading-relaxed">
            Выберите шаблон и соберите удобный набор действий: платежи, цели, переводы и напоминания.
          </p>
        </div>

        <div className="space-y-3 mb-5">
          {templates.map((item) => (
            <button
              key={item.title}
              className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white border border-border text-left hover:shadow-sm transition-shadow"
            >
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-sm" style={{ fontWeight: 600 }}>{item.title}</div>
                <div className="text-[11px] text-muted-foreground">{item.desc}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-accent p-4">
          <div className="text-xs text-primary mb-1" style={{ fontWeight: 600 }}>Подсказка</div>
          <div className="text-sm text-foreground">
            Начните со сценария для регулярных платежей, а потом добавьте накопительную цель или лимиты.
          </div>
        </div>
      </div>
    </div>
  );
}
