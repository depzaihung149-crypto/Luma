import React, { useMemo, useState } from 'react';
import { CITIES, getEventsForCity } from '@/data/lumaData';
import type {
  CategoryId,
  CategoryItem,
  CityOption,
  PopularEventItem,
} from '@/types/luma';
import eventTokyo from '@/assets/covers/event-tokyo.svg';
import { Header } from '@/components/Header/Header';
import { Hero } from '@/components/Hero/Hero';
import { PopularEvents } from '@/components/PopularEvents/PopularEvents';
import { MajorEvents } from '@/components/MajorEvents/MajorEvents';
import { GlobalCommunities } from '@/components/GlobalCommunities/GlobalCommunities';
import { BrowseCategories } from '@/components/BrowseCategories/BrowseCategories';
import { FooterCta } from '@/components/FooterCta/FooterCta';
import { Footer } from '@/components/Footer/Footer';
import {
  InteractiveModal,
  type ModalState,
} from '@/components/InteractiveModal/InteractiveModal';
import styles from './App.module.scss';

const DEFAULT_CITY =
  CITIES.find((c) => c.id === 'ho-chi-minh') ?? CITIES[0];

export const App: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityOption>(DEFAULT_CITY);
  const [customEvents, setCustomEvents] = useState<
    Record<string, PopularEventItem[]>
  >({});
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId | null>(
    null
  );
  const [modalState, setModalState] = useState<ModalState>({ type: 'closed' });

  const cityEvents = useMemo(() => {
    const base = getEventsForCity(selectedCity);
    const added = customEvents[selectedCity.id] ?? [];
    return [...added, ...base].slice(0, 6);
  }, [selectedCity, customEvents]);

  const handleHighlightCategory = (categoryId: CategoryId) => {
    setActiveCategoryId(categoryId);
    const el = document.getElementById('categories');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSelectCategory = (category: CategoryItem) => {
    setActiveCategoryId(category.id);
    setModalState({
      type: 'detail',
      eyebrow: 'Chủ đề nổi bật',
      title: category.name,
      meta: `${category.eventCount} trên toàn cầu`,
      description: `Khám phá các buổi gặp gỡ, workshop và lịch cộng đồng thuộc chủ đề ${category.name} gần ${selectedCity.name}.`,
      actionLabel: `Xem chủ đề ${category.name}`,
    });
  };

  const handleCreateEventSubmit = (
    title: string,
    dateText: string,
    host: string
  ) => {
    const created: PopularEventItem = {
      id: `custom-${Date.now()}`,
      title,
      dateText,
      location: `Khu vực trung tâm · ${selectedCity.name}`,
      host,
      category: 'Công nghệ',
      image: eventTokyo,
      description: `Sự kiện cộng đồng trên Luma do ${host} tổ chức tại ${selectedCity.name}.`,
      attendees: 1,
    };
    setCustomEvents((prev) => ({
      ...prev,
      [selectedCity.id]: [created, ...(prev[selectedCity.id] ?? [])],
    }));
    document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles['page']}>
      <Header onSignIn={() => setModalState({ type: 'signin' })} />

      <main>
        <Hero
          onCreateEvent={() => setModalState({ type: 'create-event' })}
          onSelectHeroCard={(card) =>
            setModalState({
              type: 'detail',
              eyebrow: 'Sự kiện tiêu biểu trên Luma',
              title: card.title,
              meta: card.subtitle,
              description:
                'Đăng ký tham gia mượt mà, đồng bộ lịch tự động, nhắc lịch thông minh và check-in khách mời bằng mã QR tích hợp sẵn.',
              image: card.image,
              actionLabel: 'Đăng ký tham gia',
            })
          }
          onHighlightCategory={handleHighlightCategory}
        />

        <div className={styles['page__discover']}>
          <PopularEvents
            selectedCity={selectedCity}
            onSelectCity={setSelectedCity}
            events={cityEvents}
            onSelectEvent={(event) =>
              setModalState({
                type: 'detail',
                eyebrow: `${event.category} · ${selectedCity.name}`,
                title: event.title,
                meta: `${event.dateText} · ${event.location} · ${event.attendees} người tham gia`,
                description: event.description,
                image: event.image,
                actionLabel: 'Đăng ký tham dự',
              })
            }
          />

          <MajorEvents
            onSelectMajorEvent={(event) =>
              setModalState({
                type: 'detail',
                eyebrow: 'Lịch sự kiện lớn',
                title: event.title,
                meta: `${event.dateRange} · ${event.city}`,
                description: event.description,
                image: event.logo,
                actionLabel: 'Theo dõi lịch',
              })
            }
          />

          <GlobalCommunities
            onSelectCommunity={(community) =>
              setModalState({
                type: 'detail',
                eyebrow: 'Cộng đồng toàn cầu',
                title: community.name,
                meta: community.members,
                description: community.description,
                image: community.logo,
                actionLabel: 'Nhận thông báo mới',
              })
            }
          />

          <BrowseCategories
            activeCategoryId={activeCategoryId}
            onSelectCategory={handleSelectCategory}
          />
        </div>

        <FooterCta
          onGetApp={() =>
            setModalState({
              type: 'detail',
              eyebrow: 'Ứng dụng Luma',
              title: 'Tải ứng dụng Luma',
              meta: 'Hỗ trợ iOS và Android',
              description:
                'Khám phá sự kiện quanh bạn, lưu vé và mã QR tại một nơi, đồng thời check-in khách mời ngay trên điện thoại.',
              actionLabel: 'Gửi liên kết tải về',
            })
          }
        />
      </main>

      <Footer
        onOpenInfo={(title, description) =>
          setModalState({
            type: 'detail',
            eyebrow: 'Thông tin Luma',
            title,
            description,
          })
        }
      />

      <InteractiveModal
        state={modalState}
        cityName={selectedCity.name}
        onClose={() => setModalState({ type: 'closed' })}
        onCreateEventSubmit={handleCreateEventSubmit}
      />
    </div>
  );
};

export default App;
