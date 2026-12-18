import React from 'react';
import { GLOBAL_COMMUNITIES } from '@/data/lumaData';
import type { CommunityItem } from '@/types/luma';
import { GlowCard } from '@/components/GlowCard/GlowCard';
import styles from './GlobalCommunities.module.scss';

interface GlobalCommunitiesProps {
  onSelectCommunity: (community: CommunityItem) => void;
}

export const GlobalCommunities: React.FC<GlobalCommunitiesProps> = ({
  onSelectCommunity,
}) => {
  return (
    <section
      className={styles['communities']}
      aria-labelledby="communities-heading"
    >
      <h2 id="communities-heading" className={styles['communities__heading']}>
        Khám phá cộng đồng toàn cầu
      </h2>

      <div className={styles['communities__grid']}>
        {GLOBAL_COMMUNITIES.map((community) => (
          <GlowCard
            key={community.id}
            as="button"
            className={styles['communities__card']}
            onClick={() => onSelectCommunity(community)}
            ariaLabel={community.name}
          >
            <div className={styles['communities__inner']}>
              <img
                src={community.logo}
                alt={community.name}
                className={styles['communities__avatar']}
                loading="lazy"
              />
              <h3 className={styles['communities__title']}>{community.name}</h3>
              <p className={styles['communities__desc']}>
                {community.description}
              </p>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
};
