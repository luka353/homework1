const element = (
  <img
    src="image1.jpg"
    alt="idk"
    onClick={(e) => {
      e.preventDefault();
      const img = e.target;
      img.src = img.src.includes("image1.jpg") ? "image2.jpg" : "image1.jpg";
    }}
  />
);