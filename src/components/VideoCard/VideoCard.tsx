import styles from "./VideoCard.module.css";

interface VideoCardProps {
  title: string;
  thumbnailUrl: string;
  description?: string;
  link?: string;
}

export const VideoCard = ({
  title,
  thumbnailUrl,
  link,
  description,
}: VideoCardProps) => {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => link && window.open(link, "_blank")}
      title={"Watch on YouTube"}
    >
      <img
        className={styles.thumbnail}
        src={thumbnailUrl}
        alt="Video Thumbnail"
      />
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </button>
  );
};
