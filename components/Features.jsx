// components/Features.jsx
const features = [
  { title: "Industry Experts", desc: "Learn from top professionals." },
  { title: "Flexible Learning", desc: "Learn anytime, anywhere." },
  { title: "Certification", desc: "Get recognized certificates." },
];

export default function Features() {
  return (
    <section className="py-16 px-6">
      <h2 className="text-2xl font-bold text-center mb-10">
        Why Choose Us
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="p-6 shadow rounded-lg">
            <h3 className="font-semibold text-lg">{f.title}</h3>
            <p className="text-gray-600 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}