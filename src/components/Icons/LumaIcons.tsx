import React from 'react';
import type { CategoryId, CityOption } from '@/types/luma';

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
}

export const LumaStarIcon: React.FC<IconProps> = ({
  className,
  size = 20,
  color = 'currentColor',
}) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 2C12 8.2 15.8 12 22 12C15.8 12 12 15.8 12 22C12 15.8 8.2 12 2 12C8.2 12 12 8.2 12 2Z"
      fill={color}
    />
  </svg>
);

export const LumaWordmark: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={className}
    style={{
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: '2px',
      fontWeight: 600,
      letterSpacing: '-0.03em',
      lineHeight: 1,
    }}
  >
    <span>luma</span>
    <LumaStarIcon size={9} />
  </span>
);

export const ChevronSwapIcon: React.FC<IconProps> = ({ className, size = 16 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 6.2L8 3.2L11 6.2M5 9.8L8 12.8L11 9.8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className, size = 15 }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CategoryIcon: React.FC<{
  category: CategoryId;
  color: string;
  size?: number;
  className?: string;
}> = ({ category, color, size = 34, className }) => {
  const props = {
    className,
    width: size,
    height: size,
    viewBox: '0 0 36 36',
    fill: 'none',
    'aria-hidden': true as const,
  };

  switch (category) {
    case 'family':
      return (
        <svg {...props}>
          <path
            d="M6 16L18 6.5L30 16V27.5C30 28.6 29.1 29.5 28 29.5H8C6.9 29.5 6 28.6 6 27.5V16Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M18 24.5C18 24.5 13 21.3 13 18.2C13 16.6 14.3 15.5 15.7 15.5C16.7 15.5 17.5 16 18 16.8C18.5 16 19.3 15.5 20.3 15.5C21.7 15.5 23 16.6 23 18.2C23 21.3 18 24.5 18 24.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'books':
      return (
        <svg {...props}>
          <path
            d="M18 10.5C15.5 8.5 10.5 8.2 6.5 9.5V26.5C10.5 25.2 15.5 25.5 18 27.5C20.5 25.5 25.5 25.2 29.5 26.5V9.5C25.5 8.2 20.5 8.5 18 10.5Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M18 10.5V27.5" stroke={color} strokeWidth="2.2" />
          <path d="M10.5 14H14.5M10.5 18H14.5M21.5 14H25.5M21.5 18H25.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'games':
      return (
        <svg {...props}>
          <path
            d="M18 5.5L28.5 11.5V24.5L18 30.5L7.5 24.5V11.5L18 5.5Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M7.5 11.5L18 17.5L28.5 11.5M18 17.5V30.5" stroke={color} strokeWidth="2" />
          <circle cx="18" cy="11.5" r="1.4" fill={color} />
          <circle cx="12.5" cy="19.5" r="1.4" fill={color} />
          <circle cx="23.5" cy="19.5" r="1.4" fill={color} />
          <circle cx="23.5" cy="24" r="1.4" fill={color} />
        </svg>
      );
    case 'tech':
      return (
        <svg {...props}>
          <rect x="7" y="8" width="22" height="15" rx="2.5" stroke={color} strokeWidth="2.2" />
          <path d="M4.5 27.5H31.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M14 13.5L11.5 15.5L14 17.5M22 13.5L24.5 15.5L22 17.5M19 12.5L17 18.5"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'food':
      return (
        <svg {...props}>
          <path
            d="M6.5 18.5H29.5C29.5 24.8 24.5 29 18 29C11.5 29 6.5 24.8 6.5 18.5Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M11.5 18.5V12.5M15.5 18.5V11M12 7.5L27 11.5M12 11.5L27 14" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'ai':
      return (
        <svg {...props}>
          <rect x="10.5" y="10.5" width="15" height="15" rx="3.5" stroke={color} strokeWidth="2.2" />
          <path
            d="M15 6.5V10.5M21 6.5V10.5M15 25.5V29.5M21 25.5V29.5M6.5 15H10.5M6.5 21H10.5M25.5 15H29.5M25.5 21H29.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="15.5" cy="18" r="1.5" fill={color} />
          <circle cx="20.5" cy="18" r="1.5" fill={color} />
        </svg>
      );
    case 'running':
      return (
        <svg {...props}>
          <circle cx="22.5" cy="9" r="2.6" stroke={color} strokeWidth="2" />
          <path
            d="M12.5 15.5L17.5 13L21 16.5L17.5 21L22 25.5L20 30M17.5 21L12.5 24L8.5 23.5M21 16.5L26 16.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'arts':
      return (
        <svg {...props}>
          <path
            d="M18 6.5C11.6 6.5 6.5 11.4 6.5 17.5C6.5 23.6 11.4 28.5 17.5 28.5C19.3 28.5 20.5 27.4 20.5 26C20.5 25.2 20.1 24.5 19.7 23.9C19.2 23.2 19.6 22 20.6 22H23C26.6 22 29.5 19.3 29.5 15.8C29.5 10.6 24.4 6.5 18 6.5Z"
            stroke={color}
            strokeWidth="2.2"
          />
          <circle cx="13" cy="14" r="1.6" fill={color} />
          <circle cx="18" cy="12" r="1.6" fill={color} />
          <circle cx="23" cy="14.5" r="1.6" fill={color} />
          <circle cx="12.5" cy="19.5" r="1.6" fill={color} />
        </svg>
      );
    case 'climate':
      return (
        <svg {...props}>
          <circle cx="18" cy="18" r="11" stroke={color} strokeWidth="2.2" />
          <path
            d="M7.5 15.5C11 15.5 12.5 18 15 18.5C17.5 19 17 22.5 15.5 25M21.5 8.5C20 11 20.5 14 23 15.5C25.5 17 27 16 28.5 15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'fitness':
      return (
        <svg {...props}>
          <path
            d="M15.5 20.5C12.2 17.2 12.2 11.8 15.5 8.5C18.8 5.2 24.2 5.2 27.5 8.5C30.8 11.8 30.8 17.2 27.5 20.5C24.2 23.8 18.8 23.8 15.5 20.5Z"
            stroke={color}
            strokeWidth="2.2"
          />
          <path d="M15 21L8.5 27.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="24" cy="25.5" r="2.8" stroke={color} strokeWidth="2" />
        </svg>
      );
    case 'wellness':
      return (
        <svg {...props}>
          <path
            d="M18 8C15 12 14.5 17 18 22.5C21.5 17 21 12 18 8Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M18 22.5C12.5 21.5 9 17.5 8.5 12.5C12.5 13 15.5 15.5 18 22.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M18 22.5C23.5 21.5 27 17.5 27.5 12.5C23.5 13 20.5 15.5 18 22.5Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M10 26.5H26" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'crypto':
      return (
        <svg {...props}>
          <circle cx="18" cy="18" r="11" stroke={color} strokeWidth="2.2" />
          <path
            d="M15 12.5V23.5M18.5 11.5V12.5M18.5 23.5V24.5M15 13.5H19.5C21 13.5 22 14.4 22 15.8C22 17.1 21 18 19.5 18H15M15 18H20C21.5 18 22.5 19 22.5 20.5C22.5 22 21.5 23 20 23H15"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const LandmarkIcon: React.FC<{
  type: CityOption['landmarkType'];
}> = ({ type }) => {
  const common = {
    width: 14,
    height: 14,
    viewBox: '0 0 16 16',
    fill: 'none',
    'aria-hidden': true as const,
  };

  switch (type) {
    case 'tower':
      return (
        <svg {...common}>
          <path d="M8 2L6.5 14H9.5L8 2Z" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M5 14H11" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'temple':
      return (
        <svg {...common}>
          <path d="M3.5 6.5H12.5M5 9.5H11M4.5 13.5H11.5M8 2.5L4.5 6.5M8 2.5L11.5 6.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'arch':
      return (
        <svg {...common}>
          <path d="M4 13.5V5.5H12V13.5M6.5 13.5V9.5C6.5 8.4 7.2 7.8 8 7.8C8.8 7.8 9.5 8.4 9.5 9.5V13.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'skyline':
      return (
        <svg {...common}>
          <path d="M3.5 13.5V7.5H6.5V13.5M6.5 13.5V4H9.5V13.5M9.5 13.5V6H12.5V13.5" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case 'dome':
      return (
        <svg {...common}>
          <path d="M3.5 13.5H12.5M4.5 13.5V9.5C4.5 7 6 5.5 8 5.5C10 5.5 11.5 7 11.5 9.5V13.5M8 3.5V5.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'bridge':
      return (
        <svg {...common}>
          <path d="M2.5 11.5H13.5M5 5V13M11 5V13M5 6.5C6.5 9 9.5 9 11 6.5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
};

export const SocialIcon: React.FC<{
  kind: 'instagram' | 'x' | 'mail';
  size?: number;
}> = ({ kind, size = 18 }) => {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 20 20',
    fill: 'none',
    'aria-hidden': true as const,
  };

  if (kind === 'instagram') {
    return (
      <svg {...props}>
        <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="10" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'x') {
    return (
      <svg {...props}>
        <path
          d="M4 4L9.2 10.9L4.2 16H6L10 11.8L13.3 16H16.5L11 8.8L15.6 4H13.8L10.2 7.8L7.2 4H4Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <rect x="2.75" y="4.5" width="14.5" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 6L10 10.8L16.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
