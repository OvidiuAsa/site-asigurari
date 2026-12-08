export default function Services() {
  const services = [
    "RCA",
    "CASCO",
    "Asigurări Locuință",
    "Asigurări de Viață",
    "Asigurări de Călătorie",
    "Asigurări Business",
  ];

  return (
    <section
      id="servicii"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-black text-center mb-12">
          Serviciile Noastre
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {services.map((service) => (
            <div
              key={service}
              className="
                p-8
                rounded-3xl
                border
                border-slate-200
                shadow-sm
              "
            >
              <h3 className="font-bold text-xl">
                {service}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}