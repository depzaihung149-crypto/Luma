import React from 'react';
import { LumaStarIcon } from '@/components/Icons/LumaIcons';
import styles from './Header.module.scss';

interface HeaderProps {
  onSignIn: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSignIn }) => {
  return (
    <header className={styles['header']}>
      <div className={styles['header__inner']}>
        <a
          href="#top"
          className={styles['header__brand']}
          aria-label="Trang chủ Luma"
        >
          <LumaStarIcon className={styles['header__brand-icon']} size={18} />
        </a>

        <button
          type="button"
          className={styles['header__signin-btn']}
          onClick={onSignIn}
        >
          Đăng nhập
        </button>
      </div>
    </header>
  );
};
