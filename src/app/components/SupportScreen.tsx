import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Send, Bot, User } from "lucide-react";

const initialMessages = [
  { from: "bot" as const, text: "Здравствуйте! Я виртуальный помощник ОТП Банка. Чем могу помочь?" },
];

export function SupportScreen() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { from: "user" as const, text: input },
    ]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot" as const, text: "Спасибо за обращение! Оператор подключится в течение минуты. Пока я могу помочь с типовыми вопросами: баланс, переводы, блокировка карты." },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-3 pb-3 border-b border-border shrink-0">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary mb-2">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Назад</span>
        </button>
        <h1 className="text-lg" style={{ fontWeight: 700 }}>Поддержка</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.from === "user" ? "justify-end" : ""}`}>
            {m.from === "bot" && (
              <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Bot className="w-3.5 h-3.5 text-primary" />
              </div>
            )}
            <div
              className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${
                m.from === "user"
                  ? "bg-primary text-white rounded-br-md"
                  : "bg-muted rounded-bl-md"
              }`}
            >
              {m.text}
            </div>
            {m.from === "user" && (
              <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
                <User className="w-3.5 h-3.5 text-white" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-border shrink-0">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Напишите сообщение..."
            className="flex-1 bg-muted rounded-xl px-4 py-2.5 text-sm outline-none"
          />
          <button
            onClick={sendMessage}
            className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
