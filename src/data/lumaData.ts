import heroBbq from '@/assets/covers/hero-bbq.svg';
import heroAiHead from '@/assets/covers/hero-ai-head.svg';
import heroWorkshop from '@/assets/covers/hero-workshop.svg';
import heroBrunch from '@/assets/covers/hero-brunch.svg';
import heroPitch from '@/assets/covers/hero-pitch.svg';
import heroHumanRobot from '@/assets/covers/hero-human-robot.svg';
import heroRun from '@/assets/covers/hero-run.svg';
import heroPizza from '@/assets/covers/hero-pizza.svg';
import heroYoga from '@/assets/covers/hero-yoga.svg';
import heroHackathon from '@/assets/covers/hero-hackathon.svg';
import heroPoker from '@/assets/covers/hero-poker.svg';

import eventMahjong from '@/assets/covers/event-mahjong.svg';
import eventMottainai from '@/assets/covers/event-mottainai.svg';
import eventHackathon from '@/assets/covers/event-hackathon.svg';
import eventSoftware from '@/assets/covers/event-software.svg';
import eventAgentiq from '@/assets/covers/event-agentiq.svg';
import eventChristmas from '@/assets/covers/event-christmas.svg';
import eventTokyo from '@/assets/covers/event-tokyo.svg';
import eventSf from '@/assets/covers/event-sf.svg';
import eventLondon from '@/assets/covers/event-london.svg';
import eventNy from '@/assets/covers/event-ny.svg';

import majorCes from '@/assets/covers/major-ces.svg';
import majorNrf from '@/assets/covers/major-nrf.svg';
import majorJpm from '@/assets/covers/major-jpm.svg';
import majorTecharena from '@/assets/covers/major-techarena.svg';

import commReading from '@/assets/covers/comm-reading.svg';
import commBuildclub from '@/assets/covers/comm-buildclub.svg';
import commDesignbuddies from '@/assets/covers/comm-designbuddies.svg';
import commSpacexsi from '@/assets/covers/comm-spacexsi.svg';
import commCoffee from '@/assets/covers/comm-coffee.svg';
import commDeepmind from '@/assets/covers/comm-deepmind.svg';

import type {
  CategoryItem,
  CityOption,
  CommunityItem,
  ContinentKey,
  HeroCardItem,
  MajorEventItem,
  PopularEventItem,
} from '@/types/luma';

export const HERO_CARDS: HeroCardItem[] = [
  {
    id: 'bbq',
    title: 'Tiệc nướng BBQ cuối tuần',
    subtitle: 'Quận 2 · Thứ Bảy 17:00',
    image: heroBbq,
    position: 'top-center',
    rotation: 0,
  },
  {
    id: 'ai-head',
    title: 'Tương lai của Neural Agents',
    subtitle: 'San Francisco · Thứ Năm 18:00',
    image: heroAiHead,
    position: 'top-left',
    rotation: -4,
  },
  {
    id: 'workshop',
    title: 'Workshop Thiết kế Sáng tạo',
    subtitle: 'Tokyo · Chủ Nhật 14:00',
    image: heroWorkshop,
    position: 'mid-left-outer',
    rotation: 3,
  },
  {
    id: 'brunch',
    title: 'Tiệc Brunch cuối tuần',
    subtitle: 'Thảo Điền · Chủ Nhật 11:00',
    image: heroBrunch,
    position: 'mid-left-inner',
    rotation: -2,
  },
  {
    id: 'pitch',
    title: 'Đêm Pitching Ý tưởng Khởi nghiệp',
    subtitle: 'Singapore · Thứ Sáu 19:00',
    image: heroPitch,
    position: 'bottom-left-outer',
    rotation: -5,
    fadeBottom: true,
  },
  {
    id: 'human-robot',
    title: 'Human + Robot Demo Day',
    subtitle: 'Austin · Thứ Tư 18:30',
    image: heroHumanRobot,
    position: 'bottom-left-inner',
    rotation: 3,
    fadeBottom: true,
  },
  {
    id: 'run',
    title: 'CLB Chạy bộ 5K buổi sáng',
    subtitle: 'TP. Hồ Chí Minh · Thứ Bảy 06:00',
    image: heroRun,
    position: 'top-right',
    rotation: 4,
  },
  {
    id: 'pizza',
    title: 'Founder Pizza & Live Demos',
    subtitle: 'London · Thứ Năm 19:00',
    image: heroPizza,
    position: 'mid-right-outer',
    rotation: -3,
  },
  {
    id: 'yoga',
    title: 'Yoga hít thở cùng Miranda',
    subtitle: 'Bali · Chủ Nhật 07:30',
    image: heroYoga,
    position: 'mid-right-inner',
    rotation: 2,
  },
  {
    id: 'hackathon',
    title: 'Paris AI Hackathon',
    subtitle: 'Paris · 27–28 Tháng 9',
    image: heroHackathon,
    position: 'bottom-right',
    rotation: -3,
  },
  {
    id: 'poker',
    title: 'Đêm Poker kết nối Builders',
    subtitle: 'New York · Thứ Sáu 20:00',
    image: heroPoker,
    position: 'bottom-center-right',
    rotation: 4,
    fadeBottom: true,
  },
];

