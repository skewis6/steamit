export type YouTubeThumbnail = {
  url: string;
};

export type YouTubeSnippet = {
  publishedAt: string;
  title: string;
  description: string;
  thumbnails: {
    high: YouTubeThumbnail;
  };
};

export type YouTubeSearchResult = {
  id: {
    videoId: string;
  };
  snippet: YouTubeSnippet;
};

export type YouTubeSearchResponse = {
  items?: YouTubeSearchResult[];
};
