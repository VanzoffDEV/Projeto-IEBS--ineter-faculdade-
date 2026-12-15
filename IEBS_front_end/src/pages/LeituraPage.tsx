import {useState} from "react";
import type{ PageKey } from "../components/NavBar";


import{
 BookOpen,
 Search,
 FileText,
 Clock,
 User,
 ArrowRight,
 X
}from "lucide-react"

interface LeituraProps{
  onNavigate?:(page:PageKey)=>void;
}

export type ReadingCategory = "Devocional" | "Estudo Bíblico" | "Discipulado" | "Notícia";

export interface ReadingItem {
    id: string;
    title: string;
    author: string;
    description: string;
    readTime: string;
    category: ReadingCategory;
    reference: string;
    coverUrl: string;
    summary: string;
    content: string[];
    LinkNoticia?: string;
  
}

const READING_ITEMS: ReadingItem[] = [
  {
    id: "1",
    title: "A importância da oração na vida cristã", 
    author: "John Doe",
    description: "Uma reflexão sobre a importância da oração na vida do crente",
    readTime: "5 min",
    category: "Devocional",
    reference: "1 Tessalonicenses 5:17 - Orai sem cessar.",
    coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlWqzI1MtcMrBOpKhz2z5-Lcpqa6bSJKptybH_MAS8Sw&s=10",
    summary: "A oração é uma forma de comunicação com Deus e tem um papel fundamental na vida do crente.",
    content: [
      "A oração é uma forma de comunicação com Deus.",
      "Ela fortalece a relação com o Senhor.",
      "A oração é essencial para a vida cristã."
    ]
  },

    { 
    id: "2",
    title: "Estudo sobre o livro de Romanos",
    author: "Jane Smith",
    description: "Análise detalhada do livro de Romanos e suas implicações para a vida cristã",
    readTime: "10 min",
    category: "Estudo Bíblico",
    reference: "Romanos 1:16 - Não me envergonho do evangelho de Cristo.",
    coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6ZkaHmlTaDRwfTS_-p0091GjpsuglLxe1SgQ97qJaVg&s=10",
    summary: "O livro de Romanos é uma das cartas mais importantes de Paulo, abordando a justiça de Deus e a salvação pela fé.",
    content: [
      "O livro de Romanos é uma das cartas mais importantes de Paulo.",
      "Ele aborda a justiça de Deus e a salvação pela fé.",
      "A carta enfatiza a universalidade do pecado e a graça divina."
    ]
  },

    {
    id: "3",
    title: "Discipulado: Seguindo os passos de Cristo",
    author: "John Doe",
    description: "Uma reflexão sobre a importância do discipulado na vida do crente",
    readTime: "15 min",
    category: "Discipulado",
    reference: "Mateus 28:19 - Vão, pois, e faça discípulos de todas as nações.",
    coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdp2NfImwz-0VsS8kLU2h6u19o5TjoKLAj_KLpbLjJHA&s=10",
    summary: "seguir os passos de Cristo é essencial para o crescimento espiritual e a maturidade na fé.",
   content: [
  "O discipulado é um processo contínuo de crescimento espiritual.",
  "Ele envolve a aprendizagem da vontade de Deus.",
  "O discipulado fortalece a comunidade cristã.",
     ],
  },

  {
    id: "4",
    title: "Notícias da comunidade cristã",
    author: "Jane Smith",
    description: "Atualizações e notícias sobre a comunidade cristã",
    readTime: "5 min",
    category: "Notícia",
    reference: "ACN Brasil - Relatório de perseguição aos cristãos",
    LinkNoticia: "https://www.acn.org.br/perseguicao-aos-cristaos-se-agrava-em-varias-regioes-do-mundo/?gad_source=1&gad_campaignid=24574595181&gbraid=0AAAAADP0e7bOLcVaSE4drLXUvrY3VBUKx&gclid=Cj0KCQiA5snYBhDCARIsAAfbTj7LGyKxfvzNOdR55ShiXbkgM5n66iRj3LNTzUwbvoy-sDnPo38qYxkaArfTEALw_wcB",
    coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLyvIZigqDu_kTiCIP6aUS0B-mcfDkRWxnxgIdXnMmCg&s=10",
    summary: "Fique por dentro das últimas notícias e eventos da comunidade cristã.",
    content: [
      "O relatório examina países onde as violações da liberdade religiosa que afetam os cristãos,",
      "são particularmente preocupantes. Em muitos casos, a perseguição se intensificou em",
      "regiões específicas, e não necessariamente em todo o território nacional."
    ]
  }
];

