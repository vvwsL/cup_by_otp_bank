import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, CreditCard, Layers, BarChart3, Package } from "lucide-react";

const tabs = [
  { path: "/", label: "Главная", icon: Home },
  { path: "/payments", label: "Платежи", icon: CreditCard },
  { path: "/scenarios", label: "Сценарии", icon: Layers },
  { path: "/analytics", label: "Аналитика", icon: BarChart3 },
  { path: "/products", label: "Продукты", icon: Package },
];

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 font-['Inter',sans-serif]">
      <div className="relative w-[390px] h-[844px] bg-white rounded-[40px] shadow-[0_30px_80px_rgba(0,0,0,0.58)] overflow-hidden flex flex-col border border-white/10">
        <div className="flex items-center justify-between px-8 pt-3 pb-1">
          <span className="text-xs" style={{ fontWeight: 600 }}>9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2.5 border border-foreground rounded-sm relative">
              <div className="absolute inset-0.5 bg-foreground rounded-[1px]" style={{ width: "70%" }} />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden">
          <Outlet />
        </div>

        <div className="bg-white border-t border-border flex items-center justify-around py-2 pb-6 px-2 shrink-0">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            const Icon = tab.icon;
            return (
              <button
                key={tab.path}
                onClick={() => navigate(tab.path)}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 transition-colors ${
                  active ? "text-[var(--otp-lime)]" : "text-muted-foreground"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px]">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
