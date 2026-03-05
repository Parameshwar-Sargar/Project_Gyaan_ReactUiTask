import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

import video1 from "../assets/woman-dancing.mp4";
import video2 from "../assets/woman-standing.mp4";
import video3 from "../assets/woman-makeup.mp4";

const HeroSlider = () => {
  return (
    <div className="relative w-full h-screen overflow-x-hidden">

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        className="w-full h-screen"
      >

        {[video1, video2, video3].map((video, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-screen overflow-hidden">

              <video
                src={video}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/40"></div>

            </div>
          </SwiperSlide>
        ))}

      </Swiper>

    </div>
  );
};

export default HeroSlider;