import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { colors, fonts } from '../components/theme';

export const Outro = () => {
  const frame = useCurrentFrame();

  const mainOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const mainScale = interpolate(frame, [0, 20], [0.9, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const urlOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaOpacity = interpolate(frame, [45, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glowPulse = Math.sin(frame * 0.08) * 0.15 + 0.85;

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
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.accent}10, transparent 70%)`,
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${glowPulse})`,
        }}
      />

      <div
        style={{
          opacity: mainOpacity,
          transform: `scale(${mainScale})`,
          fontFamily: fonts.sans,
          fontSize: 56,
          fontWeight: 800,
          color: colors.text,
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        repo-skill-advisor
      </div>

      <div
        style={{
          opacity: urlOpacity,
          fontFamily: fonts.mono,
          fontSize: 24,
          color: colors.accent,
          marginBottom: 50,
          padding: '12px 28px',
          background: `${colors.accent}10`,
          borderRadius: 8,
          border: `1px solid ${colors.accent}40`,
        }}
      >
        github.com/naimkatiman/repo-skill-advisor
      </div>

      <div
        style={{
          opacity: ctaOpacity,
          display: 'flex',
          gap: 30,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: 22,
            color: colors.bg,
            background: colors.greenBright,
            padding: '14px 32px',
            borderRadius: 8,
            fontWeight: 600,
          }}
        >
          Install in 30 seconds
        </div>
        <div
          style={{
            fontFamily: fonts.sans,
            fontSize: 22,
            color: colors.text,
            padding: '14px 32px',
            borderRadius: 8,
            border: `2px solid ${colors.border}`,
            fontWeight: 600,
          }}
        >
          Star on GitHub
        </div>
      </div>
    </div>
  );
};
