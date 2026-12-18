import React from 'react';
import { CitySelector } from '@/components/CitySelector/CitySelector';
import type { CityOption, PopularEventItem } from '@/types/luma';
import styles from './PopularEvents.module.scss';

interface PopularEventsProps {
  selectedCity: CityOption;
  onSelectCity: (city: CityOption) => void;
  events: PopularEventItem[];
  onSelectEvent: (event: PopularEventItem) => void;
}

export const PopularEvents: React.FC<PopularEventsProps> = ({
  selectedCity,
  onSelectCity,
  events,
  onSelectEvent,
}) => {
  return (
    <section
      id="discover"
      className={styles['popular-events']}
      aria-labelledby="popular-events-heading"
    >
      <h2 id="popular-events-heading" className={styles['popular-events__heading']}>
        <span>Sự kiện nổi bật tại</span>
        <CitySelector
          selectedCity={selectedCity}
          onSelectCity={onSelectCity}
        />
      </h2>

      <div className={styles['popular-events__grid']}>
        {events.map((event) => (
          <button
            key={event.id}
            type="button"
            className={styles['popular-events__card']}
            onClick={() => onSelectEvent(event)}
          >
            <div className={styles['popular-events__cover-wrap']}>
              <img
                src={event.image}
                alt={event.title}
                className={styles['popular-events__cover']}
                loading="lazy"
              />
            </div>
            <h3 className={styles['popular-events__card-title']}>
              {event.title}
            </h3>
            <p className={styles['popular-events__card-time']}>
              {event.dateText}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};
