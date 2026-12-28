import Header from "./components/Header";
import Hero from "./components/Hero";
import Beneficios from "./components/Beneficios";
import Servicos from "./components/Servicos";
import Projetos from "./components/Projetos";
import Processo from "./components/Processo";
import Planos from "./components/Planos";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main>
        <Hero />
        <Beneficios />
        <Servicos />
        <Projetos />
        <Processo />
        <Planos />
        <Faq />
      </main>
      <Footer />
    </div>
  );
};

export default App;