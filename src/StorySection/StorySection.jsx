import React from "react";

const StorySection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      {/* YouTube Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">

        <iframe
          className="absolute top-1/2 left-1/2 
                     min-w-full min-h-full 
                     w-auto h-auto 
                     -translate-x-1/2 -translate-y-1/2 
                     scale-150"
          src="https://www.youtube.com/embed/b6sfmk6j4hM?autoplay=1&mute=1&controls=0&loop=1&playlist=b6sfmk6j4hM&showinfo=0&modestbranding=1"
          title="Background Video"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
        ></iframe>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-8">

        <div className="text-white max-w-xl">

          <p className="uppercase tracking-widest text-sm mb-4">
            EST. 2012
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Our Story
          </h1>

          <p className="text-lg text-gray-200 mb-8 leading-relaxed">
            Ea pro tibique comprehensam, sed ea verear numquam molestie.
            Nam te omittam comprehensam. Ne nam nonumy putent fuisset.
          </p>

          <button className="border-2 border-purple-400 text-purple-200 px-8 py-3 rounded-full hover:bg-purple-500 hover:text-white transition">
            ABOUT US
          </button>

        </div>
      </div>

    </section>
  );
};

export default StorySection;