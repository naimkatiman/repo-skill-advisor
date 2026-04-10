import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';

const steps = [
  { name: 'Scan', agent: 'repo-scanner', icon: '1', desc: 'Fetch repo structure' },
  { name: 'Detect', agent: 'stack-detector', icon: '2', desc: 'Identify stack & tools' },
  { name: 'Analyze', agent: 'gap-analyzer', icon: '3', desc: 'Find capability gaps' },
  { name: 'Match', agent: 'skill-matcher', icon: '4', desc: 'Score 80 registry skills' },
  { name: 'Rank', agent: 'scoring-engine', icon: '5', desc: 'Filter to top 5 max' },
  { name: 'Report', agent: 'report-generator', icon: '6', desc: 'Generate output' },
];

export const Pipeline = () => {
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
        padding: '60px 80px',
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          fontFamily: fonts.sans,
          fontSize: 40,
          fontWeight: 700,
          color: colors.text,
          marginBottom: 60,
        }}
      >
        6-Step Analysis Pipeline
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 24,
          width: '100%',
          justifyContent: 'center',
        }}
      >
        {steps.map((step, i) => {
          const stepDelay = 20 + i * 20;
          const progress = interpolate(frame, [stepDelay, stepDelay + 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          const isActive = frame >= stepDelay;
          const isPast = frame >= stepDelay + 18;
          const fillColor = isPast ? colors.greenBright : isActive ? colors.accent : colors.border;

          return (
            <React.Fragment key={i}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                  opacity: interpolate(progress, [0, 0.5], [0.3, 1], { extrapolateRight: 'clamp' }),
                  transform: `scale(${interpolate(progress, [0, 1], [0.8, 1], { extrapolateRight: 'clamp' })})`,
                }}
              >
                <div
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 16,
                    background: `${fillColor}20`,
                    border: `2px solid ${fillColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: fonts.sans,
                    fontSize: 28,
                    fontWeight: 700,
                    color: fillColor,
                  }}
                >
                  {step.icon}
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontSize: 20,
                    fontWeight: 600,
                    color: isActive ? colors.text : colors.textMuted,
                  }}
                >
                  {step.name}
                </div>
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 12,
                    color: colors.accent,
                    opacity: progress,
                  }}
                >
                  {step.agent}
                </div>
                <div
                  style={{
                    fontFamily: fonts.sans,
                    fontSize: 14,
                    color: colors.textMuted,
                    textAlign: 'center',
                    maxWidth: 140,
                    opacity: progress,
                  }}
                >
                  {step.desc}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div
                  style={{
                    marginTop: 28,
                    fontSize: 24,
                    color: isPast ? colors.greenBright : colors.border,
                    fontWeight: 700,
                  }}
                >
                  {'\u2192'}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