export const CONTINENT_TABS: { key: ContinentKey; label: string }[] = [
  { key: 'asia-pacific', label: 'Châu Á & TBD' },
  { key: 'europe', label: 'Châu Âu' },
  { key: 'africa', label: 'Châu Phi' },
  { key: 'north-america', label: 'Bắc Mỹ' },
  { key: 'south-america', label: 'Nam Mỹ' },
];

export const CITIES: CityOption[] = [
  // Châu Á & Thái Bình Dương
  { id: 'bangkok', name: 'Bangkok', continent: 'asia-pacific', badgeColor: '#d97724', landmarkType: 'temple' },
  { id: 'bengaluru', name: 'Bengaluru', continent: 'asia-pacific', badgeColor: '#b79c26', landmarkType: 'dome' },
  { id: 'dubai', name: 'Dubai', continent: 'asia-pacific', badgeColor: '#a855c7', landmarkType: 'tower' },
  { id: 'ho-chi-minh', name: 'TP. Hồ Chí Minh', continent: 'asia-pacific', badgeColor: '#ef6e58', landmarkType: 'skyline' },
  { id: 'hong-kong', name: 'Hồng Kông', continent: 'asia-pacific', badgeColor: '#4da7b5', landmarkType: 'tower' },
  { id: 'kuala-lumpur', name: 'Kuala Lumpur', continent: 'asia-pacific', badgeColor: '#9b4dca', landmarkType: 'skyline' },
  { id: 'mumbai', name: 'Mumbai', continent: 'asia-pacific', badgeColor: '#d96f24', landmarkType: 'arch' },
  { id: 'new-delhi', name: 'New Delhi', continent: 'asia-pacific', badgeColor: '#d26258', landmarkType: 'arch' },
  { id: 'osaka', name: 'Osaka', continent: 'asia-pacific', badgeColor: '#c05ac2', landmarkType: 'temple' },
  { id: 'seoul', name: 'Seoul', continent: 'asia-pacific', badgeColor: '#6985d8', landmarkType: 'tower' },
  { id: 'singapore', name: 'Singapore', continent: 'asia-pacific', badgeColor: '#769f41', landmarkType: 'skyline' },
  { id: 'taipei', name: 'Đài Bắc', continent: 'asia-pacific', badgeColor: '#715dd1', landmarkType: 'tower' },
  { id: 'tel-aviv', name: 'Tel Aviv-Yafo', continent: 'asia-pacific', badgeColor: '#d67c2c', landmarkType: 'dome' },
  { id: 'tokyo', name: 'Tokyo', continent: 'asia-pacific', badgeColor: '#d58a7f', landmarkType: 'tower' },

  // Châu Âu
  { id: 'london', name: 'London', continent: 'europe', badgeColor: '#5773cf', landmarkType: 'bridge' },
  { id: 'paris', name: 'Paris', continent: 'europe', badgeColor: '#d96d9b', landmarkType: 'tower' },
  { id: 'berlin', name: 'Berlin', continent: 'europe', badgeColor: '#87a747', landmarkType: 'arch' },
  { id: 'amsterdam', name: 'Amsterdam', continent: 'europe', badgeColor: '#d58530', landmarkType: 'bridge' },
  { id: 'stockholm', name: 'Stockholm', continent: 'europe', badgeColor: '#5da3c9', landmarkType: 'dome' },
  { id: 'lisbon', name: 'Lisbon', continent: 'europe', badgeColor: '#d5ad37', landmarkType: 'bridge' },

  // Châu Phi
  { id: 'lagos', name: 'Lagos', continent: 'africa', badgeColor: '#60ad57', landmarkType: 'bridge' },
  { id: 'nairobi', name: 'Nairobi', continent: 'africa', badgeColor: '#d58530', landmarkType: 'skyline' },
  { id: 'cape-town', name: 'Cape Town', continent: 'africa', badgeColor: '#5da3c9', landmarkType: 'dome' },
  { id: 'cairo', name: 'Cairo', continent: 'africa', badgeColor: '#d5ad37', landmarkType: 'arch' },

  // Bắc Mỹ
  { id: 'san-francisco', name: 'San Francisco', continent: 'north-america', badgeColor: '#ef6e58', landmarkType: 'bridge' },
  { id: 'new-york', name: 'New York', continent: 'north-america', badgeColor: '#806ad6', landmarkType: 'skyline' },
  { id: 'austin', name: 'Austin', continent: 'north-america', badgeColor: '#87a747', landmarkType: 'dome' },
  { id: 'toronto', name: 'Toronto', continent: 'north-america', badgeColor: '#5773cf', landmarkType: 'tower' },
  { id: 'miami', name: 'Miami', continent: 'north-america', badgeColor: '#d96d9b', landmarkType: 'skyline' },
  { id: 'los-angeles', name: 'Los Angeles', continent: 'north-america', badgeColor: '#d58530', landmarkType: 'arch' },

  // Nam Mỹ
  { id: 'sao-paulo', name: 'São Paulo', continent: 'south-america', badgeColor: '#60ad57', landmarkType: 'bridge' },
  { id: 'buenos-aires', name: 'Buenos Aires', continent: 'south-america', badgeColor: '#5da3c9', landmarkType: 'dome' },
  { id: 'bogota', name: 'Bogotá', continent: 'south-america', badgeColor: '#d5ad37', landmarkType: 'skyline' },
  { id: 'rio-de-janeiro', name: 'Rio de Janeiro', continent: 'south-america', badgeColor: '#ef6e58', landmarkType: 'dome' },
];

