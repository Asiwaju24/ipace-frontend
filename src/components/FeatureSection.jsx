import {features} from '../constants'
import { useEffect, useState } from "react";
const FeatureSection = () => {

    const [services, setServiceItems] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/services/") 
      .then(res => res.json())
      .then(data => setServiceItems(data));
  }, []);
  return (
    <div className="relative mt-20 border-b border-neutral-800 min-h-[800px]">
        <div className="text-center">
            <span className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">Services</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl mt-6 font-semibold">Everything you need to create stunning images</h2>
            <p className="text-lg text-neutral-500 mt-6 max-w-3xl mx-auto">
                Our AI-powered image generation platform offers a range of features designed to help you create high-quality visuals quickly and easily.
            </p>
        </div>
        <div className="flex flex-wrap mt-10 lg:mt-20">
            {services.map((service, index) => (
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3">
                <div className="flex flex-col p-4">
                    <div className="flex mx-6 h-10 w-10 p-2 bg-neutral-900 text-orange-700
                                    justify-center items-center rounded-full">
                    {service.image && <img src={service.image} alt={service.title} className="h-6 w-6" />}
                    </div>
                    <h5 className="mt-3 text-xl font-semibold">{service.title}</h5>
                    <p className="text-md mt-2 text-neutral-500">{service.description}</p>
                </div>
                </div>
            ))}
        </div>

    </div>
  )
}

export default FeatureSection
