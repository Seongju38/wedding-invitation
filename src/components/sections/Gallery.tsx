import Heading from "../common/Heading";
import Photo from "../common/Photo";

interface GalleryProps {
  photos: string[];

  onSelect: (index: number, trigger: HTMLButtonElement) => void;
}

export default function Gallery({ photos, onSelect }: GalleryProps) {
  return (
    <section className="gallery-section scroll-reveal">
      <Heading en="OUR MOMENTS">함께한 모든 순간</Heading>

      <div className="gallery">
        {photos.map((src, index) => (
          <button
            key={index}
            onClick={(event) => onSelect(index, event.currentTarget)}
            aria-label={`${index + 1}번 사진 확대`}
          >
            <Photo
              src={src}
              label={`PHOTO ${String(index + 1).padStart(2, "0")}`}
            />
          </button>
        ))}
      </div>

      <p className="sub gallery-hint">
        사진을 터치하시면 크게 보실 수 있습니다.
      </p>
    </section>
  );
}
