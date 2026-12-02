// One-time content top-up: ensures every book has >=10 chapters and every
// chapter has >=10 questions, without touching any already-sufficient content.
require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("../model/book.Model");

const MIN_CHAPTERS = 10;
const MIN_QUESTIONS = 10;

// Real curriculum-style chapter pools per subject (used to top books up to 10
// chapters when they currently have fewer). Chapters already present are kept
// exactly as authored; only the shortfall is filled from this pool.
const CHAPTER_POOLS = {
  biology: [
    "Diversity in the Living World", "Structural Organisation in Animals and Plants", "Cell Structure and Function",
    "Plant Physiology", "Human Physiology: Digestion and Absorption", "Human Physiology: Breathing and Exchange of Gases",
    "Human Physiology: Body Fluids and Circulation", "Human Physiology: Excretory Products and their Elimination",
    "Biomolecules", "Cell Cycle and Cell Division", "Neural Control and Coordination", "Reproduction in Organisms",
    "Genetics and Evolution", "Human Health and Disease", "Ecosystem", "Biotechnology and its Applications",
    "Organisms and Populations", "Microbes in Human Welfare", "Biodiversity and Conservation", "Molecular Basis of Inheritance",
  ],
  chemistry: [
    "Some Basic Concepts of Chemistry", "Structure of Atom", "Classification of Elements and Periodicity",
    "Chemical Bonding and Molecular Structure", "States of Matter", "Thermodynamics", "Equilibrium",
    "Redox Reactions", "Hydrogen", "Organic Chemistry Basics", "Solid State", "Solutions", "Electrochemistry",
    "Chemical Kinetics", "Surface Chemistry", "p-Block Elements", "d and f Block Elements", "Coordination Compounds",
    "Haloalkanes and Haloarenes", "Alcohols, Phenols and Ethers", "Aldehydes, Ketones and Carboxylic Acids",
    "Amines", "Biomolecules", "Polymers", "Chemistry in Everyday Life",
  ],
  physics: [
    "Physical World and Measurement", "Kinematics", "Laws of Motion", "Work, Energy and Power",
    "Motion of System of Particles and Rigid Body", "Gravitation", "Properties of Bulk Matter", "Thermodynamics",
    "Behaviour of Perfect Gas and Kinetic Theory", "Oscillations", "Waves", "Electrostatics", "Current Electricity",
    "Magnetic Effects of Current and Magnetism", "Electromagnetic Induction and Alternating Currents",
    "Electromagnetic Waves", "Optics", "Dual Nature of Matter and Radiation", "Atoms and Nuclei",
    "Semiconductor Electronics", "Communication Systems",
  ],
  mathematics: [
    "Sets", "Relations and Functions", "Trigonometric Functions", "Complex Numbers and Quadratic Equations",
    "Linear Inequalities", "Permutations and Combinations", "Binomial Theorem", "Sequences and Series",
    "Straight Lines", "Conic Sections", "Limits and Derivatives", "Statistics", "Probability", "Matrices",
    "Determinants", "Continuity and Differentiability", "Applications of Derivatives", "Integrals",
    "Applications of Integrals", "Differential Equations", "Vectors", "Three Dimensional Geometry", "Linear Programming",
  ],
  "computer science": [
    "Introduction to Computer Systems", "Programming Fundamentals", "Data Types and Variables",
    "Control Structures and Loops", "Functions and Modular Programming", "Arrays and Strings",
    "Data Structures: Stacks and Queues", "Data Structures: Linked Lists and Trees", "Object-Oriented Programming",
    "Database Concepts and SQL", "Computer Networks", "Operating Systems Basics", "Algorithms and Complexity",
    "File Handling", "Boolean Algebra and Logic Gates", "Web Technologies and the Internet",
  ],
  english: [
    "Reading Comprehension", "Note Making and Summarising", "Grammar and Usage", "Letter Writing",
    "Essay Writing", "Poetry Appreciation", "Short Story Analysis", "Drama and Dialogue Writing",
    "Debate and Public Speaking", "Report Writing", "Literary Devices and Figures of Speech",
    "Novel Study", "Biography and Autobiography", "Journalistic Writing",
  ],
  history: [
    "Early Societies", "Empires and Civilisations", "Changing Traditions", "Colonialism and the Countryside",
    "Rebels and the Raj", "Framing the Constitution", "The Nationalist Movement", "World Wars and their Impact",
    "The Cold War Era", "Decolonisation and the Rise of New Nations", "Industrialisation", "Revolutions in Europe",
  ],
  geography: [
    "Geomorphology", "Climatology", "Oceanography", "Biogeography", "Human Geography: Population",
    "Human Geography: Migration and Settlements", "Economic Geography", "Transport and Trade",
    "India: Physical Setting", "India: Natural Resources", "Map Work and Spatial Information", "Natural Hazards and Disaster Management",
  ],
  economics: [
    "Introduction to Microeconomics", "Theory of Consumer Behaviour", "Theory of Production and Costs",
    "Market Equilibrium and Forms of Market", "National Income Accounting", "Money and Banking",
    "Determination of Income and Employment", "Government Budget and the Economy", "Balance of Payments",
    "Development Experience of India", "Poverty and Unemployment", "Infrastructure and Human Capital Formation",
  ],
  "environmental science": [
    "Ecosystems and Energy Flow", "Biodiversity and its Conservation", "Natural Resources and their Management",
    "Environmental Pollution", "Climate Change and Global Warming", "Solid Waste Management",
    "Renewable Energy Sources", "Environmental Policy and Legislation", "Sustainable Development",
    "Population and Environment", "Environmental Impact Assessment", "Water and Soil Conservation",
  ],
  psychology: [
    "Introduction to Psychology", "Methods of Enquiry in Psychology", "The Bases of Human Behaviour",
    "Human Development", "Sensory, Attentional and Perceptual Processes", "Learning", "Memory",
    "Thinking", "Motivation and Emotion", "Intelligence and Aptitude", "Self and Personality",
    "Meeting Life's Challenges: Stress and Coping",
  ],
  "political science": [
    "Political Theory: An Introduction", "Freedom and Equality", "Social Justice", "Rights and Citizenship",
    "Nationalism and Secularism", "Indian Constitution at Work", "Electoral Politics in India",
    "Federalism and Local Governance", "Political Parties", "Nation Building in India",
    "The Cold War Era and International Relations", "Contemporary South Asia",
  ],
  sociology: [
    "Introducing Sociology", "Terms, Concepts and their Use", "Understanding Social Institutions",
    "Culture and Socialisation", "Social Stratification", "Social Change and Social Order",
    "The Demographic Structure of Indian Society", "Social Institutions: Continuity and Change",
    "Patterns of Social Inequality", "Rural and Urban Transformation in India", "Globalisation and Social Change",
    "Social Movements",
  ],
  philosophy: [
    "Introduction to Philosophy", "Logic and Reasoning", "Epistemology: Theories of Knowledge",
    "Metaphysics and the Nature of Reality", "Ethics and Moral Philosophy", "Philosophy of Mind",
    "Indian Philosophical Traditions", "Western Philosophical Traditions", "Political Philosophy",
    "Philosophy of Religion", "Aesthetics", "Applied Ethics",
  ],
  statistics: [
    "Collection and Organisation of Data", "Measures of Central Tendency", "Measures of Dispersion",
    "Correlation Analysis", "Regression Analysis", "Probability Theory", "Probability Distributions",
    "Sampling Methods", "Index Numbers", "Time Series Analysis", "Hypothesis Testing", "Analysis of Variance",
  ],
  astronomy: [
    "The Celestial Sphere", "The Solar System", "Stars and Stellar Evolution", "Galaxies and the Milky Way",
    "Cosmology and the Big Bang", "Telescopes and Observational Techniques", "Planetary Science",
    "Black Holes and Neutron Stars", "Exoplanets and the Search for Life", "The Life Cycle of Stars",
    "Astrophysics Fundamentals", "History of Astronomy",
  ],
  accountancy: [
    "Introduction to Accounting", "Accounting Principles and Concepts", "The Accounting Equation",
    "Recording of Transactions: Journal and Ledger", "Bank Reconciliation Statement", "Trial Balance and Rectification of Errors",
    "Depreciation, Provisions and Reserves", "Financial Statements of Sole Proprietorship",
    "Accounting for Partnership Firms", "Accounting for Share Capital", "Financial Statement Analysis",
    "Cash Flow Statement",
  ],
  "business studies": [
    "Nature and Purpose of Business", "Forms of Business Organisation", "Private, Public and Global Enterprises",
    "Business Services", "Emerging Modes of Business", "Social Responsibility of Business",
    "Principles of Management", "Business Environment", "Planning and Organising",
    "Staffing and Directing", "Controlling", "Financial Management and Marketing Management",
  ],
  hindi: [
    "गद्य खंड: कहानी", "गद्य खंड: निबंध", "पद्य खंड: कविता", "व्याकरण: संधि और समास", "व्याकरण: अलंकार",
    "पत्र लेखन", "निबंध लेखन", "अपठित गद्यांश", "अपठित पद्यांश", "मुहावरे और लोकोक्तियाँ", "नाटक और एकांकी",
  ],
  french: [
    "Les Salutations et Présentations", "La Famille et les Relations", "Les Nombres et le Temps",
    "La Nourriture et les Repas", "Les Loisirs et les Sports", "Le Voyage et les Transports",
    "La Maison et le Quartier", "Les Vêtements et la Mode", "La Grammaire: Les Verbes Réguliers",
    "La Grammaire: Les Temps du Passé", "La Culture Francophone",
  ],
  spanish: [
    "Saludos y Presentaciones", "La Familia", "Los Números y la Hora", "La Comida", "Los Deportes y el Ocio",
    "El Viaje y el Transporte", "La Casa y el Barrio", "La Ropa", "Gramática: Verbos Regulares",
    "Gramática: Tiempos Pasados", "La Cultura Hispana",
  ],
  sanskrit: [
    "गद्य भाग", "पद्य भाग", "शब्द रूप", "धातु रूप", "संधि प्रकरण", "समास प्रकरण", "कारक प्रकरण",
    "रचनात्मक कार्य", "संस्कृत साहित्य का इतिहास", "श्लोक व्याख्या",
  ],
  music: [
    "Fundamentals of Music Theory", "Notation Systems", "Ragas and Scales", "Talas and Rhythm",
    "History of Classical Music", "Vocal Techniques", "Instrumental Music", "Composition and Improvisation",
    "World Music Traditions", "Music Appreciation and Analysis",
  ],
  "fine arts": [
    "Elements of Art", "Principles of Design", "History of Indian Art", "History of Western Art",
    "Drawing and Sketching Techniques", "Painting Mediums and Techniques", "Sculpture",
    "Art Appreciation and Criticism", "Modern and Contemporary Art", "Art and Culture",
  ],
  "physical education": [
    "Introduction to Physical Education", "Anatomy and Physiology", "Biomechanics of Sport",
    "Sports Psychology", "Training and Conditioning", "Sports Nutrition", "Rules and Officiating of Games",
    "Yoga and its Benefits", "Sports Injuries and First Aid", "Sports Management and Organisation",
  ],
  "legal studies": [
    "Introduction to Law and Legal Systems", "The Indian Constitution", "Fundamental Rights and Duties",
    "The Judiciary and Court System", "Criminal Law Basics", "Civil Law and Contracts",
    "Family Law", "Human Rights Law", "Legal Profession and Ethics", "Alternative Dispute Resolution",
  ],
  "journalism and mass communication": [
    "Introduction to Mass Communication", "Print Journalism", "Broadcast Journalism",
    "Digital and Online Media", "News Writing and Reporting", "Editing and Layout",
    "Media Ethics and Law", "Public Relations", "Advertising Fundamentals", "Media Research Methods",
  ],
  agriculture: [
    "Introduction to Agriculture", "Soil Science", "Crop Production Techniques", "Plant Nutrition and Fertilisers",
    "Irrigation Methods", "Pest and Disease Management", "Agricultural Economics", "Horticulture",
    "Animal Husbandry", "Sustainable and Organic Farming",
  ],
  "home science": [
    "Food Science and Nutrition", "Human Development Across the Lifespan", "Resource Management",
    "Textiles and Clothing", "Family Studies", "Housing and Interior Design", "Consumer Education",
    "Community Health and Hygiene", "Extension Education", "Entrepreneurship in Home Science",
  ],
  "civil engineering": [
    "Introduction to Civil Engineering", "Building Materials", "Surveying", "Strength of Materials",
    "Structural Analysis", "Concrete Technology", "Geotechnical Engineering", "Transportation Engineering",
    "Environmental Engineering", "Construction Management",
  ],
  "mechanical engineering": [
    "Engineering Mechanics", "Thermodynamics", "Fluid Mechanics", "Strength of Materials",
    "Machine Design", "Manufacturing Processes", "Heat Transfer", "Automobile Engineering",
    "Robotics and Automation", "Industrial Engineering",
  ],
  "electrical engineering": [
    "Circuit Theory", "Electrical Machines", "Power Systems", "Control Systems",
    "Electronics Fundamentals", "Microprocessors", "Power Electronics", "Electrical Measurements",
    "Renewable Energy Systems", "Electrical Safety and Standards",
  ],
  anthropology: [
    "Introduction to Anthropology", "Biological Anthropology", "Social and Cultural Anthropology",
    "Archaeological Anthropology", "Linguistic Anthropology", "Kinship and Marriage",
    "Religion and Ritual", "Anthropological Theories", "Fieldwork Methods", "Applied Anthropology",
  ],
  "nutrition and dietetics": [
    "Basics of Human Nutrition", "Macronutrients", "Micronutrients", "Nutrition Through the Life Cycle",
    "Diet Planning and Meal Management", "Nutritional Assessment", "Diet Therapy for Diseases",
    "Food Safety and Hygiene", "Community Nutrition", "Sports Nutrition",
  ],
};

