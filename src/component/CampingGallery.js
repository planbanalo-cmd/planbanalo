import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Autoplay } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";

function CampingGallery({ images, title }) {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div style={{ marginBottom: "40px" }}>

      {/* Main Image Slider */}
      <Swiper
        modules={[Navigation, Thumbs, Autoplay]}
        navigation
        autoplay={{ delay: 4000 }}
        spaceBetween={10}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        style={{
          borderRadius: "10px",
          overflow: "hidden",
          height: "500px"
        }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt={title}
              style={{
                width: "100%",
                height: "500px",
                objectFit: "cover"
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thumbnail Slider */}
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={10}
        slidesPerView={5}
        watchSlidesProgress
        style={{ marginTop: "15px" }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img
              src={img}
              alt="thumb"
              style={{
                width: "100%",
                height: "80px",
                objectFit: "cover",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}

export default CampingGallery;