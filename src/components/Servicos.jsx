const servicos = [
  {
    numero: "01",
    nome: "Landing Page",
    texto: "Uma página focada em uma oferta só, feita pra anúncio e pra captar cliente no zap sem distrair a pessoa.",
    para: "Barbearia, clínica, advogado, prestador de serviço",
  },
  {
    numero: "02",
    nome: "Site Institucional",
    texto: "A empresa toda apresentada do jeito certo: quem você é, o que faz, prova de confiança e contato fácil de achar.",
    para: "Empresa que precisa ser encontrada no Google",
  },
  {
    numero: "03",
    nome: "Loja Virtual",
    texto: "Catálogo, carrinho e pagamento via Pix ou cartão, com painel pra você cadastrar produto e acompanhar pedido.",
    para: "Loja que quer vender além do Instagram",
  },
  {
    numero: "04",
    nome: "Site com Painel",
    texto: "Você mesmo edita texto, foto e serviço numa área com login protegido, sem depender de programador pra cada troca.",
    para: "Quem atualiza o site toda semana",
  },
  {
    numero: "05",
    nome: "Sistema Web",
    texto: "Dashboard, cadastro, busca, relatório e banco de dados. Quando planilha e zap já não dão conta da operação.",
    para: "Imobiliária, clínica, controle de clientes e pedidos",
  },
  {
    numero: "06",
    nome: "Manutenção e evolução",
    texto: "Depois que o site entra no ar, eu cuido de ajuste, página nova e função nova. Seu site cresce junto com o negócio.",
    para: "Quem já tem site comigo e quer continuar evoluindo",
  },
];

const Servicos = () => {
  return (
    <section id="servicos" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            O que eu posso construir{" "}
            <span className="text-violet-400">pra você</span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Começa simples e evolui quando o negócio pedir. Tudo programado
            do zero em React, com backend e banco de dados quando precisa.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicos.map((servico) => (
            <article
              key={servico.nome}
              className="group bg-slate-900 border border-white/10 rounded-3xl p-7 hover:border-violet-500/50 hover:-translate-y-1 transition duration-300 flex flex-col"
            >
              <span className="text-sm font-extrabold text-orange-400">
                {servico.numero}
              </span>

              <h3 className="mt-4 text-2xl font-extrabold">{servico.nome}</h3>

              <p className="mt-3 text-slate-400 leading-relaxed flex-1">
                {servico.texto}
              </p>

              <p className="mt-6 border-t border-white/10 pt-5 text-sm text-slate-500">
                <span className="text-slate-300 font-bold">Pra quem é:</span>{" "}
                {servico.para}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-violet-600/10 border border-violet-500/40 rounded-3xl p-8">
          <div>
            <h3 className="text-2xl font-extrabold">
              Não sabe qual você precisa?
            </h3>
            <p className="mt-2 text-slate-400 leading-relaxed">
              Me conta o que você vende que eu te digo o caminho mais barato
              pra começar, sem te empurrar o plano maior.
            </p>
          </div>

          <a
            href={`https://wa.me/5585994062045?text=${encodeURIComponent(
              "Olá! Não sei qual tipo de site eu preciso, pode me ajudar?"
            )}`}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 text-center bg-orange-500 hover:bg-orange-400 transition font-bold px-8 py-4 rounded-full"
          >
            Me ajuda a escolher
          </a>
        </div>
      </div>
    </section>
  );
};

export default Servicos;