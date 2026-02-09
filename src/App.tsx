import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { VideoCard } from "./components/VideoCard/VideoCard";
import { Select } from "./components/Select";
import { getPublishedAfterIso, type PublishedFilter } from "./utils/dateFilter";
import "./App.css";
import type { YouTubeSearchResult } from "./types/videos";

function App() {
  const [videoList, setVideoList] = useState<YouTubeSearchResult[]>([]);
  const [publishedFilter, setPublishedFilter] = useState<PublishedFilter>("all");

  useEffect(() => {
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
    if (!apiKey) {
      console.warn(
        "Missing VITE_YOUTUBE_API_KEY. Add it to a .env file to enable YouTube fetch.",
      );
      return;
    }

    const publishedAfter = getPublishedAfterIso(publishedFilter, Date.now());

    const url = new URL("https://www.googleapis.com/youtube/v3/search");
    url.searchParams.set("part", "snippet");
    url.searchParams.set("maxResults", "9");
    url.searchParams.set("type", "video");
    url.searchParams.set("q", "premier league highlights");
    url.searchParams.set("key", apiKey);
    if (publishedAfter) {
      url.searchParams.set("publishedAfter", publishedAfter);
    }

    fetch(url.toString())
      .then((response) => response.json())
      .then((data) => setVideoList((data.items ?? []).slice(0, 9)))
      .catch((error) => console.error("Error fetching videos:", error));
  }, [publishedFilter]);

  return (
    <>
      <Header />
      <main className="app-container">
        <section className="filters">
          <Select
            id="publishedFilter"
            label="Published"
            value={publishedFilter}
            onChange={(value) => setPublishedFilter(value as PublishedFilter)}
            options={[
              { label: "All time", value: "all" },
              { label: "Last 24 hours", value: "24h" },
              { label: "Last 7 days", value: "7d" },
              { label: "Last 30 days", value: "30d" },
              { label: "Last 90 days", value: "90d" },
            ]}
          />
        </section>
        <section className="video-list">
          {videoList.map((video) => (
            <VideoCard
              key={video.id.videoId}
              title={video.snippet.title}
              thumbnailUrl={video.snippet.thumbnails.high.url}
              description={video.snippet.description}
              link={`https://www.youtube.com/watch?v=${video.id.videoId}`}
            />
          ))}
        </section>
      </main>
    </>
  );
}

export default App;