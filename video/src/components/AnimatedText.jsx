import React from 'react';
import { useCurrentFrame, interpolate, Easing } from 'remotion';

export const FadeIn = ({ children, delay = 0, duration = 15, style = {} }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const y = interpolate(frame, [delay, delay + duration], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div style={{ opacity, transform: `translateY(${y}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Typewriter = ({ text, delay = 0, speed = 2, style = {} }) => {
  const frame = useCurrentFrame();
  const charsToShow = Math.floor(
    interpolate(frame, [delay, delay + text.length * speed], [0, text.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  return (
    <span style={style}>
      {text.slice(0, charsToShow)}
      {charsToShow < text.length && (
        <span
          style={{
            opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
            color: '#58a6ff',
          }}
        >
          |
        </span>
      )}
    </span>
  );
};

export const SlideIn = ({ children, delay = 0, duration = 15, from = 'left', style = {} }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const offset = (1 - progress) * 60;
  const transforms = {
    left: `translateX(-${offset}px)`,
    right: `translateX(${offset}px)`,
    up: `translateY(-${offset}px)`,
    down: `translateY(${offset}px)`,
  };
  return (
    <div style={{ opacity: progress, transform: transforms[from], ...style }}>
      {children}
    </div>
  );
};

export const CountUp = ({ target, delay = 0, duration = 30, style = {} }) => {
  const frame = useCurrentFrame();
  const value = Math.round(
    interpolate(frame, [delay, delay + duration], [0, target], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    })
  );
  return <span style={style}>{value}</span>;
};
