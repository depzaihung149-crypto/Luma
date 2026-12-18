import React from 'react';
import { SITE_CONFIG } from '@/config/site';
import { LumaWordmark, SocialIcon } from '@/components/Icons/LumaIcons';
import styles from './Footer.module.scss';

interface FooterProps {
  onOpenInfo: (title: string, description: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfo }) => {
  return (
    <footer className={styles['footer']}>
      <div className={styles['footer__divider']} />

      <div className={styles['footer__top']}>
        <nav className={styles['footer__nav']} aria-label="Điều hướng chân trang">
          <a href="#top" className={styles['footer__brand']} aria-label="Luma">
            <LumaWordmark />
          </a>

          <a href="#discover" className={styles['footer__link']}>
            Khám phá
          </a>

          <button
            type="button"
            className={styles['footer__link']}
            onClick={() =>
              onOpenInfo(
                'Bảng giá',
                'Tổ chức sự kiện miễn phí trên Luma hoàn toàn không mất phí và không giới hạn số lượng khách. Vé có phí áp dụng mức 5% hoặc 0% với gói Luma Plus.'
              )
            }
          >
            Bảng giá
          </button>

          <button
            type="button"
            className={styles['footer__link']}
            onClick={() =>
              onOpenInfo(
                'Ứng dụng Luma',
                'Tải ứng dụng Luma trên iOS và Android để quản lý khách mời, check-in bằng mã QR và khám phá sự kiện đang diễn ra gần bạn.'
              )
            }
          >
            Ứng dụng
          </button>

          <button
            type="button"
            className={styles['footer__link']}
            onClick={() =>
              onOpenInfo(
                'Trung tâm trợ giúp',
                `Cần hỗ trợ thiết lập bán vé, câu hỏi đăng ký hoặc lịch cộng đồng? Liên hệ đội ngũ qua email ${SITE_CONFIG.supportEmail}.`
              )
            }
          >
            Trợ giúp
          </button>
        </nav>

        <div className={styles['footer__socials']}>
          <a
            href="#top"
            className={styles['footer__social-link']}
            aria-label="Instagram"
            onClick={(e) => {
              e.preventDefault();
              onOpenInfo(
                'Luma trên Instagram',
                `Theo dõi @luma_hq để cập nhật cảm hứng tổ chức sự kiện và các cộng đồng nổi bật tại ${SITE_CONFIG.domain}.`
              );
            }}
          >
            <SocialIcon kind="instagram" size={18} />
          </a>
          <a
            href="#top"
            className={styles['footer__social-link']}
            aria-label="X"
            onClick={(e) => {
              e.preventDefault();
              onOpenInfo(
                'Luma trên X',
                'Theo dõi @LumaHQ để nhận thông tin tính năng mới và lịch các tuần lễ công nghệ lớn.'
              );
            }}
          >
            <SocialIcon kind="x" size={17} />
          </a>
          <a
            href={`mailto:${SITE_CONFIG.supportEmail}`}
            className={styles['footer__social-link']}
            aria-label="Liên hệ"
          >
            <SocialIcon kind="mail" size={18} />
          </a>
        </div>
      </div>

      <div className={styles['footer__legal']}>
        {(['Điều khoản', 'Quyền riêng tư', 'Bảo mật', 'DMCA'] as const).map(
          (item) => (
            <button
              key={item}
              type="button"
              className={styles['footer__legal-link']}
              onClick={() =>
                onOpenInfo(
                  item,
                  `Chính sách ${item} của ${SITE_CONFIG.domain} quy định về an toàn người dùng, bảo vệ dữ liệu và tiêu chuẩn dành cho nhà tổ chức.`
                )
              }
            >
              {item}
            </button>
          )
        )}
      </div>
    </footer>
  );
};
