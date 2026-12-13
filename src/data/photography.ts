export interface PhotoAsset {
  title: string;
  src: string;
}

export interface WorkCategory {
  slug: string;
  label: string;
  photos: PhotoAsset[];
  projects?: PhotoProject[];
}

export type CommissionedTag = 'Fashion' | 'Events' | 'Headshots';

export interface PhotoProject {
  slug: string;
  label: string;
  coverSrc: string;
  tag?: CommissionedTag;
  client?: string;
  photos: PhotoAsset[];
}

export const portfolioPhotos: PhotoAsset[] = [
  { title: '006026640016', src: '/photos/Work/Documentary/006026640016.jpg' },
  { title: 'AA023', src: '/photos/Work/Documentary/AA023.jpg' },
  {
    title: 'FUJI3565',
    src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3565.jpg',
  },
  { title: 'McGill-17', src: '/photos/Work/Documentary/McGill-17.jpg' },
  { title: 'R1-02085-012A', src: '/photos/Work/People/Location/R1-02085-012A.jpg' },
  { title: 'R1-02136-0009-Edit-11', src: '/photos/Work/People/Studio/R1-02136-0009-Edit-11.jpg' },
  { title: 'R1-02139-0008-2', src: '/photos/Work/People/Studio/R1-02139-0008-2.jpg' },
  { title: 'darkroom-b005-0009', src: '/photos/Work/People/Location/darkroom-b005-0009.jpg' },
  { title: 'selector-background', src: '/photos/selector-background.jpg' },
];

export const peoplePhotos: PhotoAsset[] = [
  { title: 'R1-02085-025A-Edit', src: '/photos/Work/People/Location/R1-02085-025A-Edit.jpg' },
  { title: 'R1-02135-0004-Edit-4-3', src: '/photos/Work/People/Studio/R1-02135-0004-Edit-4-3.jpg' },
  { title: 'R1-02136-0009-Edit-11', src: '/photos/Work/People/Studio/R1-02136-0009-Edit-11.jpg' },
  { title: 'boston-mini-cooper', src: '/photos/Work/People/Location/boston-mini-cooper.jpg' },
  { title: 'darkroom-b005-0009', src: '/photos/Work/People/Location/darkroom-b005-0009.jpg' },
];

export const peopleSubcategories: WorkCategory[] = [
  {
    slug: 'studio',
    label: 'Studio',
    photos: [
      { title: 'R1-02135-0003-Edit-2-2', src: '/photos/Work/People/Studio/R1-02135-0003-Edit-2-2.jpg' },
      { title: 'R1-02135-0004-Edit-4-3', src: '/photos/Work/People/Studio/R1-02135-0004-Edit-4-3.jpg' },
      { title: 'R1-02135-0006-8-5', src: '/photos/Work/People/Studio/R1-02135-0006-8-5.jpg' },
      { title: 'R1-02135-0009-11-8', src: '/photos/Work/People/Studio/R1-02135-0009-11-8.jpg' },
      { title: 'R1-02135-0011-13-10', src: '/photos/Work/People/Studio/R1-02135-0011-13-10.jpg' },
      { title: 'R1-02136-0001-Edit-2', src: '/photos/Work/People/Studio/R1-02136-0001-Edit-2.jpg' },
      { title: 'R1-02136-0002-4', src: '/photos/Work/People/Studio/R1-02136-0002-4.jpg' },
      { title: 'R1-02136-0007-9', src: '/photos/Work/People/Studio/R1-02136-0007-9.jpg' },
      { title: 'R1-02136-0008-10', src: '/photos/Work/People/Studio/R1-02136-0008-10.jpg' },
      { title: 'R1-02136-0009-Edit-11', src: '/photos/Work/People/Studio/R1-02136-0009-Edit-11.jpg' },
      { title: 'R1-02139-0007-1', src: '/photos/Work/People/Studio/R1-02139-0007-1.jpg' },
      { title: 'R1-02139-0008-2', src: '/photos/Work/People/Studio/R1-02139-0008-2.jpg' },
      { title: 'R1-02139-0009-3', src: '/photos/Work/People/Studio/R1-02139-0009-3.jpg' },
      { title: 'chels 2', src: '/photos/Work/People/Studio/chels 2.jpg' },
      { title: 'chels 3', src: '/photos/Work/People/Studio/chels 3.jpg' },
      { title: 'chels 5', src: '/photos/Work/People/Studio/chels 5.jpg' },
      { title: 'chels 6', src: '/photos/Work/People/Studio/chels 6.jpg' },
      { title: 'chels 67', src: '/photos/Work/People/Studio/chels 67.jpg' },
    ],
  },
  {
    slug: 'location',
    label: 'Location',
    photos: [
      { title: 'R1-02085-009A-Edit', src: '/photos/Work/People/Location/R1-02085-009A-Edit.jpg' },
      { title: 'R1-02085-012A', src: '/photos/Work/People/Location/R1-02085-012A.jpg' },
      { title: 'R1-02085-025A-Edit', src: '/photos/Work/People/Location/R1-02085-025A-Edit.jpg' },
      { title: 'R1-02085-036A', src: '/photos/Work/People/Location/R1-02085-036A.jpg' },
      { title: 'boston-mini-cooper', src: '/photos/Work/People/Location/boston-mini-cooper.jpg' },
      { title: 'darkroom-b005-0009', src: '/photos/Work/People/Location/darkroom-b005-0009.jpg' },
    ],
  },
];