const HO_CHI_MINH_EVENTS: PopularEventItem[] = [
  {
    id: 'mahjong-rewind',
    title: 'Mahjong Rewind: Giao lưu Mạt chược & Nhạc thập niên 80-90 🀄📼',
    dateText: 'Hôm nay, 19:00',
    location: 'Kin Hotel Thi Sách · Quận 1, TP. Hồ Chí Minh',
    host: 'The Circle Social',
    category: 'Trò chơi',
    image: eventMahjong,
    description:
      'Quay ngược thời gian về thập niên 80–90 với những bàn mạt chược giao lưu thân thiện, âm nhạc đĩa than và đồ uống đặc biệt.',
    attendees: 84,
  },
  {
    id: 'mottainai-day',
    title: 'Một Tay Nải Xanh - Kilala Mottainai Day lần thứ 5',
    dateText: 'Ngày mai, 08:30',
    location: 'Saigon Creative Hub · TP. Hồ Chí Minh',
    host: 'Cộng đồng Kilala',
    category: 'Khí hậu',
    image: eventMottainai,
    description:
      'Ngày hội sống xanh và trao đổi đồ cũ theo tinh thần Mottainai Nhật Bản — cùng workshop tái chế và gian hàng bền vững.',
    attendees: 310,
  },
  {
    id: 'nghien-connect-7',
    title: 'Nghiên Connect #7 x MEXC Foundation: Hackathon không khó!',
    dateText: 'Ngày mai, 09:00',
    location: 'Quận 3 Tech Campus · TP. Hồ Chí Minh',
    host: 'Nghiên AI & MEXC Foundation',
    category: 'AI',
    image: eventHackathon,
    description:
      'Workshop thực chiến ứng dụng AI vào phát triển sản phẩm Hackathon từ ý tưởng đến demo chỉ trong 48 giờ.',
    attendees: 195,
  },
  {
    id: 'software-factory',
    title: 'The Software Factory: Tương lai phát triển phần mềm thế hệ mới',
    dateText: 'Ngày mai, 09:00',
    location: 'Thảo Điền Innovation Loft · TP. Hồ Chí Minh',
    host: 'AWS FCAJ & DurrowJones',
    category: 'Công nghệ',
    image: eventSoftware,
    description:
      'Các lãnh đạo kỹ thuật chia sẻ về quy trình phát triển phần mềm tích hợp AI, tối ưu năng suất đội ngũ kỹ sư.',
    attendees: 142,
  },
  {
    id: 'agentiq-club',
    title: 'Agentiq.Club: Xây dựng hệ thống với Decision Models',
    dateText: 'Ngày mai, 15:00',
    location: 'An Cafe · Quận 1, TP. Hồ Chí Minh',
    host: 'Agentiq.Club',
    category: 'AI',
    image: eventAgentiq,
    description:
      'Buổi gặp gỡ dành cho các lập trình viên AI bàn luận về mô hình ra quyết định, luồng agent tin cậy và đánh giá thực tế.',
    attendees: 68,
  },
  {
    id: 'frc-christmas',
    title: 'FRC SGN :: Dã ngoại Giáng Sinh & Secret Santa',
    dateText: 'Ngày mai, 16:00',
    location: 'Công viên Sala · Thủ Đức, TP. Hồ Chí Minh',
    host: 'FRC Saigon',
    category: 'Chạy bộ',
    image: eventChristmas,
    description:
      'Chạy bộ nhẹ buổi chiều kết hợp dã ngoại ngắm hoàng hôn trên thảm cỏ và trao quà bí mật Secret Santa.',
    attendees: 112,
  },
];

