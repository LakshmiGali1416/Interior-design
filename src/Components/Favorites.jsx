import React, { useEffect, useState } from "react";
import "./Gallery.css";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const removeFromFavorites = (url) => {
    const updated = favorites.filter((f) => f.url !== url);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (favorites.length === 0) {
    return (
      <section className="gallery-section">
        <h2 className="gallery-title">❤️ My Favorites</h2>
        <p className="gallery-subtitle">No favorites yet. Add some from the gallery!</p>
      </section>
    );
  }

  return (
    <section className="gallery-section">
      <h2 className="gallery-title">❤️ My Favorites</h2>
      <p className="gallery-subtitle">Your saved designs in one place</p>

      <div className="gallery-grid">
        {favorites.map((image, idx) => (
          <div key={idx} className="gallery-item">
            <img src={image.url} alt={image.title} />
            <div className="gallery-buttons">
              <button onClick={() => removeFromFavorites(image.url)}>❌ Remove</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Favorites;
