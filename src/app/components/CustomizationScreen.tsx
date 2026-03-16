import { useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft, User, Monitor, Minimize2, Accessibility, Check, Eye, EyeOff, GripVertical
} from "lucide-react";

const displayModes = [
  { id: "normal", icon: Monitor, label: "Обычный", desc: "Стандартный размер элементов" },
  { id: "compact", icon: Minimize2, label: "Компактный", desc: "Больше информации на экране" },
  { id: "simple", icon: Accessibility, label: "Упрощённый", desc: "Крупные кнопки, минимум действий" },
];

const widgets = [
  { id: "balance", label: "Баланс", locked: true, visible: true },
  { id: "quick-actions", label: "Быстрые действия", locked: true, visible: true },
  { id: "important", label: "Важно сегодня", locked: false, visible: true },
  { id: "operations", label: "Последние операции", locked: false, visible: true },
  { id: "goals", label: "Прогресс целей", locked: false, visible: true },
  { id: "cashback", label: "Кэшбэк", locked: false, visible: true },
  { id: "scenarios", label: "Персональные сценарии", locked: false, visible: true },
];

export function CustomizationScreen() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("normal");
  const [widgetState, setWidgetState] = useState(widgets);

  const toggleWidget = (id: string) => {
    setWidgetState((prev) =>
      prev.map((w) => (w.id === id && !w.locked ? { ...w, visible: !w.visible } : w))
    );
  };

  return (
    <div className="pb-4">
      <div className="px-5 pt-3 pb-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-4">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-lg" style={{ fontWeight: 700 }}>Настройки</h1>
            <p className="text-xs text-muted-foreground">Кастомизация интерфейса</p>
          </div>
        </div>
      </div>

      {/* Display mode */}
      <div className="px-5 mb-6">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>РЕЖИМ ОТОБРАЖЕНИЯ</h3>
        <div className="space-y-2">
          {displayModes.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-colors ${
                mode === m.id ? "border-primary bg-accent" : "border-transparent bg-muted"
              }`}
            >
              <m.icon className={`w-5 h-5 ${mode === m.id ? "text-primary" : "text-muted-foreground"}`} />
              <div className="flex-1">
                <div className="text-sm" style={{ fontWeight: 500 }}>{m.label}</div>
                <div className="text-[11px] text-muted-foreground">{m.desc}</div>
              </div>
              {mode === m.id && <Check className="w-5 h-5 text-primary" />}
            </button>
          ))}
        </div>
      </div>

      {/* Widgets */}
      <div className="px-5 mb-6">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>ВИДЖЕТЫ НА ГЛАВНОЙ</h3>
        <div className="space-y-1.5">
          {widgetState.map((w) => (
            <div
              key={w.id}
              className="flex items-center gap-3 p-3 bg-muted rounded-xl"
            >
              <GripVertical className={`w-4 h-4 ${w.locked ? "text-transparent" : "text-muted-foreground"}`} />
              <span className={`flex-1 text-sm ${!w.visible ? "text-muted-foreground line-through" : ""}`}>
                {w.label}
              </span>
              {w.locked ? (
                <span className="text-[10px] text-muted-foreground bg-gray-200 px-2 py-0.5 rounded-full">Закреплён</span>
              ) : (
                <button onClick={() => toggleWidget(w.id)}>
                  {w.visible ? (
                    <Eye className="w-4 h-4 text-primary" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Personalization */}
      <div className="px-5">
        <h3 className="text-xs text-muted-foreground mb-3" style={{ fontWeight: 500 }}>ПЕРСОНАЛИЗАЦИЯ</h3>
        <div className="p-4 bg-accent rounded-xl">
          <div className="text-sm mb-2" style={{ fontWeight: 500 }}>Умные рекомендации</div>
          <p className="text-[11px] text-muted-foreground mb-3">
            Приложение адаптирует порядок блоков на основе ваших действий, календаря платежей и активных продуктов. Максимум 3 рекомендации на экране.
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs">Включено</span>
            <div className="w-10 h-5 bg-primary rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
