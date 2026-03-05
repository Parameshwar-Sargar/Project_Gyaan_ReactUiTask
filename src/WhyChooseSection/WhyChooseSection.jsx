import story from "../assets/whyChooseUs/motion_story.png";
import myob from "../assets/whyChooseUs/motion_myob.png";
import radix from "../assets/whyChooseUs/motion_radix-300x59.png";
import sylex from "../assets/whyChooseUs/motion_sylexcoin-300x58.png";
import zazzle from "../assets/whyChooseUs/motion_zazzle-300x49.png";
import sutra from "../assets/whyChooseUs/motion_sutra.png";

const WhyChooseSection = () => {
  return (
    <section className="bg-[#f4f6fb] py-28">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Digital Experience
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Ad nec unum copiosae. Sea ex everti labores, ad option iuvaret qui muva.
          </p>

          <p className="text-gray-500 mb-8 leading-relaxed">
            Ea pro tibique comprehensam, sed ea verear numquam molestie.
            Nam te omittam comprehensam. Ne nam nonumy putent fuisset,
            reque fabulas usu ne.
          </p>

          <button className="border-2 border-purple-500 text-purple-600 px-8 py-3 rounded-full hover:bg-purple-600 hover:text-white transition duration-300">
            ABOUT US
          </button>
        </div>

        {/* RIGHT LOGOS GRID */}
        <div className="grid grid-cols-2 gap-10 items-center justify-items-center">

          <img src={story} alt="story" className="h-12 object-contain opacity-70 hover:opacity-100 transition" />
          <img src={myob} alt="myob" className="h-12 object-contain opacity-70 hover:opacity-100 transition" />

          <img src={radix} alt="radix" className="h-12 object-contain opacity-70 hover:opacity-100 transition" />
          <img src={sylex} alt="sylex" className="h-12 object-contain opacity-70 hover:opacity-100 transition" />

          <img src={zazzle} alt="zazzle" className="h-12 object-contain opacity-70 hover:opacity-100 transition" />
          <img src={sutra} alt="sutra" className="h-12 object-contain opacity-70 hover:opacity-100 transition" />

        </div>

      </div>
    </section>
  );
};

export default WhyChooseSection;