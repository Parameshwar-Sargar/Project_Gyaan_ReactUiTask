import amazingImg from "../assets/NewsSection/amazing_post-800x800.jpg";
import demandImg from "../assets/NewsSection/DEMAND_post-800x800.jpg";
import renderingImg from "../assets/NewsSection/rendering_post-800x800.jpg";

const newsData = [
  {
    image: demandImg,
    categories: ["ANIMATION", "BLOG", "MOTION"],
    title: "How to Shoot Photos that DEMAND Attention",
  },
  {
    image: amazingImg,
    categories: ["ANIMATION", "BLOG"],
    title: "AMAZING Natural Light Portraits in a Garage?",
  },
  {
    image: renderingImg,
    categories: ["BLOG", "RENDERING"],
    title: "Share Your Images & Be Featured",
  },
];

const NewsSection = () => {
  return (
    <section className="bg-[#f4f6fb] py-28">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-center text-sm tracking-widest text-gray-500 uppercase mb-4">
          Popular
        </p>

        <h2 className="text-center text-4xl md:text-5xl font-bold text-gray-800 mb-16">
          News & Events
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {newsData.map((item, index) => (
            <div key={index} className="relative group rounded-3xl overflow-hidden shadow-lg">

              {/* Background Image */}
              <img
                src={item.image}
                alt="news"
                className="w-full h-[450px] object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-0 p-8 text-white">

                <div className="flex gap-3 mb-4">
                  {item.categories.map((cat, i) => (
                    <span
                      key={i}
                      className="text-xs bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-semibold mb-4 leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-300">
                  Sam Collins • September 2, 2025
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default NewsSection;