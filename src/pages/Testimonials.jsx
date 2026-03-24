import { Link } from "react-router-dom";

const students = [
  {
    id: 1,
    name: "Soa Mariaka",
    promotion: "Promotion Mpamakilay, HEI (2021–2024)",
    role: "student",
    text: "A precious aid, a light shining upon every step of my journey.",
    stars: 5,
    avatar: "SM",
  },
  {
    id: 2,
    name: "Faniry Keziah",
    promotion: "Promotion Mpamakilay, HEI (2022–2025)",
    role: "student",
    text: "An inspiring mentor who transforms complex concepts into clear and structured knowledge. The discipline and rigor I learned here shaped the way I approach every technical challenge today.",
    stars: 5,
    avatar: "FK",
  },
  {
    id: 3,
    name: "Ando Ramanantsoa",
    promotion: "Promotion Avotra, HEI (2021–2024)",
    role: "student",
    text: "More than courses, it was a mindset shift. Learning how to think structurally about databases and algorithms changed my confidence as a developer.",
    stars: 5,
    avatar: "AR",
  },
  {
    id: 4,
    name: "Dinasoa Ratsimba",
    promotion: "Promotion Avotra, HEI (2022–2025)",
    role: "student",
    text: "The emphasis on fundamentals — Git, SQL, system design — prepared me for real-world projects. Every assignment felt practical and meaningful.",
    stars: 5,
    avatar: "DR",
  },
  {
    id: 5,
    name: "Judicael Randrianjato",
    promotion: "Promotion Mpamakilay, HEI (2021–2024)",
    role: "student",
    text: "Demanding but fair. The standards were high, yet the support was constant. I learned discipline, autonomy, and how to truly understand what I build.",
    stars: 5,
    avatar: "JR",
  },
];

const collaborators = [
  {
    id: 1,
    name: "Mayah Andriatsitohaina",
    promotion: "Promotion Avotra, HEI (2023–2026)",
    role: "collaborator",
    text: "From algorithm storytelling to backend architecture, every lesson connected theory with practice. It pushed me to go beyond just 'making it work.'",
    avatar: "MA",
  },
  {
    id: 2,
    name: "Axel",
    promotion: "Promotion Mpamakilay, HEI (2022–2025)",
    role: "collaborator",
    text: "The way operating systems and databases were taught made abstract concepts concrete. I now approach technical problems with clarity and structure.",
    avatar: "AX",
  },
  {
    id: 3,
    name: "Tolojanahary Randrambelo",
    promotion: "Promotion Avotra, HEI (2023–2026)",
    role: "collaborator",
    text: "Beyond coding, I gained professional communication skills and technical English confidence. That made a real difference during internships.",
    avatar: "TR",
  },
  {
    id: 4,
    name: "Fiantso Harena",
    promotion: "Promotion Mpamakilay, HEI (2021–2024)",
    role: "collaborator",
    text: "The rigor in project reviews and exam preparation pushed me to exceed my limits. It was challenging, but it prepared me for industry expectations.",
    avatar: "FH",
  },
  {
    id: 5,
    name: "Ravo Rakotondrabe",
    promotion: "",
    role: "collaborator",
    text: "A rare combination of technical depth and pedagogical clarity. Working alongside Tokimahery elevated the quality of everything we built together.",
    avatar: "RR",
  },
];

const customers = [
  {
    id: 1,
    name: "Hery Andriantsoa",
    role: "customer",
    text: "The translation work delivered was precise, fast, and culturally nuanced. Exactly what our project needed.",
    stars: 5,
    avatar: "HA",
  },
  {
    id: 2,
    name: "Lalaina Rasolofo",
    role: "customer",
    text: "We hired Tokimahery to consult on our backend architecture. The recommendations were pragmatic and immediately actionable.",
    stars: 5,
    avatar: "LR",
  },
  {
    id: 3,
    name: "Miora Randriamihaja",
    role: "customer",
    text: "Professional, responsive, and thorough. The deliverables exceeded our expectations in both quality and timeliness.",
    stars: 4,
    avatar: "MR",
  },
  {
    id: 4,
    name: "Njaka Rakotomalala",
    role: "customer",
    text: "Tokimahery helped us untangle a legacy codebase that had been holding us back for years. Clear roadmap, clean execution.",
    stars: 5,
    avatar: "NR",
  },
  {
    id: 5,
    name: "Sitraka Andriamanantena",
    role: "customer",
    text: "From scoping to delivery, the whole process was smooth and transparent. I would not hesitate to work together again.",
    stars: 5,
    avatar: "SA",
  },
];

