/**
 * All content of the website. Texts follow the accepted ISC 2027 proposal (../src).
 * List only confirmed people. Entries that are still empty show "to be announced".
 */

export interface Link { label: string; url: string }
export interface Slot {
  time: string;
  end: string;
  title: string;
  detail?: string;
  kind: 'talk' | 'highlight' | 'frame';
}
export interface Speaker {
  role: 'Keynote' | 'Invited talk';
  name: string;
  affiliation: string;
  url?: string;
  title: string;
  /** Leave out until the speaker has sent it. */
  abstract?: string;
  /** Square image in public/speakers/, e.g. '/speakers/name.jpg'. */
  photo?: string;
}
export interface Paper {
  title: string;
  authors: string;
  kind: 'Regular paper' | 'Short paper';
  doi?: string;
  slides?: string;
}
export interface Person { name: string; affiliation: string; url?: string }

export const event = {
  shortName: 'AMTE++ 2027',
  title: 'Asynchronous Many-Task Systems and Productive Parallel Programming in the Era of AI Coding Agents',
  description:
    'AMTE++ 2027 is a half-day workshop with proceedings at ISC High Performance 2027 in Hamburg. It brings together Asynchronous Many-Task Systems, other higher-level approaches to parallel programming, and AI coding agents.',
  isoDate: '2027-06-11',
  contact: {
    name: 'Jonas Posner',
    email: 'jonas.posner@cs.hs-fulda.de',
    /** Shown only on the imprint page. */
    address: ['Fulda University of Applied Sciences', 'Leipziger Straße 123', '36037 Fulda, Germany'],
  },
  leadQuestion: 'When do higher-level approaches pay off compared with MPI+X?',

  /** The host conference. Its logo with these dates is the official file in src/assets/ and stays unchanged. */
  isc: {
    name: 'ISC High Performance 2027',
    url: 'https://isc-hpc.com',
    dates: 'June 7–11, 2027',
    start: '2027-06-07',
    end: '2027-06-11',
    city: 'Hamburg',
    country: 'Germany',
  },

  facts: [
    { label: 'Date', value: 'Friday, June 11, 2027', sub: 'Half-day workshop, sixth edition' },
    { label: 'Place', value: 'Hamburg, Germany', sub: 'ISC High Performance 2027', url: 'https://isc-hpc.com' },
    { label: 'Proceedings', value: 'Future Generation Computer Systems', sub: 'Elsevier' },
  ] as { label: string; value: string; sub: string; url?: string }[],

  /** The four milestones of the date graph, in order. */
  dates: [
    { iso: '2027-02-19', date: 'February 19, 2027', label: 'Paper submission', note: 'Anywhere on Earth (AoE)' },
    { iso: '2027-04-02', date: 'April 2, 2027', label: 'Author notification', note: 'After double-blind review' },
    { iso: '2027-04-23', date: 'April 23, 2027', label: 'Camera-ready papers', note: 'Fixed by ISC, no extension' },
    { iso: '2027-06-11', date: 'June 11, 2027', label: 'Workshop in Hamburg', note: 'Proceedings available at the start of ISC' },
  ],

  about: [
    'MPI, typically combined with OpenMP or GPU programming models (MPI+X), is the de facto standard for developing high-performance applications for supercomputers. It delivers excellent performance, but it leaves domain decomposition, communication, synchronization, and load balancing to the programmer.',
    'Asynchronous Many-Task Systems (AMT) move much of this burden into the runtime system. Computations are expressed as fine-grained tasks, and the runtime takes care of scheduling, load balancing, and data movement. Many AMT systems build on MPI rather than replace it.',
    'Raising the level of abstraction is also the goal of PGAS models, high-level languages such as Julia, performance-portability layers, standard parallelism, and workflow systems. At the same time, AI assistants and autonomous coding agents increasingly write, port, and tune parallel code.',
    'AMTE++ 2027 brings these approaches together, with AMT at its core, and asks for evidence instead of claims:',
  ],
  questions: [
    'When are higher-level approaches easier to use than MPI, and at what performance cost?',
    'How do they interoperate with MPI?',
    'Does the choice of programming model make AI-generated parallel code more likely to be correct and scalable?',
  ],
  aboutClosing:
    'Results that show where higher-level approaches do not pay off are equally welcome. The workshop addresses developers of programming models and runtime systems, application developers, research software engineers, researchers in AI-assisted programming, HPC-center staff, performance engineers, and educators.',

  topics: [
    {
      title: 'AMT systems',
      items: [
        'Programming models and runtime systems, including OpenMP tasking',
        'Task coordination (e.g., dataflow, futures, fork–join, senders/receivers)',
        'Scheduling, load balancing, and locality',
        'Accelerators and heterogeneous architectures',
        'Resilience, malleability, and energy efficiency',
        'Profiling, performance analysis, and debugging tools',
      ],
    },
    {
      title: 'Higher-level programming approaches',
      items: [
        'PGAS and global-view models',
        'High-level languages and frameworks',
        'Performance-portability layers and standard parallelism',
        'Dataflow and workflow systems',
        'Interoperability with MPI+X and migration paths from MPI+X codes',
      ],
    },
    {
      title: 'Programmability, AI assistants, and coding agents',
      items: [
        'Empirical studies of development effort, maintainability, and learning curve versus performance',
        'Writing, porting, and tuning parallel code with AI assistants and coding agents',
        'Influence of the programming model on the correctness and scalability of AI-generated code',
        'Benchmarks and methodologies for comparing programming models',
      ],
    },
    {
      title: 'Applications and case studies',
      items: [
        'Task-based and high-level algorithms and applications, including AI workloads',
        'Experience reports on migrating production codes from MPI+X, including failures and lessons learned',
        'Higher-level parallel programming beyond traditional HPC systems',
      ],
    },
  ],

  cfp: {
    intro:
      'We invite original papers that are not published or under review elsewhere. We encourage PhD students and early-career researchers to submit and attend.',
    papers: [
      {
        title: 'Regular papers',
        length: '7–10 pages',
        extra: 'Up to two more pages after review to address reviewer comments',
        text: 'Research papers with significant scientific content.',
      },
      {
        title: 'Short papers',
        length: '4–6 pages',
        extra: 'Up to one more page after review to address reviewer comments',
        text: 'Work in progress, experience reports, and descriptions of tools or benchmarks.',
      },
    ],
    rules: [
      'References do not count toward the page limits.',
      'Papers must use the two-column FGCS LaTeX template provided by ISC. All source files of accepted papers are needed for publication.',
      'Reviewing is double-blind, so submissions must not contain author names, affiliations, or acknowledgments. Every paper receives at least three reviews and is judged on originality, significance, quality, and clarity.',
      'Elsevier requires authors to declare the use of generative AI in a separate section before the references. AI used in the research itself, for example to write code, is described in the Methods section.',
      'Accepted papers are published in the ISC 2027 workshop proceedings in Future Generation Computer Systems (Elsevier), available at the start of ISC 2027 and with worldwide open access for four weeks.',
      'Accepted papers are presented on site in Hamburg. Presenters need an ISC 2027 workshop pass.',
    ],
    links: [
      { label: 'LaTeX template (zip)', url: 'https://isc-hpc.com/wp-content/uploads/2026/08/ISC2027_Workshop-Paper-LaTeX-Templates.zip' },
      { label: 'Template preview (PDF)', url: 'https://isc-hpc.com/wp-content/uploads/2026/08/ISC2027_FGCS-LaTeX_Preview.pdf' },
      { label: 'FGCS guide for authors', url: 'https://www.sciencedirect.com/journal/future-generation-computer-systems/publish/guide-for-authors' },
      { label: 'Elsevier AI policy', url: 'https://www.elsevier.com/about/policies-and-standards/generative-ai-policies-for-journals' },
      { label: 'Elsevier publishing ethics', url: 'https://www.elsevier.com/about/policies-and-standards/publishing-ethics' },
    ] as Link[],
    submissionUrl: 'https://ssl.linklings.net/conferences/isc_hpc/?page=Submit&id=AMTEAsynchronousManyTaskSystemsandProductiveParallelProgrammingintheEraofAICodingAgentsSubmission&site=ischpc2027',
    /** Set to true once ISC has opened the AMTE++ form in Linklings. The page then shows a submit button. */
    submissionOpen: true,
    submissionPending: 'The AMTE++ 2027 form will be available there as soon as ISC has opened it.',
  },

  programNote:
    'AMTE++ 2027 is a half-day workshop at ISC on June 11, 2027. The final program will be online by May 7, 2027.',
  /** Set to true to show the timetable and the "See the program" button. */
  programOnline: false,
  program: [
  ] as Slot[],

  /** Set to true to show the keynote and the invited talk. Add only confirmed speakers. */
  speakersOnline: true,
  speakers: [
    {
      role: 'Keynote',
      name: 'Jeff Hammond',
      affiliation: 'NVIDIA, Finland',
      url: 'https://jeffhammond.github.io/',
      title: 'Agentic Development of Communication Software',
    },
  ] as Speaker[],

  /** Set to true to show the accepted papers. */
  papersOnline: false,
  papersNote: 'The papers are published in the ISC 2027 workshop proceedings in Future Generation Computer Systems (Elsevier).',
  papers: [] as Paper[],

  organizers: [
    { name: 'Jonas Posner', affiliation: 'Fulda University of Applied Sciences, Germany', url: 'https://jonasposner.com' },
    { name: 'Patrick Diehl', affiliation: 'Los Alamos National Laboratory, USA', url: 'https://www.diehlpk.de' },
    { name: 'Claudia Fohry', affiliation: 'University of Kassel, Germany', url: 'https://www.uni-kassel.de/eecs/plm/home.html' },
    { name: 'Dirk Pflüger', affiliation: 'University of Stuttgart, Germany', url: 'https://www.ipvs.uni-stuttgart.de' },
  ] as Person[],

  /** Add members only after they have confirmed. */
  programCommittee: [
    { name: 'Vicenç Beltran Querol', affiliation: 'Barcelona Supercomputing Center, Spain' },
    { name: 'Johannes Blaschke', affiliation: 'EIT Oxford, UK' },
    { name: 'Qinglei Cao', affiliation: 'Saint Louis University, USA' },
    { name: 'Gregor Daiß', affiliation: 'Los Alamos National Laboratory, USA' },
    { name: 'Patrick Finnerty', affiliation: 'Kobe University, Japan' },
    { name: 'Hartmut Kaiser', affiliation: 'Louisiana State University, USA' },
    { name: 'Sumathi Lakshmiranganatha', affiliation: 'Los Alamos National Laboratory, USA' },
    { name: 'Dirk Pleiter', affiliation: 'University of Groningen, Netherlands' },
    { name: 'Markus Rampp', affiliation: 'Max Planck Computing & Data Facility, Germany' },
    { name: 'Mia Reitz', affiliation: 'University of Kassel, Germany' },
    { name: 'Anna-Lena Roth', affiliation: 'Fulda University of Applied Sciences, Germany' },
    { name: 'Julian Samaroo', affiliation: 'Massachusetts Institute of Technology, USA' },
    { name: 'Joseph Schuchart', affiliation: 'Stony Brook University, USA' },
    { name: 'Alexander Strack', affiliation: 'University of Stuttgart, Germany' },
    { name: 'Chris Taylor', affiliation: 'USA' },
    { name: 'Peter Thoman', affiliation: 'University of Innsbruck, Austria' },
  ] as Person[],

  historyIntro:
    'AMTE++ 2027 is the sixth edition of the workshop on Asynchronous Many-Task Systems for Exascale (AMTE) and the first one at ISC High Performance. The “++” marks the next step. AMT stays at the core, and the scope now includes other higher-level approaches and programming with AI assistants and coding agents.',
  /** The proceedings link to the DOI of the Springer LNCS volume that contains the workshop papers. */
  history: [
    { year: 2026, venue: 'PPAM, Poznań', proceedings: 'LNCS, to appear' },
    { year: 2024, venue: 'Euro-Par, Madrid', proceedings: 'LNCS 15385', doi: '10.1007/978-3-031-90200-0' },
    { year: 2023, venue: 'Euro-Par, Limassol', proceedings: 'LNCS 14352', doi: '10.1007/978-3-031-48803-0' },
    { year: 2022, venue: 'Euro-Par, Glasgow', proceedings: 'LNCS 13835', doi: '10.1007/978-3-031-31209-0' },
    { year: 2021, venue: 'Euro-Par, virtual', proceedings: 'LNCS 13098', doi: '10.1007/978-3-031-06156-1' },
  ] as { year: number; venue: string; proceedings: string; doi?: string }[],
  archiveBase: 'https://amte-workshop.github.io',
};
