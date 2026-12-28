const planos = [
  {
    nome: "Landing Page",
    precoAntigo: "R$ 1.500,00",
    preco: "R$ 959,90",
    promocao: true,
    descricao: "Pra quem quer vender 1 serviço ou captar cliente rápido",
    itens: [
      "1 página em React, até 5 seções",
      "Design personalizado e responsivo",
      "Botão WhatsApp + formulário",
      "SEO básico",
      "Entrega: 3 a 7 dias",
    ],
    ideal: "Ideal pra: barbearia, clínica, advogado, prestador de serviço, lançamento",
    destaque: false,
  },
  {
    nome: "Site Institucional",
    preco: "R$ 2.500",
    descricao: "Pra quem quer apresentar a empresa toda",
    itens: [
      "Até 6 páginas: Início, Sobre, Serviços, Depoimentos e Contato",
      "Design personalizado em React",
      "WhatsApp + formulário + mapa + Instagram",
      "SEO + Google Meu Negócio",
      "Até 2 revisões",
      "Entrega: 7 a 14 dias",
    ],
    ideal: "Pra empresa que precisa passar confiança e ser encontrada no Google",
    destaque: true,
  },
  {
    nome: "Site + Painel",
    preco: "R$ 4.900",
    descricao: "Pra quem precisa gerenciar alguma coisa, não só mostrar",
    itens: [
      "Tudo do Site Institucional",
      "Painel administrativo: editar textos, fotos e serviços",
      "Login + cadastro",
      "Painel de agendamentos, clientes, imóveis ou produtos",
      "Entrega: 14 a 21 dias",
    ],
    ideal: "Pra quem quer atualizar o site sozinho, sem depender de programador",
    destaque: false,
  },
  {
    nome: "Loja Virtual",
    preco: "A partir de R$ 5.900",
    descricao: "Pra vender produto direto pelo site",
    itens: [
      "Catálogo + carrinho",
      "Pagamento via Pix / cartão",
      "Painel de produtos e pedidos",
      "Entrega: 20 a 30 dias",
    ],
    ideal: "Pra loja que quer sair só do Instagram e vender de verdade",
    destaque: false,
  },
  {
    nome: "Sistema Web Completo",
    preco: "A partir de R$ 7.500",
    descricao: "Web app sob medida, orçamento feito por escopo",
    itens: [
      "Dashboard completo, CRUD e relatórios",
      "Frontend React + Backend + Banco de dados",
      "Integração com pagamento, WhatsApp e API externa",
      "Orçamento feito por escopo",
    ],
    ideal: "Pra operação que já não cabe em planilha",
    destaque: false,
  },
];

const adicionais = [
  { nome: "Página extra", preco: "R$ 300" },
  { nome: "Logo simples", preco: "R$ 490" },
  { nome: "Manutenção mensal", preco: "R$ 199/mês" },
  { nome: "Hospedagem + domínio", preco: "R$ 59/mês ou R$ 590/ano" },
];

const Planos = () => {
  return (
    <section id="planos" className="relative py-28 px-5 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Quanto custa ter um site{" "}
            <span className="text-violet-400">só seu?</span>
          </h2>
          <p className="mt-4 text-slate-400 text-lg leading-relaxed">
            Todos feitos 100% do zero, em React. Sem modelo pronto,
            sem layout igual ao do concorrente.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {planos.map((plano) => (
            <article
              key={plano.nome}
              className={
                plano.destaque
                  ? "relative bg-violet-600/10 border-2 border-violet-500 rounded-3xl p-7 flex flex-col shadow-2xl shadow-violet-950/50"
                  : "relative bg-slate-900 border border-white/10 rounded-3xl p-7 flex flex-col hover:border-white/30 hover:-translate-y-1 transition duration-300"
              }
            >
              {plano.destaque && (
                <span className="absolute -top-3 left-7 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MAIS PEDIDO
                </span>
              )}

              {plano.promocao && (
                <span className="absolute -top-3 left-7 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  PROMOÇÃO -36%
                </span>
              )}

              <h3 className="text-xl font-extrabold">{plano.nome}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {plano.descricao}
              </p>

              {plano.precoAntigo && (
                <p className="mt-5 text-slate-500 line-through">
                  De {plano.precoAntigo} por
                </p>
              )}

              <p className="mt-1 text-3xl font-extrabold text-orange-400">
                {plano.preco}
              </p>

              {plano.promocao && (
                <p className="mt-1 text-sm text-slate-400">
                  50% pra iniciar:{" "}
                  <strong className="text-white">R$ 479,95</strong> no Pix
                  ou no cartão
                </p>
              )}

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 flex-1">
                {plano.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs text-slate-500 leading-relaxed">
                {plano.ideal}
              </p>

              <a
                href={`https://wa.me/5585994062045?text=${encodeURIComponent(
                  `Olá! Quero um orçamento do plano ${plano.nome} (${plano.preco})`
                )}`}
                target="_blank"
                rel="noreferrer"
                className={
                  plano.destaque || plano.promocao
                    ? "mt-5 text-center bg-orange-500 hover:bg-orange-400 transition font-bold px-6 py-3 rounded-full"
                    : "mt-5 text-center border border-white/20 hover:bg-white/10 transition font-bold px-6 py-3 rounded-full"
                }
              >
                Pedir esse plano
              </a>
            </article>
          ))}

          <article className="bg-slate-900/60 border border-dashed border-white/20 rounded-3xl p-7 flex flex-col">
            <h3 className="text-xl font-extrabold">Adicionais</h3>
            <p className="mt-2 text-sm text-slate-400">
              Pra completar qualquer plano
            </p>

            <ul className="mt-6 space-y-4 flex-1">
              {adicionais.map((item) => (
                <li
                  key={item.nome}
                  className="flex items-center justify-between gap-4 text-sm border-b border-white/5 pb-3"
                >
                  <span className="text-slate-300">{item.nome}</span>
                  <span className="font-bold text-orange-400 text-right">
                    {item.preco}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 bg-slate-950 border border-white/10 rounded-2xl p-4 text-sm text-slate-300 space-y-1 leading-relaxed">
              <p>
                <strong className="text-white">Pagamento:</strong> 50% pra
                iniciar + 50% na entrega
              </p>
              <p>
                <strong className="text-white">Pix ou cartão de crédito</strong>{" "}
                via InfinitePay, com opção de parcelar a entrada
              </p>
              <p className="text-xs text-slate-500">
                No cartão, taxas da operadora por conta do cliente. Te passo
                o valor exato antes de fechar.
              </p>
              <p>Sem entrada, não entra na fila</p>
              <p>Validade do orçamento: 7 dias</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Planos;