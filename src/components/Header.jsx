import { useState } from "react";
import logoImage from "../assets/1QTR_wholechurch_logo.png";
import Modal from "./Modal";

const headingFontSize = "text-2xl md:text-3xl lg:text-4xl xl:text-5xl";
const headingPadding = "py-8 md:py-12 lg:py-16"; // reduced mobile padding
const logoSize = "w-32 h-32 md:w-62 md:h-62 lg:w-82 lg:h-82 xl:w-96 xl:h-96";
const logoImgSize = "w-32 h-32 md:w-44 md:h-44 lg:w-52 lg:h-52 xl:w-64 xl:h-64";
const orangePadding = "py-1"; //  top/bottom

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="relative w-full bg-gray-100">
        <div className="relative w-full">
          {/* Logo - responsive positioning */}
          <div
            className={`absolute top-0 z-20 flex items-center ${logoSize} md:block hidden`}
            style={{
              height: "100%",
              left: "max(1.5rem, calc(50% - 32rem))", // Aligns with max-w-4xl left edge + px-6 padding
            }}
          >
            <div
              className={`overflow-hidden rounded-full flex items-center justify-center ${logoSize}`}
            >
              <img
                src={logoImage}
                alt="The Whole Church Logo"
                className={`${logoImgSize}`}
              />
            </div>
          </div>

          {/* Mobile Logo */}
          <div className="md:hidden flex justify-center pt-4 pb-2 bg-blue-900/90">
            <div
              className={`overflow-hidden rounded-full flex items-center justify-center ${logoSize}`}
            >
              <img
                src={logoImage}
                alt="The Whole Church Logo"
                className={`${logoImgSize}`}
              />
            </div>
          </div>

          {/* Blue Header */}
          <div
            className={`w-full bg-blue-900/90 flex flex-col justify-center ${headingPadding}`}
          >
            <div className="max-w-4xl mx-auto flex items-center md:justify-start justify-center w-full md:pl-65 md:pr-6 px-4">
              <h1
                className={`text-white font-bold font-display leading-tight md:text-left text-center ${headingFontSize}`}
                style={{ lineHeight: 1.1 }}
              >
                Find Your Place in the <br />
                Story of God's People
              </h1>
            </div>
          </div>

          {/* Orange Banner */}
          <div
            className={`w-full font-medium bg-amber-600/80 flex items-center ${orangePadding}`}
            style={{ position: "relative", zIndex: 10 }}
          >
            <div className="max-w-4xl mx-auto flex items-center justify-between w-full md:pl-32 md:pr-6 px-4">
              {/* Centered text */}
              <div className="flex-1 md:text-center text-center">
                <span className="text-white text-base md:text-2xl lg:text-3xl xl:text-4xl select-none">
                  CLICK HERE TO ORDER
                  <br />
                  YOUR FREE GUIDE
                </span>
              </div>

              {/* Right-aligned click here button */}
              <div
                className="bg-blue-900/90 rounded-full p-2 flex items-center justify-center cursor-pointer hover:bg-blue-800/90 transition-colors flex-shrink-0"
                onClick={() => setIsModalOpen(true)}
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Modal used in place of Routing to a new page */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-2xl font-bold mb-4">Order Your Free Guide</h2>
        <p>This is where the order form or information would go.</p>
      </Modal>
    </>
  );
};
export default Header;
