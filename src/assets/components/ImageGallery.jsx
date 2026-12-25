
import ImageCard from "./ImageCard";

const images = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
    title: "Nature",
    description: "Beautiful green nature and mountains."
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
    title: "Beach",
    description: "Beautiful beach with blue ocean."
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
    title: "Sunrise",
    description: "Amazing sunrise view."
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600",
    title: "Mountain",
    description: "Beautiful snow covered mountains."
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
    title: "Forest",
    description: "Fresh green forest scenery."
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600",
    title: "Lake",
    description: "Peaceful lake surrounded by mountains."
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
    title: "Flowers",
    description: "Beautiful colorful flowers."
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
    title: "Trees",
    description: "Beautiful green trees and plants."
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600",
    title: "Green Fields",
    description: "Amazing green fields."
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600",
    title: "Ocean",
    description: "Beautiful blue ocean waves."
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
    title: "Landscape",
    description: "Wonderful natural landscape."
  },
  {
    id: 12,
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600",
    title: "Night Sky",
    description: "Beautiful stars and night sky."
  },
  {
    id: 13,
    url: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=600",
    title: "Plants",
    description: "Fresh and beautiful green plants."
  },
  {
    id: 14,
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600",
    title: "Desert",
    description: "Amazing desert landscape."
  },
  {
    id: 15,
    url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600",
    title: "Green Nature",
    description: "Beautiful green natural scenery."
  },
  {
    id: 16,
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600",
    title: "Mountain Valley",
    description: "Peaceful mountain valley view."
  }
];

const ImageGallery = () => {
  return (
    <>
      <h3 className="image-count">
        Total Images: {images.length}
      </h3>

      <div className="gallery-container">
        {images.map((image) => (
          <ImageCard
            key={image.id}
            image={image}
          />
        ))}
      </div>
    </>
  );
};

export default ImageGallery;
