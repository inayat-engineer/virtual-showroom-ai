"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { CARS, type CarSpec, type CarColor } from "@/lib/cars";

// ─── Icons ───

function Ico({ d, className = "w-5 h-5" }: { d: string; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
}
const IcoChat = ({ c = "w-5 h-5" }: { c?: string }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
const IcoSend = ({ c = "w-5 h-5" }: { c?: string }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>;
const IcoX = ({ c = "w-5 h-5" }: { c?: string }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
const IcoStar = ({ c = "w-4 h-4" }: { c?: string }) => <svg className={c} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
const IcoCompare = ({ c = "w-5 h-5" }: { c?: string }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="6" height="18" rx="1" /><rect x="16" y="3" width="6" height="18" rx="1" /><path d="M12 7v10M9 10l3-3 3 3M9 14l3 3 3-3" /></svg>;
const IcoArrow = ({ c = "w-5 h-5", dir = "right" }: { c?: string; dir?: string }) => {
  const paths: Record<string, string> = { left: "M19 12H5M12 19l-7-7 7-7", right: "M5 12h14M12 5l7 7-7 7" };
  return <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={paths[dir] || paths.right} /></svg>;
};

// ─── 3D Car Viewer ───

function Car3DViewer({ car, color }: { car: CarSpec; color: CarColor }) {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const lastX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoRotate) return;
    const id = setInterval(() => setRotation((r) => (r + 0.3) % 360), 30);
    return () => clearInterval(id);
  }, [autoRotate]);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setAutoRotate(false);
    lastX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX.current;
    setRotation((r) => r + dx * 0.5);
    lastX.current = e.clientX;
  };
  const handlePointerUp = () => setIsDragging(false);

  const bodyAngle = rotation % 360;
  const showFront = bodyAngle > 315 || bodyAngle < 45;
  const showRear = bodyAngle > 135 && bodyAngle < 225;
  const showLeft = bodyAngle > 225 && bodyAngle < 315;
  const showRight = bodyAngle > 45 && bodyAngle < 135;

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] flex items-center justify-center cursor-grab active:cursor-grabbing select-none overflow-hidden"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ perspective: "1200px" }}
      >
        {/* Showroom environment */}
        <div className="absolute inset-0 showroom-floor rounded-2xl" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

        {/* 3D Car body */}
        <div
          className="relative animate-float car-shadow"
          style={{
            transform: `rotateY(${rotation}deg)`,
            transformStyle: "preserve-3d",
            transition: isDragging ? "none" : "transform 0.1s ease",
            "--ry": `${rotation}deg`,
          } as React.CSSProperties}
        >
          {/* Car SVG - side view */}
          <svg width="320" height="140" viewBox="0 0 320 140" className="drop-shadow-2xl">
            {/* Car body */}
            <defs>
              <linearGradient id={`carGrad-${car.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color.hex} />
                <stop offset="50%" stopColor={color.hex} stopOpacity="0.9" />
                <stop offset="100%" stopColor={color.hex} stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="windowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e3a5f" />
                <stop offset="100%" stopColor="#0a1628" />
              </linearGradient>
              <linearGradient id="headlight" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow"><feGaussianBlur stdDeviation="2" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>

            {/* Body */}
            <path d="M40 95 L50 60 Q55 50 70 45 L120 35 Q140 30 160 30 Q180 30 200 35 L250 45 Q265 50 270 60 L280 95 Z" fill={`url(#carGrad-${car.id})`} stroke={color.hex} strokeWidth="0.5" opacity="0.95" />
            {/* Roof */}
            <path d="M95 45 L120 25 Q160 18 200 25 L225 45" fill={`url(#carGrad-${car.id})`} stroke={color.hex} strokeWidth="0.3" opacity="0.85" />
            {/* Windows */}
            <path d="M100 44 L122 28 Q140 23 158 28 L155 44 Z" fill="url(#windowGrad)" opacity="0.9" rx="2" />
            <path d="M160 44 L163 28 Q185 23 205 28 L222 44 Z" fill="url(#windowGrad)" opacity="0.9" rx="2" />
            {/* Door line */}
            <line x1="158" y1="44" x2="158" y2="92" stroke={color.hex} strokeWidth="0.4" opacity="0.4" />
            {/* Headlights */}
            <ellipse cx="52" cy="78" rx="8" ry="5" fill="url(#headlight)" filter="url(#glow)" opacity="0.9" />
            <ellipse cx="268" cy="78" rx="6" ry="4" fill="#ef4444" opacity="0.8" />
            {/* Bumpers */}
            <rect x="35" y="90" width="15" height="8" rx="2" fill={color.hex} opacity="0.6" />
            <rect x="270" y="90" width="15" height="8" rx="2" fill={color.hex} opacity="0.6" />
            {/* Wheels */}
            <circle cx="90" cy="98" r="18" fill="#1a1a2e" stroke="#333" strokeWidth="2" />
            <circle cx="90" cy="98" r="12" fill="#2a2a3e" stroke="#555" strokeWidth="1" />
            <circle cx="90" cy="98" r="4" fill="#666" />
            {[0, 72, 144, 216, 288].map((a) => (
              <line key={a} x1={90 + 5 * Math.cos((a * Math.PI) / 180)} y1={98 + 5 * Math.sin((a * Math.PI) / 180)} x2={90 + 11 * Math.cos((a * Math.PI) / 180)} y2={98 + 11 * Math.sin((a * Math.PI) / 180)} stroke="#888" strokeWidth="1.5" />
            ))}
            <circle cx="230" cy="98" r="18" fill="#1a1a2e" stroke="#333" strokeWidth="2" />
            <circle cx="230" cy="98" r="12" fill="#2a2a3e" stroke="#555" strokeWidth="1" />
            <circle cx="230" cy="98" r="4" fill="#666" />
            {[0, 72, 144, 216, 288].map((a) => (
              <line key={a} x1={230 + 5 * Math.cos((a * Math.PI) / 180)} y1={98 + 5 * Math.sin((a * Math.PI) / 180)} x2={230 + 11 * Math.cos((a * Math.PI) / 180)} y2={98 + 11 * Math.sin((a * Math.PI) / 180)} stroke="#888" strokeWidth="1.5" />
            ))}
            {/* Shine effect */}
            <path d="M70 40 Q100 32 160 28 Q200 32 230 40 L225 42 Q200 34 160 30 Q100 34 75 42 Z" fill="white" opacity="0.08" />
          </svg>
        </div>

        {/* View indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 text-[10px] text-slate-500">
          <span className={showFront ? "text-violet-400 font-semibold" : ""}>Front</span>
          <span className={showRight ? "text-violet-400 font-semibold" : ""}>Right</span>
          <span className={showRear ? "text-violet-400 font-semibold" : ""}>Rear</span>
          <span className={showLeft ? "text-violet-400 font-semibold" : ""}>Left</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 mt-3">
        <button onClick={() => setRotation((r) => r - 45)} className="p-2 rounded-lg glass-light hover:bg-violet-500/10 transition-colors">
          <IcoArrow c="w-4 h-4" dir="left" />
        </button>
        <button onClick={() => setAutoRotate(!autoRotate)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${autoRotate ? "bg-violet-500/20 text-violet-400 border border-violet-500/30" : "glass-light text-slate-400 hover:text-white"}`}>
          {autoRotate ? "Auto Rotating" : "Auto Rotate"}
        </button>
        <button onClick={() => setRotation((r) => r + 45)} className="p-2 rounded-lg glass-light hover:bg-violet-500/10 transition-colors">
          <IcoArrow c="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Color Picker ───

function ColorPicker({ colors, selected, onSelect }: { colors: CarColor[]; selected: CarColor; onSelect: (c: CarColor) => void }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-[10px] text-slate-500 uppercase tracking-[0.15em] font-semibold">Color</span>
      <div className="flex gap-2.5">
        {colors.map((c) => (
          <button key={c.name} onClick={() => onSelect(c)} className={`color-swatch w-8 h-8 rounded-full border-2 ${selected.name === c.name ? "active border-violet-400" : "border-slate-700/50 hover:border-slate-500"}`} style={{ background: c.gradient }} title={c.name} />
        ))}
      </div>
      <span className="text-xs text-slate-300 font-medium">{selected.name}</span>
    </div>
  );
}

// ─── Spec Grid ───

function SpecGrid({ car }: { car: CarSpec }) {
  const specs = [
    { label: "Engine", value: car.engine, icon: "M13 10V3L4 14h7v7l9-11h-7z" },
    { label: "Power", value: `${car.horsepower} hp / ${car.torque}`, icon: "M13 2L3 14h9l-1 8 10-12h-9l1-8z" },
    { label: "0-60 mph", value: car.acceleration.replace("0-60 in ", ""), icon: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
    { label: "Fuel", value: car.mpg, icon: "M3 22h18M12 2v20" },
    { label: "Transmission", value: car.transmission, icon: "M12 3v18M3 12h18" },
    { label: "Drivetrain", value: car.drivetrain, icon: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {specs.map((s) => (
        <div key={s.label} className="spec-card rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-violet-500/10 flex items-center justify-center">
              <Ico d={s.icon} className="w-3.5 h-3.5 text-violet-400" />
            </div>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">{s.label}</span>
          </div>
          <p className="text-sm font-bold text-white leading-tight">{s.value}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Compare Modal ───

function CompareModal({ car, onClose }: { car: CarSpec; onClose: () => void }) {
  const others = CARS.filter((c) => c.id !== car.id);
  const [compareWith, setCompareWith] = useState(others[0]);

  const rows = [
    { label: "Price", a: car.price, b: compareWith.price },
    { label: "Engine", a: car.engine, b: compareWith.engine },
    { label: "Horsepower", a: `${car.horsepower} hp`, b: `${compareWith.horsepower} hp` },
    { label: "Torque", a: car.torque, b: compareWith.torque },
    { label: "Fuel Economy", a: car.mpg, b: compareWith.mpg },
    { label: "0-60 mph", a: car.acceleration, b: compareWith.acceleration },
    { label: "Top Speed", a: car.topSpeed, b: compareWith.topSpeed },
    { label: "Drivetrain", a: car.drivetrain, b: compareWith.drivetrain },
    { label: "Seating", a: `${car.seating}`, b: `${compareWith.seating}` },
    { label: "Cargo", a: car.cargo, b: compareWith.cargo },
    { label: "Safety", a: `${car.safetyRating}/5`, b: `${compareWith.safetyRating}/5` },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="glass rounded-2xl p-6 max-w-3xl w-full max-h-[80vh] overflow-y-auto animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2"><IcoCompare />Compare Vehicles</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-slate-800 transition-colors"><IcoX /></button>
        </div>
        <div className="flex justify-end mb-4">
          <select value={compareWith.id} onChange={(e) => setCompareWith(others.find((c) => c.id === e.target.value) || others[0])} className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white">
            {others.map((c) => <option key={c.id} value={c.id}>{c.year} {c.brand} {c.name}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-[1fr_1fr_1fr] gap-px bg-slate-700/30 rounded-xl overflow-hidden">
          <div className="bg-violet-500/10 p-3 font-semibold text-violet-400 text-sm text-center">{car.brand} {car.name}</div>
          <div className="bg-slate-800/50 p-3 font-semibold text-slate-400 text-xs text-center">VS</div>
          <div className="bg-cyan-500/10 p-3 font-semibold text-cyan-400 text-sm text-center">{compareWith.brand} {compareWith.name}</div>
          {rows.map((r) => (
            <>
              <div key={`a-${r.label}`} className="bg-slate-900/80 p-3 text-sm text-white text-center">{r.a}</div>
              <div key={`l-${r.label}`} className="bg-slate-900/60 p-3 text-xs text-slate-500 text-center flex items-center justify-center">{r.label}</div>
              <div key={`b-${r.label}`} className="bg-slate-900/80 p-3 text-sm text-white text-center">{r.b}</div>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── AI Chat ───

interface ChatMsg { role: "user" | "assistant"; content: string }

function AIChat({ car }: { car: CarSpec }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "assistant", content: `Welcome to the virtual showroom! I'm your AI assistant. You're currently viewing the **${car.year} ${car.brand} ${car.name}**. Ask me anything about this car, compare it with others, or get a personalized recommendation!` },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMessages([
      { role: "assistant", content: `You're now viewing the **${car.year} ${car.brand} ${car.name}** (${car.price}). ${car.description.split(".")[0]}. What would you like to know?` },
    ]);
  }, [car.id, car.year, car.brand, car.name, car.price, car.description]);

  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [messages]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const newMsgs: ChatMsg[] = [...messages, { role: "user", content: text }];
    setMessages(newMsgs);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMsgs, carId: car.id }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I encountered an error. Please try again!" }]);
    } finally { setLoading(false); }
  }, [input, loading, messages, car.id]);

  const quickQuestions = ["What makes this car special?", "Compare with others", "Is this a good deal?", "Safety features?"];

  if (!isOpen) {
    return (
      <button onClick={() => { setIsOpen(true); setTimeout(() => inputRef.current?.focus(), 100); }}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 shadow-lg shadow-violet-500/30 flex items-center justify-center hover:scale-110 transition-transform"
        style={{ animation: "pulse-glow 3s ease-in-out infinite" }}>
        <IcoChat c="w-6 h-6 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 w-96 h-[32rem] glass rounded-2xl flex flex-col animate-slide-up shadow-2xl shadow-violet-500/10">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600 to-cyan-600 flex items-center justify-center">
            <IcoChat c="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-sm font-semibold text-white">AI Showroom Assistant</span>
            <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /><span className="text-[10px] text-slate-500">Online</span></div>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"><IcoX c="w-4 h-4" /></button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === "user" ? "bg-violet-600 text-white rounded-br-md" : "bg-slate-800 text-slate-200 rounded-bl-md"}`}>
              {m.content.split("\n").map((line, li) => (
                <p key={li} className={li > 0 ? "mt-1.5" : ""}>
                  {line.split(/(\*\*.*?\*\*)/).map((part, pi) =>
                    part.startsWith("**") && part.endsWith("**")
                      ? <strong key={pi} className="text-white font-semibold">{part.slice(2, -2)}</strong>
                      : <span key={pi}>{part}</span>
                  )}
                </p>
              ))}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
              <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
      </div>

      {/* Quick questions */}
      {messages.length <= 2 && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {quickQuestions.map((q) => (
            <button key={q} onClick={() => { setInput(q); setTimeout(() => send(), 50); }}
              className="px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs hover:bg-violet-500/20 transition-colors">{q}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-slate-700/50">
        <div className="flex gap-2">
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about this car..." className="flex-1 bg-slate-800/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 border border-slate-700 focus:border-violet-500 focus:outline-none transition-colors" />
          <button onClick={send} disabled={loading || !input.trim()}
            className="p-2.5 rounded-xl bg-violet-600 text-white hover:bg-violet-500 transition-colors disabled:opacity-30">
            <IcoSend c="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Car Card for Gallery ───

function CarCard({ car, isActive, onClick }: { car: CarSpec; isActive: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={`text-left rounded-xl p-4 transition-all duration-300 w-full ${isActive ? "car-card-active" : "glass-light hover:border-slate-600"}`}>
      <div className="flex items-start justify-between mb-2.5">
        <div>
          <span className="text-[10px] text-slate-600 uppercase tracking-wider font-medium">{car.brand}</span>
          <h3 className={`font-bold ${isActive ? "text-white" : "text-slate-300"}`}>{car.name}</h3>
        </div>
        <span className={`text-sm font-bold px-2 py-0.5 rounded-md ${isActive ? "bg-violet-500/15 text-violet-400" : "text-slate-500"}`}>{car.price}</span>
      </div>
      <div className="flex items-center gap-3 text-[11px] text-slate-500">
        <span className="px-1.5 py-0.5 rounded bg-slate-800/60 border border-slate-700/30">{car.horsepower}hp</span>
        <span className="px-1.5 py-0.5 rounded bg-slate-800/60 border border-slate-700/30">{car.fuelType}</span>
        <span className="flex items-center gap-0.5 ml-auto">{Array.from({ length: car.safetyRating }).map((_, i) => <IcoStar key={i} c="w-3 h-3 text-yellow-500" />)}</span>
      </div>
    </button>
  );
}

// ─── Main Page ───

export default function Home() {
  const [selectedCar, setSelectedCar] = useState(CARS[0]);
  const [selectedColor, setSelectedColor] = useState(CARS[0].colors[0]);
  const [showCompare, setShowCompare] = useState(false);
  const [activeTab, setActiveTab] = useState<"specs" | "features">("specs");

  const changeCar = (car: CarSpec) => { setSelectedCar(car); setSelectedColor(car.colors[0]); };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-30 nav-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Ico d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h3" className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">Virtual<span className="gradient-text-static">Showroom</span></span>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" /></span>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider">AI Assistant Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowCompare(true)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass-light text-sm text-slate-300 hover:text-white hover:border-violet-500/30 transition-all duration-300">
              <IcoCompare c="w-4 h-4" /> Compare
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-16 flex flex-col lg:flex-row min-h-screen">
        {/* Sidebar - Car Gallery */}
        <aside className="lg:w-72 xl:w-80 sidebar-bg p-5 lg:h-[calc(100vh-64px)] lg:sticky lg:top-16 overflow-y-auto">
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-xs text-slate-500 uppercase tracking-[0.2em] font-semibold">Collection</h2>
            <span className="text-[10px] text-slate-700 font-medium">{CARS.length} models</span>
          </div>
          <div className="space-y-2.5">
            {CARS.map((car) => (
              <CarCard key={car.id} car={car} isActive={selectedCar.id === car.id} onClick={() => changeCar(car)} />
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10 max-w-5xl">
          {/* Car Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-lg bg-violet-500/10 border border-violet-500/15 text-violet-400 text-xs font-medium">{selectedCar.category}</span>
              <span className="px-2.5 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/15 text-cyan-400 text-xs font-medium">{selectedCar.year}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.1]">
              {selectedCar.brand} <span className="gradient-text">{selectedCar.name}</span>
            </h1>
            <div className="flex items-center gap-4 mt-3">
              <span className="text-2xl font-bold gradient-text-gold">{selectedCar.price}</span>
              <span className="flex items-center gap-1 text-sm text-slate-400">
                {Array.from({ length: selectedCar.safetyRating }).map((_, i) => <IcoStar key={i} c="w-4 h-4 text-yellow-500" />)}
                <span className="ml-1">Safety</span>
              </span>
            </div>
          </div>

          {/* 3D Viewer */}
          <div className="glass rounded-2xl p-8 mb-6 animate-slide-up showroom-floor">
            <Car3DViewer car={selectedCar} color={selectedColor} />
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <ColorPicker colors={selectedCar.colors} selected={selectedColor} onSelect={setSelectedColor} />
              <span className="text-[11px] text-slate-600 font-medium uppercase tracking-wider">Drag to rotate &bull; Auto-rotate available</span>
            </div>
          </div>

          {/* Description */}
          <div className="glass rounded-2xl p-7 mb-6 animate-fade-in">
            <p className="text-slate-300 leading-relaxed text-[15px]">{selectedCar.description}</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {selectedCar.highlights.map((h) => (
                <span key={h} className="px-3 py-1.5 rounded-lg bg-violet-500/8 border border-violet-500/15 text-violet-300 text-xs font-medium backdrop-blur-sm">{h}</span>
              ))}
            </div>
          </div>

          {/* Tabs: Specs / Features */}
          <div className="mb-5 flex gap-2">
            {(["specs", "features"] as const).map((t) => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === t ? "bg-violet-500/15 text-violet-400 border border-violet-500/25 shadow-lg shadow-violet-500/5" : "glass-light text-slate-500 hover:text-white"}`}>
                {t === "specs" ? "Specifications" : "Features"}
              </button>
            ))}
          </div>

          {activeTab === "specs" ? (
            <div className="animate-fade-in"><SpecGrid car={selectedCar} /></div>
          ) : (
            <div className="glass rounded-2xl p-6 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedCar.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4 text-green-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                    <span className="text-slate-300">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* AI Chat */}
      <AIChat car={selectedCar} />

      {/* Compare Modal */}
      {showCompare && <CompareModal car={selectedCar} onClose={() => setShowCompare(false)} />}

      {/* Footer */}
      <footer className="border-t border-slate-800/30 py-10 px-6 bg-gradient-to-t from-[#020208] to-transparent">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center">
              <Ico d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h3" className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">VirtualShowroom <span className="text-xs text-slate-500 font-medium">AI</span></span>
          </div>
          <p className="text-sm text-slate-600">Interactive Car Shopping Experience &mdash; Built with Next.js &amp; Claude AI</p>
        </div>
      </footer>
    </div>
  );
}
