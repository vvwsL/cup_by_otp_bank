import { useNavigate } from "react-router";
import {
  ArrowLeft, Plane, Ticket, Shield, Banknote, Gift, Hotel, CarTaxiFront, ChevronRight, Globe
} from "lucide-react";

const actions = [
  { icon: Ticket, label: "Билеты", desc: "Авиа, ж/д, автобусы", color: "text-blue-500", bg: "bg-blue-50" },
  { icon: Shield, label: "Страховка путешественника", desc: "от 500 ₽ за поездку", color: "text-primary", bg: "bg-accent" },
  { icon: Banknote, label: "Валютный обмен", desc: "Выгодный курс в приложении", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Gift, label: "Кэшбэк в поездке", desc: "До 5% на категорию «Путешествия»", color: "text-purple-500", bg: "bg-purple-50" },
  { icon: Hotel, label: "Отели", desc: "Бронирование и оплата", color: "text-orange-500", bg: "bg-orange-50" },
  { icon: CarTaxiFront, label: "Такси до аэропорта", desc: "Заказ из приложения", color: "text-yellow-600", bg: "bg-yellow-50" },
];

const currencies = [
  { code: "USD", rate: "87.45", change: "+0.32" },
  { code: "EUR", rate: "95.12", change: "-0.18" },
  { code: "CNY", rate: "12.05", change: "+0.05" },
];

export function ScenarioTravelDetail() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center">
            <Plane className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg" style={{ fontWeight: 700 }}>Путешествия</h1>
            <p className="text-xs text-muted-foreground">Всё для комфортной поездки</p>
          </div>
        </div>
      </div>

      {/* Currency widget */}
      <div className="mx-5 mb-5 p-3 bg-muted rounded-xl">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-4 h-4 text-primary" />
          <span className="text-xs" style={{ fontWeight: 600 }}>Курсы валют</span>
        </div>
        <div className="flex gap-3">
          {currencies.map((c) => (
            <div key={c.code} className="flex-1 bg-white rounded-lg p-2 text-center">
              <div className="text-[11px] text-muted-foreground">{c.code}</div>
              <div className="text-sm" style={{ fontWeight: 600 }}>{c.rate}</div>
              <div className={`text-[10px] ${c.change.startsWith("+") ? "text-primary" : "text-destructive"}`}>
                {c.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="px-5">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>СЕРВИСЫ</h3>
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

      {/* Promo */}
      <div className="mx-5 mt-5 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-xl">
        <div className="text-xs text-blue-700 mb-1" style={{ fontWeight: 500 }}>✈️ Спецпредложение</div>
        <div className="text-sm mb-1">Оформите карту «Путешественник» и получите x3 кэшбэк на первую поездку</div>
        <button className="text-xs text-primary mt-1" style={{ fontWeight: 500 }}>Узнать больше →</button>
      </div>
    </div>
  );
}
