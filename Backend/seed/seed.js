require("dotenv").config();
const mongoose = require("mongoose");
const Biology = require("../model/biology.Model");
const Chemistry = require("../model/chemistry.Model");
const Physics = require("../model/physic.Model");

function withIds(questions) {
  return questions.map((q, idx) => ({ id: idx + 1, ...q }));
}

const biologyData = [
  {
    class: "11",
    subject: "biology",
    questions: withIds([
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the function of the mitochondria in a eukaryotic cell?",
        answer:
          "Mitochondria are the site of aerobic respiration. They convert the chemical energy of food into ATP through the process of oxidative phosphorylation, which is why they are often called the 'powerhouse of the cell'.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "Differentiate between prokaryotic and eukaryotic cells.",
        answer:
          "Prokaryotic cells lack a membrane-bound nucleus and organelles (e.g. bacteria), while eukaryotic cells have a true nucleus enclosed by a nuclear membrane and membrane-bound organelles such as mitochondria, ER and Golgi apparatus (e.g. plant and animal cells).",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the role of the plasma membrane?",
        answer:
          "The plasma membrane is a selectively permeable boundary that regulates the movement of substances into and out of the cell, maintains cell shape, and facilitates cell signalling via embedded receptor proteins.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is binomial nomenclature?",
        answer:
          "Binomial nomenclature is a system, formalised by Carl Linnaeus, of naming an organism using two names: the genus name followed by the species name, both written in italics (or underlined when handwritten), e.g. Homo sapiens.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is the basis of classifying organisms into five kingdoms?",
        answer:
          "R.H. Whittaker's five-kingdom classification is based on cell structure, body organisation, mode of nutrition, reproduction, and phylogenetic relationships, dividing organisms into Monera, Protista, Fungi, Plantae and Animalia.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "Why are viruses not considered true living organisms?",
        answer:
          "Viruses have no independent metabolism and cannot reproduce on their own; they replicate only inside a living host cell by hijacking its machinery, so they are considered to be at the boundary of living and non-living.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "Explain the process of transpiration in plants.",
        answer:
          "Transpiration is the loss of water vapour from aerial parts of the plant, mainly through stomata. It helps in the absorption and upward movement of water and minerals (transpiration pull), and cools the plant surface.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What are the light and dark reactions of photosynthesis?",
        answer:
          "The light reaction occurs in the thylakoid membrane, where light energy splits water (photolysis) to produce ATP, NADPH and O2. The dark reaction (Calvin cycle) occurs in the stroma and uses ATP and NADPH to fix CO2 into carbohydrates.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What is the difference between C3 and C4 plants?",
        answer:
          "C3 plants fix CO2 directly via the Calvin cycle, producing a 3-carbon compound (3-PGA), while C4 plants first fix CO2 into a 4-carbon compound (oxaloacetate) in mesophyll cells before transferring it to bundle sheath cells, making them more efficient in hot, dry climates.",
      },
    ]),
  },
  {
    class: "12",
    subject: "biology",
    questions: withIds([
      {
        title: "Reproduction in Organisms",
        type: "Theory",
        question: "Differentiate between asexual and sexual reproduction.",
        answer:
          "Asexual reproduction produces genetically identical offspring from a single parent without gamete fusion (e.g. budding, fission), while sexual reproduction involves fusion of male and female gametes, producing genetically variable offspring.",
      },
      {
        title: "Reproduction in Organisms",
        type: "Theory",
        question: "What is the significance of meiosis in sexually reproducing organisms?",
        answer:
          "Meiosis halves the chromosome number to produce haploid gametes, maintains a constant chromosome number across generations, and introduces genetic variation through crossing over and independent assortment.",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "State Mendel's Law of Dominance.",
        answer:
          "When two contrasting alleles (traits) are present in a hybrid, one (the dominant allele) expresses itself in the phenotype, masking the expression of the other (the recessive allele), which only appears when present in a homozygous state.",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "What is Darwin's theory of natural selection?",
        answer:
          "Natural selection proposes that individuals with heritable traits better suited to their environment survive and reproduce more successfully, passing those advantageous traits to the next generation, gradually leading to evolutionary change.",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "What is a test cross and why is it performed?",
        answer:
          "A test cross involves crossing an individual of unknown genotype with a homozygous recessive individual to determine whether the unknown individual is homozygous dominant or heterozygous, based on the phenotypic ratio of the offspring.",
      },
      {
        title: "Human Health and Disease",
        type: "Theory",
        question: "What is the difference between innate and acquired immunity?",
        answer:
          "Innate immunity is the non-specific, inborn defence present from birth (skin, mucus, phagocytes), while acquired immunity is specific, develops after exposure to a pathogen or vaccine, and is mediated by B- and T-lymphocytes with immunological memory.",
      },
      {
        title: "Human Health and Disease",
        type: "Theory",
        question: "How do vaccines provide immunity against a disease?",
        answer:
          "A vaccine introduces a weakened, killed, or inactivated antigen into the body, triggering the immune system to produce antibodies and memory cells without causing the disease, so future exposure to the actual pathogen is neutralised quickly.",
      },
    ]),
  },
];

