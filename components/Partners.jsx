export default function Partners() {
  const partners = [
    {
      name: "Reliance",
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png",
      className: "h-20",
    },
    {
      name: "HCL",
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png",
      className: "h-10",
    },
    {
      name: "IBM",
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png",
      className: "h-14",
    },
    {
      name: "CRIF",
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png",
      className: "h-16",
    },
    {
      name: "ADP",
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg",
      className: "h-14",
    },
    {
      name: "Bayer",
      logo: "https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg",
      className: "h-28",
    },
  ];

  return (
    <section id="clients" className="mt-8 sm:mt-28 xl:px-12 px-4 text-center">
      <div className="w-full">
        <div className="text-center mx-2">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Our Proven <span className="text-universal">Partnerships</span>
          </h2>
          <p className="mt-2 text-lg text-[#334155] sm:text-2xl">
            Successful Collaborations With the <span className="text-universal">Industry's Best</span>
          </p>
        </div>

        <div className="w-full flex justify-center items-center mt-2">
          <ul className="hidden sm:grid grid-cols-3 md:grid-cols-6 xl:grid-cols-6 gap-6 md:gap-8 xl:gap-12">
            {partners.map((partner) => (
              <li key={partner.name} className="flex justify-center items-center sm:p-4">
                <img src={partner.logo} alt="client" className="object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24" />
              </li>
            ))}
          </ul>

          <div className="sm:hidden overflow-hidden relative w-full">
            <div className="flex mt-4 whitespace-nowrap overflow-x-auto no-scrollbar">
              {partners.map((partner) => (
                <div key={`${partner.name}-mobile`} className="flex justify-center items-center px-8">
                  <img src={partner.logo} alt="client" className="w-14 h-14 object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
