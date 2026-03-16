import { useNavigate } from "react-router";
import {
  ArrowLeft, GraduationCap, Repeat, PiggyBank, CreditCard, Bell, Clock, ChevronRight
} from "lucide-react";

const actions = [
  { icon: Repeat, label: "Регулярные платежи", desc: "Оплата обучения по расписанию", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: PiggyBank, label: "Накопление на обучение", desc: "Цель: 150 000 ₽ • Собрано: 67 000 ₽", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: CreditCard, label: "Образовательный кредит", desc: "от 5.5% годовых", color: "text-primary", bg: "bg-accent" },
  { icon: Bell, label: "Напоминание об оплате", desc: "20 марта — 35 000 ₽", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: Clock, label: "История платежей", desc: "Оплаты за образование", color: "text-gray-500", bg: "bg-gray-50" },
];

export function ScenarioEducationDetail() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg" style={{ fontWeight: 700 }}>Образование</h1>
            <p className="text-xs text-muted-foreground">Инвестиции в будущее</p>
          </div>
        </div>
      </div>

      {/* Upcoming payment */}
      <div className="mx-5 mb-5 p-3 bg-purple-50 border border-purple-200 rounded-xl">
        <div className="text-xs text-purple-800 mb-1" style={{ fontWeight: 600 }}>Ближайшая оплата</div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Университет — семестр</span>
          <span className="text-sm" style={{ fontWeight: 600 }}>35 000 ₽</span>
        </div>
        <div className="text-[11px] text-purple-600">20 марта 2026</div>
        <button className="w-full mt-2 py-2 bg-purple-500 text-white rounded-lg text-sm">
          Оплатить
        </button>
      </div>

      {/* Progress */}
      <div className="mx-5 mb-5 p-3 bg-muted rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs" style={{ fontWeight: 500 }}>Накопление на обучение</span>
          <span className="text-[11px] text-muted-foreground">45%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-1">
          <div className="h-full bg-purple-500 rounded-full" style={{ width: "45%" }} />
        </div>
        <div className="text-[11px] text-muted-foreground">67 000 из 150 000 ₽</div>
      </div>

      {/* Actions */}
      <div className="px-5">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>ДЕЙСТВИЯ И СЕРВИСЫ</h3>
        <div className="space-y-2">
          {actions.map((a) => (
            <button key={a.label} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left">
              <div className={`w-10 h-10 ${a.bg} rounded-xl flex items-center justify-center`}>
                <a.icon className={`w-5 h-5 ${a.color}`} />
              </div>
              <div className="flex-1">
                <div className="text-sm" style={{ fontWeight: 500 }}>{a.label}</div>
                <div className="text-[11px] text-muted-foreground">{a.desc}</div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