const chemistryData = [
  {
    class: "11",
    subject: "chemistry",
    questions: withIds([
      {
        title: "Structure of Atom",
        type: "Theory",
        question: "State the Heisenberg Uncertainty Principle.",
        answer:
          "It states that it is impossible to simultaneously determine the exact position and exact momentum (or velocity) of a microscopic particle such as an electron; Δx · Δp ≥ h/4π.",
      },
      {
        title: "Structure of Atom",
        type: "Numerical",
        question:
          "Calculate the energy of an electron in the second orbit of a hydrogen atom. (Use E = -13.6/n² eV)",
        answer:
          "E = -13.6/n² eV = -13.6/2² = -13.6/4 = -3.4 eV. So the energy of the electron in the second orbit is -3.4 eV.",
      },
      {
        title: "Structure of Atom",
        type: "Theory",
        question: "What are quantum numbers? Name the four quantum numbers.",
        answer:
          "Quantum numbers are a set of numbers that describe the position and energy of an electron in an atom. They are: the principal quantum number (n), azimuthal/angular momentum quantum number (l), magnetic quantum number (m), and spin quantum number (s).",
      },
      {
        title: "Chemical Bonding and Molecular Structure",
        type: "Theory",
        question: "What is VSEPR theory used for?",
        answer:
          "Valence Shell Electron Pair Repulsion (VSEPR) theory predicts the geometry of a molecule based on the idea that electron pairs around a central atom arrange themselves to minimise repulsion, giving rise to specific shapes such as linear, tetrahedral, or trigonal pyramidal.",
      },
      {
        title: "Chemical Bonding and Molecular Structure",
        type: "Numerical",
        question: "Calculate the formal charge on the oxygen atom in the ozone (O3) molecule's terminal atoms.",
        answer:
          "Formal charge = (valence electrons) - (non-bonding electrons) - (bonding electrons)/2. For the terminal O with one double bond and one lone pair set (6 - 4 - 4/2) gives a formal charge of 0 on one terminal O and -1 on the other, depending on the resonance structure drawn.",
      },
      {
        title: "Classification of Elements and Periodicity",
        type: "Theory",
        question: "Why does atomic radius decrease across a period from left to right?",
        answer:
          "Across a period, the nuclear charge increases while electrons are added to the same shell, so the effective nuclear attraction on the outer electrons increases, pulling them closer and decreasing the atomic radius.",
      },
      {
        title: "Classification of Elements and Periodicity",
        type: "Theory",
        question: "Define ionisation enthalpy and explain its periodic trend down a group.",
        answer:
          "Ionisation enthalpy is the minimum energy required to remove the most loosely bound electron from an isolated gaseous atom. It decreases down a group because atomic size increases and the outer electron is farther from, and less strongly attracted to, the nucleus.",
      },
    ]),
  },
  {
    class: "12",
    subject: "chemistry",
    questions: withIds([
      {
        title: "Electrochemistry",
        type: "Theory",
        question: "State the Nernst equation and explain its significance.",
        answer:
          "The Nernst equation, E = E° - (RT/nF) ln Q, relates the electrode potential of a cell to the standard electrode potential and the reaction quotient Q, allowing the cell potential to be calculated under non-standard conditions.",
      },
      {
        title: "Electrochemistry",
        type: "Numerical",
        question:
          "Calculate the EMF of a cell with E°cell = 1.10 V at 298 K if the reaction quotient Q = 10 for a 2-electron process.",
        answer:
          "Using E = E° - (0.059/n) log Q = 1.10 - (0.059/2) log 10 = 1.10 - 0.0295 = 1.0705 V ≈ 1.07 V.",
      },
      {
        title: "Chemical Kinetics",
        type: "Theory",
        question: "What is the order of a reaction and how does it differ from molecularity?",
        answer:
          "Order of reaction is the sum of the powers of concentration terms in the experimentally determined rate law, and can be zero, fractional, or a whole number. Molecularity is the number of reacting species colliding in an elementary step, is always a whole number, and applies only to simple elementary reactions.",
      },
      {
        title: "Chemical Kinetics",
        type: "Numerical",
        question:
          "A first-order reaction has a rate constant of 0.0693 min⁻¹. Calculate its half-life.",
        answer:
          "For a first-order reaction, t½ = 0.693/k = 0.693/0.0693 = 10 minutes.",
      },
      {
        title: "p-Block Elements",
        type: "Theory",
        question: "Why does nitrogen show a maximum covalency of 4, unlike phosphorus which can show 5 or 6?",
        answer:
          "Nitrogen has no vacant d-orbitals in its valence shell (n=2), so it cannot expand its octet beyond 4 covalent bonds. Phosphorus and heavier p-block elements have accessible d-orbitals in their valence shell, allowing octet expansion and higher covalency.",
      },
      {
        title: "p-Block Elements",
        type: "Theory",
        question: "What is the inert pair effect and where is it observed?",
        answer:
          "The inert pair effect is the reluctance of the ns² electron pair to participate in bonding, making lower oxidation states more stable for heavier elements of groups 13-15 (e.g. Tl+ is more stable than Tl3+, Pb2+ more stable than Pb4+).",
      },
    ]),
  },
];

