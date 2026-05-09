import { getDemoLinks } from '../constants';

export const getFormattedDPoCs = (dpocs) => {
  return (
    dpocs
      // ?.sort((a, b) => a?.orderBy - b?.orderBy)
      ?.map((d) => {
        return {
          id: d?.id,
          description: d?.popover?.body,
          mediaLink: d?.thumbnailLink,
          title: d?.label,
          links: Object.values(getDemoLinks(1, d)).map((v) => ({
            title: v.name,
            url: v.value,
          })),
          isFavorite: d?.isFavorite,
          launchDate: d?.launchDate,
          sequence: d?.sequence,
          isHidden: d?.isHidden,
          previewVideo: d?.previewVideo,
          previewVideoThumbnail: d?.previewVideoThumbnail,
          shortLink: d?.shortLink,
        };
      })
  );
};

export const getFormattedDemos = (demos) => {
  return (
    Array.isArray(demos) &&
    demos
      // ?.sort((a, b) => a?.orderBy - b?.orderBy)
      ?.map((d) => ({
        id: d?.id,
        description: d?.popover?.body,
        mediaLink: d?.thumbnailLink,
        title: d?.label,
        links: Object.values(getDemoLinks(2, d)).map((v) => ({
          title: v.name,
          url: v.value,
        })),
        isFavorite: d?.isFavorite,
        launchDate: d?.launchDate,
        sequence: d?.sequence,
        isHidden: d?.isHidden,
        previewVideo: d?.previewVideo,
        previewVideoThumbnail: d?.previewVideoThumbnail,
        shortLink: d?.shortLink,
      }))
  );
};