export function LeituraPage({onNavigate}:LeituraProps){
  const [selectedCategory,setSelectedCategory] = useState<"Todos" | ReadingCategory>("Todos");


 const [searchItem,setSearchItem] = useState<string>("");

 const [selectedMaterial,setSelectedMaterial] = useState<ReadingItem | null>(null);

 const filteredItems = READING_ITEMS.filter(item => {
  const matchesCategory = 
  selectedCategory === "Todos" || item.category === selectedCategory;
  const matchesSearch = 
  item.title.toLowerCase().includes(searchItem.toLowerCase()) || 
  item.description.toLowerCase().includes(searchItem.toLowerCase());

  return matchesCategory && matchesSearch;

  
});

  const categories: Array<"Todos" | ReadingCategory> = [
    "Todos",
    "Devocional",
    "Estudo Bíblico",
    "Discipulado",
    "Notícia",
  ];

 return (
    <div className="space-y-8">
      {/* Cabeçalho, Busca e Filtros */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Biblioteca e Edificação
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">Leitura</h2>
            <p className="mt-1 text-sm text-slate-400">
              Encontre devocionais, estudos bíblicos e notícias da IEBS.
            </p>
          </div>


 {onNavigate && (
  <button
    type="button"
    onClick={() => onNavigate("cultos")}
    className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 transition"
  >
    Ver Cultos da Semana
    <ArrowRight className="h-3.5 w-3.5" />
  </button>
)}
</div>

        {/* Barra de busca */}
        <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 focus-within:border-blue-400/60 transition">
          <Search
            aria-hidden="true"
            size={18}
            className="shrink-0 text-slate-400"
          />
          <input
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
            type="search"
            value={searchItem}
            onChange={(event) => setSearchItem(event.target.value)}
            placeholder="Buscar leituras..."
            aria-label="Buscar leituras"
          />
        </div>

        {/* Filtros por categoria */}
        <nav
          className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-4"
          aria-label="Categorias de leitura"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                  isActive
                    ? "border border-blue-400/50 bg-blue-500/20 text-blue-300"
                    : "border border-slate-800 bg-slate-800/60 text-slate-400 hover:border-slate-700 hover:text-white"
                }`}
                aria-pressed={isActive}
              >
                {category}
              </button>
            );
          })}
        </nav>
      </section>

      {/* Grade de Materiais */}
      {filteredItems.length > 0 ? (
        <section
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Materiais de leitura"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 transition hover:border-slate-700"
            >
              <div className="h-48 w-full overflow-hidden bg-slate-950">
                <img
                  className="h-full w-full object-cover"
                  src={item.coverUrl}
                  alt={`Capa de ${item.title}`}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-800 pt-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <User size={14} className="text-slate-400" />
                      {item.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={14} className="text-amber-400" />
                      {item.readTime}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-amber-400 hover:text-amber-300 transition"
                    onClick={() => setSelectedMaterial(item)}
                  >
                    Ler material
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 py-12 text-center text-sm text-slate-400">
          Nenhum material encontrado para a busca ou categoria selecionada.
        </div>
      )}

      {/* Modal de Leitura Completa */}
      {selectedMaterial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={() => setSelectedMaterial(null)}
        >
          <section
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reading-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {selectedMaterial.category}
                </p>
                <h2
                  id="reading-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {selectedMaterial.title}
                </h2>
              </div>
              <button
                type="button"
                className="rounded-lg border border-slate-800 bg-slate-800/60 p-1.5 text-slate-400 hover:border-slate-700 hover:text-white transition"
                onClick={() => setSelectedMaterial(null)}
                aria-label="Fechar leitura"
              >
                <X size={20} />
              </button>
            </div>

            {selectedMaterial.summary && (
              <p className="mb-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-sm text-slate-300">
                {selectedMaterial.summary}
              </p>
            )}

            {selectedMaterial.reference && (
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-800/60 px-3 py-1 text-xs font-medium text-amber-300">
                <FileText size={14} />
                {selectedMaterial.reference}
              </p>
            )}

            <div className="space-y-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              {selectedMaterial.content.map((paragraph, index) => (
                <p className="text-sm leading-relaxed text-slate-200 sm:text-base" key={`${selectedMaterial.id}-${index}`}>{paragraph}
                 {selectedMaterial.content.join(" ")}
                </p>
              ))}
            </div>

            {selectedMaterial.LinkNoticia && (
              <div className="mt-6 border-t border-slate-800 pt-4">
                <a
                  className="inline-flex items-center gap-2 text-xs font-medium text-amber-400 hover:text-amber-300 underline transition"
                  href={selectedMaterial.LinkNoticia}
                  target="_blank"
                  rel="noreferrer"
                >
                  Acessar notícia original
                  <ArrowRight size={14} />
                </a>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}