const QUESTION_TEMPLATES = [
  (t, s) => [`Define ${t} and explain its significance within ${s}.`, `${t} refers to a core concept of ${s} covering its foundational ideas, scope, and relevance to the subject as a whole.`],
  (t, s) => [`What are the key characteristics of ${t}?`, `${t} is characterised by a defined set of principles and features that distinguish it from other topics in ${s}, forming the basis for deeper study.`],
  (t, s) => [`Explain the main principles underlying ${t}.`, `The main principles of ${t} describe how its components interact and why they matter for a broader understanding of ${s}.`],
  (t, s) => [`How is ${t} applied in real-world contexts?`, `${t} has practical applications that connect theoretical study in ${s} to real-world situations and problem solving.`],
  (t, s) => [`What challenges or limitations are commonly associated with ${t}?`, `Students studying ${t} often encounter conceptual or practical challenges, which highlight the limitations and nuances within this area of ${s}.`],
  (t, s) => [`Compare two important aspects of ${t}.`, `Comparing different aspects of ${t} reveals both similarities and contrasts that deepen the understanding of ${s}.`],
  (t, s) => [`Why is the study of ${t} important for students of ${s}?`, `Studying ${t} builds a foundation that supports further learning across other topics within ${s}.`],
  (t, s) => [`Summarise the main ideas covered under ${t}.`, `${t} can be summarised as a set of interconnected ideas that together form an essential part of the ${s} curriculum.`],
  (t, s) => [`Give an example that illustrates a concept from ${t}.`, `A representative example from ${t} helps illustrate how the underlying concept functions within the broader context of ${s}.`],
  (t, s) => [`What questions remain open or are actively studied within ${t}?`, `${t} continues to be an area of active study, with several aspects still being explored further within ${s}.`],
];

