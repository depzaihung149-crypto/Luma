import React from 'react';
import { HERO_CARDS } from '@/data/lumaData';
import type { CategoryId, HeroCardItem } from '@/types/luma';
import { ArrowRightIcon, LumaWordmark } from '@/components/Icons/LumaIcons';
import styles from './Hero.module.scss';

interface HeroProps {
  onCreateEvent: () => void;
  onSelectHeroCard: (card: HeroCardItem) => void;
  onHighlightCategory: (categoryId: CategoryId) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onCreateEvent,
  onSelectHeroCard,
  onHighlightCategory,
}) => {
  return (
    <section id="top" className={styles['hero']} aria-label="Giới thiệu">
      <div className={styles['hero__cards']} aria-hidden="false">
        {HERO_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            className={`${styles['hero__card']} ${styles[`hero__card--${card.position}`]}`}
            onClick={() => onSelectHeroCard(card)}
            title={`${card.title} — ${card.subtitle}`}
            aria-label={`Xem trước ${card.title}`}
          >
            <img src={card.image} alt={card.title} loading="eager" />
          </button>
        ))}
      </div>

      <div className={styles['hero__bottom-fade']} aria-hidden="true" />

      <div className={styles['hero__content']}>
        <LumaWordmark className={styles['hero__wordmark']} />

        <h1 className={styles['hero__title']}>
          Sự kiện
          <br />
          tuyệt vời
          <br />
          <span className={styles['hero__title-gradient']}>bắt đầu từ đây</span>
        </h1>

        <p className={styles['hero__subtitle']}>
          Từ{' '}
          <button
            type="button"
            className={`${styles['hero__inline-link']} ${styles['hero__inline-link--green']}`}
            onClick={() => onHighlightCategory('running')}
          >
            câu lạc bộ chạy bộ
          </button>{' '}
          đến{' '}
          <button
            type="button"
            className={`${styles['hero__inline-link']} ${styles['hero__inline-link--pink']}`}
            onClick={() => onHighlightCategory('tech')}
          >
            tiệc ra mắt sản phẩm
          </button>{' '}
          và{' '}
          <button
            type="button"
            className={`${styles['hero__inline-link']} ${styles['hero__inline-link--blue']}`}
            onClick={() => onHighlightCategory('arts')}
          >
            trình diễn pháo hoa
          </button>
          , Luma giúp mọi sự kiện trở nên thật nhẹ nhàng.
        </p>

        <div className={styles['hero__actions']}>
          <button
            type="button"
            className={styles['hero__cta-primary']}
            onClick={onCreateEvent}
          >
            Tạo sự kiện đầu tiên
          </button>

          <a href="#discover" className={styles['hero__cta-secondary']}>
            <span>Khám phá sự kiện</span>
            <ArrowRightIcon size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};
