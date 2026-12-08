export default function Advantages() {
  return (
    <section
      id="avantaje"
      className="py-24 bg-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-black text-center mb-12">
          De ce să ne alegi?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="font-bold mb-2">
              Comparăm ofertele
            </h3>

            <p>
              Găsim cea mai bună variantă pentru tine.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="font-bold mb-2">
              Consultanță Gratuită
            </h3>

            <p>
              Primești răspunsuri rapide și profesioniste.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow">
            <h3 className="font-bold mb-2">
              Emitere Online
            </h3>

            <p>
              Primești polița direct pe email.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}