export const site = {
  name: 'Seungtae Kim',
  github: 'https://github.com/KRTEY',
  description: '분자 시뮬레이션과 재료과학을 연구하고, 계산으로 배운 내용을 기록합니다.',
};

export const navigation = [
  { label: 'Home', path: '' },
  { label: 'About', path: 'about/' },
  { label: 'Research', path: 'research/' },
  { label: 'Projects', path: 'projects/' },
  { label: 'Blog', path: 'blog/' },
  { label: 'Lab', path: 'lab/' },
];

export function localPath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}
