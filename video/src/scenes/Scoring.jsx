import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';

const axes = [
  { name: 'Direct Fit', score: 8, angle: 0 },
  { name: 'Usefulness', score: 9, angle: 60 },
  { name: 'Time Saved', score: 9, angle: 120 },
  { name: 'Mistakes Reduced', score: 8, angle: 180 },
  { name: 'Beginner-Friendly', score: 7, angle: 240 },
  { name: 'Stage Fit', score: 6, angle: 300 },
];

const cx = 400;
const cy = 300;
const maxR = 200;

function polarToCart(angleDeg, radius) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

export const Scoring = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const chartProgress = interpolate(frame, [20, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const gridLines = [0.2, 0.4, 0.6, 0.8, 1.0];
  const points = axes
    .map((a) => {
      const r = (a.score / 10) * maxR * chartProgress;
      return polarToCart(a.angle, r);
    });
  const pointsStr = points.map((p) => `${p.x},${p.y}`).join(' ');

  const totalScore = axes.reduce((s, a) => s + a.score, 0);
  const scoreDisplay = Math.round(totalScore * chartProgress);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: colors.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 80,
        padding: '0 100px',
      }}
    >
      {/* Radar chart */}
      <div style={{ position: 'relative' }}>
        <svg width="800" height="600" viewBox="0 0 800 600">
          {/* Grid */}
          {gridLines.map((g, i) => (
            <polygon
              key={i}
              points={axes.map((a) => {
                const p = polarToCart(a.angle, maxR * g);
                return `${p.x},${p.y}`;
              }).join(' ')}
              fill="none"
              stroke={colors.border}
              strokeWidth="1"
            />
          ))}
          {/* Axis lines */}
          {axes.map((a, i) => {
            const end = polarToCart(a.angle, maxR);
            return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke={colors.border} strokeWidth="1" />;
          })}
          {/* Data area */}
          <polygon points={pointsStr} fill={`${colors.accent}30`} stroke={colors.accent} strokeWidth="2.5" />
          {/* Data points */}
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="5" fill={colors.accent} />
          ))}
          {/* Labels */}
          {axes.map((a, i) => {
            const labelPos = polarToCart(a.angle, maxR + 50);
            return (
              <text
                key={i}
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={colors.textMuted}
                fontFamily={fonts.sans}
                fontSize="16"
                fontWeight="500"
              >
                {a.name}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Right side info */}
      <div style={{ flex: 1 }}>
        <div style={{ opacity: titleOpacity, fontFamily: fonts.sans, fontSize: 36, fontWeight: 700, color: colors.text, marginBottom: 20 }}>
          6-Axis Scoring
        </div>
        <div style={{ fontFamily: fonts.sans, fontSize: 64, fontWeight: 800, color: colors.accent, marginBottom: 8 }}>
          {scoreDisplay}<span style={{ fontSize: 32, color: colors.textMuted }}>/60</span>
        </div>
        <div style={{ fontFamily: fonts.sans, fontSize: 20, color: colors.greenBright, marginBottom: 30 }}>
          {scoreDisplay >= 42 ? 'MUST-HAVE' : scoreDisplay >= 30 ? 'NICE-TO-HAVE' : 'SKIP'}
        </div>

        {/* Score bars */}
        {axes.map((a, i) => {
          const barDelay = 30 + i * 8;
          const barProgress = interpolate(frame, [barDelay, barDelay + 20], [0, a.score / 10], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div key={i} style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.textMuted, width: 140 }}>{a.name}</span>
              <div style={{ flex: 1, height: 8, background: colors.border, borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: `${barProgress * 100}%`, height: '100%', background: colors.accent, borderRadius: 4 }} />
              </div>
              <span style={{ fontFamily: fonts.mono, fontSize: 14, color: colors.text, width: 30 }}>{a.score}</span>
            </div>
          );
        })}

        <div style={{ marginTop: 20, fontFamily: fonts.sans, fontSize: 14, color: colors.textMuted }}>
          Threshold: <span style={{ color: colors.greenBright }}>42+ must-have</span> | <span style={{ color: colors.orange }}>30+ nice-to-have</span> | <span style={{ color: colors.red }}>&lt;30 skip</span>
        </div>
      </div>
    </div>
  );
};
