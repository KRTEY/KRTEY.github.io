export const categories = {
  science: 'Science',
  finance: 'Finance',
  'ai-coding': 'AI & Coding',
} as const;

interface LabApp {
  slug: string;
  category: keyof typeof categories;
  title: string;
  description: string;
}

export const labApps: LabApp[] = [
  {
    slug: 'diffusion',
    category: 'science',
    title: '1차원 확산 실험',
    description: '확산계수와 시간을 바꿔 분포 곡선과 평균제곱근 변위가 어떻게 달라지는지 살펴봅니다.',
  },
];
