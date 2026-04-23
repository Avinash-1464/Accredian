export default function CTASection() {
  return (
    <div id="supportSection" className="cta flex justify-center w-full mt-16 sm:mt-24 xl:px-12 px-4">
      <div className="border border-universal w-full max-w-[85rem] py-8 md:py-16 md:px-12 px-6 bg-universal rounded-xl flex items-center md:justify-between md:flex-row flex-col gap-6">
        <div className="flex gap-8 md:flex-row flex-col md:items-start items-center">
          <div className="w-20 h-20 flex-shrink-0 bg-slate-200/35 rounded-xl p-1">
            <div className="w-full h-full bg-white rounded-xl p-2">
              <span className="w-full h-full text-universal text-4xl flex items-center justify-center">☎</span>
            </div>
          </div>
          <div className="md:text-start text-center">
            <h1 className="text-xl md:text-3xl font-semibold text-white">Want to Learn More About Our Training Solutions?</h1>
            <h4 className="text-base hidden sm:block md:text-lg mt-2 max-w-xl font-medium text-neutral-100">
              Get Expert Guidance for Your Team’s Success!
            </h4>
          </div>
        </div>

        <button className="w-full max-w-[200px] py-2 sm:px-4 sm:py-3 mt-4 rounded-lg text-blue-500 bg-white text-xl font-semibold flex items-center justify-center gap-1">
          Contact Us
          <span>➜</span>
        </button>
      </div>
    </div>
  );
}
