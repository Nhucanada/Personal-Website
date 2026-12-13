const toOptimizedRelativePath = (src: string): string => {
  const relativePath = src.replace('/photos/', '');
  return relativePath.replace(/\.[^.]+$/, '');
};

export const getOptimizedPhotoSrc = (src: string): string => {
  if (!src.startsWith('/photos/')) {
    return src;
  }

  return `/photos/optimized/${toOptimizedRelativePath(src)}.jpg`;
};

export const getViewerPhotoSrc = (src: string): string => {
  if (!src.startsWith('/photos/')) {
    return src;
  }

  return `/photos/optimized/viewer/${toOptimizedRelativePath(src)}.jpg`;
};
