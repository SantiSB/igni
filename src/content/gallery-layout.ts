interface PhotoProportion {
  ratio: number;
}

// A row's height is common to all photos, so each width is proportional to its aspect ratio.
export function galleryWidths(photos: PhotoProportion[], maxColumns: number) {
  const rows: PhotoProportion[][] = [];
  let row: PhotoProportion[] = [];
  for (const [index, photo] of photos.entries()) {
    row.push(photo);
    const isWideLead = photo.ratio >= 1.65 && row.length === 1;
    if (row.length === maxColumns || (isWideLead && photos.length - index !== 2)) {
      rows.push(row);
      row = [];
    }
  }
  if (row.length) {
    const previous = rows.at(-1);
    if (row.length === 1 && row[0].ratio < 1.2 && previous && previous.length >= 2) {
      row.unshift(previous.pop()!);
    }
    rows.push(row);
  }
  return rows.flatMap((group) => {
    const total = group.reduce((sum, photo) => sum + photo.ratio, 0);
    return group.map(({ ratio }) => {
      const share = ratio / total;
      return { share, basis: `calc(${100 * share}% - var(--gallery-gap) * ${(group.length - 1) * share} - .125px)` };
    });
  });
}
