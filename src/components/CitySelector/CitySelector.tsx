import React, { useEffect, useRef, useState } from 'react';
import { CITIES, CONTINENT_TABS } from '@/data/lumaData';
import type { CityOption, ContinentKey } from '@/types/luma';
import { ChevronSwapIcon, LandmarkIcon } from '@/components/Icons/LumaIcons';
import styles from './CitySelector.module.scss';

interface CitySelectorProps {
  selectedCity: CityOption;
  onSelectCity: (city: CityOption) => void;
}

export const CitySelector: React.FC<CitySelectorProps> = ({
  selectedCity,
  onSelectCity,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeContinent, setActiveContinent] = useState<ContinentKey>(
    selectedCity.continent
  );
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const filteredCities = CITIES.filter(
    (city) => city.continent === activeContinent
  );

  const handleToggle = () => {
    if (!isOpen) {
      setActiveContinent(selectedCity.continent);
    }
    setIsOpen((prev) => !prev);
  };

  return (
    <div ref={wrapperRef} className={styles['city-selector']}>
      <button
        type="button"
        className={styles['city-selector__trigger']}
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <span>{selectedCity.name}</span>
        <ChevronSwapIcon
          className={styles['city-selector__chevron']}
          size={16}
        />
      </button>

      {isOpen && (
        <div
          className={styles['city-selector__popover']}
          role="dialog"
          aria-label="Chọn thành phố"
        >
          <div className={styles['city-selector__tabs']} role="tablist">
            {CONTINENT_TABS.map((tab) => {
              const active = tab.key === activeContinent;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`${styles['city-selector__tab']} ${
                    active ? styles['city-selector__tab--active'] : ''
                  }`}
                  onClick={() => setActiveContinent(tab.key)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className={styles['city-selector__grid']}>
            {filteredCities.map((city) => {
              const isSelected = city.id === selectedCity.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  className={`${styles['city-selector__option']} ${
                    isSelected ? styles['city-selector__option--active'] : ''
                  }`}
                  onClick={() => {
                    onSelectCity(city);
                    setIsOpen(false);
                  }}
                >
                  <span
                    className={styles['city-selector__badge']}
                    style={{ backgroundColor: city.badgeColor }}
                  >
                    <LandmarkIcon type={city.landmarkType} />
                  </span>
                  <span className={styles['city-selector__name']}>
                    {city.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
