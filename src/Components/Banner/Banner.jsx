import './Banner.css'
import heroImg from '../../assets/hero.jpg'
import shark from '../../assets/shark.png'
function Banner() {
    return (
        <section id="banner" className='h-[30vw] text-center p-5 flex justify-center items-center relative'>
            <h2 className='bg-gradient-to-r from-pink-200/95 via-pink-300/95 to-pink-200/95 backdrop-blur-sm border-3 border-pink-400 rounded-lg px-6 py-3 h-[fit-content] text-[clamp(1.5rem,calc(2vw),2.25rem)] text-[clamp(1.5rem,calc(2vw),2.25rem)] uppercase font-bold flex items-center gap-3 shadow-[0_0_30px_rgba(255,107,157,0.5)] text-gray-800'>
              <span className="text-3xl">🎁</span>
              Discover Perfect Gifts
              <span className="text-3xl">🎁</span>
            </h2>
            <img className='absolute z-[-1] w-[90%] top-[-10%] object-cover' src={heroImg} alt="" />
        </section>
    )
}

export default Banner