export default function CourseSegmentation() {
  const categories = [
    {
      title: "Program Specific",
      description: "Certificate, Executive, Post Graduate Certificate",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/project-management-v2.webp",
    },
    {
      title: "Industry Specific",
      description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/digital-transformation-v2.webp",
    },
    {
      title: "Topic Specific",
      description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/data-science-v2.webp",
    },
    {
      title: "Level Specific",
      description: "Senior Leadership, Mid-Career Professionals, Freshers",
      image:
        "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/senior-management-v2.webp",
    },
  ];

  return (
    <section className="mt-12 sm:mt-28 md:mx-16 mb-10 bg-white text-center">
      <div className="text-center mb-10 mx-2">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
          Tailored <span className="text-universal">Course Segmentation</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
          Explore <span className="text-universal">Custom-fit Courses</span> Designed to Address Every Professional Focus
        </p>
      </div>

      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
        {categories.map((category) => (
          <div key={category.title} className="bg-white rounded-lg shadow-lg border border-gray-300">
            <img src={category.image} alt={category.title} className="w-full h-40 object-cover rounded-t-lg mb-4" />
            <h4 className="text-2xl font-semibold text-universal px-6">{category.title}</h4>
            <p className="text-gray-600 hidden sm:block mt-2 text-sm px-6 pb-6">{category.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
