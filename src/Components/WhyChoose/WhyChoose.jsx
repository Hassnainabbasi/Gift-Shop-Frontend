
function WhyChoose() {
    return (
        <section id="why-choose" className="py-16 px-5 text-center bg-gradient-to-b from-[#fff5f5] via-[#ffeef7] to-[#fff5f5] text-gray-800">
            <h2 className="text-2xl font-bold mb-5 tracking-wide bg-gradient-to-r from-pink-400 via-pink-500 to-pink-400 bg-clip-text text-transparent">
              🎁 WHY CHOOSE A One Sign 🎁
            </h2>
            <p className="max-w-3xl text-md mx-auto text-gray-600 mb-12 leading-relaxed">
                We deal in all kinds of printing related work - Customized, Laser & Printed Gift Items.
                From Laser Cutting & Marking to Mobile Skin Cutting, 3D Stamps, Panaflex, Shadi Cards,
                Visiting Cards, Bill Books, Shield Awards, Medals and much more. Quality printing services
                with fast delivery and excellent customer support.
            </p>

            <div className="flex justify-around flex-wrap gap-10 justify-items-center">
                <div className="flex flex-col items-center bg-white p-6 rounded-4xl border-2 border-pink-200 shadow-lg hover:shadow-[0_0_30px_#ff6b9d66] hover:border-pink-400 transition-all duration-300 w-full md:w-80">
                    <i className="fa-solid fa-medal text-4xl text-pink-400 mb-4"></i>
                    <h3 className="text-xl font-medium mb-3">Quality Printing</h3>
                    <p className="text-gray-600 text-sm text-sm leading-relaxed">
                        Professional printing services with precision and attention to detail. From laser cutting
                        to customized gift items, we ensure top-quality results for all your printing needs.
                    </p>
                </div>
                <div className="flex flex-col items-center bg-white p-6 rounded-4xl border-2 border-pink-200 shadow-lg hover:shadow-[0_0_30px_#ff6b9d66] hover:border-pink-400 transition-all duration-300 w-full md:w-80">
                    <i className="fa-solid fa-truck-fast text-4xl text-pink-400 mb-4"></i>
                    <h3 className="text-xl font-medium mb-3">Fast Delivery</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Experience lightning-fast delivery like never before. Get your orders delivered swiftly,
                        right to your doorstep with live order tracking.
                    </p>
                </div>
                <div className="flex flex-col items-center bg-white p-6 rounded-4xl border-2 border-pink-200 shadow-lg hover:shadow-[0_0_30px_#ff6b9d66] hover:border-pink-400 transition-all duration-300 w-full md:w-80">
                    <i className="fa-solid fa-rotate-left text-4xl text-pink-400 mb-4"></i>
                    <h3 className="text-xl font-medium mb-3">Customized Services</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Wide range of customization options including laser cutting, marking, 3D stamps,
                        panaflex, and printed gift items. We bring your ideas to life with precision and creativity.
                    </p>
                </div>
            </div>
        </section>

    )
}

export default WhyChoose