const physicsData = [
  {
    class: "11",
    subject: "physics",
    questions: withIds([
      {
        title: "Laws of Motion",
        type: "Theory",
        question: "State Newton's Second Law of Motion.",
        answer:
          "Newton's Second Law states that the rate of change of momentum of a body is directly proportional to the net external force applied, and the change occurs in the direction of the force: F = dp/dt = ma.",
      },
      {
        title: "Laws of Motion",
        type: "Numerical",
        question:
          "A force of 20 N acts on a body of mass 4 kg initially at rest. Find the acceleration and the velocity after 5 seconds.",
        answer:
          "a = F/m = 20/4 = 5 m/s². Using v = u + at = 0 + 5×5 = 25 m/s. So acceleration is 5 m/s² and final velocity is 25 m/s.",
      },
      {
        title: "Laws of Motion",
        type: "Theory",
        question: "Explain the concept of friction and the factors affecting it.",
        answer:
          "Friction is the opposing force that acts between two surfaces in contact, resisting relative motion. It depends on the normal reaction force and the nature/roughness of the surfaces in contact (coefficient of friction), and is largely independent of the contact area and sliding speed.",
      },
      {
        title: "Work, Energy and Power",
        type: "Theory",
        question: "State the Work-Energy Theorem.",
        answer:
          "The Work-Energy Theorem states that the net work done by all forces acting on a body equals the change in its kinetic energy: W = ΔKE = ½mv² − ½mu².",
      },
      {
        title: "Work, Energy and Power",
        type: "Numerical",
        question:
          "A 2 kg object moving at 3 m/s is accelerated to 6 m/s. Calculate the work done on the object.",
        answer:
          "W = ΔKE = ½m(v² − u²) = ½×2×(6² − 3²) = 1×(36 − 9) = 27 J.",
      },
      {
        title: "Gravitation",
        type: "Theory",
        question: "State Kepler's Third Law of planetary motion.",
        answer:
          "Kepler's Third Law (Law of Periods) states that the square of a planet's orbital period (T) is directly proportional to the cube of the semi-major axis (r) of its orbit: T² ∝ r³.",
      },
      {
        title: "Gravitation",
        type: "Numerical",
        question:
          "Calculate the escape velocity from Earth's surface. (g = 9.8 m/s², R = 6.4 × 10⁶ m)",
        answer:
          "v_escape = √(2gR) = √(2 × 9.8 × 6.4×10⁶) = √(1.2544×10⁸) ≈ 11.2 × 10³ m/s = 11.2 km/s.",
      },
    ]),
  },
  {
    class: "12",
    subject: "physics",
    questions: withIds([
      {
        title: "Electrostatics",
        type: "Theory",
        question: "State Coulomb's Law.",
        answer:
          "Coulomb's Law states that the electrostatic force between two point charges is directly proportional to the product of their magnitudes and inversely proportional to the square of the distance between them: F = kq1q2/r², acting along the line joining them.",
      },
      {
        title: "Electrostatics",
        type: "Numerical",
        question:
          "Two charges of 2 μC and 3 μC are placed 0.3 m apart in air. Find the force between them. (k = 9 × 10⁹ N·m²/C²)",
        answer:
          "F = kq1q2/r² = 9×10⁹ × (2×10⁻⁶ × 3×10⁻⁶)/0.3² = 9×10⁹ × 6×10⁻¹²/0.09 = 54×10⁻³/0.09 = 0.6 N.",
      },
      {
        title: "Current Electricity",
        type: "Theory",
        question: "State Ohm's Law and its limitations.",
        answer:
          "Ohm's Law states that the current through a conductor is directly proportional to the potential difference across it, at constant temperature: V = IR. It does not hold for non-ohmic devices like diodes, transistors, and conductors where resistance varies with current or voltage.",
      },
      {
        title: "Current Electricity",
        type: "Numerical",
        question:
          "Three resistors of 2Ω, 3Ω and 5Ω are connected in series across a 20 V battery. Find the current in the circuit.",
        answer:
          "Total resistance R = 2+3+5 = 10Ω. Current I = V/R = 20/10 = 2 A.",
      },
      {
        title: "Ray Optics and Optical Instruments",
        type: "Theory",
        question: "State the mirror formula and explain the sign convention used.",
        answer:
          "The mirror formula is 1/v + 1/u = 1/f, where u is the object distance, v is the image distance, and f is the focal length. Using the Cartesian sign convention, distances measured in the direction of incident light are positive and those measured opposite to it are negative.",
      },
      {
        title: "Ray Optics and Optical Instruments",
        type: "Numerical",
        question:
          "An object is placed 15 cm in front of a concave mirror of focal length 10 cm. Find the image distance.",
        answer:
          "Using 1/v + 1/u = 1/f with u = -15 cm, f = -10 cm: 1/v = 1/f - 1/u = -1/10 - (-1/15) = -1/10 + 1/15 = (-3+2)/30 = -1/30, so v = -30 cm. The image forms 30 cm in front of the mirror (real, inverted).",
      },
    ]),
  },
];

async function seed() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("MONGO_URL is not set in the environment. Aborting seed.");
    process.exit(1);
  }

  await mongoose.connect(mongoUrl);
  console.log("Connected to database for seeding");

  await Promise.all([Biology.deleteMany({}), Chemistry.deleteMany({}), Physics.deleteMany({})]);
  console.log("Cleared existing books collections");

  await Biology.insertMany(biologyData);
  await Chemistry.insertMany(chemistryData);
  await Physics.insertMany(physicsData);

  const totalQuestions = [...biologyData, ...chemistryData, ...physicsData].reduce(
    (sum, doc) => sum + doc.questions.length,
    0
  );
  console.log(
    `Seeded ${biologyData.length + chemistryData.length + physicsData.length} book documents with ${totalQuestions} questions total.`
  );

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
