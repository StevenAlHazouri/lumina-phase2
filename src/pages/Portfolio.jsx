function Portfolio() {
  const photos = [
    {
      title: "Editorial Portrait",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=500&q=60",
    },
    {
      title: "Low-Key Lighting",
      image:
        "https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=500&q=60",
    },
    {
      title: "Texture Study",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=500&q=60",
    },
    {
      title: "Urban Atmosphere",
      image:
        "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?auto=format&fit=crop&w=500&q=60",
    },
    {
      title: "Glistening Detail",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=60",
    },
    {
      title: "Cinematic Close-Up",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=60",
    },
  ];

  return (
    <div className="page-container">
      <h1>Portfolio</h1>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <div key={index} className="gallery-card">
            <img src={photo.image} alt={photo.title} />
            <h3>{photo.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;