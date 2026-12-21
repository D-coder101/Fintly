import { IoArrowBackOutline } from "react-icons/io5";
import { testimonies } from "../../placeholder-data";
import Button from "./Button";
import TestimonialCard from "./TestimonialCard";

function Testimonials() {
  return (
    <section className="py-20 space-y-6" id="testimonies">
      <div className="px-6 md:px-10 lg:px-20 flex gap-10 flex-col md:flex-row justify-between">
        <div className="space-y-3 text-center md:text-left">
          <p className="text-black te font-semibold text-2xl md:text-4xl">
            Don’t just take our word for it
          </p>
          <p className="text-base md:text-lg">
            Hear from some of our amazing customers who are automating their
            finances.
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <Button size="lg">Get started</Button>
        </div>
      </div>

      {/* carousel */}
      <div className="space-y-6">
        {/*slider */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 px-10 md:px-20 gap-10">
          {testimonies.map(({ company, description, job, name, imgSrc }, i) => (
            <TestimonialCard
              key={i}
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

/*

<div className="overflow-hidden">
        <div
        className="flex gap-4 duration-200"
          style={{
            transform: `translateX(calc(${(
              (currentIndex * 100) /
              reviewPerView
            ).toFixed(1)}% + ${padding}rem)`,
          }}
        >
          {testimonials.map((testimonial) => (
            <Testimonial testimonial={testimonial} key={testimonial.id} />
          ))}
        </div>
        </div>
        <div className="flex justify-center gap-10">
        <button
        onClick={handlePrev}
        className="hover:border-zinc-300 group hover:bg-zinc-100 p-2 border rounded-full width-10 duration-200 aspect-square"
        >
        <svg
        height={20}
        width={20}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
        id="SVGRepo_tracerCarrier"
        strokeLinecap="round"
        strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
        {" "}
        <path
        fillRule="evenodd"
                clipRule="evenodd"
                d="M15.2071 6.29289C15.5976 6.68342 15.5976 7.31658 15.2071 7.70711L10.9142 12L15.2071 16.2929C15.5976 16.6834 15.5976 17.3166 15.2071 17.7071C14.8166 18.0976 14.1834 18.0976 13.7929 17.7071L8.79289 12.7071C8.40237 12.3166 8.40237 11.6834 8.79289 11.2929L13.7929 6.29289C14.1834 5.90237 14.8166 5.90237 15.2071 6.29289Z"
                fill="#000000"
                className="fill-zinc-600 group-hover:fill-zinc-800 duration-200"
              ></path>{" "}
              </g>
              </svg>
              </button>
              <button
              onClick={handleNext}
              className="hover:border-zinc-300 group hover:bg-zinc-100 p-2 border rounded-full width-10 duration-200 aspect-square"
              >
              <svg
              height={20}
              width={20}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              >
              <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
              <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
              ></g>
              <g id="SVGRepo_iconCarrier">
              {" "}
              <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M8.79289 6.29289C9.18342 5.90237 9.81658 5.90237 10.2071 6.29289L15.2071 11.2929C15.5976 11.6834 15.5976 12.3166 15.2071 12.7071L10.2071 17.7071C9.81658 18.0976 9.18342 18.0976 8.79289 17.7071C8.40237 17.3166 8.40237 16.6834 8.79289 16.2929L13.0858 12L8.79289 7.70711C8.40237 7.31658 8.40237 6.68342 8.79289 6.29289Z"
                fill="#000000"
                className="fill-zinc-600 group-hover:fill-zinc-800 duration-200"
              ></path>{" "}
            </g>
          </svg>
        </button>
        </div>
        */
