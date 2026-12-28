const template = [
  "Igual a milhares de outros sites",
  "Cheio de plugin que você nem usa",
  "Lento, pesado e difícil de mexer",
  "Plugin desatualizado vira brecha de segurança",
  "Quando quer uma função diferente, não dá",
];

const personalizado = [
  "Desenhado só pro seu negócio e pra sua marca",
  "Só o código necessário, nada sobrando",
  "Rápido igual aplicativo, feito em React",
  "Mais seguro, sem dezenas de plugins de terceiros",
  "Evolui com você: catálogo, painel, sistema, loja",
];

const Beneficios = () => {
  return (
    <section id="beneficios" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Feito pra vender.
            <br />
            <span className="text-violet-400">Não só pra existir.</span>
          </h2>

          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Mais rápido, mais seguro e desenhado pro seu cliente te chamar.
            
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-slate-900/60 border border-white/10 rounded-3xl p-8">
            <p className="text-sm font-bold tracking-widest uppercase text-slate-500">
              Site de template
            </p>
            <h3 className="mt-3 text-2xl font-extrabold text-slate-300">
              Igual ao do concorrente
            </h3>

            <ul className="mt-8 space-y-4">
              {template.map((item) => (
                <li key={item} className="flex gap-3 text-slate-400 leading-relaxed">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="relative bg-violet-600/10 border-2 border-violet-500/60 rounded-3xl p-8 shadow-2xl shadow-violet-950/50">
            <span className="absolute -top-3 right-8 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              O QUE EU FAÇO
            </span>

            <p className="text-sm font-bold tracking-widest uppercase text-violet-300">
              Feito à mão em React
            </p>
            <h3 className="mt-3 text-2xl font-extrabold">
              Pensado pro seu negócio
            </h3>

            <ul className="mt-8 space-y-4">
              {personalizado.map((item) => (
                <li key={item} className="flex gap-3 text-slate-200 leading-relaxed">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={`https://wa.me/5585994062045?text=${encodeURIComponent(
                "Olá! Quero um site personalizado pro meu negócio, sem template"
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-block bg-orange-500 hover:bg-orange-400 transition font-bold px-7 py-3 rounded-full"
            >
              Quero o meu personalizado
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Beneficios;