const TOKYO_EVENTS: PopularEventItem[] = [
  {
    id: 'tok-design',
    title: 'Tokyo Design Systems & Craft Night',
    dateText: 'Hôm nay, 19:30',
    location: 'Shibuya Cast · Tokyo',
    host: 'Design Systems Tokyo',
    category: 'Công nghệ',
    image: eventTokyo,
    description:
      'Chia sẻ chuyên sâu về Design Tokens đa nền tảng, nghệ thuật typography và chuyển động giao diện.',
    attendees: 128,
  },
  {
    id: 'tok-ai',
    title: 'Gặp gỡ Builders: Multimodal Agents',
    dateText: 'Ngày mai, 18:30',
    location: 'Roppongi Hills · Tokyo',
    host: 'Build Club Tokyo',
    category: 'AI',
    image: eventAgentiq,
    description:
      'Trình diễn sản phẩm từ các nhà phát triển độc lập tại Tokyo về AI giọng nói và thị giác thời gian thực.',
    attendees: 96,
  },
  {
    id: 'tok-run',
    title: 'Chạy bộ buổi sáng Hoàng cung & Matcha',
    dateText: 'Thứ Bảy, 07:00',
    location: 'Marunouchi · Tokyo',
    host: 'Run & Pour Tokyo',
    category: 'Chạy bộ',
    image: heroRun,
    description:
      'Cung đường 5K quanh Hoàng cung Tokyo, kết thúc bằng buổi thưởng thức trà Matcha thủ công.',
    attendees: 75,
  },
  {
    id: 'tok-hack',
    title: 'Shibuya Weekend AI Sprint',
    dateText: 'Chủ Nhật, 10:00',
    location: 'Shibuya Stream · Tokyo',
    host: 'Tokyo Founders',
    category: 'Công nghệ',
    image: eventHackathon,
    description:
      'Hoàn thiện bản mẫu sản phẩm AI cùng các kỹ sư và nhà thiết kế chỉ trong một buổi chiều.',
    attendees: 150,
  },
  {
    id: 'tok-mahjong',
    title: 'Giao lưu Board Game & Retro Arcade',
    dateText: 'Chủ Nhật, 18:00',
    location: 'Shimokitazawa · Tokyo',
    host: 'Play Tokyo',
    category: 'Trò chơi',
    image: eventMahjong,
    description:
      'Trò chơi bàn cờ, mạt chược và kết bạn cùng cộng đồng sáng tạo quốc tế.',
    attendees: 54,
  },
  {
    id: 'tok-pizza',
    title: 'Đêm Pizza & Demo sản phẩm Indie',
    dateText: 'Thứ Hai, 19:00',
    location: 'Daikanyama · Tokyo',
    host: 'Tokyo Builders',
    category: 'Ẩm thực',
    image: heroPizza,
    description:
      'Demo sản phẩm nhanh trong 3 phút kết hợp thưởng thức pizza nướng củi.',
    attendees: 88,
  },
];

