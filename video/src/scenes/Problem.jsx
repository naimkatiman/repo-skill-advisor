import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';
import { FadeIn } from '../components/AnimatedText';

const problems = [
  'Generic "awesome lists" with 500 items',
  'No context about YOUR repo',
  'Recommendations that don\'t match your stage',
  'Trendy tools you\'ll never use',
];

export const Problem = () => {
  const frame = useCurrentFrame();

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
      {/* Left: Problems */}
      <div style={{ flex: 1 }}>
        <FadeIn delay={0} duration={15}>
          <div
            style={{
              fontFamily: fonts.sans,
              fontSize: 36,
              fontWeight: 700,
              color: colors.red,
              marginBottom: 30,
            }}
          >
            The problem
          </div>
        </FadeIn>
        {problems.map((problem, i) => {
          const itemDelay = 15 + i * 15;
          const opacity = interpolate(frame, [itemDelay, itemDelay + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const x = interpolate(frame, [itemDelay, itemDelay + 12], [-30, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateX(${x}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                marginBottom: 18,
                fontFamily: fonts.sans,
                fontSize: 22,
                color: colors.textMuted,
              }}
            >
              <span style={{ color: colors.red, fontSize: 24, fontWeight: 700 }}>✕</span>
              {problem}
            </div>
          );
        })}
      </div>

      {/* Right: Solution */}
      <div style={{ flex: 1 }}>
        <FadeIn delay={80} duration={20}>
          <div
            style={{
              fontFamily: fonts.sans,
              fontSize: 36,
              fontWeight: 700,
              color: colors.greenBright,
              marginBottom: 30,
            }}
          >
            The solution
          </div>
          <div
            style={{
              fontFamily: fonts.sans,
              fontSize: 24,
              color: colors.text,
              lineHeight: 1.6,
            }}
          >
            Analyze <span style={{ color: colors.accent }}>your actual repo</span>,
            detect your stack, score skills on{' '}
            <span style={{ color: colors.orange }}>6 axes</span>, and recommend
            only what{' '}
            <span style={{ color: colors.greenBright }}>earns its place</span>.
          </div>
          <div
            style={{
              marginTop: 30,
              fontFamily: fonts.mono,
              fontSize: 20,
              color: colors.accent,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span style={{ color: colors.greenBright, fontSize: 28 }}>✓</span>
            Max 5 skills. Evidence-based. No bloat.
          </div>
        </FadeIn>
      </div>
    </div>
  );
};