export const getPeopleSubcategoryBySlug = (slug: string): WorkCategory | undefined => {
  return peopleSubcategories.find((sub) => sub.slug === slug);
};

export const documentaryProjects: PhotoProject[] = [
  {
    slug: 'vending-machines-in-japan',
    label: 'Vending Machines in Japan',
    coverSrc: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8419.JPG',
    photos: [
      { title: 'FUJI8360', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8360.JPG' },
      { title: 'FUJI8361', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8361.JPG' },
      { title: 'FUJI8416', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8416.JPG' },
      { title: 'FUJI8419', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8419.JPG' },
      { title: 'FUJI8459', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8459.JPG' },
      { title: 'FUJI8473', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8473.JPG' },
      { title: 'FUJI8483', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8483.JPG' },
      { title: 'FUJI8487', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8487.JPG' },
      { title: 'FUJI8488', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8488.JPG' },
      { title: 'FUJI8490', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8490.JPG' },
      { title: 'FUJI8493', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8493.JPG' },
      { title: 'FUJI8495', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8495.JPG' },
      { title: 'FUJI8496', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8496.JPG' },
      { title: 'FUJI8508', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8508.JPG' },
      { title: 'FUJI8512', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8512.JPG' },
      { title: 'FUJI8522', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8522.JPG' },
      { title: 'FUJI8545', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8545.JPG' },
      { title: 'FUJI8546', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8546.JPG' },
      { title: 'FUJI8622 copy', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8622 copy.JPG' },
      { title: 'FUJI8710', src: '/photos/Work/Documentary/vending-machines-in-japan/FUJI8710.JPG' },
    ],
  },
];

export const getDocumentaryProjectBySlug = (slug: string): PhotoProject | undefined => {
  return documentaryProjects.find((project) => project.slug === slug);
};

export const workCategories: WorkCategory[] = [
  {
    slug: 'people',
    label: 'People',
    photos: peoplePhotos,
  },
  {
    slug: 'motorsport',
    label: 'Motorsport',
    photos: [
      { title: '_JJM0711-1', src: '/photos/Work/Motorsport/_JJM0711-1.jpg' },
    ],
  },
  {
    slug: 'documentary',
    label: 'Documentary',
    photos: [
      { title: '006026640016', src: '/photos/Work/Documentary/006026640016.jpg' },
      { title: 'AA023', src: '/photos/Work/Documentary/AA023.jpg' },
      { title: 'DSCN2204', src: '/photos/Work/Documentary/DSCN2204.JPG' },
      { title: 'McGill-17', src: '/photos/Work/Documentary/McGill-17.jpg' },
    ],
    projects: documentaryProjects,
  },
  {
    slug: 'landscape',
    label: 'Landscape',
    photos: [
      { title: '000278400009-1', src: '/photos/Work/Landscape/000278400009-1.jpg' },
    ],
  },
  {
    slug: 'commissioned',
    label: 'Commissioned',
    photos: [],
  },
];

export const getWorkCategoryBySlug = (slug: string): WorkCategory | undefined => {
  return workCategories.find((category) => category.slug === slug);
};

export const photoCommissioned: PhotoProject[] = [
  {
    slug: 'perform-mcgill-csus-september-merch-drop',
    label: '"Perform" McGill CSUS September Merch Drop',
    coverSrc: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3565.jpg',
    tag: 'Fashion',
    client: 'McGill CSUS',
    photos: [
      { title: 'FUJI3248-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3248-2.jpg' },
      { title: 'FUJI3280-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3280-2.jpg' },
      { title: 'FUJI3281-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3281-2.jpg' },
      { title: 'FUJI3286-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3286-2.jpg' },
      { title: 'FUJI3291-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3291-2.jpg' },
      { title: 'FUJI3300-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3300-2.jpg' },
      { title: 'FUJI3304-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3304-2.jpg' },
      { title: 'FUJI3308-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3308-2.jpg' },
      { title: 'FUJI3313-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3313-2.jpg' },
      { title: 'FUJI3315-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3315-2.jpg' },
      { title: 'FUJI3337-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3337-2.jpg' },
      { title: 'FUJI3354-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3354-2.jpg' },
      { title: 'FUJI3366-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3366-2.jpg' },
      { title: 'FUJI3377-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3377-2.jpg' },
      { title: 'FUJI3382-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3382-2.jpg' },
      { title: 'FUJI3387-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3387-2.jpg' },
      { title: 'FUJI3390-2', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3390-2.jpg' },
      { title: 'FUJI3532', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3532.jpg' },
      { title: 'FUJI3538', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3538.jpg' },
      { title: 'FUJI3565', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3565.jpg' },
      { title: 'FUJI3570', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3570.jpg' },
      { title: 'FUJI3594', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3594.jpg' },
      { title: 'FUJI3603', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3603.jpg' },
      { title: 'FUJI3632', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3632.jpg' },
      { title: 'FUJI3644', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3644.jpg' },
      { title: 'FUJI3647', src: '/photos/Work/Commissioned/perform-mcgill-csus-september-merch-drop/FUJI3647.jpg' },
    ],
  },
];

export const getCommissionedBySlug = (slug: string): PhotoProject | undefined => {
  return photoCommissioned.find((project) => project.slug === slug);
};
