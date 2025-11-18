import Gallery from "./Gallery.jsx";

export default function App() {
  const handleGallery = (value) => {
    console.log(value);
  };

  handleGallery("Hi app is here");

  return (
    <>
      <Gallery enable={true} name={"pinture1"} sendMethod={handleGallery} />
    </>
  );
}
