import { useState, type ComponentType } from "react";
import {
  Smartphone,
  CreditCard,
  Building2,
  ArrowLeftRight,
  QrCode,
  Search,
  Clock,
  Repeat,
  FileText,
  ChevronRight,
  Home,
  Receipt,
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

const transferTypes: Array<{
  icon: ComponentType<{ className?: string }>;
  label: string;
  iconColorClass?: string;
  iconSizeClass?: string;
  iconOffsetClass?: string;
}> = [
  { icon: ArrowLeftRight, label: "Из другого банка", iconColorClass: "text-[var(--otp-blue-deep)]" },
  { icon: CreditCard, label: "По номеру карты", iconColorClass: "text-primary" },
  { icon: Building2, label: "По реквизитам", iconColorClass: "text-[var(--otp-metal-deep)]" },
  { icon: Smartphone, label: "По телефону", iconColorClass: "text-primary" },
  { icon: SbpIcon, label: "По СБП", iconSizeClass: "w-5 h-5" },
  { icon: QrCode, label: "По QR", iconColorClass: "text-[var(--otp-blue-deep)]" },
];

const paymentServices = [
  {
    icon: QrCode,
    label: "Оплата по QR и фото",
    desc: "Сканировать или загрузить квитанцию",
  },
  {
    icon: Smartphone,
    label: "Мобильная связь",
    desc: "Телефон, интернет и связь",
  },
  {
    icon: Home,
    label: "ЖКХ",
    desc: "Коммунальные услуги и адресные платежи",
  },
  {
    icon: Receipt,
    label: "Налоги и штрафы",
    desc: "ФНС, ГИБДД и другие начисления",
  },
];

const templates = [
  { name: "МТС +7 916 ***-12-34", amount: "500 ₽", type: "Телефон" },
  { name: "ЖКХ кв. 45", amount: "4 850 ₽", type: "Коммунальные" },
  { name: "Перевод маме", amount: "10 000 ₽", type: "Перевод" },
];

const recentPayments = [
  { name: "Ростелеком", amount: "890 ₽", date: "12 марта" },
  { name: "МГТС", amount: "450 ₽", date: "10 марта" },
  { name: "Перевод Сергею", amount: "3 000 ₽", date: "8 марта" },
];

export function PaymentsScreen() {
  const [tab, setTab] = useState<"main" | "templates" | "auto">("main");

  return (
    <div className="pb-6">
      <div className="px-5 pt-4 pb-3">
        <h1 className="text-lg mb-3" style={{ fontWeight: 700 }}>
          Платежи
        </h1>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Найти платёж или получателя"
            className="w-full bg-muted rounded-xl pl-9 pr-4 py-2.5 text-sm outline-none"
          />
        </div>

        <div className="flex gap-2">
          {[
            { key: "main" as const, label: "Основное" },
            { key: "templates" as const, label: "Шаблоны" },
            { key: "auto" as const, label: "Автоплатежи" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                tab === t.key
                  ? "bg-primary text-white"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "main" && (
        <div className="px-4 space-y-4">
          <section className="rounded-[28px] bg-muted/55 p-4">
            <h2 className="text-[20px] mb-4" style={{ fontWeight: 700 }}>
              Перевести
            </h2>

            <button className="w-full flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)]">
              <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0">
                <Search className="w-4 h-4 text-muted-foreground" />
              </div>
              <span className="flex-1 text-sm text-foreground">
                Телефон, карта или счёт
              </span>
              <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shrink-0">
                <QrCode className="w-4 h-4 text-muted-foreground" />
              </div>
            </button>

            <div className="mt-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex gap-3 w-max pr-4">
                {transferTypes.map((item) => (
                  <button
                    key={item.label}
                    className="flex h-[112px] w-28 shrink-0 flex-col rounded-2xl bg-white px-3 pt-3 pb-2.5 text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
                  >
                    <div className="flex h-12 items-start">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent">
                        <item.icon
                          className={`${item.iconSizeClass ?? "w-5 h-5"} ${item.iconColorClass ?? ""}`.trim()}
                        />
                      </div>
                    </div>
                    <span className="mt-[18px] block text-[11px] leading-[1.15]">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-[28px] bg-muted/55 p-4">
            <h2 className="text-[20px] mb-4" style={{ fontWeight: 700 }}>
              Оплатить
            </h2>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <button className="rounded-2xl bg-white p-3 text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)]">
                <FileText className="w-4 h-4 text-orange-500 mb-2" />
                <div className="text-xs" style={{ fontWeight: 600 }}>
                  Счета
                </div>
                <div className="text-[10px] text-muted-foreground">На оплату</div>
              </button>
              <button
                onClick={() => setTab("auto")}
                className="rounded-2xl bg-white p-3 text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
              >
                <Repeat className="w-4 h-4 text-blue-500 mb-2" />
                <div className="text-xs" style={{ fontWeight: 600 }}>
                  Автоплатёж
                </div>
                <div className="text-[10px] text-muted-foreground">Настроить</div>
              </button>
              <button className="rounded-2xl bg-white p-3 text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)]">
                <Clock className="w-4 h-4 text-primary mb-2" />
                <div className="text-xs" style={{ fontWeight: 600 }}>
                  Повторить
                </div>
                <div className="text-[10px] text-muted-foreground">Последние</div>
              </button>
            </div>

            <div className="space-y-2.5">
              {paymentServices.map((service) => (
                <button
                  key={service.label}
                  className="w-full flex items-center gap-3 rounded-2xl bg-white px-3 py-3 text-left shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
                >
                  <div className="w-11 h-11 rounded-2xl bg-muted flex items-center justify-center shrink-0">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm" style={{ fontWeight: 500 }}>
                      {service.label}
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-tight">
                      {service.desc}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                </button>
              ))}
            </div>
          </section>

          <section className="px-1 pb-1">
            <h4
              className="text-xs text-muted-foreground mb-3"
              style={{ fontWeight: 500 }}
            >
              НЕДАВНИЕ
            </h4>
            <div className="space-y-3">
              {recentPayments.map((payment, i) => (
                <div key={i} className="flex items-center justify-between px-1">
                  <div>
                    <div className="text-sm">{payment.name}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {payment.date}
                    </div>
                  </div>
                  <span className="text-sm" style={{ fontWeight: 500 }}>
                    {payment.amount}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {tab === "templates" && (
        <div className="px-5">
          <div className="space-y-3">
            {templates.map((t, i) => (
              <button
                key={i}
                className="w-full flex items-center justify-between p-4 bg-muted rounded-xl text-left"
              >
                <div>
                  <div className="text-sm" style={{ fontWeight: 500 }}>
                    {t.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{t.type}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm" style={{ fontWeight: 500 }}>
                    {t.amount}
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto mt-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === "auto" && (
        <div className="px-5">
          <div className="bg-accent rounded-2xl p-4 text-center">
            <Repeat className="w-10 h-10 text-primary mx-auto mb-3" />
            <h3 className="text-sm mb-1" style={{ fontWeight: 600 }}>
              Автоплатежи
            </h3>
            <p className="text-[11px] text-muted-foreground mb-4">
              Настройте автоматические списания для регулярных платежей
            </p>
            <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm">
              Создать автоплатёж
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
