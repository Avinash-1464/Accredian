// components/Hero.jsx
const heroImage =
  "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/corporate-big-hero-v4.webp";

const highlights = ["Tailored Solutions", "Industry Insights", "Expert Guidance"];

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-emerald-600"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="11" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="flex justify-center items-center my-4 mt-20 sm:mt-32 xl:px-12 sm:px-4 mb-10 md:mb-0">
      <div className="max-w-[85rem] w-full rounded-lg md:rounded-3xl bg-blue-50 flex flex-col-reverse sm:flex-row items-center justify-center sm:justify-between gap-4 sm:gap-4 md:gap-8 lg:gap-12 shadow-card overflow-visible">
        <div className="sm:w-1/2 w-full sm:ml-7 flex flex-col justify-between gap-4 sm:gap-4 md:gap-8 lg:gap-10 md:ps-2 lg:ps-8">
          <h1 className="text-center sm:text-left text-2xl sm:text-4xl lg:text-6xl font-bold max-w-full sm:max-w-[350px] lg:max-w-[700px] pt-2 capitalize px-8 sm:px-0">
            Next-Gen <span className="text-universal">Expertise</span> for Your <span className="text-universal">Enterprise</span>
          </h1>

          <p className="font-medium md:font-normal text-sm sm:text-lg lg:text-2xl text-[#334155] max-w-full p-2 sm:p-0 w-full sm:max-w-[350px] text-center sm:text-start">
            Cultivate high-performance teams through expert learning.
          </p>

          <ul className="grid grid-cols-2 mx-auto sm:flex sm:mx-0 sm:justify-start sm:flex-wrap gap-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 mb-2">
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex mb-6 sm:mb-0 justify-center sm:justify-start">
            <button className="w-[80%] sm:w-[170px] p-[7px] text-md font-normal text-white bg-universal rounded-lg shadow-md">
              <p className="text-sm md:text-xl">Enquire Now</p>
            </button>
          </div>
        </div>

        <div className="flex w-full sm:w-1/2 sm:justify-end sm:items-end justify-center">
          <img src={heroImage} alt="headerImage" className="sm:w-full sm:h-full h-[80%] w-[80%]" />
        </div>
      </div>
    </section>
  );
}