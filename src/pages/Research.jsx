const papers = [
  {
    id: 1,
    tags: ["MULTI-AGENT SYSTEMS", "CARTOGRAPHY", "GAMA"],
    date: "November 2024",
    title: "Automatic Generation of thematic Maps Using Multi-Agent Systems",
    authors:
      "I.H. Maminiaina, H. Rakotonirainy, J. Dinaharison, T. Ramarozaka, A. Razafinimaro — GAMA Days 2024 ",
    desc: "This paper presents an approach to automating the generation of thematic maps through multi-agent systems. Agents collaborate to process, interpret, and spatially organize geographic data, reducing the manual effort typically required in cartographic workflows. The system is demonstrated and evaluated within the GAMA simulation platform.",
    link: "https://hal.science/hal-04890215v1/file/Gama_days_2024_Maminiaina.pdf",
  },
  {
    id: 2,
    tags: ["MULTI-AGENT SYSTEMS", "NORMS", "PHD THESIS"],
    date: "January 2024",
    title: "Prise en Compte des normes dans les comportements des agents",
    authors:
      "T. Ramarozaka — Université de Fianarantsoa — Thése de doctorat en Informatique",
    desc: "Cette thèse de doctorat explore comment les normes sociales et organisationnelles peuvent être intégrées dans les comportements des agents autonomes. Elle propose un cadre formel permettant aux agents de percevoir, interpréter et respecter des normes dans des environnements multi-agents complexes, avec des applications en simulation sociale et en systèmes distribués.",
    link: "https://agritrop.cirad.fr/610658/1/THESE%20Tokimahery%20FINALE.pdf",
  },
  {
    id: 3,
    tags: ["MULTI-AGENT SYSTEMS", "NORMS", "PLANNING"],
    date: "September 2022",
    title:
      "Extending Partial-Order Planning to Account for Norms in Agent Behavior",
    authors:
      "T. Ramarozaka, J.-P. Müller, H. L. Rakotonirainy - Conference of the Europeen Social Simulation Association Springer Nature Switzerland",
    desc: "This paper proposes an extension of partial-order planning to normative constraints into agent behavior. By incorporating norms directly into the planning process, agents can about socially acceptable action sequences while still archieving their goals. The approach is evaluated in the context of multi-agent simulations and discussed within the Europeen Social Simulation community.",
    link: "https://edepot.wur.nl/641647#page=144",
  },
];

function Tag({ text }) {
  return (
    <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-gray-500 border border-gray-300 px-1.5 sm:px-2 py-0.5 rounded-sm uppercase whitespace-nowrap">
      {text}
    </span>
  );
}

function PaperCard({ paper }) {
  const handlePDFClick = (e) => {
    e.preventDefault();
    window.open(paper.link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="border border-gray-200 rounded-sm bg-white p-4 mt-7 sm:p-6 md:p-8 mb-4 sm:mb-6 transform hover:translate-y-1 sm:hover:translate-y-2.5 hover:scale-[1] hover:shadow-[0_10px_15px_rgba(0,0,0,0.15)] transition duration-300">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
        <div className="flex flex-wrap gap-1.5 sm:gap-2 w-full sm:w-auto order-2 sm:order-1 ">
          {paper.tags.map((tag) => (
            <Tag key={tag} text={tag} />
          ))}
        </div>
        <span className="text-xs sm:text-sm text-gray-400 order-1 sm:order-2 self-end sm:self-auto ">
          {paper.date}
        </span>
      </div>

      <h2 className=" font-playfair text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 leading-tight">
        {paper.title}
      </h2>

      <p className="text-xs sm:text-sm text-gray-500 italic mb-3 sm:mb-4 leading-relaxed">
        {paper.authors}
      </p>

      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
        {paper.desc}
      </p>

      <button
        onClick={handlePDFClick}
        className="inline-flex items-center gap-1 text-red-700 text-xs sm:text-sm font-semibold uppercase tracking-widest hover:underline cursor-pointer bg-transparent border-none p-0"
      >
        <span className="text-base sm:text-lg ">📄</span>
        READ PDF
      </button>
    </div>
  );
}
function Hero() {
  return (
    <div className="bg-[#f5efec] text-center py-10 sm:py-12 md:py-16 px-4 sm:px-6 shadow-sm">
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4 ">
        <span className="block h-px w-6 sm:w-8 bg-red-700"></span>
        <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-gray-500 uppercase">
          Academic Work
        </span>
        <span className="block h-px w-6 sm:w-8 bg-red-700"></span>
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 font-playfair">
        Research{" "}
        <span className="font-playfair italic text-red-700 text-5xl">
          papers
        </span>
      </h1>

      <p className="text-gray-500 max-w-xs sm:max-w-sm md:max-w-md mx-auto text-xs sm:text-sm leading-relaxed px-2">
        My academic work focuses on multi-agent systems and normative
        frameworks, exploring how autonomous agents coordinate through norms and
        social structures in complex, distributed environments.
      </p>
    </div>
  );
}
import { Link } from "react-router-dom";
function CollaborateSection() {
  return (
    <section className="bg-[#b91c1c] py-8 sm:py-14 md:py-16 px-4 sm:px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4 font-playfair">
          Interested in collaborating?
        </h2>

        <p className="text-red-200 text-sm sm:text-base max-w-md mx-auto mb-6 sm:mb-8 leading-relaxed px-2">
          Open to co-authoring, peer review, and academic consulting engagements
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Link
            to="/contact"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-block sm:w-auto border-2 border-white text-white font-semibold text-xs sm:text-sm tracking-widest uppercase px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:bg-white hover:text-red-700 transition-colors duration-200 text-center"
          >
            GET IN TOUCH
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />

      <div className="max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto px-3 sm:px-4 pb-8 sm:pb-10 md:pb-12">
        {papers.map((paper) => (
          <PaperCard key={paper.id} paper={paper} />
        ))}
      </div>

      <CollaborateSection />
    </div>
  );
}
