import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';
import { Terminal } from '../components/Terminal';

const commands = [
  { cmd: '/analyze <url>', desc: 'Full analysis with scored recommendations', color: colors.accent },
  { cmd: '/quick <url>', desc: '30-second scan, top 3 skills', color: colors.greenBright },
  { cmd: '/daily <url>', desc: 'Daily delta report — what changed', color: colors.orange },
  { cmd: '/compare <a> <b>', desc: 'Side-by-side skill gap comparison', color: colors.purple },
  { cmd: '/recommend <cat>', desc: 'Browse skill registry by category', color: colors.pink },
];

export const Commands = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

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
        gap: 40,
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
        5 Slash Commands
      </div>

      <Terminal title="Claude Code" style={{ width: '75%' }}>
        {commands.map((c, i) => {
          const delay = 15 + i * 20;
          const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const x = interpolate(frame, [delay, delay + 15], [-20, 0], {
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
                alignItems: 'baseline',
                gap: 20,
                marginBottom: 16,
                paddingBottom: 16,
                borderBottom: i < commands.length - 1 ? `1px solid ${colors.border}` : 'none',
              }}
            >
              <span
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: c.color,
                  minWidth: 280,
                }}
              >
                {c.cmd}
              </span>
              <span
                style={{
                  fontFamily: fonts.sans,
                  fontSize: 18,
                  color: colors.textMuted,
                }}
              >
                {c.desc}
              </span>
            </div>
          );
        })}
      </Terminal>
    </div>
  );
};
