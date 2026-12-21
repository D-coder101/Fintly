import { IoArrowBackOutline } from "react-icons/io5";
import { testimonies } from "../../placeholder-data";
import Button from "./Button";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <section className="py-20 space-y-6" id="testimonies">
      <div className="px-6 md:px-10 lg:px-20 flex justify-between">
        <div className="space-y-3">
          <p className="text-black font-semibold text-2xl md:text-4xl">
            Don’t just take our word for it
          </p>
          <p className="text-base md:text-lg">
            Hear from some of our amazing customers who are automating their
            finances.
          </p>
        </div>

        <Button size="lg">Get started</Button>
      </div>

      {/* carousel */}
      <div className="space-y-6">
        {/*slider */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-10 md:px-20 gap-10">
          {testimonies.map(({ company, description, job, name, imgSrc }) => (
            <TestimonialCard
              key={name}
              company={company}
              description={description}
              job={job}
              name={name}
              imgSrc={imgSrc}
            />
          ))}
        </ul>
        {/*slider-btns */}
        <div className="flex gap-x-5 px-6 md:px-10 lg:px-20">
          <button className="cursor-pointer hover:shadow-lg hover:bg-violet-600 hover:text-white transition-colors duration-200 focus:outline-none text-gray-500 rounded-full size-12 flex-center border border-gray-300 text-lg">
            <IoArrowBackOutline />
          </button>
          <button className="cursor-pointer hover:shadow-lg hover:bg-violet-600 hover:text-white transition-colors duration-200 focus:outline-none rotate-180 text-gray-500 rounded-full size-12 flex-center border border-gray-300 text-lg">
            <IoArrowBackOutline />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
