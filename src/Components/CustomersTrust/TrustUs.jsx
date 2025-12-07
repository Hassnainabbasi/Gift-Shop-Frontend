import React from "react";

function TrustUs() {
  return (
    <div className="w-[min(100%,calc(1320px-30px))] mx-auto flex flex-col p-6 md:p-10">
      <div className="w-full md:w-1/2 mb-8 md:mb-0 md:pr-8 text-center mx-auto">
        <p className="max-w-[520px] text-[14px] md:text-[15px] font-medium leading-7 text-center">
          Buyers trust us
        </p>
        <h1 className="text-[28px] sm:text-3xl md:text-4xl font-semibold pt-2 pb-2 text-center leading-snug">
          Our Strategy Is To Provide Our Customers With Quality Printing Services
        </h1>
        <p className="max-w-[740px] text-sm sm:text-base mb-4 text-center px-2">
          A One Sign specializes in all kinds of printing related work - Customized, Laser & Printed Gift Items.
          We ensure that each and every single product meets the highest quality standards. We provide you with the best printing services.
        </p>
        <p className="leading-7 text-center mb-4 px-2 text-sm sm:text-base">
          We at A One Sign make sure that you get professional printing services including Laser Cutting,
          Laser Marking, Mobile Skin Cutting, 3D Stamps, Panaflex, Shadi Cards, Visiting Cards, Bill Books,
          Shield Awards, Medals and much more. Quality work at affordable rates with timely deliveries.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-between gap-4">
        {/* Card 1 */}
        <div className="sm:w-[30%] flex flex-col items-center p-3 rounded">
          <i className="fa-solid fa-truck-fast text-pink-500 text-3xl mb-2"></i>
          <h3 className="font-semibold text-lg mb-1 text-center">Fast Delivery</h3>
          <p className="text-center text-sm text-gray-600">
            Experience lightning-fast delivery like never before. Get your
            orders delivered swiftly, right to your doorstep.
          </p>
        </div>

        {/* Card 2 */}
        <div className="sm:w-[30%] flex flex-col items-center p-3 rounded">
          <i className="fa-solid fa-award text-pink-500 text-3xl mb-2"></i>
          <h3 className="font-semibold text-lg mb-1 text-center">Best Quality</h3>
          <p className="text-center text-sm text-gray-600">
            Professional printing services with precision and attention to detail.
            From laser cutting to customized gift items, we ensure top-quality results.
          </p>
        </div>

        {/* Card 3 */}
        <div className="sm:w-[30%] flex flex-col items-center p-3 rounded">
          <i className="fa-solid fa-rotate-right text-pink-500 text-3xl mb-2"></i>
          <h3 className="font-semibold text-lg mb-1 text-center">Customized Services</h3>
          <p className="text-center text-sm text-gray-600">
            Wide range of customization options including laser cutting, marking, 3D stamps,
            panaflex, and printed gift items. We bring your ideas to life with precision.
          </p>
        </div>
      </div>
    </div>
  );
}

export default TrustUs;
