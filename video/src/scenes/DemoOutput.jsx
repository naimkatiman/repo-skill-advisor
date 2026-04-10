import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';
import { Terminal } from '../components/Terminal';

const lines = [
  { text: '$ /analyze https://github.com/user/trading-app', color: colors.greenBright, delay: 0 },
  { text: '', delay: 10 },
  { text: '[1/6] Scanning repository structure...', color: colors.textMuted, delay: 15 },
  { text: '[2/6] Detecting technology stack...', color: colors.textMuted, delay: 30 },
  { text: '[3/6] Analyzing capability gaps...', color: colors.textMuted, delay: 45 },
  { text: '[4/6] Matching skills from registry...', color: colors.textMuted, delay: 55 },
  { text: '[5/6] Ranking and filtering...', color: colors.textMuted, delay: 65 },
  { text: '[6/6] Generating report...', color: colors.textMuted, delay: 75 },
  { text: '', delay: 85 },
  { text: '# Full Analysis Report: trading-app', color: colors.accent, delay: 90, bold: true, size: 22 },
  { text: '', delay: 95 },
  { text: 'Verdict: This repo most needs testing.', color: colors.text, delay: 100 },
  { text: 'Stack: TypeScript / Next.js / Fastify', color: colors.textMuted, delay: 110 },
  { text: 'Stage: ship (maturity: 7/10)', color: colors.textMuted, delay: 115 },
  { text: '', delay: 120 },
  { text: 'Must-have: Unit Testing Setup    48/60', color: colors.greenBright, delay: 125, bold: true },
  { text: 'Must-have: CI Pipeline           45/60', color: colors.greenBright, delay: 135, bold: true },
  { text: 'Nice-to-have: Error Tracking     36/60', color: colors.orange, delay: 145 },
];

export const DemoOutput = () => {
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
      }}
    >
      <Terminal title="Claude Code - /analyze" style={{ width: '80%' }}>
        {lines.map((line, i) => {
          const opacity = interpolate(frame, [line.delay, line.delay + 8], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          if (!line.text) return <div key={i} style={{ height: 10 }} />;
          return (
            <div
              key={i}
              style={{
                opacity,
                fontFamily: fonts.mono,
                fontSize: line.size || 17,
                color: line.color || colors.text,
                fontWeight: line.bold ? 700 : 400,
                marginBottom: 4,
                whiteSpace: 'pre',
              }}
            >
              {line.text}
            </div>
          );
        })}
      </Terminal>
    </div>
  );
};
