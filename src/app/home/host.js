import React from "react";
import Image from "next/image";

const DrakeHostingSteps = () => {
  const steps = [
    {
      number: 1,
      title: "Get Drake Tax Software License",
      description:
        "Get in touch with Drake Tax Software Sales to get the genuine license of the application.",
      gradient: "",
      icon: (
        <Image
          src="/images/dc1.png"
          alt="Drake Tax Software License"
          width={150}
          height={150}
          className="w-full h-full object-cover rounded-full"
        />
      ),
    },
    {
      number: 2,
      title: "Find a  Drake  Hosting Provider",
      description:
        "Evaluate major hosting providers and select the one that offer efficient and affordable hosting solutions.",
      gradient: "",
      icon: (
        <Image
          src="/images/dc2.png"
          alt="Find Hosting Provider"
          width={150}
          height={150}
          className="w-full h-full object-cover rounded-full"
        />
      ),
    },
    {
      number: 3,
      title: "The Hosting Process",
      description:
        "Get your tax application hosted on high-performance and secure servers for maximum productivity.",
      gradient: "",
      icon: (
        <Image
          src="/images/dc3.png"
          alt="Hosting Process"
          width={150}
          height={150}
          className="w-full h-full object-cover rounded-full"
        />
      ),
    },
    {
      number: 4,
      title: "A Demo to Go",
      description:
        "Go for a quick demo to get a thorough understanding of the hosted platform and its features.",
      gradient: "",
      icon: (
        <Image
          src="/images/dc4.png"
          alt="Demo"
          width={150}
          height={150}
          className="w-full h-full object-cover rounded-full"
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
            How to Host Drake on the Cloud?
          </h1>
          <p className="text-lg sm:text-xl text-gray-600">
            Getting Started with Hosted Tax Practice
          </p>
        </div>

        <div className="relative mb-20">
          {/* Dotted line connecting circles - Desktop */}
          <div
            className="hidden lg:block absolute top-[110px] left-0 right-0 h-0.5 border-t-2 border-dotted border-blue-300 z-0"
            style={{ left: "12%", right: "12%" }}
          ></div>

          {/* Dotted line connecting circles - Tablet (2 columns) */}
          <div
            className="hidden md:block lg:hidden absolute top-[110px] left-0 right-0 h-0.5 border-t-2 border-dotted border-blue-300 z-0"
            style={{ left: "25%", width: "50%" }}
          ></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 lg:gap-4 mb-12">
            {steps.map((step, index) => (
              <React.Fragment key={step.number}>
                <div className="relative flex flex-col items-center z-10">
                  {/* Step Number */}
                  <div className="text-center w-full mb-4 md:mb-6">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800">
                      Step {step.number}
                    </h3>
                  </div>

                  {/* Circle with Icon */}
                  <div className="relative w-[120px] h-[120px] sm:w-[140px] sm:h-[140px] md:w-[150px] md:h-[150px] rounded-full overflow-hidden mb-6 md:mb-8 shadow-xl ring-4 ring-white transition-transform hover:scale-110 duration-300 z-10">
                    {step.icon}
                  </div>

                  {/* Title and Description */}
                  <div className="text-center max-w-xs px-2">
                    <h4 className="text-md font-bold text-gray-900 mb-2 md:mb-3 min-h-[48px] md:min-h-[56px] flex items-center justify-center">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow between steps - Desktop (4 columns) */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden lg:flex items-center justify-center absolute z-20"
                    style={{
                      left: `${(index + 1) * 25 - 3}%`,
                      top: "110px",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}

                {/* Arrow between steps - Tablet (2 columns) - Only show between first two steps */}
                {index === 0 && (
                  <div
                    className="hidden md:flex lg:hidden items-center justify-center absolute z-20"
                    style={{
                      left: "50%",
                      top: "110px",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}

                {/* Vertical connector for mobile - Down arrow */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <svg
                      className="w-6 h-6 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                        clipRule="evenodd"
                        transform="rotate(180 10 10)"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="text-center mt-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-blue-900 mb-8">
              Embrace the Future of Tax Operations with Confidence
            </h2>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold
                           px-10 py-4 rounded-full text-lg shadow-lg 
                           transition-all duration-300 hover:shadow-xl
                           flex items-center gap-3 mx-auto group"
            >
              Request A Free Quote
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DrakeHostingSteps;
