import HeadingSection from "../headingSection/HeadingSection";
import seoImage from "../../../assets/svg/seo.svg";
import ppcImage from "../../../assets/svg/ppc.svg";
import emailImage from "../../../assets/svg/emailimg.svg"
import mediaImage from "../../../assets/svg/mediaimg.svg"
import contentImage from "../../../assets/svg/content.svg"
import trackingImage from "../../../assets/svg/tracking.svg"

const Services = () => {
  return (
    <div className="p-8 w-full lg:w-[83%] mx-auto mt-6">
      <HeadingSection
        heading="Services"
        subheading="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
      />

      <div className="flex flex-wrap justify-center gap-8 mt-16">
        <div className="relative w-full max-w-xl p-8 rounded-[40px] drop-shadow-[0_5px_0px_rgba(0,0,0,1)] bg-[#F2F2F2] flex items-center border-1 border-black-500">
          <div className="flex flex-col space-y-4 flex-1">
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-button-color text-black font-br-medium text-[30px] mb-0">
              Search engine
            </h3>
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-button-color text-black font-br-medium text-[30px] mt-0">
              optimization
            </h3>
            <div className="flex items-center space-x-2 text-black font-medium cursor-pointer mt-14">
              <div className="w-8 h-8 bg-black text-button-color flex items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17l10-10m0 0V16m0-9H8"
                  />
                </svg>
              </div>
              <span className="text-[20px]">Learn more</span>
            </div>
          </div>

          {/* Right: Image (Aligned to the Right) */}
          <div className="w-50 h-43 flex-shrink-0 ml-auto">
            <img
              src={seoImage}
              alt="seo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="relative w-full max-w-xl p-8 rounded-[40px] drop-shadow-[0_5px_0px_rgba(0,0,0,1)] bg-button-color flex items-center border-1 border-black-500">
          <div className="flex flex-col space-y-4 flex-1">
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-navbtn-bg-color text-black font-br-medium text-[30px] mb-0">
              Pay-per-click
            </h3>
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-navbtn-bg-color text-black font-br-medium text-[30px] mt-0">
              advertising
            </h3>
            <div className="flex items-center space-x-2 text-black font-medium cursor-pointer mt-14">
              <div className="w-8 h-8 bg-black text-button-color flex items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17l10-10m0 0V16m0-9H8"
                  />
                </svg>
              </div>
              <span className="text-[20px]">Learn more</span>
            </div>
          </div>

          {/* Right: Image (Aligned to the Right) */}
          <div className="w-50 h-43 flex-shrink-0 ml-auto">
            <img
              src={ppcImage}
              alt="seo"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-8 mt-16">
        <div className="relative w-full max-w-xl p-8 rounded-[40px] drop-shadow-[0_5px_0px_rgba(0,0,0,1)] bg-[#000] flex items-center border-1 border-black-500">
          <div className="flex flex-col space-y-4 flex-1">
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-navbtn-bg-color text-black font-br-medium text-[30px] mb-0">
              Social media
            </h3>
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-navbtn-bg-color text-black font-br-medium text-[30px] mt-0">
              Marketing
            </h3>
            <div className="flex items-center space-x-2 text-black font-medium cursor-pointer mt-14">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17l10-10m0 0V16m0-9H8"
                  />
                </svg>
              </div>
              <span className="text-[20px] text-white">Learn more</span>
            </div>
          </div>

          {/* Right: Image (Aligned to the Right) */}
          <div className="w-50 h-43 flex-shrink-0 ml-auto">
            <img
              src={mediaImage}
              alt="media"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="relative w-full max-w-xl p-8 rounded-[40px] drop-shadow-[0_5px_0px_rgba(0,0,0,1)] bg-[#F2F2F2] flex items-center border-1 border-black-500">
          <div className="flex flex-col space-y-4 flex-1">
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-button-color text-black font-br-medium text-[30px] mb-0">
              Email
            </h3>
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-button-color text-black font-br-medium text-[30px] mt-0">
              Marketing
            </h3>
            <div className="flex items-center space-x-2 text-black font-medium cursor-pointer mt-14">
              <div className="w-8 h-8 bg-black text-button-color flex items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17l10-10m0 0V16m0-9H8"
                  />
                </svg>
              </div>
              <span className="text-[20px]">Learn more</span>
            </div>
          </div>

          {/* Right: Image (Aligned to the Right) */}
          <div className="w-50 h-43 flex-shrink-0 ml-auto">
            <img
              src={emailImage}
              alt="email"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-8 mt-16">
        <div className="relative w-full max-w-xl p-8 rounded-[40px] drop-shadow-[0_5px_0px_rgba(0,0,0,1)] bg-button-color flex items-center border-1 border-black-500">
          <div className="flex flex-col space-y-4 flex-1">
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-navbtn-bg-color text-black font-br-medium text-[30px] mb-0">
              Content
            </h3>
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-navbtn-bg-color text-black font-br-medium text-[30px] mt-0">
              Creator
            </h3>
            <div className="flex items-center space-x-2 text-black font-medium cursor-pointer mt-14">
              <div className="w-8 h-8 bg-black text-button-color flex items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17l10-10m0 0V16m0-9H8"
                  />
                </svg>
              </div>
              <span className="text-[20px]">Learn more</span>
            </div>
          </div>

          {/* Right: Image (Aligned to the Right) */}
          <div className="w-50 h-43 flex-shrink-0 ml-auto">
            <img
              src={contentImage}
              alt="media"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="relative w-full max-w-xl p-8 rounded-[40px] drop-shadow-[0_5px_0px_rgba(0,0,0,1)] bg-[#000] flex items-center border-1 border-black-500">
          <div className="flex flex-col space-y-4 flex-1">
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-button-color text-black font-br-medium text-[30px] mb-0">
              Analytics and
            </h3>
            <h3 className="w-fit px-1 py-0.5 rounded-xl bg-button-color text-black font-br-medium text-[30px] mt-0">
              Tracking
            </h3>
            <div className="flex items-center space-x-2 text-black font-medium cursor-pointer mt-14">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17l10-10m0 0V16m0-9H8"
                  />
                </svg>
              </div>
              <span className="text-[20px] text-white">Learn more</span>
            </div>
          </div>

          {/* Right: Image (Aligned to the Right) */}
          <div className="w-50 h-43 flex-shrink-0 ml-auto">
            <img
              src={trackingImage}
              alt="email"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>


      
    </div>
  );
};

export default Services;
