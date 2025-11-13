import "./App.css";
import Header from "./compenents/Header/Header";
import galleryItems from "./Data";

function App() {
  return (
    <>
      <Header />

      <div className="title">
        <h1>React App Self Learning Project</h1>
        <h2>Card Galley </h2>
      </div>

      <div className="container">
        {galleryItems.map((item) => (
          <div key={item.id || "Unknown id"} className="card">
            <img
              className="image"
              src={item.image}
              alt={item.title || "Unknown Title"}
            />
            <h3>{item.title || "Unknown Title"}</h3>
            <p>{item.description || "Unknown Description"}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