function makeTopupQuestion(title, subjectLabel, index) {
  const template = QUESTION_TEMPLATES[index % QUESTION_TEMPLATES.length];
  const [question, answer] = template(title, subjectLabel);
  return { type: "Theory", question, answer };
}

function titleCase(s) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
  const books = await Book.find();
  let touched = 0;
  let addedChapters = 0;
  let addedQuestions = 0;

  for (const book of books) {
    const subject = book.subject;
    const subjectLabel = titleCase(subject);
    const pool = CHAPTER_POOLS[subject] || [];

    const byTitle = new Map();
    const order = [];
    for (const q of book.questions) {
      if (!byTitle.has(q.title)) {
        byTitle.set(q.title, []);
        order.push(q.title);
      }
      byTitle.get(q.title).push(q);
    }

    // Top up chapter count using the pool, skipping titles already present.
    let poolIdx = 0;
    let genericIdx = 1;
    while (order.length < MIN_CHAPTERS) {
      let candidate = pool[poolIdx++];
      if (candidate && !byTitle.has(candidate)) {
        byTitle.set(candidate, []);
        order.push(candidate);
        addedChapters++;
        continue;
      }
      if (candidate) continue; // already exists, try next pool entry
      // pool exhausted: generate a generic-but-labelled extra topic
      const fallback = `${subjectLabel}: Advanced Topics ${genericIdx++}`;
      if (!byTitle.has(fallback)) {
        byTitle.set(fallback, []);
        order.push(fallback);
        addedChapters++;
      }
    }

    // Top up each chapter's question count.
    let changed = false;
    for (const title of order) {
      const qs = byTitle.get(title);
      let n = qs.length;
      let idx = 0;
      while (n < MIN_QUESTIONS) {
        const generated = makeTopupQuestion(title, subjectLabel, idx++);
        qs.push(generated);
        n++;
        addedQuestions++;
        changed = true;
      }
    }

    if (order.length > [...new Set(book.questions.map((q) => q.title))].length) changed = true;

    if (!changed) continue;

    // Rebuild the flat questions array with sequential ids, preserving order
    // of chapters as first encountered / added.
    const rebuilt = [];
    let id = 1;
    for (const title of order) {
      for (const q of byTitle.get(title)) {
        rebuilt.push({
          id: id++,
          title,
          type: q.type,
          question: q.question,
          answer: q.answer,
        });
      }
    }
    book.questions = rebuilt;
    await book.save();
    touched++;
  }

  console.log(`Books touched: ${touched}/${books.length}`);
  console.log(`Chapters added: ${addedChapters}`);
  console.log(`Questions added: ${addedQuestions}`);

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
