'use client';
import dynamic from 'next/dynamic';

// Load client-side only to avoid SSR errors in Next.js
const GaugeComponent = dynamic(() => import('react-gauge-component'), {
  ssr: false,
});

type TempGaugeProps = {
  celsius: number;
};

export default function TempGauge({ celsius }: TempGaugeProps) {
  // Clamp value between -20°C and 100°C for the gauge scale
  const clampedValue = Math.min(Math.max(celsius, -20), 100);

  return (
    <div className="rounded-xl bg-slate-950/60 border border-white/10 p-4 mb-4">
      <GaugeComponent
        type="semicircle"
        minValue={-20}
        maxValue={100}
        value={clampedValue}
        arc={{
          width: 0.25,
          padding: 0.02,
          subArcs: [
            { limit: 0, color: '#38bdf8' },  // Freezing (Blue)
            { limit: 25, color: '#34d399' }, // Comfortable (Green)
            { limit: 50, color: '#fbbf24' }, // Hot (Amber)
            { limit: 100, color: '#f87171' }, // Extreme (Red)
          ],
        }}
        labels={{
          valueLabel: {
            formatTextValue: (val) => `${val}°C`,
            style: { fontSize: '28px', fill: '#e0f2fe' },
          },
        }}
      />
    </div>
  );
}