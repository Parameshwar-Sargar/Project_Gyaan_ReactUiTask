import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";

const videos = [
  {
    thumbnail: "https://img.youtube.com/vi/gVoaxnWm7Gc/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/gVoaxnWm7Gc",
  },
  {
    thumbnail: "https://img.youtube.com/vi/0MsmhhwaJO/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/0MsmhhwaJO",
  },
  {
    thumbnail: "https://img.youtube.com/vi/b6sfmk6j4hM/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/b6sfmk6j4hM",
  },
  {
    thumbnail: "https://img.youtube.com/vi/PpKqKbZKUkQ/maxresdefault.jpg",
    url: "https://www.youtube.com/embed/PpKqKbZKUkQ",
  },
];

const CaseStudiesSection = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="relative bg-[#0e1a2b] py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-gray-400 tracking-widest uppercase mb-4 text-sm">
          Featured Projects
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
          Our Case Studies
        </h2>

        <Swiper
          modules={[Pagination]}
          slidesPerView={3}
          spaceBetween={30}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >
          {videos.map((video, index) => (
            <SwiperSlide key={index}>
              <div
                className="relative group rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => setActiveVideo(video.url)}
              >
                <img
                  src={video.thumbnail}
                  alt="case"
                  className="w-full h-[350px] object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/80 rounded-full flex items-center justify-center text-pink-500 text-xl group-hover:scale-110 transition">
                    ▶
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Modal */}
        {activeVideo && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="relative w-[90%] md:w-[800px]">
              <button
                className="absolute -top-10 right-0 text-white text-3xl"
                onClick={() => setActiveVideo(null)}
              >
                ✕
              </button>

              <iframe
                width="100%"
                height="450"
                src={`${activeVideo}?autoplay=1`}
                title="YouTube video"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="rounded-xl"
              ></iframe>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default CaseStudiesSection;