export function getEventsForCity(city: CityOption): PopularEventItem[] {
  if (city.id === 'ho-chi-minh') return HO_CHI_MINH_EVENTS;
  if (city.id === 'tokyo' || city.id === 'osaka') return TOKYO_EVENTS;

  const templates = [
    {
      id: `${city.id}-ai`,
      title: `Đêm kết nối AI Builders & Founders tại ${city.name}`,
      dateText: 'Hôm nay, 18:30',
      host: 'Build Club Global',
      category: 'AI',
      image: eventSf,
      description: `Gặp gỡ các nhà phát triển, nhà thiết kế và chuyên gia AI tại ${city.name} cùng phần demo trực tiếp.`,
      attendees: 134,
    },
    {
      id: `${city.id}-design`,
      title: `Design Systems & Product Craft · ${city.name}`,
      dateText: 'Ngày mai, 19:00',
      host: 'Design Buddies',
      category: 'Công nghệ',
      image: eventTokyo,
      description: `Buổi chia sẻ về kiến trúc component, design tokens và trải nghiệm web hiện đại.`,
      attendees: 96,
    },
    {
      id: `${city.id}-coffee`,
      title: `Cà phê sáng Sáng tạo · ${city.name}`,
      dateText: 'Thứ Bảy, 09:30',
      host: 'Creative Coffee Club',
      category: 'Ẩm thực',
      image: eventLondon,
      description: `Thưởng thức cà phê thủ công và trò chuyện cởi mở cùng những người làm sáng tạo tại ${city.name}.`,
      attendees: 64,
    },
    {
      id: `${city.id}-run`,
      title: `Chạy bộ đón bình minh 5K · ${city.name}`,
      dateText: 'Thứ Bảy, 06:30',
      host: `${city.name} Run Club`,
      category: 'Chạy bộ',
      image: heroRun,
      description: `Chạy bộ tốc độ thoải mái quanh trung tâm ${city.name} và ăn sáng giao lưu.`,
      attendees: 112,
    },
    {
      id: `${city.id}-rooftop`,
      title: `Nghe nhạc Vinyl & Đọc sách trên tầng thượng · ${city.name}`,
      dateText: 'Chủ Nhật, 18:00',
      host: 'Reading Rhythms Global',
      category: 'Nghệ thuật & Văn hoá',
      image: eventNy,
      description: `Không gian âm nhạc thư giãn ngắm hoàng hôn, đọc sách và kết nối bạn mới.`,
      attendees: 88,
    },
    {
      id: `${city.id}-games`,
      title: `Đêm Board Game & Chiến thuật · ${city.name}`,
      dateText: 'Chủ Nhật, 19:30',
      host: 'Play Collective',
      category: 'Trò chơi',
      image: eventMahjong,
      description: `Những trò chơi bàn cờ kinh điển và giải trí cùng bạn bè ngay tại trung tâm ${city.name}.`,
      attendees: 58,
    },
  ];

  return templates.map((item) => ({
    ...item,
    location: `Trung tâm · ${city.name}`,
  }));
}

export const MAJOR_EVENTS: MajorEventItem[] = [
  {
    id: 'ces',
    title: 'CES',
    dateRange: '6/1 - 9/1',
    city: 'Las Vegas',
    logo: majorCes,
    description:
      'Tổng hợp các buổi tiệc kết nối nhà sáng lập, trình diễn phần cứng và sự kiện bên lề diễn ra tại Las Vegas trong tuần lễ CES.',
  },
  {
    id: 'nrf',
    title: 'NRF',
    dateRange: '10/1 - 12/1',
    city: 'New York',
    logo: majorNrf,
    description:
      'Kết nối cùng các chuyên gia công nghệ bán lẻ, thương mại điện tử và các buổi toạ đàm điều hành quanh Javits Center.',
  },
  {
    id: 'jpm',
    title: 'J.P. Morgan Healthcare Conference',
    dateRange: '11/1 - 14/1',
    city: 'San Francisco',
    logo: majorJpm,
    description:
      'Hội nghị công nghệ sinh học, y tế số và các buổi gặp gỡ nhà đầu tư diễn ra quanh Union Square.',
  },
  {
    id: 'techarena',
    title: 'Lịch sự kiện bên lề Techarena 2027',
    dateRange: '3/2 - 4/2',
    city: 'Stockholm',
    logo: majorTecharena,
    description:
      'Hệ sinh thái công nghệ Bắc Âu, toạ đàm công nghệ khí hậu và kết nối các nhà sáng lập tại Stockholm.',
  },
];

