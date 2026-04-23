export default function StrategicSkills() {
  const skills = [
    {
      title: "Tech Professionals",
      description: "Enhance expertise, embrace tech, drive innovation.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 sm:w-14 sm:h-14 mb-2">
          <path d="m9 10 2 2 4-4" />
          <rect width="20" height="14" x="2" y="3" rx="2" />
          <path d="M12 17v4" />
          <path d="M8 21h8" />
        </svg>
      ),
    },
    {
      title: "Non-Tech Professionals",
      description: "Adapt digitally, collaborate in tech environments.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 sm:w-14 sm:h-14 mb-2">
          <path d="m14.5 12.5-5-5" />
          <path d="m9.5 12.5 5-5" />
          <rect width="20" height="14" x="2" y="3" rx="2" />
          <path d="M12 17v4" />
          <path d="M8 21h8" />
        </svg>
      ),
    },
    {
      title: "Emerging Professionals",
      description: "Develop powerful skills for rapid career growth.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 sm:w-14 sm:h-14 mb-2">
          <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
          <path d="M22 10v6" />
          <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
        </svg>
      ),
    },
    {
      title: "Senior Professionals",
      description: "Strengthen leadership, enhance strategic decisions.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 sm:w-14 sm:h-14 mb-2">
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </svg>
      ),
    },
  ];

  return (
    <section className="mt-12 sm:mt-28 xl:px-6 px-4 lg:mx-10 bg-universal sm:rounded-lg flex flex-col md:flex-row">
      <div className="md:w-1/2 pt-12 md:pl-6 text-white flex flex-col justify-between">
        <div>
          <h4 className="text-lg sm:text-xl font-medium">Who Should Join?</h4>
          <h1 className="text-2xl md:text-[40px] leading-9.75 capitalize mt-2 font-semibold">Strategic Skill Enhancement</h1>
        </div>
        <div className="w-75 justify-center hidden md:block">
          <img
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
            alt="Human Illustration"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 py-12 text-white gap-10">
        {skills.map((skill) => (
          <div key={skill.title} className="flex gap-4 sm:gap-2 flex-row sm:flex-col">
            {skill.icon}
            <div>
              <h2 className="text-[16px] sm:text-[22px] font-semibold">{skill.title}</h2>
              <p className="text-sm text-gray-200">{skill.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
