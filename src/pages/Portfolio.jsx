function Portfolio() {
  const photos = [
    {
      title: "Editorial Portrait",
      category: "Portrait",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Low-Key Lighting",
      category: "Studio",
      image:
        "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Texture Study",
      category: "Detail",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Urban Atmosphere",
      category: "Street",
      image:
        "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Landscape Mood",
      category: "Landscape",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80",
    },
    {
      title: "Cinematic Close-Up",
      category: "Cinematic",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
    },
  ];

  return (
    <div className="page-container">
      <h1>Portfolio</h1>
      <p>
        A cinematic collection of portraits, landscapes, details, and visual
        storytelling.
      </p>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div className="gallery-card" key={index}>
            <img src={photo.image} alt={photo.title} />
            <div className="gallery-info">
              <h3>{photo.title}</h3>
              <p>{photo.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;