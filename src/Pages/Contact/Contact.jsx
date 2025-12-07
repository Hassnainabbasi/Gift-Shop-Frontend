import FAQSection from "../../Components/According/FaqAcording";
import ContactForm from "../../Components/ContactForm/ContactForm";

function Contact() {
  return (
    <>
      {/* need help sec */}
      <div className="text-center m-2 mb-10 ">
        <h4 className="text-[48px] font-[500] leading-[3] text-center w-[281.484] m-auto">
          Need Help?
        </h4>
        <h4 className="p-5 text-[24px] font-[500]">Contact us Via Whatsapp!</h4>
        <p className="p-3 text-[18px]">
          During business hours please send us a message at <span className="text-pink-300">+923122022426</span>
        </p>
        <h4 className="p-5 text-[24px] font-[500]">Contact Us Via Call!</h4>
        <p className="p-3 text-[18px]">
          During business Hours please Call Us At <span className="text-pink-300">+923226350143</span>
        </p>
        <h4 className="p-5 text-[24px] font-[500]">Email Us!</h4>
        <p className="p-3 text-[18px]">
          During business hours please send us a message at <span className="text-pink-300">newaonepenaflex@gmail.com</span>
        </p>
        <h4 className="p-5 text-[24px] font-[500]">Visit Us!</h4>
        <p className="p-3 text-[18px]">
          <span className="text-pink-300">Near Waseem Hotel Block-159 Sector 5-E New Karachi</span>
        </p>
        <h4 className="p-5 text-[24px] font-[500]">Follow Us!</h4>
        <p className="p-3 text-[18px]">
          <a href="https://www.facebook.com/newaaonesign" target="_blank" rel="noopener noreferrer" className="text-pink-300 hover:text-pink-400">Facebook: newaaonesign</a>
        </p>
      </div>

      <div className="w-full flex flex-wrap justify-around">
        <div className="w-full md:w-[40%] h-fit m-5 p-5 rounded">
          <FAQSection />
        </div>
        <div className="w-full md:w-[50%] h-fit m-5">
          <ContactForm />
        </div>
      </div>
    </>
  );
}

export default Contact;
