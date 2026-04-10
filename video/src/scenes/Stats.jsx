import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';
import { CountUp } from '../components/AnimatedText';

const stats = [
  { value: 80, label: 'Curated Skills', color: colors.accent },
  { value: 7, label: 'Specialized Agents', color: colors.purple },
  { value: 10, label: 'Categories', color: colors.greenBright },
  { value: 6, label: 'Scoring Axes', color: colors.orange },
];

export const Stats = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: colors.bg,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 60,
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          fontFamily: fonts.sans,
          fontSize: 40,
          fontWeight: 700,
          color: colors.text,
        }}
      >
        Built for Precision
      </div>

      <div style={{ display: 'flex', gap: 60 }}>
        {stats.map((stat, i) => {
          const delay = 15 + i * 15;
          const scale = interpolate(frame, [delay, delay + 20], [0.5, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.back(1.5)),
          });
          const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `scale(${scale})`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 12,
                padding: '40px 50px',
                background: colors.bgLight,
                borderRadius: 16,
                border: `1px solid ${stat.color}40`,
              }}
            >
              <div
                style={{
                  fontFamily: fonts.sans,
                  fontSize: 72,
                  fontWeight: 800,
                  color: stat.color,
                }}
              >
                <CountUp target={stat.value} delay={delay + 5} duration={25} />
              </div>
              <div
                style={{
                  fontFamily: fonts.sans,
                  fontSize: 20,
                  color: colors.textMuted,
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          fontFamily: fonts.sans,
          fontSize: 22,
          color: colors.textMuted,
          opacity: interpolate(frame, [80, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        Every recommendation backed by{' '}
        <span style={{ color: colors.accent }}>repo-specific evidence</span>
      </div>
    </div>
  );
};
