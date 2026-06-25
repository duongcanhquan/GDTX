/** Ảnh minh họa & stock — tập trung tại đây để dễ thay thế */
const u = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const pageImages = {
  hero: {
    photo: u('photo-1523240795612-9a054b0db644', 1400),
    photoAlt: 'Học sinh trẻ đầy năng lượng trong môi trường giáo dục',
  },
  slides: [
    { src: u('photo-1427504494785-3a9ca7f5e7c3', 1200), alt: 'Học sinh trong lớp học hiện đại' },
    { src: u('photo-1581091226825-a6a2a5aee158', 1200), alt: 'Thực hành nghề trong xưởng kỹ thuật' },
    { src: u('photo-1521737711867-e3b97375f902', 1200), alt: 'Đội ngũ trẻ hợp tác phát triển sự nghiệp' },
  ],
  advantage: [
    { src: u('photo-1503676260728-1c00da094a0b', 800), alt: 'Học tập thoải mái, giảm áp lực thi cử' },
    { src: u('photo-1434030216411-0b793f4b4173', 800), alt: 'Song hành văn hóa và nghề nghiệp' },
    { src: u('photo-1554224155-6726b3ff858f', 800), alt: 'Hỗ trợ học phí — giảm gánh nặng tài chính' },
  ],
  roadmap: [
    { src: u('photo-1524178232363-1fb2b075b655', 800), alt: 'Học song hành tại TTGDTX' },
    { src: u('photo-1523050854058-8df90110c9f1', 800), alt: 'Tốt nghiệp THPT và Trung cấp' },
    { src: u('photo-1562774053-701939374585', 800), alt: 'Hoàn thiện bằng Cao đẳng chính quy' },
  ],
  bento: [
    { src: u('photo-1581092160562-40aa08e788ca', 800), alt: 'Thực hành trên thiết bị hiện đại' },
    { src: u('photo-1677442136019-21780ecad995', 800), alt: 'Ứng dụng AI trong học tập' },
    { src: u('photo-1552664730-d307ca884978', 800), alt: 'Hệ sinh thái EQuest và đối tác doanh nghiệp' },
    { src: u('photo-1522202176988-66273c2fd55f', 800), alt: 'Phát triển kỹ năng mềm và nghề nghiệp' },
  ],
  majorGroups: [
    u('photo-1528127158595-659531c7766c', 1000),
    u('photo-1498050108023-c5249f4df085', 1000),
    u('photo-1492144534655-ae79c964c9d7', 1000),
    u('photo-1560066984-138d9834c058', 1000),
  ],
  majors: [
    u('photo-1546410531-bb4fcf7796ce', 600),
    u('photo-1566073771259-6a8506099945', 600),
    u('photo-1517694712202-14dd9538aa97', 600),
    u('photo-1460925895917-afdab827c52f', 600),
    u('photo-1486262715619-67b85e0b08d3', 600),
    u('photo-1561070791-2526d30994b5', 600),
    u('photo-1556761175-b413da4baf72', 600),
    u('photo-1516975080664-ed2fc6a13737', 600),
  ],
  b2b: {
    banner: u('photo-1521737711867-e3b97375f902', 1200),
    bannerAlt: 'Hợp tác chiến lược giáo dục địa phương',
    gdtx: u('photo-1524178232363-1fb2b075b655', 700),
    vietmy: u('photo-1562774053-701939374585', 700),
  },
  footer: {
    campus: u('photo-1562774053-701939374585', 1000),
    campusAlt: 'Không gian học tập Cao đẳng Việt Mỹ Hà Nội',
  },
} as const
