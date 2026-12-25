import ImageGallery from "./assets/components/ImageGallery";
import ImageCard from "./assets/components/ImageCard";
import "./App.css";
function App() {
  return (
    <>
      <div className="app">
        <h1>My Image Gallery</h1>

        <p className="subtitle">
          Explore Beautiful Images
        </p>

        <ImageGallery />
      </div>
    </>
  );
}

export default App;
