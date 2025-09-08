import video1 from '../assets/videos/video1.mp4'
import video2 from '../assets/videos/video2.mp4'

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20 ">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
            Data-driven business strategy <span className="bg-gradient-to-r from-orange-500 to-orange-800 bg-clip-text text-transparent font-bold">AI-Powered</span>
        </h1>
        <p className="text-center text-lg mt-6 max-w-4xl text-neutral-600">
            Digital tools, expert guidance, and data-driven solutions to scale your business.
        </p>
        <div className="flex justify-center my-10">
            <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-800 hover:bg-orange-900 py-3 px-6 rounded-md mr-6">Get Started</a>
            <a href="#" className="py-3 px-6 bg-transparent rounded-md hover:bg-zinc-700">Get In Touch</a>
        </div>
        <div className="flex mt-10 justify-center">
            <video 
                src={video1} 
                autoPlay 
                loop 
                muted 
                className="rounded-lg w-1/2 border border-orange-700 shadow-sm shadow-orange-400 mx-2 my-4"
            />
            <video 
                src={video2} 
                autoPlay 
                loop 
                muted 
                className="rounded-lg w-1/2 border border-orange-700 shadow-sm shadow-orange-400 mx-2 my-4"
            />
        </div>
    </div>
  )
}

export default HeroSection
