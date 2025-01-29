import hero from "../../../assets/png/Illustration.png";
import amazon from "../../../assets/svg/amazon.svg";
import dribble from "../../../assets/svg/dribble.svg";
import hubspot from "../../../assets/svg/hubspot.svg";
import notion from "../../../assets/svg/notion.svg";
import netflix from "../../../assets/svg/netflix.svg";
import zoom from "../../../assets/svg/zoom.svg";

const Banner = () => {
  return (
    <section className="pt-12 mt-16 font-br-medium">
      <div className="flex w-full items-center justify-center px-3 lg:w-[83%] mx-auto">
        <div className="w-full md:w-1/2 text-center md:text-left px-6">
          <h1 className="text-4xl lg:text-6xl font-br-medium mb-6 leading-tight">
            Navigating the digital landscape for success
          </h1>
          <p className="text-lg mb-8">
            Our digital marketing agency helps businesses grow and succeed
            online through a range of services including SEO, PPC, social media
            marketing, and content creation.
          </p>
          <button className="bg-black-background-colors text-white font-br-medium px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition">
            Book a consultation
          </button>
        </div>

        <div className="w-full md:w-1/2 px-6 mt-8 md:mt-0">
          <img src={hero} alt="Hero Illustration" className="" />
        </div>
      </div>
      <div className="relative overflow-hidden w-full h-32 bg-navbtn-bg-color mt-6">
        <div className="absolute flex animate-scroll">
          <img src={amazon} alt="Logo 1" className="w-32 h-32 mx-12" />
          <img src={dribble} alt="Logo 2" className="w-32 h-32 mx-12" />
          <img src={hubspot} alt="Logo 3" className="w-32 h-32 mx-12" />
          <img src={notion} alt="Logo 4" className="w-32 h-32 mx-12" />
          <img src={netflix} alt="Logo 5" className="w-32 h-32 mx-12" />
          <img src={zoom} alt="Logo 6" className="w-32 h-32 mx-12" />
        </div>
        <style>
          {`
          @keyframes scroll {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }
          .animate-scroll {
            animation: scroll 25s linear infinite;
            white-space: nowrap;
            display: flex;
          }
        `}
        </style>
      </div>
    </section>
  );
};

export default Banner;
