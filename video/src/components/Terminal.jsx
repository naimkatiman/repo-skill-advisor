import React from 'react';
import { colors, fonts } from './theme';

export const Terminal = ({ children, title = 'Terminal', style = {} }) => {
  return (
    <div
      style={{
        background: colors.bgLight,
        borderRadius: 12,
        border: `1px solid ${colors.border}`,
        overflow: 'hidden',
        width: '85%',
        maxWidth: 1400,
        boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
        ...style,
      }}
    >
      <div
        style={{
          background: colors.bgCard,
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: colors.red }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: colors.orange }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: colors.green }} />
        <span
          style={{
            color: colors.textMuted,
            fontFamily: fonts.sans,
            fontSize: 13,
            marginLeft: 8,
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          padding: '24px 32px',
          fontFamily: fonts.mono,
          fontSize: 18,
          color: colors.text,
          lineHeight: 1.6,
        }}
      >
        {children}
      </div>
    </div>
  );
};
