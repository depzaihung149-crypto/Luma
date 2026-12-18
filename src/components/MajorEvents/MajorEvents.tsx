import React from 'react';
import { MAJOR_EVENTS } from '@/data/lumaData';
import type { MajorEventItem } from '@/types/luma';
import { GlowCard } from '@/components/GlowCard/GlowCard';
import styles from './MajorEvents.module.scss';

interface MajorEventsProps {
  onSelectMajorEvent: (event: MajorEventItem) => void;
}

export const MajorEvents: React.FC<MajorEventsProps> = ({
  onSelectMajorEvent,
}) => {
  return (
    <section
      className={styles['major-events']}
      aria-labelledby="major-events-heading"
    >
      <h2 id="major-events-heading" className={styles['major-events__heading']}>
        Sự kiện lớn sắp diễn ra
      </h2>

      <div className={styles['major-events__grid']}>
        {MAJOR_EVENTS.map((event) => (
          <GlowCard
            key={event.id}
            as="button"
            className={styles['major-events__card']}
            onClick={() => onSelectMajorEvent(event)}
            ariaLabel={`${event.title} — ${event.dateRange} tại ${event.city}`}
          >
            <div className={styles['major-events__inner']}>
              <img
                src={event.logo}
                alt={event.title}
                className={styles['major-events__avatar']}
                loading="lazy"
              />
              <div className={styles['major-events__info']}>
                <h3 className={styles['major-events__title']}>{event.title}</h3>
                <p className={styles['major-events__meta']}>
                  {event.dateRange} · {event.city}
                </p>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
};
