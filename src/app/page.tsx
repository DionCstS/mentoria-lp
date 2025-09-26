"use client";

import { useState } from "react";
import { CheckCircle, ShieldCheck, HelpCircle, ArrowRight, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: "A mentoria tem prazo?", a: "Não. O acompanhamento continua até você alcançar seu objetivo profissional." },
    { q: "Os encontros são individuais?", a: "São em grupos de até 5 pessoas + contato direto comigo pelo telefone." },
    { q: "Quais os horários?", a: "Segundas (9h30 e 11h00) e Quartas (17h00 e 18h30)." },
    { q: "O que vou receber?", a: "Ajuste profissional completo, clareza estratégica, agentes de IA e apoio constante." },
    { q: "E se eu faltar?", a: "Não perde nada. O acompanhamento é contínuo." },
    { q: "É para quem está desempregado?", a: "Não. É voltado para quem já trabalha, mas quer crescer ou mudar de carreira." },
    { q: "Qual o investimento?", a: "De R$ 3.000,00 por apenas R$ 498,00 à vista ou 12x de R$ 48,42." },
    { q: "Existe garantia?", a: "Sim, 7 dias de garantia incondicional." },
  ];

  const beneficios = [
    { title: "Encontros Semanais", desc: "Grupos de até 5 pessoas, online e dinâmicos." },
    { title: "Currículo Imbatível", desc: "Ajuste completo de CV, LinkedIn e entrevistas." },
    { title: "Agentes de IA", desc: "Ferramentas modernas para acelerar resultados." },
    { title: "Clareza Estratégica", desc: "Plano de ação personalizado para sua carreira." },
    { title: "Apoio Direto", desc: "Contato comigo sempre que precisar." },
    { title: "Sem Prazo", desc: "Acompanhamento até conquistar sua vaga." },
  ];

  const paraQuem = [
    { text: "Profissionais que não se sentem realizados – trabalham duro, mas se sentem frustrados sem propósito no que fazem." },
    { text: "Quem deseja crescer além da função atual – sente que poderia alcançar mais, mas não enxerga com clareza os próximos passos." },
    { text: "Pessoas que desejam fazer uma transição profissional – mas não sabem como estruturar esse movimento com segurança." },
    { text: "Quem sonha em equilibrar vida pessoal e carreira – deseja evoluir sem abrir mão de tempo com a família, bem-estar e qualidade de vida." },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Navbar / Top */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <div className="text-2xl font-bold text-indigo-700">MentoriaPV</div>
        <div>
          <Button 
            size="sm" 
            className="bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl px-5 py-2 flex items-center gap-2 transition-all shadow-sm hover:shadow-md"
          >
            Entrar
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-24 px-6 text-center">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-3xl mx-auto z-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Transforme Sua Carreira com Mentoria Profissional
          </h1>
          <p className="text-lg sm:text-xl mb-4">
            Acompanhamento ilimitado até você conquistar a vaga ou carreira que deseja.
          </p>
          <p className="bg-yellow-400 text-gray-900 inline-block px-4 py-1 rounded-full font-semibold text-sm mb-6">
            +200 profissionais já transformados 🚀
          </p>
          <Button 
            size="lg" 
            className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 px-8 py-4 rounded-xl shadow-lg flex items-center gap-2 mx-auto"
          >
            Quero minha vaga agora <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Para quem é */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Para quem é</h2>
        <div className="space-y-6">
          {paraQuem.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
              <Users className="w-6 h-6 text-indigo-600 shrink-0 mt-1" />
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Seção de benefícios */}
      <section className="pt-0 pb-20 px-6 max-w-5xl mx-auto">
  <h2 className="text-3xl font-bold text-center mb-12">O que você vai ter acesso</h2>
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {beneficios.map((item, i) => (
      <Card key={i} className="shadow-lg border-0 hover:shadow-xl transition-all">
        <CardContent className="p-6 text-center">
          <CheckCircle className="w-8 h-8 text-indigo-600 mx-auto mb-3" />
          <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
          <p className="text-gray-600">{item.desc}</p>
        </CardContent>
      </Card>
    ))}
  </div>
</section>

      {/* Investimento & CTA destacado */}
      <section className="bg-indigo-900 text-white py-20 px-6 text-center relative">
        <div className="absolute top-6 right-6 bg-red-500 text-white text-sm px-3 py-1 rounded-full shadow-md">
          🔥 Promoção limitada
        </div>
        <h2 className="text-3xl font-bold mb-4">Investimento</h2>
        <p className="text-lg mb-2">Valor original: <s>R$ 3.000,00</s></p>
        <p className="text-2xl sm:text-3xl font-extrabold mb-2">
          12x de R$ 48,42 ou R$ 498,00 à vista
        </p>
        <p className="flex items-center justify-center gap-2 text-yellow-300 mb-6">
          <Clock className="w-5 h-5" /> Vagas limitadas!
        </p>
        <Button size="lg" className="bg-yellow-400 text-gray-900 hover:bg-yellow-300 px-8 py-4 rounded-xl shadow-xl flex items-center gap-2 mx-auto">
          Garanta Minha Vaga <ArrowRight className="w-5 h-5" />
        </Button>
      </section>

      {/* Garantia */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center bg-yellow-50 rounded-2xl shadow-md mt-10">
        <ShieldCheck className="w-12 h-12 text-indigo-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold mb-2">Garantia de 7 dias</h3>
        <p className="text-gray-700">Se você sentir que não é para você, devolvo 100% do investimento.</p>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">Perguntas Frequentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border rounded-lg p-4 cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
                onClick={() => setOpen(open === idx ? null : idx)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-indigo-600" />
                    <span className="font-semibold">{faq.q}</span>
                  </div>
                  <span
                    className={`transform transition-transform ${open === idx ? "rotate-180" : "rotate-0"}`}
                  >
                    ▼
                  </span>
                </div>
                {open === idx && <p className="mt-3 text-gray-700">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center">
        <p className="mb-4">© 2025 SuaMentoria. Todos os direitos reservados.</p>
        <div className="flex justify-center gap-6 text-sm">
          <a href="#" className="hover:text-white">Termos de Uso</a>
          <a href="#" className="hover:text-white">Política de Privacidade</a>
          <a href="#" className="hover:text-white">Contato</a>
        </div>
      </footer>
    </div>
  );
}
