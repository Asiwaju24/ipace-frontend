import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div className="mt-20 tracking-wide mb-10">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 font-bold">
        What People Are Saying
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="w-full sm:w-1/2 lg:w-1/3 px-4 py-6 shadow-xl rounded-lg bg-white dark:bg-gray-800 transition-colors"
          >
            {/* Testimonial Text */}
            <div className="p-6 border border-neutral-300 dark:border-neutral-700 rounded-md">
              <p className="mb-6 text-gray-700 dark:text-gray-200 italic">
                "{testimonial.text}"
              </p>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-5 mt-6">
              <img
                src={testimonial.image}
                alt={testimonial.user}
                className="h-12 w-12 rounded-full border border-neutral-300 dark:border-neutral-600"
              />
              <div>
                <h5 className="font-semibold">{testimonial.user}</h5>
                <p className="text-sm font-normal italic text-neutral-500 dark:text-neutral-400">
                  {testimonial.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