export const GLOBAL_COMMUNITIES: CommunityItem[] = [
  {
    id: 'reading-rhythms',
    name: 'Reading Rhythms Global',
    description:
      'Không chỉ là CLB sách — đây là tiệc đọc sách cùng bạn bè với nhạc sống và playlist tuyển chọn!',
    members: '42K+ thành viên',
    logo: commReading,
  },
  {
    id: 'build-club',
    name: 'Build Club',
    description:
      'Cộng đồng AI kết nối mạnh mẽ nhất thế giới (50+ Thành phố, 30K+ thành viên)',
    members: '30K+ thành viên',
    logo: commBuildclub,
  },
  {
    id: 'design-buddies',
    name: 'Design Buddies',
    description:
      'Sự kiện dành cho giới sáng tạo tại SF/LA, trực tuyến và toàn cầu bởi cộng đồng thiết kế lớn nhất thế giới.',
    members: '75K+ thành viên',
    logo: commDesignbuddies,
  },
  {
    id: 'spacexsi',
    name: 'SpaceXSI Community',
    description: 'Chuỗi sự kiện cộng đồng SpaceXSI tại hơn 250 thành phố',
    members: '18K+ thành viên',
    logo: commSpacexsi,
  },
  {
    id: 'creative-coffee',
    name: 'Creative Coffee Club',
    description:
      'Trải nghiệm độc đáo cho nhà sáng tạo & lập trình viên tại NYC · Seattle · Toronto · Chicago · LA · SF',
    members: '24K+ thành viên',
    logo: commCoffee,
  },
  {
    id: 'google-deepmind',
    name: 'Google DeepMind',
    description: 'Kết nối trực tiếp với đội ngũ Developer Experience của Google DeepMind',
    members: '55K+ thành viên',
    logo: commDeepmind,
  },
];

export const CATEGORIES: CategoryItem[] = [
  { id: 'family', name: 'Gia đình', accentColor: '#ae6bcf', glowStart: 'rgba(185, 117, 218, 0.35)', eventCount: '1.2K Sự kiện' },
  { id: 'books', name: 'Sách', accentColor: '#d5ad37', glowStart: 'rgba(176, 140, 25, 0.35)', eventCount: '940 Sự kiện' },
  { id: 'games', name: 'Trò chơi', accentColor: '#c58324', glowStart: 'rgba(197, 131, 36, 0.35)', eventCount: '1.8K Sự kiện' },
  { id: 'tech', name: 'Công nghệ', accentColor: '#6b8bf5', glowStart: 'rgba(107, 139, 245, 0.35)', eventCount: '4.6K Sự kiện' },
  { id: 'food', name: 'Ẩm thực', accentColor: '#d58530', glowStart: 'rgba(204, 127, 43, 0.35)', eventCount: '2.9K Sự kiện' },
  { id: 'ai', name: 'AI', accentColor: '#e4639c', glowStart: 'rgba(234, 95, 158, 0.35)', eventCount: '3.7K Sự kiện' },
  { id: 'running', name: 'Chạy bộ', accentColor: '#87a747', glowStart: 'rgba(118, 157, 44, 0.35)', eventCount: '1.5K Sự kiện' },
  { id: 'arts', name: 'Nghệ thuật & Văn hoá', accentColor: '#b2aa35', glowStart: 'rgba(153, 148, 26, 0.35)', eventCount: '2.3K Sự kiện' },
  { id: 'climate', name: 'Khí hậu', accentColor: '#55ad50', glowStart: 'rgba(77, 163, 70, 0.35)', eventCount: '890 Sự kiện' },
  { id: 'fitness', name: 'Thể dục thể thao', accentColor: '#3ca9da', glowStart: 'rgba(0, 161, 241, 0.35)', eventCount: '2.1K Sự kiện' },
  { id: 'wellness', name: 'Sức khoẻ', accentColor: '#4ab5c4', glowStart: 'rgba(0, 168, 207, 0.35)', eventCount: '1.9K Sự kiện' },
  { id: 'crypto', name: 'Tiền mã hoá', accentColor: '#8b74e8', glowStart: 'rgba(152, 128, 234, 0.35)', eventCount: '1.4K Sự kiện' },
];
