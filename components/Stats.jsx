export default function Stats() {
  const stats = [
    {
      number: "10K+",
      line1: "Professionals Trained For Exceptional",
      line2: "Career Success",
    },
    {
      number: "200+",
      line1: "Sessions Delivered With Unmatched",
      line2: "Learning Excellence",
    },
    {
      number: "5K+",
      line1: "Active Learners Engaged In Dynamic",
      line2: "Courses",
    },
  ];

  return (
    <section id="stats" className="tools w-full overflow-hidden flex flex-col items-center mt-8 sm:mt-28 px-4 capitalize">
      <div className="text-center mb-6 mx-2">
        <h2 className="text-2xl mx-1 sm:text-4xl font-bold text-gray-900 leading-tight">
          Our <span className="text-universal">Track Record</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
          The Numbers Behind <span className="text-universal">Our Success</span>
        </p>
      </div>

      <div className="w-full flex justify-center p-4 text-center">
        <div className="hidden sm:flex justify-start p-4 gap-10 rounded-xl">
          {stats.map((stat, index) => (
            <div
              key={stat.number}
              className={`flex flex-col justify-start gap-4 items-center ${index < 2 ? "border-r-2" : "border-r-0"} pr-4`}
            >
              <div className="text-2xl text-universal font-semibold w-24 h-15 bg-blue-100 p-2 rounded-full">
                <h2>{stat.number}</h2>
              </div>
              <div>
                <p className="max-w-[300px]">{`${stat.line1.toLowerCase()} ${stat.line2.toLowerCase()}`}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="sm:hidden grid grid-cols-1 p-4 gap-10 rounded-xl">
          {stats.map((stat, index) => (
            <div
              key={`${stat.number}-mobile`}
              className={`flex justify-start items-center text-left gap-4 ${index < 2 ? "border-b-2 pb-4" : "border-b-0"}`}
            >
              <div className="flex justify-center items-center text-universal text-center font-semibold w-full max-w-[70px] bg-blue-100 p-2 rounded-full">
                <h2 className="text-md md:text-2xl">{stat.number}</h2>
              </div>
              <div>
                <p className="text-md md:text-2xl">{`${stat.line1.toLowerCase()} ${stat.line2.toLowerCase()}`}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
