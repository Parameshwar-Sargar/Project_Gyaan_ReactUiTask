import aboutImg from "../assets/AboutImg/AboutSection2.jpg"; // tumcha image

const AboutSection = () => {
  return (
    <section className="relative bg-[#f4f6fb] py-24">

      {/* Background abstract shapes */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT IMAGE */}
        <div className="relative">
          <img
            src={aboutImg}
            alt="about"
            className="rounded-2xl shadow-2xl"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <p className="text-purple-600 font-semibold tracking-widest mb-4">
            ABOUT US
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-6">
            Boost Traffic with Motion!
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Ad nec unum copiosae. Sea ex everti labores, ad option iuvaret qui
            muva.
          </p>

          <p className="text-gray-500 mb-8 leading-relaxed">
            Ea pro tibique comprehensam, sed ea verear numquam molestie. Nam te
            omittam comprehensam. Ne nam nonumy putent fuisset, reque fabulas
            usu ne. Ex vel populo appellantur. Eos ne delenit admodum.
          </p>

          <button className="border-2 border-purple-500 text-purple-600 px-8 py-3 rounded-full hover:bg-purple-600 hover:text-white transition duration-300">
            ABOUT US
          </button>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;