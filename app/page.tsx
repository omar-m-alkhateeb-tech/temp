'use client';
import { useState } from 'react';
import TempGauge from './ui/Temp'
export default function Home() {
  const [value, setValue] = useState<string>('25');
  const [mode, setMode] = useState<'C_TO_F' | 'F_TO_C'>('C_TO_F');

  const num = parseFloat(value);
  const isValid = value.trim() !== '' && !isNaN(num);
  const result = isValid
    ? mode === 'C_TO_F'
      ? (num * 9) / 5 + 32
      : ((num - 32) * 5) / 9
    : null;

  const swap = () => {
    setMode((m) => (m === 'C_TO_F' ? 'F_TO_C' : 'C_TO_F'));
    if (result !== null) setValue(result.toFixed(2));
  };
  const celsiusForGauge = isValid
  ? mode === 'C_TO_F'
   ? num
   : result!
  : 0;

{/* Reusable Gauge Component */}

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-8 shadow-2xl text-white">
        <p className="text-xs uppercase tracking-widest text-sky-300 font-semibold mb-1">
          Temperature Converter Lab
        </p>
        <h1 className="text-2xl font-bold mb-6">XXXXXX — °C ↔ °F Converter</h1>

        <label className="block text-sm text-sky-100 mb-2">
          Enter Temperature ({mode === 'C_TO_F' ? 'Celsius °C' : 'Fahrenheit °F'})
        </label>
        <div className="flex gap-2 mb-5">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 25"
            className="flex-1 rounded-xl bg-white/15 border border-white/25 px-4 py-3 text-lg text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            onClick={swap}
            className="rounded-xl bg-sky-500 hover:bg-sky-400 transition px-4 py-3 font-semibold text-sm whitespace-nowrap"
          >
            Swap ⇄
          </button>
              

        </div>
<TempGauge celsius={celsiusForGauge} />
        <div className="rounded-xl bg-slate-950/60 border border-white/10 p-5 text-center">
          <p className="text-xs uppercase tracking-wider text-slate-400 mb-1">Converted Result</p>
          <p className="text-4xl font-extrabold text-sky-300">
            {result !== null
              ? `${result.toFixed(2)} ${mode === 'C_TO_F' ? '°F' : '°C'}`
              : '—'}
          </p>
        </div>
      </div>
    </main>
  );
}