import React, { useRef } from 'react';
import styles from './GlowCard.module.scss';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  glowBorderColor?: string;
  onClick?: () => void;
  as?: 'div' | 'button';
  ariaLabel?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor,
  glowBorderColor,
  onClick,
  as = 'div',
  ariaLabel,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--glow-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--glow-y', `${event.clientY - rect.top}px`);
  };

  const style = {
    ...(glowColor ? { '--glow-color': glowColor } : {}),
    ...(glowBorderColor ? { '--glow-border': glowBorderColor } : {}),
  } as React.CSSProperties;

  const combinedClass = `${styles['glow-card']} ${styles['glow-card--interactive']} ${className}`.trim();

  if (as === 'button') {
    return (
      <button
        ref={(node) => {
          cardRef.current = node;
        }}
        type="button"
        className={combinedClass}
        style={style}
        onMouseMove={handleMouseMove}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        <span className={styles['glow-card__spotlight']} aria-hidden="true" />
        <span className={styles['glow-card__border-glow']} aria-hidden="true" />
        <span className={styles['glow-card__content']}>{children}</span>
      </button>
    );
  }

  return (
    <div
      ref={(node) => {
        cardRef.current = node;
      }}
      className={combinedClass}
      style={style}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      <div className={styles['glow-card__spotlight']} aria-hidden="true" />
      <div className={styles['glow-card__border-glow']} aria-hidden="true" />
      <div className={styles['glow-card__content']}>{children}</div>
    </div>
  );
};
