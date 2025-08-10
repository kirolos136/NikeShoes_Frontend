import React, { useState } from 'react';
import "./ImageSwitcher.css"

const imageList = {
    main:"./nike_1.png",
    thumbs:[
        "./nike_1.png",
        "./nike_2.png",
        "./nike_3.png"
    ]
};

const ImageSwitcher = () => {
    const [mainImage,setMainImage] = useState(imageList.main);

    const handleClick = (image) =>{
        setMainImage(image);
    }

  return (
    <div className="image-switcher-container">
        <img
        src={mainImage}
        alt="Main Display"
        className="main-image"
      />

      <div className="thumbnails">
        {imageList.thumbs.map((thumb, index) => (
          <img
            key={index}
            src={thumb}
            alt={`Thumbnail ${index + 1}`}
            className="thumbnail"
            onClick={() => handleClick(thumb)}
          />
        ))}
      </div>

    </div>
  )
}

export default ImageSwitcher
