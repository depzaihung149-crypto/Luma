import React from 'react';
import { CATEGORIES } from '@/data/lumaData';
import type { CategoryId, CategoryItem } from '@/types/luma';
import { GlowCard } from '@/components/GlowCard/GlowCard';
import { CategoryIcon } from '@/components/Icons/LumaIcons';
import styles from './BrowseCategories.module.scss';

interface BrowseCategoriesProps {
  activeCategoryId: CategoryId | null;
  onSelectCategory: (category: CategoryItem) => void;
}

export const BrowseCategories: React.FC<BrowseCategoriesProps> = ({
  activeCategoryId,
  onSelectCategory,
}) => {
  return (
    <section
      id="categories"
      className={styles['categories']}
      aria-labelledby="categories-heading"
    >
      <h2 id="categories-heading" className={styles['categories__heading']}>
        Khám phá theo chủ đề
      </h2>

      <div className={styles['categories__grid']}>
        {CATEGORIES.map((category) => {
          const isActive = category.id === activeCategoryId;
          return (
            <GlowCard
              key={category.id}
              as="button"
              glowColor={category.glowStart}
              glowBorderColor={category.accentColor}
              className={`${styles['categories__card']} ${
                isActive ? styles['categories__card--active'] : ''
              }`}
              onClick={() => onSelectCategory(category)}
              ariaLabel={`${category.name} — ${category.eventCount}`}
            >
              <div className={styles['categories__inner']}>
                <CategoryIcon
                  category={category.id}
                  color={category.accentColor}
                  size={34}
                  className={styles['categories__icon']}
                />
                <div className={styles['categories__footer']}>
                  <span className={styles['categories__name']}>
                    {category.name}
                  </span>
                  <span className={styles['categories__count']}>
                    {category.eventCount}
                  </span>
                </div>
              </div>
            </GlowCard>
          );
        })}
      </div>
    </section>
  );
};
