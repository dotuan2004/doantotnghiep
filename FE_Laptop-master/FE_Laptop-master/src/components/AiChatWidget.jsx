import React, { useState } from "react";
import { DOMAIN } from "../Utils/Setting/Config";

export default function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([{ from: "ai", text: "Chào bạn, bạn cần laptop cho nhu cầu gì, ngân sách khoảng bao nhiêu?" }]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch(`${DOMAIN}/api/v1/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const json = await res.json();
      setMessages((m) => [...m, { from: "ai", text: json?.data?.answer || "Xin lỗi, tôi chưa trả lời được lúc này." }]);
    } catch {
      setMessages((m) => [...m, { from: "ai", text: "Không kết nối được tới máy chủ tư vấn." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "fixed", right: 20, bottom: 20, zIndex: 9999, fontFamily: "sans-serif" }}>
      {open && (
        <div style={{ width: 340, height: 460, background: "#fff", borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,.25)", display: "flex", flexDirection: "column", overflow: "hidden", marginBottom: 10 }}>
          <div style={{ background: "#1677ff", color: "#fff", padding: "12px 16px", fontWeight: 600 }}>Tư vấn laptop AI</div>
          <div style={{ flex: 1, overflowY: "auto", padding: 12 }}>
            {messages.map((m, i) => (
              <div key={i} style={{ textAlign: m.from === "user" ? "right" : "left", marginBottom: 8 }}>
                <span style={{ display: "inline-block", padding: "8px 12px", borderRadius: 14, background: m.from === "user" ? "#1677ff" : "#f0f0f0", color: m.from === "user" ? "#fff" : "#222", whiteSpace: "pre-wrap", maxWidth: "85%" }}>{m.text}</span>
              </div>
            ))}
            {loading && <div style={{ color: "#888" }}>Đang suy nghĩ...</div>}
          </div>
          <div style={{ display: "flex", borderTop: "1px solid #eee" }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Ví dụ: laptop học lập trình dưới 20 triệu" style={{ flex: 1, border: "none", outline: "none", padding: 12 }} />
            <button onClick={send} style={{ border: "none", background: "#1677ff", color: "#fff", padding: "0 16px", cursor: "pointer" }}>Gửi</button>
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} style={{ float: "right", border: "none", borderRadius: 24, background: "#1677ff", color: "#fff", padding: "12px 18px", cursor: "pointer", boxShadow: "0 4px 16px rgba(0,0,0,.25)" }}>
        {open ? "Đóng" : "Tư vấn AI"}
      </button>
    </div>
  );
}
