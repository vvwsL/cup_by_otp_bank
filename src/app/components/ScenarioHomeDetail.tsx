import { useNavigate } from "react-router";
import {
  ArrowLeft, Home, Zap, Repeat, Clock, Shield, PiggyBank, CreditCard, ChevronRight
} from "lucide-react";

const actions = [
  { icon: Zap, label: "Оплатить ЖКХ", desc: "Электричество, вода, газ", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: Repeat, label: "Автоплатёж ЖКХ", desc: "Настроить регулярную оплату", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Clock, label: "История платежей", desc: "Коммунальные за 12 месяцев", color: "text-gray-500", bg: "bg-gray-50" },
  { icon: Shield, label: "Страховка жилья", desc: "от 350 ₽/мес", color: "text-primary", bg: "bg-accent" },
  { icon: PiggyBank, label: "Накопление на ремонт", desc: "Цель: 200 000 ₽", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: CreditCard, label: "Кредит на ремонт", desc: "от 8.9% годовых", color: "text-emerald-600", bg: "bg-emerald-50" },
];

export function ScenarioHomeDetail() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-500 rounded-xl flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg" style={{ fontWeight: 700 }}>Дом</h1>
            <p className="text-xs text-muted-foreground">Всё для управления домом</p>
          </div>
        </div>
      </div>

      {/* Upcoming */}
      <div className="mx-5 mb-5 p-3 bg-amber-50 border border-amber-200 rounded-xl">
        <div className="text-xs text-amber-800 mb-1" style={{ fontWeight: 600 }}>Ближайший платёж</div>
        <div className="flex items-center justify-between">
          <span className="text-sm">ЖКХ кв. 45</span>
          <span className="text-sm" style={{ fontWeight: 600 }}>4 850 ₽</span>
        </div>
        <div className="text-[11px] text-amber-600">Срок: 18 марта 2026</div>
        <button className="w-full mt-2 py-2 bg-primary text-white rounded-lg text-sm">
          Оплатить сейчас
        </button>
      </div>

      {/* Actions list */}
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

      {/* Recommendation */}
      <div className="mx-5 mt-5 p-4 bg-accent rounded-xl">
        <div className="text-xs text-primary mb-1" style={{ fontWeight: 500 }}>💡 Рекомендация</div>
        <div className="text-sm mb-2">Подключите автоплатёж ЖКХ и забудьте о просрочках</div>
        <button className="text-xs text-primary" style={{ fontWeight: 500 }}>Подробнее →</button>
      </div>
    </div>
  );
}