function StarRating({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 fill-current ${i < count ? "text-red-700 " : "text-gray-300"}`}
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ initials }) {
  return (
    <div className=" w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-white text-sm font-semibold shrink-0">
      {initials}
    </div>
  );
}

function SectionLabel({ label }) {
  return (
    <div className="flex items-center gap-3 mb-8 ">
      <div className="w-6 h-px bg-red-700" />
      <span className="text-xs tracking-widest uppercase text-gray-500 font-medium">
        {label}
      </span>
    </div>
  );
}

function StudentCard({ t }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col transform hover:translate-y-2.5 hover:scale-[1] hover:shadow-[0_10px_15px_rgba(0,0,0,0.15)] transition duration-300">
      <div className="flex items-center gap-3 mb-1">
        <Avatar initials={t.avatar} />
        <div>
          <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
          <p className="text-gray-500 text-xs">{t.promotion}</p>
        </div>
      </div>
      <p className="text-gray-400 text-xs mt-1 mb-3">{t.role}</p>
      <div className="w-6 h-0.5 bg-red-700 mb-3" />
      <p className="text-gray-700 text-sm leading-relaxed flex-1">{t.text}</p>
      <div className="mt-4">
        <StarRating count={t.stars} />
      </div>
    </div>
  );
}

function CollaboratorCard({ t }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col justify-between h-full transform hover:translate-y-2.5 hover:scale-[1] hover:shadow-[0_10px_15px_rgba(0,0,0,0.15)] transition duration-300">
      <p className="text-gray-800 text-sm italic leading-relaxed mb-6">
        "{t.text}"
      </p>
      <div className="flex items-center gap-3">
        <Avatar initials={t.avatar} />
        <div>
          <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
          {t.promotion && (
            <p className="text-gray-500 text-xs">{t.promotion}</p>
          )}
          <p className="text-gray-400 text-xs uppercase tracking-widest mt-0.5">
            {t.role}
          </p>
        </div>
      </div>
    </div>
  );
}
function CustomerCard({ t }) {
  return (
    <div className="flex flex-col gap-4 pl-5 pt-5 transform hover:translate-y-2.5 hover:scale-[1] hover:shadow-[0_10px_15px_rgba(0,0,0,0.15)] transition duration-300">
      <StarRating count={t.stars} />
      <p className="text-gray-800 text-sm italic leading-relaxed text-center pl-0 pr-1">
        "{t.text}"
      </p>
      <div className="flex items-center gap-3 pl-0 pb-5">
        <Avatar initials={t.avatar} />
        <div>
          <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
          <p className="text-gray-400 text-xs uppercase tracking-widest">
            {t.role}
          </p>
        </div>
      </div>
    </div>
  );
}

function CTASection() {
  return (
    <section className="bg-[#b91c1c] py-14 px-6 text-center">
      <h2 className="text-4xl font-bold text-white mb-4 font-playfair">
        Join them.
      </h2>

      <p className="text-red-200 text-base max-w-lg mx-auto mb-8 leading-relaxed">
        Whether you want to learn, collaborate, or get something built —
        Tokimahery is ready to help you move forward.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/courses"
          className="bg-white text-red-700 font-semibold text-sm tracking-widest uppercase px-8 py-3 rounded-full hover:bg-red-50 transition-colors duration-200 text-center"
        >
          Book a Course
        </Link>

        <Link
          to="/contact"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="border-2 border-white text-white font-semibold text-sm tracking-widest uppercase px-8 py-3 rounded-full hover:bg-white hover:text-red-700 transition-colors duration-200 text-center"
        >
          Collaborate
        </Link>
      </div>
    </section>
  );
}
export default function TestimonialsSection() {
  return (
    <>
      <section className=" py-20 px-0">
        <div className="text-center  mx-auto mb-16  bg-[#f9f6f1] py-12 px-6 rounded-lg shadow-sm -mt-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#b91c1c]" />
            <span className="text-xs tracking-widest uppercase text-[#78716c] font-medium">
              Social Proof
            </span>
            <div className="w-8 h-px bg-[#b91c1c]" />
          </div>
          <h2 className="text-5xl font-bold text-[#1a1a1a] leading-tight font-playfair">
            What people
          </h2>
          <h2 className="text-5xl font-bold italic text-[#b91c1c] leading-tight mb-4 font-playfair">
            say
          </h2>
          <p className="text-[#78716c] text-base leading-relaxed max-w-lg mx-auto">
            Hundreds of students, collaborators, and clients have trusted
            Tokinahery's expertise. Here's what they have to say.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-16">
          <div>
            <SectionLabel label="Students" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {students.map((t) => (
                <StudentCard key={t.id} t={t} />
              ))}
            </div>
          </div>

          <div>
            <SectionLabel label="Collaborators" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {collaborators.map((t, index) => {
                const isLastOdd =
                  index === collaborators.length - 1 &&
                  collaborators.length % 2 !== 0;
                return (
                  <div key={t.id} className={isLastOdd ? "sm:col-span-1" : ""}>
                    <CollaboratorCard t={t} />
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <SectionLabel label="Customers" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {customers.map((t) => (
                <CustomerCard key={t.id} t={t} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
