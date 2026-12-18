import React, { useEffect, useState } from 'react';
import styles from './InteractiveModal.module.scss';

export type ModalState =
  | { type: 'closed' }
  | {
      type: 'detail';
      eyebrow: string;
      title: string;
      meta?: string;
      description: string;
      image?: string;
      actionLabel?: string;
    }
  | { type: 'create-event' }
  | { type: 'signin' };

interface InteractiveModalProps {
  state: ModalState;
  cityName: string;
  onClose: () => void;
  onCreateEventSubmit: (title: string, dateText: string, host: string) => void;
}

export const InteractiveModal: React.FC<InteractiveModalProps> = ({
  state,
  cityName,
  onClose,
  onCreateEventSubmit,
}) => {
  const [rsvpConfirmed, setRsvpConfirmed] = useState(false);
  const [title, setTitle] = useState('');
  const [dateText, setDateText] = useState('Thứ Sáu, 19:00');
  const [host, setHost] = useState('Nhà tổ chức Luma');
  const [email, setEmail] = useState('');
  const [signInSent, setSignInSent] = useState(false);

  useEffect(() => {
    setRsvpConfirmed(false);
    setSignInSent(false);
  }, [state]);

  useEffect(() => {
    if (state.type === 'closed') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [state.type, onClose]);

  if (state.type === 'closed') return null;

  return (
    <div
      className={styles['modal']}
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles['modal__dialog']}>
        <button
          type="button"
          className={styles['modal__close']}
          onClick={onClose}
          aria-label="Đóng hộp thoại"
        >
          ×
        </button>

        {state.type === 'detail' && (
          <>
            {state.image && (
              <img
                src={state.image}
                alt={state.title}
                className={styles['modal__media']}
              />
            )}
            <p className={styles['modal__eyebrow']}>{state.eyebrow}</p>
            <h3 className={styles['modal__title']}>{state.title}</h3>
            {state.meta && <p className={styles['modal__meta']}>{state.meta}</p>}
            <p className={styles['modal__desc']}>{state.description}</p>
            <div className={styles['modal__actions']}>
              <button
                type="button"
                className={`${styles['modal__btn']} ${styles['modal__btn--ghost']}`}
                onClick={onClose}
              >
                Đóng
              </button>
              {state.actionLabel && (
                <button
                  type="button"
                  className={`${styles['modal__btn']} ${
                    rsvpConfirmed
                      ? styles['modal__btn--confirmed']
                      : styles['modal__btn--primary']
                  }`}
                  onClick={() => setRsvpConfirmed(true)}
                >
                  {rsvpConfirmed ? 'Đã xác nhận ✓' : state.actionLabel}
                </button>
              )}
            </div>
          </>
        )}

        {state.type === 'create-event' && (
          <>
            <p className={styles['modal__eyebrow']}>Tổ chức trên Luma</p>
            <h3 className={styles['modal__title']}>
              Tạo sự kiện tại {cityName}
            </h3>
            <p className={styles['modal__desc']}>
              Đăng nhanh một sự kiện xem trước để hiển thị ngay trong mục Sự kiện nổi bật.
            </p>
            <form
              className={styles['modal__form']}
              onSubmit={(e) => {
                e.preventDefault();
                if (!title.trim()) return;
                onCreateEventSubmit(
                  title.trim(),
                  dateText.trim() || 'Ngày mai, 19:00',
                  host.trim() || 'Nhà tổ chức Luma'
                );
                setTitle('');
                onClose();
              }}
            >
              <div className={styles['modal__field']}>
                <label htmlFor="event-title-input">Tên sự kiện</label>
                <input
                  id="event-title-input"
                  type="text"
                  placeholder="VD: Gặp gỡ Builders Sài Gòn"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className={styles['modal__field']}>
                <label htmlFor="event-date-input">Thời gian</label>
                <input
                  id="event-date-input"
                  type="text"
                  value={dateText}
                  onChange={(e) => setDateText(e.target.value)}
                />
              </div>
              <div className={styles['modal__field']}>
                <label htmlFor="event-host-input">Đơn vị tổ chức</label>
                <input
                  id="event-host-input"
                  type="text"
                  value={host}
                  onChange={(e) => setHost(e.target.value)}
                />
              </div>
              <div className={styles['modal__actions']}>
                <button
                  type="button"
                  className={`${styles['modal__btn']} ${styles['modal__btn--ghost']}`}
                  onClick={onClose}
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className={`${styles['modal__btn']} ${styles['modal__btn--primary']}`}
                >
                  Đăng sự kiện
                </button>
              </div>
            </form>
          </>
        )}

        {state.type === 'signin' && (
          <>
            <p className={styles['modal__eyebrow']}>Chào mừng trở lại</p>
            <h3 className={styles['modal__title']}>Đăng nhập vào Luma</h3>
            <p className={styles['modal__desc']}>
              Nhập email của bạn để nhận liên kết đăng nhập nhanh và quản lý các sự kiện đã tham gia.
            </p>
            <form
              className={styles['modal__form']}
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                setSignInSent(true);
              }}
            >
              <div className={styles['modal__field']}>
                <label htmlFor="signin-email-input">Email</label>
                <input
                  id="signin-email-input"
                  type="email"
                  placeholder="ban@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className={styles['modal__actions']}>
                <button
                  type="button"
                  className={`${styles['modal__btn']} ${styles['modal__btn--ghost']}`}
                  onClick={onClose}
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className={`${styles['modal__btn']} ${
                    signInSent
                      ? styles['modal__btn--confirmed']
                      : styles['modal__btn--primary']
                  }`}
                >
                  {signInSent ? 'Đã gửi liên kết ✓' : 'Tiếp tục với Email'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
