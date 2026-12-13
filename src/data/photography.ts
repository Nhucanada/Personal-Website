export interface PhotoAsset {
  title: string;
  src: string;
}

export interface WorkCategory {
  slug: string;
  label: string;
  photos: PhotoAsset[];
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
  { title: 'FUJI3565', src: '/photos/Work/People/Location/FUJI3565.jpg' },
  { title: 'McGill-17', src: '/photos/Work/Documentary/McGill-17.jpg' },
  { title: 'R1-02085-012A', src: '/photos/Work/People/Location/R1-02085-012A.jpg' },
  { title: 'R1-02136-0009-Edit-11', src: '/photos/Work/People/Studio/R1-02136-0009-Edit-11.jpg' },
  { title: 'R1-02139-0008-2', src: '/photos/Work/People/Studio/R1-02139-0008-2.jpg' },
  { title: 'selector-background', src: '/photos/selector-background.jpg' },
];

export const peoplePhotos: PhotoAsset[] = [
  { title: 'R1-02085-025A-Edit', src: '/photos/Work/People/Location/R1-02085-025A-Edit.jpg' },
  { title: 'R1-02135-0004-Edit-4-3', src: '/photos/Work/People/Studio/R1-02135-0004-Edit-4-3.jpg' },
  { title: 'R1-02136-0009-Edit-11', src: '/photos/Work/People/Studio/R1-02136-0009-Edit-11.jpg' },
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
      { title: 'FUJI3565', src: '/photos/Work/People/Location/FUJI3565.jpg' },
      { title: 'R1-02085-009A-Edit', src: '/photos/Work/People/Location/R1-02085-009A-Edit.jpg' },
      { title: 'R1-02085-012A', src: '/photos/Work/People/Location/R1-02085-012A.jpg' },
      { title: 'R1-02085-025A-Edit', src: '/photos/Work/People/Location/R1-02085-025A-Edit.jpg' },
      { title: 'R1-02085-036A', src: '/photos/Work/People/Location/R1-02085-036A.jpg' },
    ],
  },
];

export const getPeopleSubcategoryBySlug = (slug: string): WorkCategory | undefined => {
  return peopleSubcategories.find((sub) => sub.slug === slug);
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
    slug: 'sample-test',
    label: 'SAMPLE TEST',
    coverSrc: '/photos/Work/Commissioned/SAMPLE_TEST/IMG_5968.jpg',
    tag: 'Events',
    photos: [
      { title: 'IMG_5968', src: '/photos/Work/Commissioned/SAMPLE_TEST/IMG_5968.jpg' },
      { title: 'IMG_5969', src: '/photos/Work/Commissioned/SAMPLE_TEST/IMG_5969.jpg' },
      { title: 'IMG_5970', src: '/photos/Work/Commissioned/SAMPLE_TEST/IMG_5970.jpg' },
      { title: 'IMG_5971', src: '/photos/Work/Commissioned/SAMPLE_TEST/IMG_5971.jpg' },
    ],
  },
];

export const getCommissionedBySlug = (slug: string): PhotoProject | undefined => {
  return photoCommissioned.find((project) => project.slug === slug);
};
