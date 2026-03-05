import {
  FaRegPlayCircle,
  FaWaveSquare,
  FaCube
} from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { BiMoviePlay } from "react-icons/bi";
import { HiOutlinePencilAlt } from "react-icons/hi";

const services = [
  {
    title: "Scripting",
    desc: "Maecenas elementum sapien in metus placerat finibus.",
    icon: <HiOutlinePencilAlt size={40} />
  },
  {
    title: "Storyboards",
    desc: "Maecenas elementum sapien in metus placerat finibus.",
    icon: <FaRegPlayCircle size={40} />
  },
  {
    title: "Design",
    desc: "Maecenas elementum sapien in metus placerat finibus.",
    icon: <MdDesignServices size={40} />
  },
  {
    title: "Animation & Video",
    desc: "Maecenas elementum sapien in metus placerat finibus.",
    icon: <BiMoviePlay size={40} />
  },
  {
    title: "Sound Design",
    desc: "Maecenas elementum sapien in metus placerat finibus.",
    icon: <FaWaveSquare size={40} />
  },
  {
    title: "Rendering",
    desc: "Maecenas elementum sapien in metus placerat finibus.",
    icon: <FaCube size={40} />
  }
];

const ServicesSection = () => {
  return (
    <section className="relative bg-[#f4f6fb] py-24 overflow-hidden">

      {/* Background Shape */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">

        <p className="text-sm font-semibold text-gray-500 tracking-widest uppercase mb-4">
          Featured Services
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-16">
          Our Company Services
        </h2>

        <div className="grid md:grid-cols-3 gap-16">

          {services.map((service, index) => (
            <div key={index} className="group">

              <div className="text-purple-500 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold text-gray-800 mb-4 group-hover:text-purple-600 transition">
                {service.title}
              </h3>

              <p className="text-gray-500 mb-6">
                {service.desc}
              </p>

              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer group-hover:bg-purple-500 transition">
                <span className="text-gray-600 group-hover:text-white text-xl">+</span>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;