require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("../model/book.Model");

function withIds(questions) {
  return questions.map((q, idx) => ({ id: idx + 1, ...q }));
}

function books(subject, entries) {
  return entries.map((e) => ({ subject, class: e.class, questions: withIds(e.questions) }));
}

// ---------------------------------------------------------------------------
// BIOLOGY
// ---------------------------------------------------------------------------
const biologyData = books("biology", [
  {
    class: "11",
    questions: [
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is binomial nomenclature?",
        answer:
          "Binomial nomenclature is a system, formalised by Carl Linnaeus, of naming an organism using two names: the genus name followed by the species name, both written in italics (or underlined when handwritten), e.g. Homo sapiens. The genus name starts with a capital letter and the species name with a lowercase letter, giving every organism a unique, universally recognised scientific identity regardless of local or common names.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is the basis of classifying organisms into five kingdoms?",
        answer:
          "R.H. Whittaker's five-kingdom classification (1969) is based on cell structure (prokaryotic vs eukaryotic), body organisation (unicellular vs multicellular), mode of nutrition (autotrophic, heterotrophic, saprophytic), reproduction, and phylogenetic relationships. It divides organisms into Monera (bacteria), Protista (unicellular eukaryotes), Fungi, Plantae and Animalia, replacing the older two-kingdom system that could not accommodate organisms like fungi and bacteria properly.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "Why are viruses not considered true living organisms?",
        answer:
          "Viruses have no independent metabolism, no cytoplasm or organelles, and cannot reproduce on their own; they replicate only inside a living host cell by injecting their genetic material (DNA or RNA) and hijacking the host's ribosomes and enzymes to make new viral particles. Outside a host, a virus can be crystallised like a chemical substance, so they are considered to exist at the boundary between living and non-living matter.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is a taxonomic hierarchy? List its categories from highest to lowest.",
        answer:
          "A taxonomic hierarchy is the ranked classification of organisms into nested categories, where each higher category includes one or more of the lower ones. From the broadest to the most specific, the ranks are: Kingdom, Phylum (Division for plants), Class, Order, Family, Genus, Species. For example, humans are classified as Kingdom Animalia, Phylum Chordata, Class Mammalia, Order Primates, Family Hominidae, Genus Homo, Species sapiens.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is the difference between a herbarium and a botanical garden?",
        answer:
          "A herbarium is a collection of dried, pressed, and preserved plant specimens, systematically mounted on sheets and labelled with their scientific names, collection site, date, and collector's details, serving as a permanent reference record used for plant identification and taxonomic research. A botanical garden is a living collection of actively growing plants, cultivated and maintained in their natural, living state for scientific study, conservation, and public education, allowing visitors and researchers to observe a plant's full growth habit, flowering, and development over time, which a dried herbarium specimen cannot show.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What are the key characteristics that define the kingdom Fungi?",
        answer:
          "Organisms in the kingdom Fungi are eukaryotic, generally non-green (lacking chlorophyll) and therefore heterotrophic, obtaining nutrition either as saprophytes (by decomposing dead organic matter) or as parasites (by feeding on a living host). Their cell walls are made of a tough polysaccharide called chitin rather than cellulose (unlike plants), their body is typically organised as a network of thread-like filaments called hyphae which together form a mass called mycelium, and they reproduce through spores formed by various asexual and sexual methods.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is the difference between a species and a genus in taxonomic classification?",
        answer:
          "A species is the most basic and specific unit of taxonomic classification, referring to a group of organisms that are capable of interbreeding with one another under natural conditions to produce fertile offspring, and that are reproductively isolated from other such groups. A genus is a broader taxonomic category that groups together one or more closely related species that share a number of similar characteristics and are believed to have evolved from a common recent ancestor; for example, the genus Panthera includes the distinct species lion (Panthera leo), tiger (Panthera tigris), and leopard (Panthera pardus).",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What criteria are used to classify organisms into the five kingdoms besides cell structure?",
        answer:
          "Beyond the basic distinction between prokaryotic and eukaryotic cell structure, Whittaker's five-kingdom system also considers the level of body organisation (whether an organism is unicellular, colonial, or truly multicellular with specialised tissues), the mode of nutrition (whether an organism is photosynthetic/autotrophic, absorptive/saprophytic as in fungi, or ingestive/heterotrophic as in animals), the type of life cycle and reproduction employed, and the broader phylogenetic relationships and evolutionary history inferred between different groups of organisms.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What distinguishes bryophytes from pteridophytes among plants?",
        answer:
          "Bryophytes (such as mosses and liverworts) are relatively simple, typically small plants that lack true vascular tissue (no proper xylem or phloem) and true roots, stems, or leaves, restricting them mostly to moist habitats since they depend on surface water for processes like fertilisation. Pteridophytes (such as ferns) represent an evolutionary advance over bryophytes, possessing true vascular tissue that allows them to grow larger and transport water and nutrients more efficiently, along with true roots, stems, and leaves, though like bryophytes they still require water for the motile sperm to reach and fertilise the egg.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "Why are gymnosperms called 'naked-seeded' plants?",
        answer:
          "Gymnosperms, a term derived from Greek words meaning 'naked seed', are called this because their seeds develop directly on the exposed surface of modified leaf-like structures (such as the scales of a cone) rather than being enclosed and protected within a fruit, as is the case in angiosperms (flowering plants). This exposed arrangement means gymnosperm seeds lack the protective fruit covering, though they are often still protected to some degree by the tough, woody cone structures in which they develop, such as in conifers like pine trees.",
      },
      {
        title: "Diversity in the Living World",
        type: "Theory",
        question: "What is the key evolutionary advantage that angiosperms have over gymnosperms?",
        answer:
          "Angiosperms (flowering plants) have a key evolutionary advantage over gymnosperms in that their seeds develop enclosed and protected within an ovary, which later matures into a fruit, offering the developing seed much better protection and, in many species, aiding its dispersal (for example, through animals eating the fruit and later depositing the seeds elsewhere). Angiosperms also typically reproduce through flowers that can attract specific pollinators, such as insects and birds, enabling more efficient, targeted cross-pollination compared to the wind-pollination relied upon by most gymnosperms, which has contributed to angiosperms becoming by far the most diverse and dominant group of plants on Earth today.",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "What are the four basic types of animal tissues?",
        answer:
          "The four basic animal tissue types are: epithelial tissue, which covers body surfaces and lines internal cavities, providing protection and absorption; connective tissue, which binds and supports organs (e.g. bone, blood, cartilage); muscular tissue, made of contractile fibres (skeletal, smooth, cardiac) responsible for movement; and neural tissue, composed of neurons and glial cells that generate and conduct electrical impulses for coordination.",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "Differentiate between a meristematic tissue and a permanent tissue in plants.",
        answer:
          "Meristematic tissue consists of small, thin-walled, actively dividing and undifferentiated cells located at growing regions such as root tips, shoot tips (apical meristem), and the lateral cambium, and is responsible for the plant's growth in length and girth. Permanent tissue arises when meristematic cells lose the ability to divide and become differentiated to perform a specific, fixed function, such as xylem (water conduction) or phloem (food conduction), and can be simple (one cell type) or complex (multiple cell types working together).",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "What is the difference between xylem and phloem?",
        answer:
          "Xylem is a complex permanent tissue made of tracheids, vessels, xylem fibres and xylem parenchyma; it conducts water and dissolved minerals upward from the roots to the leaves (unidirectional flow) and also provides mechanical strength to the plant body. Phloem is made of sieve tubes, companion cells, phloem fibres and phloem parenchyma; it transports food (mainly sucrose) manufactured in the leaves to other parts of the plant, and unlike xylem, this translocation can occur in both upward and downward directions depending on where the food is needed.",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "Describe the structure and function of a neuron.",
        answer:
          "A neuron consists of a cell body (soma) containing the nucleus and most organelles, short branching dendrites that receive signals from other neurons, and a single long axon, often covered by a myelin sheath, that carries the electrical impulse away from the cell body towards the next neuron or an effector organ. At the axon's end, synaptic knobs release neurotransmitters across a synapse to pass the signal on, making the neuron the structural and functional unit of the nervous system responsible for receiving, processing and transmitting information.",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "What is the difference between simple epithelium and compound epithelium?",
        answer:
          "Simple epithelium is composed of only a single layer of cells, and because it is thin, it is typically found lining surfaces where filtration, absorption, or secretion needs to occur efficiently, such as the lining of blood vessels and the air sacs of the lungs. Compound epithelium is composed of multiple layers of cells stacked on top of one another, which sacrifices some efficiency in absorption and secretion but provides much greater mechanical protection against physical stress, chemical damage, and abrasion, which is why it is found covering surfaces like the skin and lining the mouth.",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "What is the function of the apical meristem in plants?",
        answer:
          "The apical meristem is a region of actively dividing, undifferentiated cells located at the very tips of a plant's roots and shoots. Its primary function is to drive the plant's primary growth — that is, growth in length — by continuously producing new cells that subsequently elongate and differentiate into the various mature tissues of the root or shoot, allowing the plant to extend deeper into the soil and taller toward sunlight over its lifetime.",
      },
      {
        title: "Structural Organisation in Animals and Plants",
        type: "Theory",
        question: "What is the difference between a taproot system and a fibrous root system?",
        answer:
          "A taproot system consists of one single, dominant primary root that grows thick and deep into the soil, with smaller lateral roots branching off from it; it is typically found in dicotyledonous plants and is often well-suited for reaching deep water sources and storing food reserves (as seen in carrots). A fibrous root system consists of many thin, similarly sized roots that branch out from the base of the stem rather than from one dominant root, forming a dense, shallow network; it is typically found in monocotyledonous plants, such as grasses, and is effective at binding topsoil and absorbing water and nutrients across a wide shallow area.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the function of the mitochondria in a eukaryotic cell?",
        answer:
          "Mitochondria are double-membraned organelles and the principal site of aerobic respiration. The outer membrane is smooth while the inner membrane is folded into cristae that increase surface area for the electron transport chain; here, the chemical energy stored in food (glucose) is converted step-by-step into ATP through glycolysis byproducts entering the Krebs cycle and oxidative phosphorylation. Because they generate most of the cell's usable energy, mitochondria are often called the 'powerhouse of the cell', and cells with higher energy demands (like muscle cells) contain more of them.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "Differentiate between prokaryotic and eukaryotic cells.",
        answer:
          "Prokaryotic cells (e.g. bacteria, cyanobacteria) lack a membrane-bound nucleus — their genetic material lies free in the cytoplasm as a nucleoid — and have no membrane-bound organelles; they are generally smaller (1-10 micrometres) and simpler, with ribosomes being their only major organelle. Eukaryotic cells (e.g. plant and animal cells) have a true nucleus enclosed by a nuclear envelope and contain membrane-bound organelles such as mitochondria, endoplasmic reticulum, Golgi apparatus and (in plants) chloroplasts, allowing compartmentalised and more complex cellular functions.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the role of the plasma membrane?",
        answer:
          "The plasma membrane is a thin, selectively permeable boundary made of a phospholipid bilayer embedded with proteins (the fluid mosaic model) that regulates the movement of substances into and out of the cell via diffusion, osmosis, and active or facilitated transport. Besides controlling exchange, it maintains the cell's shape and integrity, and its embedded receptor proteins allow the cell to detect hormones and other signalling molecules, enabling communication with its environment and other cells.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the function of ribosomes and where are they found?",
        answer:
          "Ribosomes are small, dense, non-membrane-bound structures made of ribosomal RNA and proteins, and they are the site of protein synthesis, where they translate the codon sequence of mRNA into a specific chain of amino acids (a polypeptide) with the help of tRNA. They are found either free in the cytoplasm, where they synthesise proteins used within the cell, or attached to the rough endoplasmic reticulum, where they synthesise proteins destined for secretion or membrane insertion; smaller versions (70S) are also found inside mitochondria and chloroplasts.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the role of the Golgi apparatus in a cell?",
        answer:
          "The Golgi apparatus is a stack of flattened, membrane-bound sacs that functions as the cell's packaging and distribution centre, receiving proteins and lipids synthesised by the endoplasmic reticulum on its 'cis' face. As these molecules pass through the stack, the Golgi apparatus modifies them further — for example by adding sugar chains (glycosylation) — before sorting, packaging them into membrane-bound vesicles at its 'trans' face, and dispatching them to their correct final destination, whether that is another organelle, the plasma membrane, or secretion outside the cell entirely.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What is the function of lysosomes, and why are they sometimes called 'suicide bags'?",
        answer:
          "Lysosomes are membrane-bound organelles containing a range of powerful hydrolytic (digestive) enzymes capable of breaking down proteins, lipids, nucleic acids, and carbohydrates; they digest worn-out cell organelles, food particles taken in by the cell, and foreign invaders such as bacteria. They are sometimes nicknamed 'suicide bags' because, if a lysosome's membrane ruptures within the cell, the powerful enzymes it contains are released into the cytoplasm and can begin digesting the cell's own internal components, potentially causing the cell to self-destruct.",
      },
      {
        title: "Cell Structure and Function",
        type: "Theory",
        question: "What distinguishes a plant cell from an animal cell?",
        answer:
          "A plant cell has several features typically absent in an animal cell: a rigid cell wall made of cellulose surrounding the plasma membrane, providing extra structural support and protection; large, often centrally located vacuoles that help maintain turgor pressure and store water and nutrients; and chloroplasts, the organelles responsible for photosynthesis. Animal cells, by contrast, lack a cell wall and chloroplasts, generally have smaller or no prominent vacuoles, and often contain centrioles involved in cell division, which are typically absent in most plant cells.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "Explain the process of transpiration in plants.",
        answer:
          "Transpiration is the loss of water vapour from the aerial (above-ground) parts of a plant, occurring mainly through pores called stomata on the leaf surface, and to a lesser extent through the cuticle and lenticels. As water evaporates from the mesophyll cells into the sub-stomatal cavity and diffuses out, it creates a negative pressure (transpiration pull) that draws water and dissolved minerals upward through the xylem from the roots, and it also helps cool the plant by the loss of latent heat of vaporisation.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What are the light and dark reactions of photosynthesis?",
        answer:
          "The light reaction (also called the light-dependent reaction) occurs in the thylakoid membrane of the chloroplast, where chlorophyll absorbs light energy to split water molecules (photolysis), releasing oxygen as a byproduct and generating ATP and NADPH. The dark reaction (Calvin cycle, light-independent) occurs in the stroma and does not directly require light; it uses the ATP and NADPH produced in the light reaction to fix atmospheric CO2 into organic carbohydrate molecules through a cyclic series of enzyme-catalysed steps.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What is the difference between C3 and C4 plants?",
        answer:
          "C3 plants (e.g. rice, wheat) fix atmospheric CO2 directly via the enzyme RuBisCO in the Calvin cycle, producing a stable 3-carbon compound called 3-phosphoglycerate (3-PGA) as the first product, but RuBisCO can also bind oxygen, leading to energy-wasting photorespiration in hot conditions. C4 plants (e.g. maize, sugarcane) first fix CO2 into a 4-carbon compound (oxaloacetate) using PEP carboxylase in mesophyll cells, then shuttle it to bundle sheath cells where CO2 is released at a high concentration for the Calvin cycle, minimising photorespiration and making C4 plants more efficient in hot, dry, high-light environments.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What is respiration and how does aerobic respiration differ from anaerobic respiration?",
        answer:
          "Respiration is the catabolic, oxidative breakdown of organic food molecules (mainly glucose) inside cells to release chemical energy stored in their bonds, which is captured as ATP. Aerobic respiration requires oxygen as the final electron acceptor and completely oxidises one glucose molecule to 6 CO2 and 6 H2O via glycolysis, the Krebs cycle, and oxidative phosphorylation, releasing a large amount of energy (approximately 36-38 ATP). Anaerobic respiration (fermentation) occurs without oxygen, stops after glycolysis, and produces incomplete breakdown products such as ethanol and CO2 (in yeast) or lactic acid (in muscle cells), releasing only about 2 ATP per glucose molecule.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What is the role of stomata in plant physiology?",
        answer:
          "Stomata are tiny pores, usually found most abundantly on the underside of leaves, each flanked by a pair of specialised guard cells that can swell or shrink to open or close the pore. Through this opening and closing mechanism, stomata regulate the vital exchange of gases between the plant and its environment — allowing carbon dioxide to enter for photosynthesis and oxygen to exit as a byproduct — while also controlling the rate of water loss through transpiration, closing to conserve water during hot, dry conditions and opening to allow gas exchange when water is more available.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What is the role of auxins as a plant hormone?",
        answer:
          "Auxins are a class of plant growth hormones primarily responsible for promoting cell elongation, particularly in shoots, and they play a key role in phenomena such as phototropism (bending toward light) and gravitropism (growth response to gravity) by becoming unevenly distributed across a stem or root, causing one side to elongate faster than the other. Auxins also promote the formation of lateral and adventitious roots, and in high concentrations, they are used commercially in synthetic form as selective weed killers, since an overdose of auxin disrupts normal growth in broad-leaved plants.",
      },
      {
        title: "Plant Physiology",
        type: "Theory",
        question: "What is photoperiodism in plants?",
        answer:
          "Photoperiodism is the physiological response of a plant to the relative length of day and night (the photoperiod), which many plant species use as an environmental cue to time major developmental events, most notably flowering. Based on this response, plants are often classified as short-day plants (which flower when day length falls below a certain critical duration), long-day plants (which flower when day length exceeds a certain critical duration), or day-neutral plants (whose flowering is unaffected by day length and is instead triggered by other factors such as age).",
      },
      {
        title: "Human Physiology: Digestion and Absorption",
        type: "Theory",
        question: "What is the role of bile in digestion?",
        answer:
          "Bile is a greenish-yellow fluid produced continuously by the liver and stored and concentrated in the gallbladder until it is released into the duodenum. It contains bile salts that emulsify large fat globules into much smaller droplets, dramatically increasing their surface area so that the enzyme lipase can act on them more efficiently, and it also helps neutralise the acidic chyme arriving from the stomach, creating a favourable pH for intestinal enzymes to work.",
      },
      {
        title: "Human Physiology: Digestion and Absorption",
        type: "Theory",
        question: "Name the major digestive enzymes secreted by the pancreas and their functions.",
        answer:
          "The pancreas secretes pancreatic juice containing three major groups of enzymes into the duodenum: trypsin and chymotrypsin (secreted as inactive precursors and activated in the intestine), which break down proteins into smaller peptides; pancreatic amylase, which hydrolyses starch into maltose; and lipase, which breaks down emulsified fats into fatty acids and glycerol, making this the single most important source of digestive enzymes in the body.",
      },
      {
        title: "Human Physiology: Digestion and Absorption",
        type: "Theory",
        question: "How is protein digestion initiated in the stomach?",
        answer:
          "Protein digestion in the stomach begins when gastric glands secrete pepsinogen, an inactive enzyme precursor, along with hydrochloric acid. The hydrochloric acid lowers the stomach's pH to a strongly acidic level, which both helps unfold (denature) the protein's structure to expose it for digestion and converts the inactive pepsinogen into its active form, pepsin, which then begins breaking the proteins down into smaller polypeptide chains.",
      },
      {
        title: "Human Physiology: Digestion and Absorption",
        type: "Theory",
        question: "What is the function of villi and microvilli in the small intestine?",
        answer:
          "Villi are tiny, finger-like projections covering the inner lining of the small intestine, and microvilli are even smaller, hair-like projections covering the surface of each individual villus cell. Together, this two-tiered structure dramatically increases the small intestine's internal surface area, maximising its capacity to absorb digested nutrients — such as glucose, amino acids, and fatty acids — efficiently into the bloodstream and lymphatic system.",
      },
      {
        title: "Human Physiology: Breathing and Exchange of Gases",
        type: "Theory",
        question: "Describe the mechanism of inspiration and expiration in humans.",
        answer:
          "During inspiration, the diaphragm contracts and flattens downward while the external intercostal muscles contract and lift the ribcage up and outward, increasing the volume of the thoracic cavity; this decreases the air pressure inside the lungs below atmospheric pressure, so air flows in. During expiration, the diaphragm relaxes and domes upward while the external intercostal muscles relax, decreasing thoracic volume and increasing the internal pressure above atmospheric pressure, pushing air out; normal expiration is a largely passive, elastic recoil process.",
      },
      {
        title: "Human Physiology: Breathing and Exchange of Gases",
        type: "Theory",
        question: "How is oxygen transported in human blood?",
        answer:
          "About 97% of the oxygen absorbed in the lungs is transported bound reversibly to the iron-containing haemoglobin pigment inside red blood cells, forming oxyhaemoglobin; each haemoglobin molecule can bind up to four oxygen molecules, and the degree of binding depends on the partial pressure of oxygen (described by the oxygen dissociation curve). The remaining roughly 3% of oxygen is simply dissolved directly in the blood plasma, which alone would be far too little to meet the body's metabolic demands.",
      },
      {
        title: "Human Physiology: Breathing and Exchange of Gases",
        type: "Theory",
        question: "What is the structural and functional significance of alveoli in the lungs?",
        answer:
          "Alveoli are tiny, thin-walled, balloon-like air sacs clustered at the very ends of the respiratory tree within the lungs, and there are hundreds of millions of them in a pair of human lungs. Their huge combined number gives the lungs an enormous total surface area for gas exchange, and because each alveolus is surrounded by a dense network of capillaries and has an extremely thin wall (often just one cell thick), oxygen and carbon dioxide can diffuse across it very rapidly and efficiently between the air and the blood.",
      },
      {
        title: "Human Physiology: Breathing and Exchange of Gases",
        type: "Theory",
        question: "How is carbon dioxide mainly transported from the body's tissues back to the lungs?",
        answer:
          "The majority of carbon dioxide produced by the body's tissues, roughly 70%, is transported in the blood plasma in the form of bicarbonate ions, formed when CO2 combines with water inside red blood cells (a reaction catalysed by the enzyme carbonic anhydrase) to form carbonic acid, which then dissociates into bicarbonate and hydrogen ions. A smaller portion is carried bound directly to haemoglobin (forming carbaminohaemoglobin), and only a small remaining fraction, about 7%, is transported simply dissolved in the blood plasma.",
      },
      {
        title: "Human Physiology: Body Fluids and Circulation",
        type: "Theory",
        question: "What is the function of platelets in blood?",
        answer:
          "Platelets (thrombocytes) are small, disc-shaped cell fragments produced in the bone marrow that play a central role in haemostasis (stopping bleeding). When a blood vessel is injured, platelets rapidly adhere to the exposed collagen at the wound site, aggregate together to form a temporary platelet plug, and release clotting factors that trigger a cascade reaction converting fibrinogen into fibrin threads, forming a stable clot that seals the wound and prevents excessive blood loss.",
      },
      {
        title: "Human Physiology: Body Fluids and Circulation",
        type: "Theory",
        question: "Describe the path of blood flow through the human heart in one complete cycle.",
        answer:
          "Deoxygenated blood from the body enters the right atrium via the superior and inferior vena cava, passes through the tricuspid valve into the right ventricle, and is pumped through the pulmonary valve into the pulmonary artery towards the lungs for oxygenation. Oxygenated blood returns from the lungs via the pulmonary veins into the left atrium, passes through the bicuspid (mitral) valve into the left ventricle, and is finally pumped through the aortic valve into the aorta to be distributed throughout the body, completing the double circulation (pulmonary and systemic) characteristic of mammals.",
      },
      {
        title: "Human Physiology: Excretory Products and their Elimination",
        type: "Theory",
        question: "What is the functional unit of the human kidney and what is its basic role?",
        answer:
          "The nephron is the structural and functional unit of the kidney, and each kidney contains roughly a million of them. Each nephron begins with a glomerulus (a tuft of capillaries) enclosed in Bowman's capsule, where blood is filtered under pressure to form a filtrate; this filtrate then passes along the proximal convoluted tubule, the loop of Henle, and the distal convoluted tubule, where useful substances are selectively reabsorbed and additional wastes are secreted, ultimately producing concentrated urine that drains into the collecting duct.",
      },
      {
        title: "Human Physiology: Excretory Products and their Elimination",
        type: "Theory",
        question: "What is the difference between ultrafiltration and tubular reabsorption in the nephron?",
        answer:
          "Ultrafiltration (glomerular filtration) occurs at the glomerulus, where the hydrostatic blood pressure forces water, ions, glucose, amino acids and small wastes (but not blood cells or large proteins) out of the capillaries and into Bowman's capsule, forming the initial filtrate — roughly 180 litres of filtrate are produced per day. Tubular reabsorption occurs as this filtrate flows along the length of the renal tubule, where the body actively and passively reclaims nearly all of the glucose, amino acids and salts, and about 99% of the water, back into the surrounding peritubular capillaries, so that only around 1-1.5 litres of concentrated urine is finally excreted per day.",
      },
      {
        title: "Biomolecules",
        type: "Theory",
        question: "What is the difference between a primary structure and a tertiary structure of a protein?",
        answer:
          "The primary structure of a protein is simply the specific, linear sequence of amino acids joined together by peptide bonds, forming the polypeptide chain — it is essentially the protein's basic genetic 'blueprint' read directly from the amino acid order. The tertiary structure is the overall, complex three-dimensional shape that the polypeptide chain folds itself into, stabilised by various interactions between amino acid side chains (such as hydrogen bonds, disulfide bridges, and hydrophobic interactions); it is this specific 3D shape, not just the raw sequence, that ultimately determines a protein's particular biological function.",
      },
      {
        title: "Biomolecules",
        type: "Theory",
        question: "What is the difference between a monosaccharide, a disaccharide, and a polysaccharide?",
        answer:
          "A monosaccharide is the simplest form of carbohydrate, a single sugar unit that cannot be broken down into any simpler sugar, such as glucose or fructose. A disaccharide is formed when two monosaccharide units join together through a glycosidic bond, releasing a water molecule in the process, such as sucrose (glucose + fructose). A polysaccharide is a large, complex carbohydrate formed from many monosaccharide units joined together in a long chain, such as starch, glycogen, or cellulose, and polysaccharides typically serve as either energy storage molecules or structural materials rather than being used directly as an immediate energy source.",
      },
      {
        title: "Biomolecules",
        type: "Theory",
        question: "What is an enzyme, and what is meant by its 'active site'?",
        answer:
          "An enzyme is a biological catalyst, almost always a protein, that speeds up the rate of a specific biochemical reaction without being permanently consumed or altered by that reaction, by lowering the activation energy required for the reaction to proceed. The active site is a specific, precisely shaped pocket or region on the enzyme's surface where the substrate (the molecule being acted upon) binds; the active site's particular shape and chemical properties are highly specific, generally allowing an enzyme to catalyse only one particular reaction or a very narrow range of closely related reactions.",
      },
      {
        title: "Biomolecules",
        type: "Theory",
        question: "What factors affect the rate of an enzyme-catalysed reaction?",
        answer:
          "The rate of an enzyme-catalysed reaction is affected by several key factors: temperature (reaction rate generally increases with temperature up to an optimum point, beyond which the enzyme's protein structure begins to denature and activity rapidly declines), pH (each enzyme has a specific optimum pH range outside of which its activity decreases, again due to structural changes), substrate concentration (increasing substrate concentration increases the reaction rate up to a point where all available enzyme active sites become saturated), and enzyme concentration (more enzyme molecules generally means a faster overall reaction rate, provided sufficient substrate is available).",
      },
      {
        title: "Cell Cycle and Cell Division",
        type: "Theory",
        question: "What are the main phases of the cell cycle?",
        answer:
          "The cell cycle is broadly divided into two main phases: interphase and the mitotic (M) phase. Interphase, which takes up the vast majority of the cell cycle's total duration, is further divided into the G1 phase (cell growth and preparation), the S phase (DNA replication, where the cell's genetic material is duplicated), and the G2 phase (further growth and preparation for division). The M phase is the much shorter phase in which the cell actually divides, encompassing mitosis (division of the nucleus and its duplicated chromosomes) followed by cytokinesis (division of the cytoplasm into two separate daughter cells).",
      },
      {
        title: "Cell Cycle and Cell Division",
        type: "Theory",
        question: "What are the key stages of mitosis, in order?",
        answer:
          "Mitosis proceeds through four main stages, in order: prophase (chromatin condenses into visible chromosomes, the nuclear envelope begins to break down, and spindle fibres start forming), metaphase (the condensed chromosomes align precisely along the cell's equatorial plate, attached to spindle fibres), anaphase (the sister chromatids of each chromosome are pulled apart and move toward opposite poles of the cell), and telophase (the separated chromosomes decondense, a new nuclear envelope reforms around each set, marking the end of nuclear division, typically followed immediately by cytokinesis).",
      },
      {
        title: "Cell Cycle and Cell Division",
        type: "Theory",
        question: "What is the key difference between mitosis and meiosis in terms of their outcome?",
        answer:
          "Mitosis is a single division process that produces two daughter cells that are genetically identical to the parent cell and to each other, each retaining the same diploid (2n) chromosome number as the original parent cell; it is used for growth, tissue repair, and asexual reproduction. Meiosis involves two successive rounds of division (meiosis I and meiosis II) starting from a single diploid parent cell, ultimately producing four genetically varied daughter cells, each with only half the original chromosome number (haploid, n); it is used specifically to produce gametes (sex cells) for sexual reproduction.",
      },
      {
        title: "Neural Control and Coordination",
        type: "Theory",
        question: "What is a reflex arc, and why is a reflex action considered faster than a voluntary response?",
        answer:
          "A reflex arc is the specific, simple neural pathway that governs a reflex action, typically involving a receptor that detects a stimulus, a sensory neuron that carries the signal to the spinal cord, one or more interneurons within the spinal cord, a motor neuron that carries the output signal to an effector muscle or gland, and the effector itself that carries out the response. A reflex action is considered faster than a deliberate, voluntary response specifically because the signal only needs to travel as far as the spinal cord and back, without needing to travel all the way up to the brain for conscious processing and decision-making, significantly shortening the total reaction time.",
      },
      {
        title: "Neural Control and Coordination",
        type: "Theory",
        question: "How does a nerve impulse travel along the length of a neuron's axon?",
        answer:
          "A nerve impulse (action potential) travels along an axon through a rapid, localised, and temporary reversal of the electrical charge across the axon's membrane, driven by the swift movement of sodium ions rushing into the cell and potassium ions subsequently rushing back out, through specific voltage-gated channels in the membrane. This change in electrical charge at one point along the membrane triggers the same change in the immediately adjacent region, so the impulse essentially propagates itself like a travelling wave along the full length of the axon, all the way to its terminal end.",
      },
      {
        title: "Neural Control and Coordination",
        type: "Theory",
        question: "What is a synapse, and how is a nerve signal transmitted across it?",
        answer:
          "A synapse is the tiny junction or gap between the terminal end of one neuron's axon and the next neuron (or a muscle/gland cell), across which a nerve signal must be passed on. At a typical chemical synapse, the arriving nerve impulse triggers the release of chemical messenger molecules called neurotransmitters from the first neuron into the narrow synaptic cleft; these neurotransmitters then diffuse across the gap and bind to specific receptor proteins on the receiving neuron's membrane, which can trigger a new electrical signal to begin in that next cell, effectively relaying the message onward.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Reproduction in Organisms",
        type: "Theory",
        question: "Differentiate between asexual and sexual reproduction.",
        answer:
          "Asexual reproduction produces offspring from a single parent without the fusion of gametes, using mechanisms like budding, binary fission, or vegetative propagation; the offspring are genetically identical clones of the parent, and the process is usually faster but offers no genetic variation. Sexual reproduction involves the fusion of specialised male and female gametes (fertilisation) to form a zygote, requiring (usually) two parents; it is comparatively slower and more resource-intensive but produces genetically variable offspring, which is important for a species' adaptability and long-term survival.",
      },
      {
        title: "Reproduction in Organisms",
        type: "Theory",
        question: "What is the significance of meiosis in sexually reproducing organisms?",
        answer:
          "Meiosis is a specialised type of cell division that occurs in reproductive organs and reduces the chromosome number by half, converting diploid (2n) germ cells into haploid (n) gametes. This halving is essential because it ensures the chromosome number is restored to 2n upon fertilisation, keeping it constant across generations; additionally, the crossing over of homologous chromosomes during prophase I and the independent assortment of chromosomes during metaphase I introduce new combinations of alleles, generating the genetic variation on which natural selection acts.",
      },
      {
        title: "Reproduction in Organisms",
        type: "Theory",
        question: "What are the different phases of the human life cycle, from a reproductive standpoint?",
        answer:
          "The human life cycle, viewed reproductively, passes through three broad phases: the juvenile phase, during which the individual grows but the reproductive organs are not yet functional; the reproductive phase, which begins at puberty with the maturation of gametogenesis and the development of secondary sexual characteristics, allowing successful reproduction; and the senescent phase, during which physiological decline sets in, reproductive capacity gradually diminishes (notably marked by menopause in women), and the organism eventually reaches the end of its natural lifespan.",
      },
      {
        title: "Sexual Reproduction in Flowering Plants",
        type: "Theory",
        question: "What is double fertilisation in angiosperms?",
        answer:
          "Double fertilisation is a process unique to flowering plants in which the pollen tube delivers two male gametes into the embryo sac. One male gamete fuses with the egg cell (syngamy) to form a diploid (2n) zygote, which develops into the embryo, while the other male gamete fuses with the two polar nuclei in the central cell (a process called triple fusion) to form a triploid (3n) primary endosperm nucleus, which develops into the nutritive endosperm tissue that nourishes the developing embryo.",
      },
      {
        title: "Sexual Reproduction in Flowering Plants",
        type: "Theory",
        question: "Differentiate between self-pollination and cross-pollination.",
        answer:
          "Self-pollination (autogamy) is the transfer of pollen grains from the anther to the stigma of the same flower, or to another flower on the same plant (geitonogamy); since the genetic material comes from a single plant, it tends to reduce genetic variation over generations but ensures seed set even without pollinators. Cross-pollination (xenogamy) is the transfer of pollen from the anther of a flower on one plant to the stigma of a flower on a genetically different plant of the same species, typically aided by wind, water, insects, or other animals, and it promotes greater genetic variation and generally produces more vigorous offspring (hybrid vigour).",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "State Mendel's Law of Dominance.",
        answer:
          "Mendel's Law of Dominance states that when two contrasting (true-breeding) traits are brought together in a hybrid through a cross, one of the two alleles — the dominant allele — expresses itself fully in the phenotype of the offspring, completely masking the effect of the other, recessive, allele. The recessive trait does not disappear, however; it remains present in the genotype and reappears unmasked in later generations when present in a homozygous recessive state, as Mendel observed in the characteristic 3:1 phenotypic ratio of the F2 generation.",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "What is Darwin's theory of natural selection?",
        answer:
          "Darwin's theory of natural selection proposes that, within a population, individuals naturally vary in their heritable traits, and resources are limited, creating a struggle for existence. Individuals whose traits make them better suited to their particular environment are more likely to survive and reproduce successfully (differential reproductive success), passing those advantageous, heritable traits on to their offspring in greater numbers, while less favourable traits are gradually weeded out — over many generations, this process accumulates small changes that can lead to the evolution of new adaptations and, eventually, new species.",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "What is a test cross and why is it performed?",
        answer:
          "A test cross is performed by crossing an individual exhibiting a dominant phenotype, but whose genotype is unknown (it could be homozygous dominant, AA, or heterozygous, Aa), with a homozygous recessive individual (aa). If all the offspring show the dominant phenotype, the unknown parent must have been homozygous dominant (AA); if approximately half the offspring show the recessive phenotype in a 1:1 ratio, the unknown parent must have been heterozygous (Aa), making this a straightforward way to resolve genotypic ambiguity hidden behind a dominant phenotype.",
      },
      {
        title: "Genetics and Evolution",
        type: "Theory",
        question: "What is linkage, and how does it affect inheritance patterns?",
        answer:
          "Linkage is the phenomenon in which two or more genes located physically close together on the same chromosome tend to be inherited together rather than assorting independently, because they are less likely to be separated by crossing over during meiosis. The closer two genes are on a chromosome, the stronger their linkage and the lower their recombination frequency; this causes deviations from Mendel's Law of Independent Assortment, which strictly applies only to genes located on different chromosomes or far apart on the same one.",
      },
      {
        title: "Molecular Basis of Inheritance",
        type: "Theory",
        question: "What is the central dogma of molecular biology?",
        answer:
          "The central dogma of molecular biology, first proposed by Francis Crick, describes the normal, one-directional flow of genetic information within a biological system: DNA is transcribed into messenger RNA (mRNA), and mRNA is translated into a specific sequence of amino acids that folds into a functional protein (DNA → RNA → Protein). Some exceptions exist, most notably in retroviruses such as HIV, which use the enzyme reverse transcriptase to synthesise DNA from an RNA template, reversing the usual direction of the first step.",
      },
      {
        title: "Molecular Basis of Inheritance",
        type: "Theory",
        question: "Differentiate between transcription and translation.",
        answer:
          "Transcription is the process, occurring inside the nucleus, by which the enzyme RNA polymerase synthesises a complementary single-stranded mRNA copy using one strand of a DNA gene as a template, essentially copying genetic information from DNA into a transportable RNA message. Translation is the subsequent process, occurring at ribosomes in the cytoplasm, by which this mRNA sequence is read three bases (a codon) at a time, and transfer RNA (tRNA) molecules bring the amino acid specified by each codon to be joined into a growing polypeptide chain according to the genetic code, ultimately producing a functional protein.",
      },
      {
        title: "Human Health and Disease",
        type: "Theory",
        question: "What is the difference between innate and acquired immunity?",
        answer:
          "Innate immunity is the non-specific defence system present in an individual from birth; it includes physical barriers (skin, mucus membranes), physiological barriers (stomach acid, body temperature), and cellular barriers (phagocytic cells like macrophages and neutrophils, and natural killer cells) that act broadly and immediately against any pathogen, without memory of prior exposure. Acquired (adaptive) immunity, by contrast, develops over the course of a person's life after exposure to a specific antigen (through infection or vaccination); it is mediated by B-lymphocytes, which produce antigen-specific antibodies, and T-lymphocytes, and crucially it generates immunological memory, allowing a faster and stronger response upon re-exposure to the same pathogen.",
      },
      {
        title: "Human Health and Disease",
        type: "Theory",
        question: "How do vaccines provide immunity against a disease?",
        answer:
          "A vaccine works by introducing a weakened, killed, or otherwise inactivated form of a pathogen's antigen (or, in modern vaccines, just a harmless fragment or genetic blueprint of it) into the body. This exposure is enough to trigger the adaptive immune system to produce specific antibodies and, crucially, long-lived memory B- and T-cells, all without the person experiencing the actual disease. If the vaccinated individual is later exposed to the real, dangerous pathogen, these memory cells allow the immune system to recognise and neutralise it very quickly, usually before it can cause significant illness.",
      },
      {
        title: "Human Health and Disease",
        type: "Theory",
        question: "What is the difference between a drug addiction and drug dependence?",
        answer:
          "Drug addiction refers to a strong psychological attachment or craving for a drug's pleasurable effects, often leading to compulsive drug-seeking behaviour and continued use despite clearly harmful personal, social, or health consequences. Drug dependence refers to the body's physiological adaptation to the regular presence of a substance, such that the body has adjusted its normal functioning around it; stopping the drug abruptly then causes physical withdrawal symptoms, and while dependence often accompanies addiction, it can occur without the compulsive psychological craving that defines true addiction.",
      },
      {
        title: "Microbes in Human Welfare",
        type: "Theory",
        question: "How are microbes used in the production of curd and cheese?",
        answer:
          "Curd is made when lactic acid bacteria, such as species of Lactobacillus, are introduced into warm milk (often using a small amount of existing curd as a starter culture); these bacteria ferment the lactose sugar in milk into lactic acid, which lowers the pH and causes milk proteins (casein) to coagulate, thickening the milk into curd and also improving its nutritional quality by increasing vitamin B12 content. Cheese-making follows a related principle: specific bacterial and, in some varieties, fungal cultures ferment and ripen the curdled milk solids over time, and the particular microbial culture and ripening conditions used determine the final cheese's characteristic texture, flavour and aroma.",
      },
      {
        title: "Microbes in Human Welfare",
        type: "Theory",
        question: "What is the role of microbes in sewage treatment?",
        answer:
          "In the secondary (biological) treatment stage of a sewage treatment plant, raw sewage is passed into large aeration tanks where it is continuously agitated and supplied with oxygen, allowing naturally occurring aerobic microbes to consume the dissolved and suspended organic matter, significantly reducing the sewage's Biochemical Oxygen Demand (BOD), which is a key measure of pollution load. The resulting solid sludge is then transferred to anaerobic sludge digesters, where anaerobic bacteria further break down the remaining complex organic matter, producing biogas (rich in methane) as a useful byproduct that can be used as a fuel.",
      },
      {
        title: "Biotechnology: Principles and Processes",
        type: "Theory",
        question: "What is a restriction endonuclease and why is it important in genetic engineering?",
        answer:
          "A restriction endonuclease (restriction enzyme) is a bacterial enzyme that recognises a specific, usually palindromic, short sequence of DNA (a recognition site) and cuts the DNA strand precisely at or near that sequence, often leaving single-stranded overhangs known as 'sticky ends'. These enzymes act as molecular scissors in genetic engineering: the same restriction enzyme is used to cut both the gene of interest out of its source DNA and to open up a vector, so that the matching sticky ends allow the gene and vector to be joined together seamlessly by the enzyme DNA ligase.",
      },
      {
        title: "Biotechnology: Principles and Processes",
        type: "Theory",
        question: "What is the role of a vector (like a plasmid) in recombinant DNA technology?",
        answer:
          "A vector, most commonly a bacterial plasmid (a small, circular, self-replicating piece of DNA separate from the bacterial chromosome), serves as a vehicle to carry a foreign gene of interest into a suitable host cell, such as a bacterium. Once inside the host, the vector, along with the foreign gene now spliced into it, is able to replicate independently and is passed on to daughter cells as the host multiplies, effectively cloning many copies of the gene; many vectors are also engineered with promoter sequences and marker genes so the inserted gene can additionally be expressed and successfully transformed cells can be identified.",
      },
      {
        title: "Ecosystem",
        type: "Theory",
        question: "What is a food chain and how does energy flow through it?",
        answer:
          "A food chain is a linear sequence of organisms through which energy, originally captured from sunlight, and nutrients are transferred by feeding relationships, typically beginning with producers (green plants and algae that photosynthesise), followed by primary consumers (herbivores), secondary consumers (carnivores that eat herbivores), and sometimes tertiary consumers. Energy flow through a food chain is always unidirectional (it cannot flow backward from consumers to producers), and according to the ten percent law, only about 10% of the energy available at one trophic level is successfully transferred to the next level, with the rest lost mainly as heat during respiration — this is why food chains rarely extend beyond four or five trophic levels.",
      },
      {
        title: "Ecosystem",
        type: "Theory",
        question: "Differentiate between a pyramid of numbers and a pyramid of biomass.",
        answer:
          "A pyramid of numbers represents the total count of individual organisms present at each successive trophic level of an ecosystem; it can sometimes be inverted or spindle-shaped, for example when a single large tree (one producer) supports a huge number of insects feeding on it. A pyramid of biomass represents the total dry mass of living organic matter present at each trophic level instead of raw numbers, and it is usually upright in most terrestrial ecosystems because biomass typically decreases progressively as energy is lost moving up the food chain, though it can be inverted in some aquatic ecosystems where producers (like phytoplankton) have a very short lifespan and low standing biomass despite high productivity.",
      },
      {
        title: "Biotechnology and its Applications",
        type: "Theory",
        question: "What is genetically modified (GM) Bt cotton, and how does it resist insect pests?",
        answer:
          "Bt cotton is a genetically modified crop that has had a gene from the soil bacterium Bacillus thuringiensis inserted into its genome, allowing the cotton plant itself to produce a specific toxin protein that the bacterium naturally produces. When susceptible insect pests, such as bollworms, feed on the plant, this toxin binds to receptors in their gut lining, causing cell damage that kills the insect, while the toxin remains completely harmless to humans and most other non-target organisms, substantially reducing the crop's dependence on chemical pesticide spraying.",
      },
      {
        title: "Biotechnology and its Applications",
        type: "Theory",
        question: "What is gene therapy?",
        answer:
          "Gene therapy is a medical technique that attempts to treat or potentially cure a genetic disorder by directly correcting the underlying genetic defect responsible for it, typically by delivering a normal, functioning copy of a gene into a patient's cells to compensate for a missing or faulty version, or by otherwise directly editing the problematic DNA sequence itself. One of the earliest documented successful applications was in treating a rare immune disorder called ADA deficiency (Adenosine Deaminase deficiency), a condition in which affected children lack a crucial enzyme needed for a properly functioning immune system.",
      },
      {
        title: "Organisms and Populations",
        type: "Theory",
        question: "What is the difference between a population and a community in ecology?",
        answer:
          "A population is a group of individuals belonging to the same species that live together in a particular geographic area at the same time and are capable of interbreeding with one another. A community is a broader ecological concept referring to the entire assemblage of populations of many different species that live and interact together within the same geographic area, encompassing all the various populations that coexist and interact (through relationships such as predation and competition) in that particular habitat.",
      },
      {
        title: "Organisms and Populations",
        type: "Theory",
        question: "What is the difference between mutualism and competition as types of interspecific interaction?",
        answer:
          "Mutualism is a type of interspecific interaction in which both participating species benefit from the relationship, such as the relationship between bees and flowering plants, where the bee obtains nectar for food while the plant benefits from pollination services. Competition is a type of interspecific interaction in which two different species rely on the same limited resource (such as food or space) and, as a result, negatively affect each other's survival, growth, or reproduction, since the resource available to one is effectively reduced by the presence of the other.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// CHEMISTRY
// ---------------------------------------------------------------------------
const chemistryData = books("chemistry", [
  {
    class: "11",
    questions: [
      {
        title: "Some Basic Concepts of Chemistry",
        type: "Theory",
        question: "State the Law of Conservation of Mass.",
        answer:
          "The Law of Conservation of Mass, established by Antoine Lavoisier, states that matter can neither be created nor destroyed in any chemical reaction; it can only be transformed from one form into another. Consequently, the total mass of all the reactants consumed in a reaction must exactly equal the total mass of all the products formed, a principle that underlies the practice of balancing chemical equations.",
      },
      {
        title: "Some Basic Concepts of Chemistry",
        type: "Numerical",
        question: "Calculate the number of moles present in 44 g of CO2. (Molar mass of CO2 = 44 g/mol)",
        answer:
          "Given: mass of CO2 = 44 g, molar mass of CO2 = 44 g/mol. Formula: number of moles = given mass / molar mass. Calculation: n = 44/44 = 1. Therefore, 44 g of CO2 contains exactly 1 mole of CO2 molecules.",
      },
      {
        title: "Some Basic Concepts of Chemistry",
        type: "Theory",
        question: "What is the difference between empirical formula and molecular formula?",
        answer:
          "The empirical formula of a compound shows only the simplest whole-number ratio of the atoms of each element present in it, without indicating the actual number of atoms in a molecule — for example, the empirical formula of glucose is CH2O. The molecular formula, on the other hand, shows the actual, true number of atoms of each element present in one molecule of the compound, such as C6H12O6 for glucose, and it is always a whole-number multiple (n) of the empirical formula, where n is found by dividing the molecular mass by the empirical formula mass.",
      },
      {
        title: "Some Basic Concepts of Chemistry",
        type: "Numerical",
        question: "Calculate the molarity of a solution containing 4 g of NaOH dissolved in 500 mL of solution. (Molar mass of NaOH = 40 g/mol)",
        answer:
          "Given: mass of NaOH = 4 g, molar mass of NaOH = 40 g/mol, volume of solution = 500 mL = 0.5 L. Step 1: moles of NaOH = mass/molar mass = 4/40 = 0.1 mol. Step 2: molarity = moles of solute / volume of solution in litres = 0.1/0.5 = 0.2 M. Therefore, the molarity of the solution is 0.2 mol/L.",
      },
      {
        title: "Structure of Atom",
        type: "Theory",
        question: "State the Heisenberg Uncertainty Principle.",
        answer:
          "The Heisenberg Uncertainty Principle states that it is fundamentally impossible to simultaneously and precisely determine both the exact position and the exact momentum (or velocity) of a very small, fast-moving particle such as an electron; mathematically, Δx · Δp ≥ h/4π, where Δx is the uncertainty in position and Δp is the uncertainty in momentum. This principle is significant because it means an electron's exact path or orbit (as imagined in Bohr's model) cannot truly exist; instead, we can only describe the probability of finding an electron in a particular region of space, which is the basis of the quantum mechanical model of the atom.",
      },
      {
        title: "Structure of Atom",
        type: "Numerical",
        question:
          "Calculate the energy of an electron in the second orbit of a hydrogen atom. (Use E = -13.6/n² eV)",
        answer:
          "Given: n = 2 (second orbit), formula E = -13.6/n² eV. Calculation: E = -13.6/2² = -13.6/4 = -3.4 eV. Therefore, the energy of the electron in the second orbit of a hydrogen atom is -3.4 eV; the negative sign indicates that the electron is bound to the nucleus, and energy would need to be supplied to remove it completely.",
      },
      {
        title: "Structure of Atom",
        type: "Theory",
        question: "What are quantum numbers? Name the four quantum numbers.",
        answer:
          "Quantum numbers are a set of four numbers that together uniquely describe the position, energy, orientation and spin state of an electron within an atom, derived from solving the Schrödinger wave equation. They are: the principal quantum number (n), which denotes the shell/energy level and distance from the nucleus; the azimuthal or angular momentum quantum number (l), which denotes the subshell (s, p, d, f) and shape of the orbital; the magnetic quantum number (m), which denotes the orientation of the orbital in space; and the spin quantum number (s), which denotes the direction of the electron's intrinsic spin (+1/2 or -1/2).",
      },
      {
        title: "Structure of Atom",
        type: "Theory",
        question: "State the Aufbau principle and Hund's rule of maximum multiplicity.",
        answer:
          "The Aufbau principle (from the German for 'building up') states that in the ground state of an atom, electrons are filled into the available atomic orbitals in order of their increasing energy, starting with the lowest-energy orbital first, generally following the (n+l) rule to determine the filling order. Hund's rule of maximum multiplicity states that electrons are added one at a time, with parallel spins, to each of a set of orbitals of equal energy (degenerate orbitals, such as the three 2p orbitals) before any single orbital is allowed to receive a second electron, because this arrangement minimises electron-electron repulsion and results in the most stable configuration.",
      },
      {
        title: "Classification of Elements and Periodicity",
        type: "Theory",
        question: "Why does atomic radius decrease across a period from left to right?",
        answer:
          "As one moves across a period from left to right, each successive element has one more proton in its nucleus and one more electron, but that electron is added to the same principal energy shell (the same value of n). Because the number of shells stays the same while the nuclear charge steadily increases, the effective nuclear attraction felt by the outermost electrons increases, pulling the electron cloud inward more strongly and causing the atomic radius to decrease progressively across the period.",
      },
      {
        title: "Classification of Elements and Periodicity",
        type: "Theory",
        question: "Define ionisation enthalpy and explain its periodic trend down a group.",
        answer:
          "Ionisation enthalpy (or ionisation energy) is defined as the minimum amount of energy required to remove the most loosely held electron from an isolated, neutral, gaseous atom in its ground state, converting it into a gaseous cation. Down a group, ionisation enthalpy generally decreases, because each successive element has one additional electron shell, placing the outermost electron much farther from the nucleus; this increased distance, combined with greater shielding from inner-shell electrons, weakens the nuclear attraction on that outer electron, making it progressively easier to remove.",
      },
      {
        title: "Classification of Elements and Periodicity",
        type: "Theory",
        question: "What is electronegativity and how does it vary across a period and down a group?",
        answer:
          "Electronegativity is a measure of the tendency of an atom, when involved in a covalent bond, to attract the shared pair of bonding electrons more strongly towards itself. It generally increases across a period from left to right, because increasing nuclear charge and decreasing atomic size both strengthen an atom's pull on bonding electrons, and it generally decreases down a group, because increasing atomic size and electron shielding weaken that pull, making fluorine (top-right of the periodic table, excluding noble gases) the most electronegative element.",
      },
      {
        title: "Classification of Elements and Periodicity",
        type: "Theory",
        question: "What is the diagonal relationship in the periodic table? Give one example.",
        answer:
          "The diagonal relationship refers to the surprising chemical similarity observed between certain elements of the second period and the elements diagonally below-and-to-the-right of them in the third period, which arises because both elements end up with a similar charge density (ionic charge to size ratio) despite being in different groups. A classic example is the diagonal relationship between lithium (Li, group 1, period 2) and magnesium (Mg, group 2, period 3) — both form predominantly covalent compounds, their carbonates decompose on heating, and their fluorides and oxides are relatively insoluble, unlike the rest of their respective groups.",
      },
      {
        title: "Chemical Bonding and Molecular Structure",
        type: "Theory",
        question: "What is VSEPR theory used for?",
        answer:
          "Valence Shell Electron Pair Repulsion (VSEPR) theory is used to predict the three-dimensional geometry (shape) of a covalent molecule based on the simple idea that the electron pairs (both bonding pairs and lone pairs) surrounding a central atom repel one another and therefore arrange themselves in space as far apart as possible to minimise this repulsion. Applying this idea gives rise to the familiar molecular shapes such as linear (2 electron domains), trigonal planar (3), tetrahedral (4), trigonal pyramidal (4, with one lone pair), and bent/angular (4, with two lone pairs, as in water).",
      },
      {
        title: "Chemical Bonding and Molecular Structure",
        type: "Numerical",
        question: "Calculate the formal charge on the oxygen atom in the ozone (O3) molecule's terminal atoms.",
        answer:
          "Formula: Formal charge = (number of valence electrons in the free atom) − (number of non-bonding electrons) − (number of bonding electrons)/2. For one resonance structure of ozone, a terminal oxygen atom double-bonded to the central oxygen has 2 lone pairs (4 non-bonding electrons) and shares 4 bonding electrons (2 bonds): formal charge = 6 − 4 − 4/2 = 6 − 4 − 2 = 0. The other terminal oxygen, singly bonded with 3 lone pairs (6 non-bonding electrons) and 2 bonding electrons (1 bond), has formal charge = 6 − 6 − 2/2 = 6 − 6 − 1 = −1. So, depending on which resonance structure is drawn, one terminal oxygen carries a formal charge of 0 and the other −1 (with the central oxygen at +1), and the true structure is an average (resonance hybrid) of both forms.",
      },
      {
        title: "Chemical Bonding and Molecular Structure",
        type: "Theory",
        question: "Differentiate between a sigma (σ) bond and a pi (π) bond.",
        answer:
          "A sigma (σ) bond is formed by the direct, head-on (axial) overlap of atomic orbitals along the line joining the two nuclei; this overlap is generally strong, allows free rotation of the atoms around the bond axis, and every single covalent bond contains exactly one sigma bond. A pi (π) bond is formed by the sideways (lateral) overlap of unhybridised p-orbitals lying above and below the internuclear axis; it is generally weaker than a sigma bond, restricts free rotation around the bond (which is why double bonds create cis/trans isomerism), and is found only in double and triple bonds, in addition to the sigma bond that is always present.",
      },
      {
        title: "Chemical Bonding and Molecular Structure",
        type: "Theory",
        question: "What is hybridisation? What is the hybridisation of carbon in methane (CH4)?",
        answer:
          "Hybridisation is the theoretical process of mixing atomic orbitals of comparable energy on the same atom (such as one s and three p orbitals) to produce an equal number of new, identical hybrid orbitals, which have a different shape and orientation than the original orbitals and are better suited for forming strong covalent bonds. In methane (CH4), the central carbon atom undergoes sp³ hybridisation, mixing one 2s orbital with three 2p orbitals to form four equivalent sp³ hybrid orbitals, which are arranged symmetrically at 109.5° angles in a tetrahedral geometry and each form a sigma bond with a hydrogen atom.",
      },
      {
        title: "States of Matter",
        type: "Theory",
        question: "State Boyle's Law and Charles's Law.",
        answer:
          "Boyle's Law states that, at a constant temperature, the pressure exerted by a fixed mass of gas is inversely proportional to its volume, expressed as PV = constant, or P1V1 = P2V2. Charles's Law states that, at constant pressure, the volume occupied by a fixed mass of gas is directly proportional to its absolute temperature (measured in kelvin), expressed as V/T = constant, or V1/T1 = V2/T2; together, these two laws form the foundation of the combined and ideal gas equations.",
      },
      {
        title: "States of Matter",
        type: "Numerical",
        question: "A gas occupies 2 L at 1 atm pressure. Find its volume at 4 atm pressure, at constant temperature.",
        answer:
          "Given: P1 = 1 atm, V1 = 2 L, P2 = 4 atm, temperature constant. Formula (Boyle's Law): P1V1 = P2V2. Calculation: 1 × 2 = 4 × V2, so V2 = 2/4 = 0.5 L. Therefore, the gas's volume reduces to 0.5 L at 4 atm pressure, confirming the inverse relationship between pressure and volume at constant temperature.",
      },
      {
        title: "States of Matter",
        type: "Theory",
        question: "What is the ideal gas equation and what does each term represent?",
        answer:
          "The ideal gas equation is PV = nRT, which combines Boyle's Law, Charles's Law, and Avogadro's Law into a single relationship describing the behaviour of an ideal gas. Here, P is the pressure of the gas, V is its volume, n is the number of moles of gas present, R is the universal gas constant (8.314 J K⁻¹ mol⁻¹, or 0.0821 L atm K⁻¹ mol⁻¹), and T is the absolute temperature in kelvin; real gases approximate this behaviour closely at low pressure and high temperature, where intermolecular forces and molecular volume become negligible.",
      },
      {
        title: "Thermodynamics",
        type: "Theory",
        question: "State the First Law of Thermodynamics.",
        answer:
          "The First Law of Thermodynamics, essentially a statement of the conservation of energy applied to thermodynamic systems, states that energy can be neither created nor destroyed, but only converted from one form into another or transferred between a system and its surroundings. For a closed system, this is expressed as ΔU = q + w, where ΔU is the change in internal energy of the system, q is the heat absorbed by the system from the surroundings, and w is the work done on the system by the surroundings (with the opposite sign convention used if work is done by the system).",
      },
      {
        title: "Thermodynamics",
        type: "Numerical",
        question: "Calculate ΔU when a system absorbs 500 J of heat and does 200 J of work on the surroundings.",
        answer:
          "Given: heat absorbed by the system, q = +500 J; work done BY the system on the surroundings, which by sign convention is taken as w = −200 J. Formula (First Law): ΔU = q + w. Calculation: ΔU = 500 + (−200) = 300 J. Therefore, the internal energy of the system increases by 300 J.",
      },
      {
        title: "Equilibrium",
        type: "Theory",
        question: "State Le Chatelier's Principle.",
        answer:
          "Le Chatelier's Principle states that if a change in concentration, pressure, volume, or temperature is imposed on a system that is already at dynamic equilibrium, the equilibrium position will shift in whichever direction tends to counteract (partially oppose) that imposed change, re-establishing a new equilibrium. For instance, increasing the pressure on a gaseous equilibrium shifts it towards the side with fewer moles of gas, while increasing temperature shifts an equilibrium in the endothermic direction, since that direction absorbs the added heat.",
      },
      {
        title: "Equilibrium",
        type: "Theory",
        question: "What is the difference between a strong acid/base and a weak acid/base?",
        answer:
          "A strong acid or strong base ionises almost completely (close to 100%) when dissolved in water, meaning the equilibrium lies almost entirely on the side of the dissociated ions; examples include HCl and NaOH. A weak acid or weak base, by contrast, only partially ionises in water, establishing a true dynamic equilibrium between the undissociated molecules and the resulting ions, and the extent of this ionisation is quantified by its acid dissociation constant (Ka) or base dissociation constant (Kb) — the smaller the value, the weaker the acid or base.",
      },
      {
        title: "Redox Reactions",
        type: "Theory",
        question: "Define oxidation and reduction in terms of electron transfer.",
        answer:
          "In terms of electron transfer, oxidation is defined as the loss of one or more electrons by an atom, ion, or molecule, which corresponds to an increase in its oxidation number. Reduction is defined as the gain of one or more electrons, which corresponds to a decrease in oxidation number. These two processes are always complementary and occur simultaneously within the same reaction — one species cannot lose electrons unless another species is simultaneously gaining them — which is why such reactions are collectively termed 'redox' (reduction-oxidation) reactions.",
      },
      {
        title: "Redox Reactions",
        type: "Theory",
        question: "What is an oxidising agent and a reducing agent?",
        answer:
          "An oxidising agent (oxidant) is the substance in a redox reaction that gains electrons and is therefore itself reduced, while in the process it causes another substance to lose electrons (to be oxidised); common oxidising agents include O2, KMnO4, and K2Cr2O7. A reducing agent (reductant) is the substance that loses electrons and is therefore itself oxidised, while in the process it causes another substance to gain electrons (to be reduced); common reducing agents include H2, carbon, and metals like zinc and sodium.",
      },
      {
        title: "Hydrogen",
        type: "Theory",
        question: "Why is hydrogen's position in the periodic table considered ambiguous?",
        answer:
          "Hydrogen's position is considered ambiguous because it shares key properties with two very different groups of elements. Like the alkali metals of group 1, it has a single electron in its outermost shell and commonly forms a +1 ion by losing that electron. Yet like the halogens of group 17, it needs only one more electron to complete its outer shell (achieving the stable helium configuration) and can also form a −1 hydride ion, which is why some periodic tables place it above group 1, others above group 17, and some place it separately altogether.",
      },
      {
        title: "Hydrogen",
        type: "Theory",
        question: "What is hydrogen peroxide (H2O2) commonly used for, and why must it be stored carefully?",
        answer:
          "Hydrogen peroxide is commonly used as a mild antiseptic and disinfectant for cleaning minor wounds, as a bleaching agent for textiles, paper, and hair, and in higher concentrations as a component in rocket propellant systems, owing to its ability to act as a strong but relatively clean oxidising agent. It must be stored carefully, typically in dark-coloured bottles kept away from light and heat, because hydrogen peroxide readily and spontaneously decomposes into water and oxygen gas, especially when exposed to light, heat, or metal contaminants, which can also cause pressure to build up dangerously inside a sealed container.",
      },
      {
        title: "Hydrogen",
        type: "Theory",
        question: "What is heavy water, and how does it differ from ordinary water?",
        answer:
          "Heavy water (D2O) is a form of water in which both of the usual hydrogen atoms are replaced by deuterium, a naturally occurring but much rarer isotope of hydrogen that has one extra neutron in its nucleus compared to ordinary hydrogen. Because deuterium atoms are roughly twice as massive as ordinary hydrogen atoms, heavy water is noticeably denser than ordinary water and has a slightly higher melting and boiling point, and it is used industrially, among other applications, as a neutron moderator in certain types of nuclear reactors.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Solid State",
        type: "Theory",
        question: "Differentiate between crystalline and amorphous solids.",
        answer:
          "Crystalline solids have their constituent particles (atoms, ions, or molecules) arranged in a highly ordered, repeating three-dimensional pattern extending over a long range; they have a sharp and characteristic melting point, and they are anisotropic, meaning properties like refractive index or electrical conductivity can vary depending on the direction in which they are measured, due to the different arrangement of particles along different axes. Amorphous solids lack this long-range order (though some short-range order may exist), melt gradually over a range of temperatures rather than at a sharp point, and are isotropic, showing the same physical properties in every direction, since their particles are arranged randomly, much like a very viscous liquid — common glass is a classic example.",
      },
      {
        title: "Solid State",
        type: "Theory",
        question: "What is Schottky defect in ionic crystals?",
        answer:
          "A Schottky defect is a type of point defect in ionic crystals in which an equal number of cations and anions are missing from their normal lattice sites, leaving behind vacant sites but keeping the overall crystal electrically neutral. This defect typically occurs in ionic compounds where the cation and anion have similar ionic sizes and a relatively high coordination number, such as NaCl, KCl, and CsCl; it causes a decrease in the density of the crystal, since mass is lost from the lattice without any corresponding structural collapse.",
      },
      {
        title: "Solutions",
        type: "Theory",
        question: "State Raoult's Law for a solution of volatile liquids.",
        answer:
          "Raoult's Law, applied to a solution formed by mixing two or more volatile liquids, states that the partial vapour pressure of each individual component above the solution is directly proportional to its mole fraction within the liquid solution, expressed as p_A = x_A · p°_A, where p°_A is the vapour pressure of the pure component A at the same temperature. Summing the partial vapour pressures of all components (according to Dalton's Law) gives the total vapour pressure of the solution, and solutions that obey Raoult's Law across the full range of composition are called ideal solutions.",
      },
      {
        title: "Solutions",
        type: "Numerical",
        question: "Calculate the molality of a solution containing 10 g of glucose (molar mass 180 g/mol) dissolved in 500 g of water.",
        answer:
          "Given: mass of glucose (solute) = 10 g, molar mass of glucose = 180 g/mol, mass of water (solvent) = 500 g = 0.5 kg. Step 1: moles of glucose = mass/molar mass = 10/180 ≈ 0.0556 mol. Step 2: molality = moles of solute / mass of solvent in kg = 0.0556/0.5 ≈ 0.111 mol/kg. Therefore, the molality of the solution is approximately 0.111 m.",
      },
      {
        title: "Electrochemistry",
        type: "Theory",
        question: "State the Nernst equation and explain its significance.",
        answer:
          "The Nernst equation, E = E° − (RT/nF) ln Q (often written at 298 K as E = E° − (0.059/n) log Q), relates the actual electrode potential (or cell potential) of an electrochemical cell operating under non-standard conditions to its standard electrode potential (E°), where n is the number of electrons transferred in the balanced half-reaction, F is Faraday's constant, and Q is the reaction quotient based on the current concentrations/pressures of the reacting species. Its significance lies in allowing chemists to calculate the actual voltage a cell will produce at any given concentration, not just under the idealised standard conditions of 1 M concentration and 1 atm pressure, which is essential for understanding batteries, corrosion, and biological membrane potentials.",
      },
      {
        title: "Electrochemistry",
        type: "Numerical",
        question:
          "Calculate the EMF of a cell with E°cell = 1.10 V at 298 K if the reaction quotient Q = 10 for a 2-electron process.",
        answer:
          "Given: E°cell = 1.10 V, n = 2, Q = 10, T = 298 K. Formula (Nernst equation at 298 K): E = E° − (0.059/n) log Q. Calculation: E = 1.10 − (0.059/2) × log(10) = 1.10 − (0.0295 × 1) = 1.10 − 0.0295 = 1.0705 V. Therefore, the EMF of the cell under these conditions is approximately 1.07 V.",
      },
      {
        title: "Electrochemistry",
        type: "Theory",
        question: "What is the difference between an electrolytic cell and a galvanic (voltaic) cell?",
        answer:
          "A galvanic (or voltaic) cell converts the chemical energy released by a spontaneous redox reaction directly into electrical energy, with electrons flowing spontaneously from the anode (where oxidation occurs) to the cathode (where reduction occurs) through an external circuit, generating a usable current — ordinary batteries are galvanic cells. An electrolytic cell, by contrast, uses an external source of electrical energy to force a non-spontaneous redox reaction to occur; this input energy drives electrons against their natural tendency, and such cells are used in processes like electroplating, the electrolysis of water, and the industrial extraction and purification of reactive metals like aluminium.",
      },
      {
        title: "Chemical Kinetics",
        type: "Theory",
        question: "What is the order of a reaction and how does it differ from molecularity?",
        answer:
          "The order of a reaction is the sum of the powers (exponents) to which the concentration terms are raised in the experimentally determined rate law for that reaction; unlike molecularity, the order must be determined experimentally, cannot be predicted just by looking at the balanced chemical equation, and can take a zero, fractional, or whole-number value. Molecularity, in contrast, is the number of reacting species (atoms, ions, or molecules) that must collide simultaneously in a single elementary step of a reaction mechanism to bring about that step; it is always a positive whole number (1, 2, or rarely 3) and is a purely theoretical concept that applies only to simple, single-step elementary reactions, not to complex multi-step overall reactions.",
      },
      {
        title: "Chemical Kinetics",
        type: "Numerical",
        question:
          "A first-order reaction has a rate constant of 0.0693 min⁻¹. Calculate its half-life.",
        answer:
          "Given: rate constant k = 0.0693 min⁻¹, reaction is first order. Formula: for a first-order reaction, half-life t½ = 0.693/k (independent of initial concentration). Calculation: t½ = 0.693/0.0693 = 10 minutes. Therefore, the half-life of this first-order reaction is 10 minutes, meaning the concentration of the reactant is reduced by half every 10 minutes.",
      },
      {
        title: "Chemical Kinetics",
        type: "Theory",
        question: "How does a catalyst increase the rate of a reaction?",
        answer:
          "A catalyst increases the rate of a chemical reaction by providing an alternative reaction pathway (mechanism) that has a lower activation energy than the uncatalysed pathway, without itself being permanently consumed or changed by the overall reaction. Because the activation energy barrier is lowered, a much larger fraction of the reactant molecules in the mixture possess enough kinetic energy to successfully cross that barrier and react at a given temperature, dramatically increasing the rate of product formation; importantly, a catalyst does not alter the position of equilibrium or the thermodynamics of the reaction, only how quickly that equilibrium is reached.",
      },
      {
        title: "p-Block Elements",
        type: "Theory",
        question: "Why does nitrogen show a maximum covalency of 4, unlike phosphorus which can show 5 or 6?",
        answer:
          "Nitrogen is a second-period element, and its valence shell (n=2) contains only s and p orbitals; there are no energetically accessible d-orbitals available in this shell to accommodate additional bonding electron pairs, which restricts nitrogen's maximum covalency to 4 (as seen in the ammonium ion, NH4+). Phosphorus and the heavier elements of group 15, being in the third period and beyond, have empty d-orbitals in their valence shell that are close enough in energy to participate in bonding; this allows them to expand their octet and achieve a higher covalency of 5 (as in PCl5) or even 6 in certain complexes.",
      },
      {
        title: "p-Block Elements",
        type: "Theory",
        question: "What is the inert pair effect and where is it observed?",
        answer:
          "The inert pair effect refers to the increasing tendency, among the heavier elements of groups 13, 14 and 15, for the pair of electrons in the outermost ns orbital to remain unengaged (inert) rather than participate in bond formation, as the poorly shielding and relativistically stabilised ns electrons become progressively harder to remove or share going down a group. As a direct consequence, the lower oxidation state (which excludes these ns² electrons from bonding) becomes increasingly stable relative to the higher, group-expected oxidation state for heavier elements — for example, Tl+ is more stable than Tl3+ in thallium, and Pb2+ is more stable than Pb4+ in lead.",
      },
      {
        title: "p-Block Elements",
        type: "Theory",
        question: "Why is ozone considered a better oxidising agent than oxygen?",
        answer:
          "Ozone (O3) is thermodynamically unstable relative to ordinary oxygen and readily decomposes according to O3 → O2 + [O], releasing a highly reactive single oxygen atom known as 'nascent oxygen'. This nascent oxygen atom has a very strong, immediate tendency to react with and oxidise other substances (it is far more reactive than the stable, doubly-bonded O2 molecule, which requires more energy to activate), which is why ozone acts as a considerably more powerful and faster-acting oxidising agent than molecular oxygen under ordinary conditions — a property exploited in water purification and bleaching.",
      },
      {
        title: "d and f Block Elements",
        type: "Theory",
        question: "Why do transition elements show variable oxidation states?",
        answer:
          "Transition elements show a wide range of variable oxidation states primarily because the energy difference between their (n-1)d orbitals and their outermost ns orbital is very small, meaning electrons from both the d and s subshells are similarly accessible for bond formation or ionisation. This allows transition metals to lose varying numbers of electrons from both subshells under different chemical conditions, resulting in multiple stable oxidation states for the same element — for instance, manganese can display oxidation states ranging from +2 all the way up to +7.",
      },
      {
        title: "d and f Block Elements",
        type: "Theory",
        question: "Why are transition metal compounds generally coloured?",
        answer:
          "Most transition metal ions have partially filled d-orbitals (neither completely empty nor completely full). When such an ion is surrounded by ligands in a complex, the otherwise equal-energy d-orbitals split into two or more sets of slightly different energies (a phenomenon called crystal field splitting). This small energy gap often corresponds to the energy of a photon in the visible region of light, so an electron can absorb a specific wavelength of visible light to jump from a lower-energy d-orbital to a higher-energy one (a d-d transition); the wavelengths of visible light that are NOT absorbed are transmitted or reflected, and it is this remaining, complementary light that we perceive as the compound's characteristic colour.",
      },
      {
        title: "Haloalkanes and Haloarenes",
        type: "Theory",
        question: "Differentiate between SN1 and SN2 nucleophilic substitution reactions.",
        answer:
          "An SN1 (substitution, nucleophilic, unimolecular) reaction proceeds in two distinct steps: first, the carbon-halogen bond breaks on its own to form a relatively stable carbocation intermediate, and then the nucleophile attacks this carbocation; because only the substrate is involved in the slow, rate-determining first step, SN1 reactions follow first-order kinetics and are favoured by tertiary substrates (which form more stable carbocations), and they proceed with racemisation of configuration. An SN2 (substitution, nucleophilic, bimolecular) reaction proceeds in a single concerted step, where the incoming nucleophile attacks the carbon from the side directly opposite the leaving halogen simultaneously as the halogen departs, passing through a single transition state; this makes SN2 reactions follow second-order kinetics (depending on both substrate and nucleophile concentration), favours primary substrates (less steric hindrance to backside attack), and always results in an inversion of configuration at the carbon centre (the Walden inversion).",
      },
      {
        title: "Haloalkanes and Haloarenes",
        type: "Theory",
        question: "Why are haloarenes less reactive than haloalkanes towards nucleophilic substitution?",
        answer:
          "In a haloarene, one of the lone pairs of electrons on the halogen atom is delocalised into the pi-electron system of the aromatic ring through resonance; this electron donation gives the carbon-halogen bond a partial double-bond character, making the bond shorter and considerably stronger (harder to break) than a typical single carbon-halogen bond in a haloalkane. Additionally, the carbon bearing the halogen is sp²-hybridised and is part of a flat, electron-rich aromatic ring, which strongly resists the backside nucleophilic attack required for substitution and also repels approaching nucleophiles; together, these electronic and steric factors make haloarenes dramatically less reactive than haloalkanes towards nucleophilic substitution under similar conditions.",
      },
      {
        title: "Biomolecules",
        type: "Theory",
        question: "What is the difference between a reducing sugar and a non-reducing sugar? Give one example of each.",
        answer:
          "A reducing sugar possesses a free (or potentially free, via ring-opening) aldehyde or ketone functional group in its structure, which allows it to act as a reducing agent and reduce mild oxidising agents such as Fehling's solution or Tollens' reagent, producing a visible colour change or precipitate; glucose is a classic example of a reducing sugar. A non-reducing sugar lacks any such free aldehyde or ketone group, typically because both of the relevant carbon atoms are already locked into a glycosidic bond connecting two monosaccharide units, so it cannot reduce these test reagents; sucrose (table sugar, formed from glucose and fructose joined through their respective reactive carbons) is the classic example of a non-reducing sugar.",
      },
      {
        title: "Biomolecules",
        type: "Theory",
        question: "What is denaturation of a protein?",
        answer:
          "Denaturation is the structural change that occurs when a protein's native, biologically active three-dimensional shape — its secondary structure (such as alpha-helices and beta-sheets) and tertiary structure (the overall folded conformation) — is disrupted by factors such as high temperature, extreme pH, heavy metal ions, or certain chemicals, without actually breaking the covalent peptide bonds of the primary structure (the amino acid sequence itself remains intact). Because a protein's specific shape is essential to how it functions (for example, how an enzyme's active site binds its substrate), denaturation typically causes the protein to lose its biological activity entirely, a familiar everyday example being the irreversible change an egg white undergoes when heated during cooking.",
      },
      {
        title: "Polymers",
        type: "Theory",
        question: "What is a polymer, and what is the difference between a homopolymer and a copolymer?",
        answer:
          "A polymer is a very large molecule (a macromolecule) built up from many smaller, repeating structural units called monomers, which are chemically joined together into a long chain through a polymerisation reaction. A homopolymer is formed when all of the repeating monomer units in the chain are identical to one another, such as polyethylene, which is made entirely of repeating ethylene units. A copolymer is formed when two or more different types of monomer units are combined together within the same polymer chain, such as Buna-S (a synthetic rubber made from butadiene and styrene monomers), often giving the resulting material a different, sometimes more useful, combination of properties.",
      },
      {
        title: "Polymers",
        type: "Theory",
        question: "What is the difference between a thermoplastic polymer and a thermosetting polymer?",
        answer:
          "A thermoplastic polymer softens when heated and hardens again on cooling, and this process can typically be repeated multiple times without significantly altering the material's chemical structure, since its individual polymer chains are held together only by relatively weak intermolecular forces that can be temporarily overcome by heat; common examples include polyethylene and PVC. A thermosetting polymer, by contrast, undergoes a permanent chemical change when first heated and moulded into shape, forming strong, extensive cross-links between its polymer chains that make the resulting material rigid and infusible — once set, it cannot be melted and reshaped again, and attempting to do so typically causes it to char or decompose instead.",
      },
      {
        title: "Chemistry in Everyday Life",
        type: "Theory",
        question: "What is the difference between an analgesic and an antipyretic drug?",
        answer:
          "An analgesic is a drug whose primary function is to relieve pain, working either by acting on the central nervous system to reduce the perception of pain (as with narcotic analgesics like morphine) or by acting at the site of pain to reduce inflammation (as with many non-narcotic analgesics like aspirin). An antipyretic is a drug whose primary function is to reduce an abnormally elevated body temperature (fever), typically by acting on the hypothalamus — the brain's temperature-regulating centre — to help bring the body's temperature back down toward normal; many common drugs, such as paracetamol and aspirin, conveniently act as both an analgesic and an antipyretic at once.",
      },
      {
        title: "Chemistry in Everyday Life",
        type: "Theory",
        question: "What is the difference between a soap and a synthetic detergent?",
        answer:
          "A soap is a cleansing agent made from the sodium or potassium salts of long-chain fatty acids, traditionally produced through the saponification of natural fats and oils with an alkali; soaps work well in soft water but form an insoluble scum when used in hard water, since the calcium and magnesium ions present in hard water react with the soap to form an insoluble precipitate. A synthetic detergent is a cleansing agent manufactured from petrochemical-derived compounds rather than natural fats, and critically, it does not form this insoluble scum with hard water, since its chemical structure prevents the same precipitation reaction, making detergents generally more effective and versatile than traditional soap for washing in hard water conditions.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// PHYSICS
// ---------------------------------------------------------------------------
const physicsData = books("physics", [
  {
    class: "11",
    questions: [
      {
        title: "Units and Measurement",
        type: "Theory",
        question: "What are the seven fundamental (base) SI units?",
        answer:
          "The International System of Units (SI) defines seven fundamental base units, from which all other physical quantities (derived units) can be expressed. They are: the metre (m) for length, the kilogram (kg) for mass, the second (s) for time, the ampere (A) for electric current, the kelvin (K) for thermodynamic temperature, the mole (mol) for the amount of substance, and the candela (cd) for luminous intensity — every other unit, such as the newton or joule, is built by combining these seven in various powers.",
      },
      {
        title: "Units and Measurement",
        type: "Numerical",
        question: "The length and breadth of a rectangular sheet are measured as 10.0 cm ± 0.1 cm and 5.0 cm ± 0.2 cm. Find the percentage error in the calculated area.",
        answer:
          "Given: length L = 10.0 cm with ΔL = 0.1 cm, breadth B = 5.0 cm with ΔB = 0.2 cm. Rule: for a quantity obtained by multiplying two measured quantities, the percentage errors in each add up. Calculation: %error in area = (ΔL/L × 100) + (ΔB/B × 100) = (0.1/10 × 100) + (0.2/5 × 100) = 1% + 4% = 5%. Therefore, the percentage error in the calculated area of the rectangular sheet is 5%.",
      },
      {
        title: "Motion in a Straight Line",
        type: "Theory",
        question: "Differentiate between average speed and average velocity.",
        answer:
          "Average speed is a scalar quantity, defined as the total distance travelled by an object divided by the total time taken for the journey; because distance only accumulates and is never negative, average speed is always a positive value. Average velocity is a vector quantity, defined as the total displacement (the straight-line distance and direction from the starting point to the final point) divided by the total time taken; since displacement can be zero (if the object returns to its starting point) or point in either direction, average velocity can be zero, positive, or negative, and its magnitude is always less than or equal to the average speed for the same journey.",
      },
      {
        title: "Motion in a Straight Line",
        type: "Numerical",
        question: "A car starts from rest and accelerates uniformly at 2 m/s² for 10 seconds. Find the distance covered.",
        answer:
          "Given: initial velocity u = 0 (starts from rest), acceleration a = 2 m/s², time t = 10 s. Formula (second equation of motion): s = ut + ½at². Calculation: s = (0 × 10) + ½ × 2 × 10² = 0 + (1 × 100) = 100 m. Therefore, the car covers a distance of 100 metres in 10 seconds.",
      },
      {
        title: "Laws of Motion",
        type: "Theory",
        question: "State Newton's Second Law of Motion.",
        answer:
          "Newton's Second Law of Motion states that the rate of change of momentum of a body is directly proportional to the net external force applied on it, and this change in momentum always takes place in the same direction as the applied force. Mathematically, F = dp/dt, which for a body of constant mass simplifies to the familiar form F = ma, directly linking the net force acting on an object to the acceleration it produces, given the object's mass.",
      },
      {
        title: "Laws of Motion",
        type: "Numerical",
        question:
          "A force of 20 N acts on a body of mass 4 kg initially at rest. Find the acceleration and the velocity after 5 seconds.",
        answer:
          "Given: Force F = 20 N, mass m = 4 kg, initial velocity u = 0, time t = 5 s. Step 1 (Newton's Second Law): a = F/m = 20/4 = 5 m/s². Step 2 (first equation of motion): v = u + at = 0 + (5 × 5) = 25 m/s. Therefore, the acceleration produced is 5 m/s² and the body's velocity after 5 seconds is 25 m/s.",
      },
      {
        title: "Laws of Motion",
        type: "Theory",
        question: "Explain the concept of friction and the factors affecting it.",
        answer:
          "Friction is the opposing force that arises at the interface between two surfaces in contact whenever there is (or is a tendency towards) relative motion between them, always acting in a direction that resists that relative motion. The magnitude of friction depends primarily on the normal reaction force pressing the two surfaces together and on the nature or roughness of the two surfaces in contact (quantified by the coefficient of friction, μ, where friction = μN); notably, friction is largely independent of both the apparent area of contact between the surfaces and the speed at which the surfaces slide past each other (for ordinary sliding friction).",
      },
      {
        title: "Work, Energy and Power",
        type: "Theory",
        question: "State the Work-Energy Theorem.",
        answer:
          "The Work-Energy Theorem states that the total (net) work done by all the forces acting on a body is exactly equal to the resulting change in the body's kinetic energy: W_net = ΔKE = ½mv² − ½mu², where m is the mass of the body, u is its initial speed, and v is its final speed. This theorem is a powerful tool because it allows one to relate the work done over a path directly to the resulting change in speed, without needing to know the details of how the force varied along that path.",
      },
      {
        title: "Work, Energy and Power",
        type: "Numerical",
        question:
          "A 2 kg object moving at 3 m/s is accelerated to 6 m/s. Calculate the work done on the object.",
        answer:
          "Given: mass m = 2 kg, initial speed u = 3 m/s, final speed v = 6 m/s. Formula (Work-Energy Theorem): W = ΔKE = ½m(v² − u²). Calculation: W = ½ × 2 × (6² − 3²) = 1 × (36 − 9) = 1 × 27 = 27 J. Therefore, the work done on the object to accelerate it from 3 m/s to 6 m/s is 27 joules.",
      },
      {
        title: "Work, Energy and Power",
        type: "Theory",
        question: "What is the difference between elastic and inelastic collisions?",
        answer:
          "In a perfectly elastic collision, both the total linear momentum and the total kinetic energy of the colliding system are conserved; the objects involved bounce off each other without any permanent deformation or generation of heat/sound, so no kinetic energy is lost overall (common in collisions between gas molecules or billiard balls, approximately). In an inelastic collision, total linear momentum is still conserved (as it always must be, for an isolated system), but the total kinetic energy is NOT conserved, because some of it is converted into other forms of energy such as heat, sound, or permanent deformation of the colliding objects; in a perfectly inelastic collision, the extreme case, the two colliding objects stick together and move with a common final velocity.",
      },
      {
        title: "Gravitation",
        type: "Theory",
        question: "State Kepler's Third Law of planetary motion.",
        answer:
          "Kepler's Third Law, also known as the Law of Periods, states that for any planet orbiting the Sun, the square of its orbital period (T) — the time taken to complete one full revolution — is directly proportional to the cube of the semi-major axis (r) of its elliptical orbit, expressed as T² ∝ r³. This relationship holds for every planet in the solar system with essentially the same proportionality constant, meaning planets farther from the Sun take disproportionately longer to complete an orbit than closer ones.",
      },
      {
        title: "Gravitation",
        type: "Numerical",
        question:
          "Calculate the escape velocity from Earth's surface. (g = 9.8 m/s², R = 6.4 × 10⁶ m)",
        answer:
          "Given: acceleration due to gravity g = 9.8 m/s², radius of Earth R = 6.4 × 10⁶ m. Formula: v_escape = √(2gR). Calculation: v_escape = √(2 × 9.8 × 6.4×10⁶) = √(1.2544×10⁸) ≈ 1.12 × 10⁴ m/s. Therefore, the escape velocity from Earth's surface is approximately 11.2 km/s, which is the minimum speed an object needs to permanently escape Earth's gravitational pull without further propulsion.",
      },
      {
        title: "Gravitation",
        type: "Theory",
        question: "What is the difference between gravitational mass and inertial mass?",
        answer:
          "Gravitational mass is a measure of the strength of an object's gravitational interaction with other masses; it is determined, for instance, by measuring the gravitational force the object experiences within a known gravitational field, or by comparing its gravitational pull against a standard mass on a balance. Inertial mass is a measure of an object's resistance to being accelerated by an applied net force, as defined by Newton's Second Law (F = ma); remarkably, even though these two concepts are defined through entirely different experiments, every measurement to date shows gravitational mass and inertial mass to be numerically identical for any object, a deep observation known as the equivalence principle, which forms a cornerstone of Einstein's theory of general relativity.",
      },
      {
        title: "Mechanical Properties of Solids",
        type: "Theory",
        question: "State Hooke's Law and define the elastic limit.",
        answer:
          "Hooke's Law states that, as long as a deforming force on a material does not exceed a certain limit, the stress developed within the material is directly proportional to the strain produced, with the ratio between them (stress/strain) being a constant characteristic of that material, called its modulus of elasticity. The elastic limit is the maximum value of stress up to which the material obeys Hooke's Law and returns completely to its original shape and dimensions once the deforming force is removed; if the stress exceeds this limit, the material undergoes some permanent (plastic) deformation that is not reversed when the force is removed.",
      },
      {
        title: "Mechanical Properties of Solids",
        type: "Numerical",
        question: "A wire of length 2 m and cross-sectional area 1 × 10⁻⁶ m² stretches by 1 mm under a force of 100 N. Calculate the Young's modulus of the wire.",
        answer:
          "Given: original length L = 2 m, cross-sectional area A = 1 × 10⁻⁶ m², extension ΔL = 1 mm = 1 × 10⁻³ m, applied force F = 100 N. Formula: Young's modulus Y = stress/strain = (F/A)/(ΔL/L). Calculation: Y = (100 / 1×10⁻⁶) / (1×10⁻³ / 2) = (1×10⁸) / (5×10⁻⁴) = 2×10¹¹ Pa. Therefore, the Young's modulus of the wire's material is 2 × 10¹¹ Pascal (a value close to that of steel).",
      },
      {
        title: "Thermodynamics",
        type: "Theory",
        question: "State the Zeroth Law of Thermodynamics.",
        answer:
          "The Zeroth Law of Thermodynamics states that if two thermodynamic systems are each separately found to be in thermal equilibrium with a third system, then those first two systems must also necessarily be in thermal equilibrium with each other, even without being placed in direct contact. This law, though logically foundational and needed before the First and Second Laws, was formally recognised only later (hence its unusual 'zeroth' numbering) and it is what rigorously justifies the entire concept of temperature as a well-defined, comparable property shared by systems in thermal equilibrium.",
      },
      {
        title: "Thermodynamics",
        type: "Theory",
        question: "Differentiate between an isothermal process and an adiabatic process.",
        answer:
          "An isothermal process is one that takes place at a constant temperature throughout, which for an ideal gas means its internal energy (which depends only on temperature) remains unchanged; consequently, by the First Law of Thermodynamics, any heat absorbed by the gas during an isothermal expansion is entirely converted into work done by the gas, and vice versa during compression. An adiabatic process, by contrast, is one in which no heat is allowed to enter or leave the system at all (q = 0), typically because the system is thermally well-insulated or the process happens too quickly for heat exchange to occur; here, any change in internal energy of the gas appears entirely as work done on or by the system, which is also why adiabatic compression causes a gas's temperature to rise and adiabatic expansion causes it to fall.",
      },
      {
        title: "Oscillations",
        type: "Theory",
        question: "What is Simple Harmonic Motion (SHM)? Give one example.",
        answer:
          "Simple Harmonic Motion is a specific type of periodic (repeating) motion in which the restoring force acting on the oscillating body (and hence its acceleration) is always directly proportional to its displacement from a fixed mean (equilibrium) position, and this force is always directed back towards that mean position, opposing the displacement. A classic example is the motion of a simple pendulum swinging through small angles, where gravity provides the restoring force; another common example is a mass attached to an ideal spring, oscillating according to Hooke's Law.",
      },
      {
        title: "Oscillations",
        type: "Numerical",
        question: "A simple pendulum has a length of 1 m. Calculate its time period. (g = 9.8 m/s², use T = 2π√(L/g))",
        answer:
          "Given: length of pendulum L = 1 m, acceleration due to gravity g = 9.8 m/s². Formula: T = 2π√(L/g). Calculation: T = 2π × √(1/9.8) = 2π × √0.102 ≈ 2π × 0.3194 ≈ 2.01 s. Therefore, the time period of this simple pendulum is approximately 2.01 seconds, meaning it takes about 2 seconds to complete one full back-and-forth swing.",
      },
      {
        title: "Waves",
        type: "Theory",
        question: "What is the difference between a transverse wave and a longitudinal wave?",
        answer:
          "In a transverse wave, the particles of the medium oscillate perpendicular to the direction in which the wave itself travels, creating a pattern of crests and troughs, as seen in waves on a string or ripples on water. In a longitudinal wave, the particles of the medium oscillate parallel to (along the same line as) the direction of wave travel, creating a pattern of compressions (regions of higher density) and rarefactions (regions of lower density), as seen in sound waves travelling through air.",
      },
      {
        title: "Waves",
        type: "Numerical",
        question: "A wave has a frequency of 50 Hz and a wavelength of 2 m. Calculate its speed.",
        answer:
          "Given: frequency f = 50 Hz, wavelength λ = 2 m. Formula: wave speed v = f × λ. Calculation: v = 50 × 2 = 100 m/s. Therefore, the speed of this wave is 100 metres per second.",
      },
      {
        title: "Waves",
        type: "Theory",
        question: "What is the phenomenon of beats in sound waves?",
        answer:
          "Beats are a periodic variation in the loudness of sound heard when two sound waves of slightly different, but close, frequencies are superposed (combined) together. The two waves periodically move in and out of phase with one another, alternately reinforcing each other (producing a louder sound) and cancelling each other out (producing a quieter sound), creating a regular throbbing or pulsing pattern of loudness whose frequency equals the difference between the two original wave frequencies.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Electrostatics",
        type: "Theory",
        question: "State Coulomb's Law.",
        answer:
          "Coulomb's Law states that the electrostatic force of attraction or repulsion between any two stationary point electric charges is directly proportional to the product of the magnitudes of the two charges and inversely proportional to the square of the distance separating them, expressed as F = kq1q2/r², where k is Coulomb's constant (approximately 9 × 10⁹ N·m²/C² in vacuum). This force acts entirely along the straight line joining the two charges, is attractive if the charges have opposite signs, and is repulsive if the charges have the same sign.",
      },
      {
        title: "Electrostatics",
        type: "Numerical",
        question:
          "Two charges of 2 μC and 3 μC are placed 0.3 m apart in air. Find the force between them. (k = 9 × 10⁹ N·m²/C²)",
        answer:
          "Given: q1 = 2 μC = 2×10⁻⁶ C, q2 = 3 μC = 3×10⁻⁶ C, r = 0.3 m, k = 9×10⁹ N·m²/C². Formula (Coulomb's Law): F = kq1q2/r². Calculation: F = 9×10⁹ × (2×10⁻⁶ × 3×10⁻⁶)/(0.3)² = 9×10⁹ × 6×10⁻¹²/0.09 = (54×10⁻³)/0.09 = 0.6 N. Therefore, the electrostatic (repulsive, since both charges are positive) force between them is 0.6 newtons.",
      },
      {
        title: "Electrostatics",
        type: "Theory",
        question: "What is electric potential and how is it related to electric field?",
        answer:
          "Electric potential at a given point in space is defined as the amount of work that must be done, per unit positive test charge, to bring that tiny test charge from infinity (where potential is taken as zero) to that point, without giving it any kinetic energy in the process; it is a scalar quantity measured in volts. Electric field and electric potential are closely related: the electric field at any point is equal to the negative spatial gradient (rate of change) of the electric potential, E = −dV/dr, which means the electric field always points in the direction in which potential decreases most rapidly, and no work is needed to move a charge along a surface of constant potential (an equipotential surface).",
      },
      {
        title: "Electrostatics",
        type: "Theory",
        question: "What is a capacitor and what factors affect its capacitance?",
        answer:
          "A capacitor is a device, typically made of two parallel conducting plates separated by an insulating (dielectric) medium, that is used to store electric charge and, correspondingly, electrical potential energy in the electric field set up between its plates when a potential difference is applied across them. The capacitance of a parallel-plate capacitor depends directly on the overlapping area of the plates (larger area stores more charge for the same voltage), inversely on the separation distance between the plates (closer plates create a stronger field and higher capacitance), and directly on the dielectric constant of the insulating material placed between the plates (a better dielectric increases capacitance by reducing the effective field and allowing more charge to be stored).",
      },
      {
        title: "Current Electricity",
        type: "Theory",
        question: "State Ohm's Law and its limitations.",
        answer:
          "Ohm's Law states that, provided the physical conditions (especially temperature) of a conductor remain constant, the electric current flowing through it is directly proportional to the potential difference applied across its two ends, expressed as V = IR, where R (resistance) remains constant for that conductor. This law has important limitations: it does not hold for non-ohmic devices, such as semiconductor diodes, transistors, and electrolytes, where the relationship between voltage and current is non-linear; it also fails for any conductor, including ordinary metal wires, if their temperature is allowed to change significantly as current flows through them, since resistance itself typically varies with temperature.",
      },
      {
        title: "Current Electricity",
        type: "Numerical",
        question:
          "Three resistors of 2Ω, 3Ω and 5Ω are connected in series across a 20 V battery. Find the current in the circuit.",
        answer:
          "Given: resistances in series R1 = 2Ω, R2 = 3Ω, R3 = 5Ω, applied voltage V = 20 V. Step 1: for resistors in series, total resistance R = R1 + R2 + R3 = 2 + 3 + 5 = 10Ω. Step 2 (Ohm's Law): I = V/R = 20/10 = 2 A. Therefore, the current flowing through this series circuit is 2 amperes, and this same current flows through each of the three resistors since they are connected in series.",
      },
      {
        title: "Current Electricity",
        type: "Theory",
        question: "State Kirchhoff's two laws for electrical circuits.",
        answer:
          "Kirchhoff's Current Law (also called the junction rule) states that at any junction point in an electrical circuit, the algebraic sum of all currents meeting at that junction must equal zero — in other words, the total current flowing into the junction must exactly equal the total current flowing out of it, a direct consequence of the conservation of electric charge. Kirchhoff's Voltage Law (also called the loop rule) states that around any closed loop in a circuit, the algebraic sum of all the potential differences (both EMFs and voltage drops across resistors) encountered while going around the loop must equal zero, which follows from the conservation of energy.",
      },
      {
        title: "Moving Charges and Magnetism",
        type: "Theory",
        question: "State the Biot-Savart Law.",
        answer:
          "The Biot-Savart Law gives a mathematical expression for the small contribution to the magnetic field, dB, produced at a given point in space by a small current-carrying element of a conductor: dB = (μ₀/4π) × (I dl × r̂)/r², where I is the current flowing through the element, dl is a vector representing the length and direction of that small current element, r is the distance from the element to the point of interest, and μ₀ is the permeability of free space. The direction of this small magnetic field is found using the right-hand (or right-hand thumb) rule, and integrating (summing) this expression over an entire current-carrying wire or loop gives the total magnetic field it produces at any point.",
      },
      {
        title: "Moving Charges and Magnetism",
        type: "Numerical",
        question: "A straight wire carrying a current of 5 A experiences a force of 0.5 N per metre length when placed in a magnetic field of 0.2 T perpendicular to it. Verify this using F = BIL.",
        answer:
          "Given: current I = 5 A, magnetic field B = 0.2 T (perpendicular to the wire), formula F/L = BI (since the field is perpendicular, sin90° = 1). Calculation: F/L = 0.2 × 5 = 1 N/m. Since the force per unit length calculated from the formula (1 N/m) does not match the stated value (0.5 N/m), this tells us the wire in the given scenario could not actually be placed exactly perpendicular to the field, or some of the given values don't correspond to a perpendicular arrangement — this exercise illustrates that the general relation is F = BIL sinθ, where θ is the angle between the current direction and the field, and the force is maximum only when θ = 90°.",
      },
      {
        title: "Electromagnetic Induction",
        type: "Theory",
        question: "State Faraday's Laws of Electromagnetic Induction.",
        answer:
          "Faraday's First Law of Electromagnetic Induction states that whenever the magnetic flux linked with a closed circuit (or coil) changes with time, an electromotive force (EMF) is induced in that circuit, and this induced EMF lasts only as long as the change in flux continues. Faraday's Second Law quantifies this, stating that the magnitude of the induced EMF is directly proportional to the rate at which the magnetic flux is changing: EMF = −dΦ/dt, where Φ is the magnetic flux linked with the circuit and the negative sign (formalised separately by Lenz's Law) indicates the direction of the induced EMF opposes the change producing it.",
      },
      {
        title: "Electromagnetic Induction",
        type: "Theory",
        question: "State Lenz's Law and explain its significance.",
        answer:
          "Lenz's Law states that the direction of any electromagnetic induced current is always such that the magnetic effect it produces acts to oppose the very change in magnetic flux that caused it to be induced in the first place — for example, if a magnet is pushed towards a coil, the induced current will flow in a direction that creates a magnetic field opposing the magnet's approach. This law is significant because it is essentially a direct consequence of the law of conservation of energy: if the induced current instead assisted the change (rather than opposing it), the system would spontaneously generate ever-increasing energy from nothing, which would violate energy conservation.",
      },
      {
        title: "Ray Optics and Optical Instruments",
        type: "Theory",
        question: "State the mirror formula and explain the sign convention used.",
        answer:
          "The mirror formula is 1/v + 1/u = 1/f, where u represents the distance of the object from the pole of the mirror, v represents the distance of the image formed from the pole, and f represents the focal length of the mirror; this single equation applies to both concave and convex mirrors provided the correct signs are used. According to the standard Cartesian sign convention used in optics, all distances are measured from the pole of the mirror, with distances measured in the same direction as the incident light (conventionally taken as the positive x-direction) given a positive sign, and distances measured in the opposite direction (against the incident light) given a negative sign.",
      },
      {
        title: "Ray Optics and Optical Instruments",
        type: "Numerical",
        question:
          "An object is placed 15 cm in front of a concave mirror of focal length 10 cm. Find the image distance.",
        answer:
          "Given: object distance u = −15 cm (negative, since it is measured against the direction of incident light for a mirror placed to the left), focal length of a concave mirror f = −10 cm (negative by convention). Formula: 1/v + 1/u = 1/f. Calculation: 1/v = 1/f − 1/u = (−1/10) − (−1/15) = −1/10 + 1/15 = (−3+2)/30 = −1/30, so v = −30 cm. Therefore, the image forms 30 cm in front of the mirror; because v is negative, the image is real and inverted (as expected for an object placed beyond the focal length of a concave mirror).",
      },
      {
        title: "Ray Optics and Optical Instruments",
        type: "Theory",
        question: "What is total internal reflection and what conditions are required for it to occur?",
        answer:
          "Total internal reflection is an optical phenomenon in which a ray of light travelling within a denser (higher refractive index) medium, upon striking the boundary with a rarer (lower refractive index) medium at an angle of incidence greater than a certain critical angle, is entirely reflected back into the denser medium, with no portion of the light refracting out into the rarer medium at all. For this phenomenon to occur, two specific conditions must be satisfied: light must be travelling from a denser medium towards a rarer (less dense) medium, and the angle of incidence at the boundary must be greater than the critical angle for that particular pair of media — this principle is the basis for optical fibres and the natural sparkle of a well-cut diamond.",
      },
      {
        title: "Wave Optics",
        type: "Theory",
        question: "State Huygens' Principle.",
        answer:
          "Huygens' Principle states that every point on an existing wavefront can be regarded, at a given instant, as a source of new, secondary spherical wavelets that spread outward in all directions from that point with the same speed as the wave travels in that particular medium. According to the principle, the shape and position of the new wavefront a short time later is obtained by drawing a common tangent surface (the envelope) to all of these secondary wavelets, and this simple geometric construction can be used to explain and predict the laws of reflection and refraction of light.",
      },
      {
        title: "Wave Optics",
        type: "Theory",
        question: "What is the condition for constructive and destructive interference in Young's double-slit experiment?",
        answer:
          "In Young's double-slit experiment, constructive interference occurs at a point on the screen — producing a bright fringe — when the path difference between the two light waves arriving there from the two slits is exactly equal to a whole-number multiple of the wavelength of light used: path difference Δ = nλ, where n = 0, 1, 2, 3... Destructive interference occurs — producing a dark fringe — when the path difference between the two waves is exactly equal to an odd multiple of half the wavelength: Δ = (2n+1)λ/2, causing the waves to arrive exactly out of phase and cancel each other out.",
      },
      {
        title: "Dual Nature of Radiation and Matter",
        type: "Theory",
        question: "What is the photoelectric effect and what did Einstein's explanation establish?",
        answer:
          "The photoelectric effect is the phenomenon in which electrons are spontaneously emitted from the surface of certain metals when light of a sufficiently high frequency (above a metal-specific threshold frequency) is incident upon that surface. Einstein successfully explained this effect, which classical wave theory of light could not fully account for, by proposing that a beam of light actually consists of discrete, quantised packets of energy called photons, each carrying an energy of E = hν; this photon (particle) model established that light exhibits a genuine particle nature alongside its wave nature, and it correctly predicted that whether photoelectric emission occurs at all depends solely on the frequency of the light (it must exceed the threshold frequency), not on its intensity, which instead determines only the number of electrons emitted once emission is already occurring.",
      },
      {
        title: "Dual Nature of Radiation and Matter",
        type: "Numerical",
        question: "Calculate the de Broglie wavelength of an electron moving with a momentum of 2 × 10⁻²⁴ kg·m/s. (h = 6.63 × 10⁻³⁴ J·s)",
        answer:
          "Given: momentum p = 2 × 10⁻²⁴ kg·m/s, Planck's constant h = 6.63 × 10⁻³⁴ J·s. Formula (de Broglie's relation): λ = h/p. Calculation: λ = (6.63×10⁻³⁴)/(2×10⁻²⁴) = 3.315×10⁻¹⁰ m. Therefore, the de Broglie wavelength associated with this electron is approximately 3.315 × 10⁻¹⁰ m, or about 0.33 nanometres, demonstrating that even particles of matter, like electrons, have an associated wave nature.",
      },
      {
        title: "Atoms and Nuclei",
        type: "Theory",
        question: "What were the main postulates of Bohr's model of the atom?",
        answer:
          "Bohr's model of the atom rested on a few key postulates: first, electrons revolve around the central, positively charged nucleus only in certain specific, fixed circular orbits called stationary states, in which — unlike what classical electromagnetic theory would predict — they do not continuously radiate energy despite being in constant acceleration; second, the angular momentum of an electron in any of these permitted orbits is quantised, restricted to integral multiples of h/2π (that is, L = nh/2π); and third, an electron can transition between two different stationary states by absorbing or emitting a single photon of electromagnetic radiation, where the photon's energy is exactly equal to the energy difference between the initial and final orbits.",
      },
      {
        title: "Atoms and Nuclei",
        type: "Theory",
        question: "What is the difference between nuclear fission and nuclear fusion?",
        answer:
          "Nuclear fission is a nuclear reaction in which a single heavy, unstable atomic nucleus (such as uranium-235 or plutonium-239), typically after absorbing a neutron, splits apart into two smaller, roughly comparable-sized nuclei along with the release of a few additional neutrons and a very large amount of energy; this process is harnessed in conventional nuclear power reactors and atomic weapons. Nuclear fusion is essentially the opposite process: two very light atomic nuclei (typically isotopes of hydrogen, like deuterium and tritium) combine together under extremely high temperature and pressure to form a single, heavier nucleus, and this process releases an even greater amount of energy per unit mass than fission does; nuclear fusion is the fundamental process that powers the Sun and other stars.",
      },
      {
        title: "Semiconductor Electronics",
        type: "Theory",
        question: "What is the difference between an intrinsic semiconductor and an extrinsic semiconductor?",
        answer:
          "An intrinsic semiconductor is a pure semiconductor material, such as pure silicon or germanium, with no significant impurities added; it has relatively low and temperature-dependent electrical conductivity, since at room temperature only a small number of electrons gain enough thermal energy to break free and conduct, leaving behind an equal number of 'holes' (missing electron positions) that also contribute to conduction. An extrinsic semiconductor is formed by deliberately adding a small, controlled amount of impurity atoms (a process called doping) into an intrinsic semiconductor, which significantly increases and controls its conductivity by introducing either extra free electrons (n-type semiconductor) or extra holes (p-type semiconductor).",
      },
      {
        title: "Semiconductor Electronics",
        type: "Theory",
        question: "What is the basic function of a p-n junction diode as a rectifier?",
        answer:
          "A p-n junction diode conducts electric current easily when it is forward-biased (the p-type side connected to the positive terminal and the n-type side to the negative terminal of a supply), but it blocks current almost entirely when reverse-biased (the connections swapped). This one-directional conducting behaviour makes it extremely useful as a rectifier, a device that converts alternating current (AC), which periodically reverses direction, into direct current (DC), which flows in only one direction, by only allowing the half of each AC cycle that forward-biases the diode to pass through.",
      },
      {
        title: "Communication Systems",
        type: "Theory",
        question: "What is the difference between analogue and digital communication signals?",
        answer:
          "An analogue signal is a continuously varying electrical signal that can take on any value within a given range over time, directly and smoothly representing the original information (such as the continuously varying amplitude of a sound wave). A digital signal represents information using a sequence of discrete, specific values, typically just two (binary 0s and 1s), rather than a continuously varying quantity; digital signals are generally more robust against noise and signal degradation during transmission and storage, since even if a digital signal is somewhat distorted, it can still often be correctly interpreted as long as it remains close enough to one of its few discrete expected values.",
      },
      {
        title: "Communication Systems",
        type: "Theory",
        question: "What is modulation, and why is it necessary for the transmission of a signal over long distances?",
        answer:
          "Modulation is the process of superimposing a low-frequency message (information) signal onto a high-frequency carrier wave, by systematically varying one of the carrier wave's characteristics — such as its amplitude, frequency, or phase — in accordance with the message signal. Modulation is necessary for long-distance transmission because low-frequency signals (such as the audio signal of a human voice) cannot efficiently travel very far or be practically transmitted through the atmosphere using antennas of a reasonable size, while a high-frequency carrier wave can travel much further and be efficiently radiated using antennas of a practical size, carrying the original low-frequency information along with it.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// MATHEMATICS
// ---------------------------------------------------------------------------
const mathematicsData = books("mathematics", [
  {
    class: "11",
    questions: [
      {
        title: "Sets",
        type: "Theory",
        question: "What is the difference between a subset and a proper subset?",
        answer:
          "A set A is called a subset of a set B (written A ⊆ B) if every single element of A is also an element of B; under this definition, every set is trivially a subset of itself, and the empty set is a subset of every set. A set A is called a proper subset of B (written A ⊂ B) if A is a subset of B but A is not equal to B, meaning B must contain at least one element that is not in A; so every proper subset is a subset, but not every subset is a proper subset.",
      },
      {
        title: "Sets",
        type: "Numerical",
        question: "If set A = {1, 2, 3, 4} and set B = {3, 4, 5, 6}, find A ∪ B and A ∩ B.",
        answer:
          "Given: A = {1, 2, 3, 4}, B = {3, 4, 5, 6}. The union, A ∪ B, contains every element that appears in A or in B (counted once), so A ∪ B = {1, 2, 3, 4, 5, 6}. The intersection, A ∩ B, contains only the elements common to both sets, so A ∩ B = {3, 4}.",
      },
      {
        title: "Trigonometric Functions",
        type: "Theory",
        question: "State the trigonometric identity sin²θ + cos²θ = 1 and explain where it comes from.",
        answer:
          "The identity sin²θ + cos²θ = 1 holds true for every real value of the angle θ, and it is derived directly from the Pythagorean theorem applied to a right-angled triangle inscribed in a unit circle: if a point on the unit circle at angle θ has coordinates (cosθ, sinθ), then since that point lies at a distance of exactly 1 unit (the radius) from the origin, the Pythagorean relation x² + y² = 1 directly gives cos²θ + sin²θ = 1. This is the most fundamental trigonometric identity and is the basis from which several other identities, such as 1 + tan²θ = sec²θ, can be derived.",
      },
      {
        title: "Trigonometric Functions",
        type: "Numerical",
        question: "Find the value of sin(30°) + cos(60°).",
        answer:
          "Given: standard trigonometric values, sin(30°) = 1/2 and cos(60°) = 1/2. Calculation: sin(30°) + cos(60°) = 1/2 + 1/2 = 1. Therefore, the value of the expression is 1.",
      },
      {
        title: "Complex Numbers and Quadratic Equations",
        type: "Theory",
        question: "What is a complex number, and what does the imaginary unit 'i' represent?",
        answer:
          "A complex number is a number that can be expressed in the standard form a + bi, where a and b are both real numbers, and i is a special symbol known as the imaginary unit; here, a is called the real part of the complex number and b is called the imaginary part. The imaginary unit i is formally defined as a quantity whose square equals −1 (i.e. i² = −1), which allows the square roots of negative real numbers — which have no solution within the real number system — to be meaningfully expressed and worked with, for example √(−4) = 2i.",
      },
      {
        title: "Complex Numbers and Quadratic Equations",
        type: "Numerical",
        question: "Solve the quadratic equation x² − 5x + 6 = 0.",
        answer:
          "Given: the quadratic equation x² − 5x + 6 = 0. Method: factorise the quadratic by finding two numbers that multiply to give 6 and add to give −5 — these numbers are −2 and −3. So the equation factors as (x − 2)(x − 3) = 0. Setting each factor to zero gives x = 2 or x = 3. Therefore, the two roots (solutions) of the quadratic equation are x = 2 and x = 3.",
      },
      {
        title: "Sequences and Series",
        type: "Theory",
        question: "What is the difference between an arithmetic progression (AP) and a geometric progression (GP)?",
        answer:
          "An arithmetic progression (AP) is a sequence of numbers in which the difference between any two consecutive terms is always the same constant value, called the common difference (d); for example, 2, 5, 8, 11, ... is an AP with common difference 3, and its nth term is given by a + (n−1)d. A geometric progression (GP) is a sequence in which the ratio between any two consecutive terms is always the same constant value, called the common ratio (r); for example, 2, 6, 18, 54, ... is a GP with common ratio 3, and its nth term is given by a·r^(n−1).",
      },
      {
        title: "Sequences and Series",
        type: "Numerical",
        question: "Find the 10th term of the arithmetic progression 3, 7, 11, 15, ...",
        answer:
          "Given: first term a = 3, common difference d = 7 − 3 = 4, n = 10. Formula: nth term of an AP, Tn = a + (n−1)d. Calculation: T10 = 3 + (10−1) × 4 = 3 + (9 × 4) = 3 + 36 = 39. Therefore, the 10th term of this arithmetic progression is 39.",
      },
      {
        title: "Straight Lines",
        type: "Theory",
        question: "What is the slope-intercept form of the equation of a straight line?",
        answer:
          "The slope-intercept form of a straight line's equation is written as y = mx + c, where m represents the slope (gradient) of the line — describing how steeply and in what direction the line rises or falls — and c represents the y-intercept, the specific point (0, c) where the line crosses the vertical y-axis. This form is particularly convenient because both key geometric properties of the line, its steepness and its vertical starting position, can be read off directly from the equation without any further calculation.",
      },
      {
        title: "Straight Lines",
        type: "Numerical",
        question: "Find the slope of the line passing through the points (2, 3) and (6, 11).",
        answer:
          "Given: two points on the line, (x1, y1) = (2, 3) and (x2, y2) = (6, 11). Formula: slope m = (y2 − y1)/(x2 − x1). Calculation: m = (11 − 3)/(6 − 2) = 8/4 = 2. Therefore, the slope of the line passing through these two points is 2.",
      },
      {
        title: "Limits and Derivatives",
        type: "Theory",
        question: "What is the geometric meaning of the derivative of a function at a point?",
        answer:
          "The derivative of a function f(x) at a particular point x = a represents the instantaneous rate of change of the function at that exact point, and geometrically, it is equal to the slope of the tangent line drawn to the curve y = f(x) at that point. It is formally defined as the limiting value of the slope of a secant line (a chord) connecting the point (a, f(a)) to a nearby point (a+h, f(a+h)) on the curve, as the distance h between these two points is allowed to shrink towards zero.",
      },
      {
        title: "Limits and Derivatives",
        type: "Numerical",
        question: "Find the derivative of f(x) = x² with respect to x, using the formula d/dx(xⁿ) = nxⁿ⁻¹.",
        answer:
          "Given: function f(x) = x², which can be written as x raised to the power n = 2. Formula (power rule): d/dx(xⁿ) = n·xⁿ⁻¹. Calculation: d/dx(x²) = 2·x^(2−1) = 2x¹ = 2x. Therefore, the derivative of f(x) = x² is f'(x) = 2x.",
      },
      {
        title: "Permutations and Combinations",
        type: "Theory",
        question: "What is the difference between a permutation and a combination?",
        answer:
          "A permutation is an arrangement of a set of objects in which the specific order matters — rearranging the same objects into a different order counts as a different permutation, as when arranging books on a shelf. A combination is a selection of a set of objects in which the order does not matter at all — only which objects are chosen counts, not the sequence they are chosen in, as when selecting a committee of people from a larger group; because combinations ignore order while permutations distinguish it, the number of permutations of a given selection is always greater than or equal to the number of combinations of that same selection.",
      },
      {
        title: "Permutations and Combinations",
        type: "Numerical",
        question: "In how many ways can 3 books be selected from a shelf of 5 different books?",
        answer:
          "Given: total books n = 5, books to choose r = 3, order does not matter (combination). Formula: nCr = n! / (r!(n−r)!). Calculation: 5C3 = 5! / (3!×2!) = (5×4×3×2×1) / ((3×2×1)×(2×1)) = 120/12 = 10. Therefore, there are 10 different ways to select 3 books from a shelf of 5 different books.",
      },
      {
        title: "Statistics",
        type: "Theory",
        question: "What is the difference between variance and standard deviation?",
        answer:
          "Variance is a measure of how spread out a set of data values is around its mean, calculated as the average of the squared differences between each data value and the mean. Standard deviation is simply the positive square root of the variance, and it is generally preferred as a practical measure of spread because, unlike variance, it is expressed in the same units as the original data (since variance's squaring operation changes the units), making it easier to directly interpret and compare against the data itself.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Relations and Functions",
        type: "Theory",
        question: "What is the difference between a one-one (injective) function and an onto (surjective) function?",
        answer:
          "A function f: A → B is called one-one (or injective) if every distinct element of the domain A maps to a distinct element of the codomain B — in other words, no two different inputs are ever allowed to produce the exact same output, which can be checked using the condition that f(x1) = f(x2) must imply x1 = x2. A function f: A → B is called onto (or surjective) if every single element of the codomain B has at least one corresponding element in the domain A that maps to it — in other words, the range of the function (the actual set of output values produced) is equal to the entire codomain B, leaving no element of B 'unused'.",
      },
      {
        title: "Matrices",
        type: "Theory",
        question: "What is a symmetric matrix and a skew-symmetric matrix?",
        answer:
          "A symmetric matrix is a square matrix A that is equal to its own transpose, that is A = Aᵀ, which means the element in row i and column j is always equal to the element in row j and column i (aᵢⱼ = aⱼᵢ) for every pair of i and j; this makes the matrix perfectly mirror-symmetric about its main diagonal. A skew-symmetric matrix is a square matrix A for which the transpose equals the negative of the original matrix, that is Aᵀ = −A, which means aᵢⱼ = −aⱼᵢ for every pair, and as a direct consequence, every element on the main diagonal of a skew-symmetric matrix must necessarily be zero (since aᵢᵢ = −aᵢᵢ is only possible if aᵢᵢ = 0).",
      },
      {
        title: "Matrices",
        type: "Numerical",
        question: "If A = [[1, 2], [3, 4]] and B = [[5, 6], [7, 8]], find A + B.",
        answer:
          "Given: matrix A = [[1, 2], [3, 4]], matrix B = [[5, 6], [7, 8]]. Rule: matrices of the same order are added by adding their corresponding elements. Calculation: A + B = [[1+5, 2+6], [3+7, 4+8]] = [[6, 8], [10, 12]]. Therefore, the sum A + B is the matrix [[6, 8], [10, 12]].",
      },
      {
        title: "Determinants",
        type: "Numerical",
        question: "Find the determinant of the matrix [[2, 3], [1, 4]].",
        answer:
          "Given: a 2×2 matrix [[a, b], [c, d]] = [[2, 3], [1, 4]]. Formula: determinant = ad − bc. Calculation: determinant = (2 × 4) − (3 × 1) = 8 − 3 = 5. Therefore, the determinant of this matrix is 5, which (since it is non-zero) also tells us the matrix is invertible.",
      },
      {
        title: "Continuity and Differentiability",
        type: "Theory",
        question: "What are the conditions for a function f(x) to be continuous at a point x = a?",
        answer:
          "A function f(x) is said to be continuous at a point x = a if three specific conditions are all simultaneously satisfied: first, the function must be defined at that point, meaning f(a) must exist and have a finite value; second, the limit of the function as x approaches a must exist, meaning the left-hand limit and the right-hand limit at a must both exist and be equal to each other; and third, the value of that limit must be exactly equal to the function's actual value at the point, i.e. lim(x→a) f(x) = f(a). If any one of these three conditions fails, the function is said to be discontinuous at that point.",
      },
      {
        title: "Application of Derivatives",
        type: "Theory",
        question: "How can derivatives be used to determine whether a function is increasing or decreasing?",
        answer:
          "A differentiable function f(x) is said to be strictly increasing on an interval if, throughout that interval, its first derivative f'(x) is positive (greater than zero), meaning the slope of the tangent at every point in that interval points upward as x increases. Conversely, the function is said to be strictly decreasing on an interval if f'(x) is negative (less than zero) throughout that interval; points where f'(x) = 0 are called critical points, and examining the sign of the derivative on either side of such points (or using the second derivative test) helps identify local maxima, local minima, and the precise intervals of increase and decrease.",
      },
      {
        title: "Application of Derivatives",
        type: "Numerical",
        question: "Find the rate of change of the area of a circle with respect to its radius, when the radius is 5 cm.",
        answer:
          "Given: area of a circle A = πr², radius r = 5 cm. Step 1: differentiate the area with respect to the radius, dA/dr = 2πr. Step 2: substitute r = 5, dA/dr = 2π(5) = 10π cm² per cm of radius. Therefore, the rate of change of the circle's area with respect to its radius, at r = 5 cm, is 10π (approximately 31.4) square centimetres per centimetre.",
      },
      {
        title: "Integrals",
        type: "Theory",
        question: "What is the Fundamental Theorem of Calculus, in simple terms?",
        answer:
          "The Fundamental Theorem of Calculus establishes the deep and powerful connection between the two central operations of calculus — differentiation and integration — showing that they are, in essence, inverse processes of one another. In simple terms, the theorem states that if F(x) is any antiderivative of a continuous function f(x) (meaning F'(x) = f(x)), then the definite integral of f(x) over an interval [a, b] can be calculated simply by evaluating F(b) − F(a), eliminating the need to compute the area under the curve directly through the more laborious process of summing infinitely many infinitesimally thin rectangular strips.",
      },
      {
        title: "Integrals",
        type: "Numerical",
        question: "Evaluate the definite integral of f(x) = 2x from x = 1 to x = 3.",
        answer:
          "Given: function f(x) = 2x, limits of integration from x = 1 to x = 3. Step 1: find the antiderivative (indefinite integral), ∫2x dx = x² + C. Step 2: apply the limits (Fundamental Theorem of Calculus), [x²] from 1 to 3 = (3)² − (1)² = 9 − 1 = 8. Therefore, the value of the definite integral is 8, which also represents the area under the straight line y = 2x between x = 1 and x = 3.",
      },
      {
        title: "Probability",
        type: "Theory",
        question: "What is conditional probability, and what formula is used to calculate it?",
        answer:
          "Conditional probability refers to the probability of a particular event A occurring, given the additional information that another event B has already occurred (or is known to be true); it is denoted P(A|B), read as 'the probability of A given B'. It is calculated using the formula P(A|B) = P(A ∩ B) / P(B), provided P(B) is not zero, where P(A ∩ B) is the probability that both A and B occur together; this concept is fundamental to Bayes' theorem and to understanding how new information can be used to update and refine probability estimates.",
      },
      {
        title: "Probability",
        type: "Numerical",
        question: "A bag contains 4 red balls and 6 blue balls. Find the probability of drawing a red ball at random.",
        answer:
          "Given: number of red balls = 4, number of blue balls = 6, total number of balls = 4 + 6 = 10. Formula: probability = (number of favourable outcomes) / (total number of outcomes). Calculation: P(red ball) = 4/10 = 2/5 = 0.4. Therefore, the probability of randomly drawing a red ball from the bag is 2/5, or 40%.",
      },
      {
        title: "Vectors",
        type: "Theory",
        question: "What is the difference between a scalar quantity and a vector quantity?",
        answer:
          "A scalar quantity is one that is completely described by its magnitude (size) alone, with no associated direction, such as mass, temperature, or speed. A vector quantity requires both a magnitude and a specific direction to be fully described, such as displacement, velocity, or force; two vectors are considered equal only if they have both the same magnitude and the same direction, whereas two scalars are equal simply if their magnitudes match.",
      },
      {
        title: "Vectors",
        type: "Numerical",
        question: "Find the magnitude of the vector a = 3i + 4j.",
        answer:
          "Given: vector a = 3i + 4j, so its components are x = 3 and y = 4. Formula: magnitude |a| = √(x² + y²). Calculation: |a| = √(3² + 4²) = √(9+16) = √25 = 5. Therefore, the magnitude of the vector a = 3i + 4j is 5 units.",
      },
      {
        title: "Three Dimensional Geometry",
        type: "Theory",
        question: "What are direction cosines of a line in three-dimensional geometry?",
        answer:
          "Direction cosines of a line are the cosines of the three angles that the line makes with each of the three positive coordinate axes (the x-axis, y-axis, and z-axis) respectively, conventionally denoted l, m, and n. These three values together precisely describe the line's orientation in three-dimensional space, and they satisfy the fundamental relation l² + m² + n² = 1, which follows directly from basic trigonometric and geometric relationships in 3D space.",
      },
      {
        title: "Linear Programming",
        type: "Theory",
        question: "What is a linear programming problem, and what are its main components?",
        answer:
          "A linear programming problem is a mathematical optimisation problem that seeks to find the maximum or minimum value of a linear function (called the objective function), subject to a set of linear constraints (expressed as linear inequalities or equations) on the variables involved. Its main components are the objective function (the quantity to be optimised, such as maximising profit or minimising cost), the decision variables (the unknown quantities whose values must be determined), and the constraints (the limitations or restrictions, such as limited resources, that the solution must satisfy), along with the implicit non-negativity restriction that the decision variables usually cannot be negative in real-world applications.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// COMPUTER SCIENCE
// ---------------------------------------------------------------------------
const computerScienceData = books("computer science", [
  {
    class: "11",
    questions: [
      {
        title: "Computer Fundamentals",
        type: "Theory",
        question: "What is the difference between hardware and software?",
        answer:
          "Hardware refers to all the physical, tangible components of a computer system that can be seen and touched, such as the processor (CPU), memory (RAM), hard disk, monitor, keyboard and mouse; it forms the physical machinery that carries out computation. Software, by contrast, refers to the intangible sets of instructions, programs and data that tell the hardware what to do and how to do it; software is further divided into system software (like the operating system, which manages hardware resources) and application software (like a word processor or web browser, which performs specific user-facing tasks).",
      },
      {
        title: "Computer Fundamentals",
        type: "Theory",
        question: "What is the function of the CPU in a computer system?",
        answer:
          "The Central Processing Unit (CPU) is often called the 'brain' of the computer, as it is responsible for fetching program instructions from memory, decoding what each instruction requires, and executing them by performing arithmetic and logical operations on data. It is internally organised into the Arithmetic Logic Unit (ALU), which performs calculations and comparisons; the Control Unit (CU), which directs and coordinates the operations of all other parts of the computer by generating control signals; and a set of registers, which are small, extremely fast storage locations used to hold data and instructions currently being processed.",
      },
      {
        title: "Programming in Python",
        type: "Theory",
        question: "What is the difference between a list and a tuple in Python?",
        answer:
          "A list in Python is an ordered, mutable collection of items, meaning its elements can be changed, added, or removed after the list has been created; it is defined using square brackets, for example my_list = [1, 2, 3]. A tuple is also an ordered collection of items but is immutable, meaning once it is created, its elements cannot be changed, added, or removed; it is defined using round brackets, for example my_tuple = (1, 2, 3), and tuples are generally used when the collection of values is meant to stay fixed, and are also slightly faster and more memory-efficient than lists for that reason.",
      },
      {
        title: "Programming in Python",
        type: "Theory",
        question: "Write a simple Python function to check if a number is even or odd, and explain how it works.",
        answer:
          "A simple function can be written as:\ndef check_even_odd(n):\n    if n % 2 == 0:\n        return 'Even'\n    else:\n        return 'Odd'\nThis function works by using the modulus operator (%), which returns the remainder of dividing n by 2; if a number is perfectly divisible by 2, the remainder is 0, and the condition n % 2 == 0 evaluates to True, so the function returns 'Even'. If the remainder is 1 instead (meaning the number is not perfectly divisible by 2), the else branch runs and the function returns 'Odd'.",
      },
      {
        title: "Boolean Algebra",
        type: "Theory",
        question: "State De Morgan's Laws in Boolean algebra.",
        answer:
          "De Morgan's Laws consist of two related rules that describe how the NOT operation distributes over AND and OR operations. The first law states that the complement of an AND expression equals the OR of the individual complements: NOT(A AND B) = (NOT A) OR (NOT B). The second law states that the complement of an OR expression equals the AND of the individual complements: NOT(A OR B) = (NOT A) AND (NOT B); these laws are extremely useful for simplifying complex Boolean expressions and for converting logic circuits between equivalent AND-OR and OR-AND forms.",
      },
      {
        title: "Boolean Algebra",
        type: "Numerical",
        question: "Using a truth table approach, find the output of the Boolean expression A AND (B OR C) when A=1, B=0, C=1.",
        answer:
          "Given: A = 1, B = 0, C = 1, expression = A AND (B OR C). Step 1: evaluate the inner OR operation first, B OR C = 0 OR 1 = 1. Step 2: evaluate the outer AND operation, A AND (result) = 1 AND 1 = 1. Therefore, the output of the Boolean expression A AND (B OR C) for these given input values is 1 (True).",
      },
      {
        title: "Data Representation",
        type: "Theory",
        question: "Convert the decimal number 25 into its binary equivalent.",
        answer:
          "Given: decimal number 25. Method: repeatedly divide the number by 2 and record the remainders, then read the remainders in reverse order. 25 ÷ 2 = 12 remainder 1; 12 ÷ 2 = 6 remainder 0; 6 ÷ 2 = 3 remainder 0; 3 ÷ 2 = 1 remainder 1; 1 ÷ 2 = 0 remainder 1. Reading the remainders from bottom to top gives 11001. Therefore, the binary equivalent of the decimal number 25 is 11001.",
      },
      {
        title: "Data Representation",
        type: "Theory",
        question: "What is the difference between ASCII and Unicode?",
        answer:
          "ASCII (American Standard Code for Information Interchange) is an older character encoding standard that uses 7 bits to represent each character, allowing for only 128 possible unique characters — enough to cover the basic English alphabet (upper and lower case), digits, punctuation, and some control characters, but nothing else. Unicode is a much more comprehensive, modern character encoding standard designed to represent virtually every character and symbol used in all of the world's writing systems (including non-Latin scripts like Devanagari, Chinese, and Arabic, as well as emoji); it uses a variable number of bits depending on the specific encoding used (such as UTF-8, UTF-16), allowing it to represent well over a million distinct characters, and it includes the original ASCII set as a subset for backward compatibility.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Data Structures: Stacks and Queues",
        type: "Theory",
        question: "What is the difference between a stack and a queue?",
        answer:
          "A stack is a linear data structure that follows the LIFO (Last In, First Out) principle, meaning the most recently added element is always the first one to be removed; elements are added and removed from only one end, called the 'top', using operations typically called push (to add) and pop (to remove) — a real-world analogy is a stack of plates. A queue is a linear data structure that follows the FIFO (First In, First Out) principle, meaning the element that was added earliest is the first one to be removed; elements are added at one end (the 'rear') using an enqueue operation and removed from the other end (the 'front') using a dequeue operation — a real-world analogy is a queue of people waiting in line.",
      },
      {
        title: "Data Structures: Stacks and Queues",
        type: "Theory",
        question: "Where are stacks commonly used in real computer systems?",
        answer:
          "Stacks are widely used in computer systems for managing function calls: whenever a program calls a function, information about that call (such as local variables and the return address) is 'pushed' onto what is called the call stack, and when the function finishes executing, this information is 'popped' off, returning control to exactly where the calling function left off, which naturally supports nested and recursive function calls. Stacks are also used for undo/redo functionality in applications (storing a history of actions), for evaluating and converting mathematical expressions (such as converting infix notation to postfix notation), and for checking balanced parentheses or brackets in code or expressions.",
      },
      {
        title: "Functions and Recursion",
        type: "Theory",
        question: "What is recursion in programming, and what are the two essential parts every recursive function must have?",
        answer:
          "Recursion is a programming technique in which a function solves a problem by calling itself, usually with a smaller or simpler version of the original input, repeatedly breaking the problem down until it reaches a point where it can be solved directly. Every correctly written recursive function must have two essential parts: a base case, which is a simple condition under which the function returns a result directly without making any further recursive calls (this is what eventually stops the recursion); and a recursive case, in which the function calls itself with a modified (typically smaller) input that moves the problem progressively closer to the base case — without a proper base case, a recursive function would call itself indefinitely, leading to a stack overflow error.",
      },
      {
        title: "Functions and Recursion",
        type: "Numerical",
        question: "Trace through the recursive factorial function to find the value of factorial(4), where factorial(n) = n * factorial(n-1) and factorial(0) = 1.",
        answer:
          "Given: factorial(n) = n × factorial(n−1), with base case factorial(0) = 1. Tracing the calls: factorial(4) = 4 × factorial(3); factorial(3) = 3 × factorial(2); factorial(2) = 2 × factorial(1); factorial(1) = 1 × factorial(0); factorial(0) = 1 (base case reached). Now substituting back up: factorial(1) = 1 × 1 = 1; factorial(2) = 2 × 1 = 2; factorial(3) = 3 × 2 = 6; factorial(4) = 4 × 6 = 24. Therefore, the value of factorial(4) is 24.",
      },
      {
        title: "Database Concepts and SQL",
        type: "Theory",
        question: "What is a primary key in a relational database table?",
        answer:
          "A primary key is a column, or a combination of columns, in a relational database table that is specifically chosen to uniquely identify each individual row (record) in that table, with no two rows ever being permitted to have the same primary key value. A valid primary key must satisfy two strict constraints: it must contain a unique value for every row (no duplicates allowed), and it cannot contain a NULL (empty/unknown) value in any row, since a key that could be missing or ambiguous would fail at its core job of unambiguously identifying a specific record.",
      },
      {
        title: "Database Concepts and SQL",
        type: "Theory",
        question: "Write a basic SQL query to select all columns from a table named 'students' where the 'marks' column is greater than 80.",
        answer:
          "The required SQL query is:\nSELECT * FROM students WHERE marks > 80;\nHere, the SELECT * clause instructs the database to retrieve every column for each matching row, the FROM students clause specifies which table to query, and the WHERE marks > 80 clause acts as a filter, restricting the results to only those rows where the value stored in the 'marks' column is strictly greater than 80.",
      },
      {
        title: "Computer Networks",
        type: "Theory",
        question: "What is the difference between a LAN and a WAN?",
        answer:
          "A LAN (Local Area Network) is a computer network that connects devices within a small, limited geographical area, such as a single room, building, or campus (for example, the computers in a school's computer lab or a home Wi-Fi network); LANs typically offer very high data transfer speeds and are usually owned and managed by a single organisation. A WAN (Wide Area Network) is a computer network that spans a much larger geographical area, potentially connecting devices across cities, countries, or even continents, with the Internet itself being the largest and most well-known example of a WAN; WANs generally rely on telecommunications infrastructure owned by multiple different providers and typically have comparatively lower data transfer speeds than LANs due to the much greater distances involved.",
      },
      {
        title: "Computer Networks",
        type: "Theory",
        question: "What is the purpose of an IP address?",
        answer:
          "An IP (Internet Protocol) address is a unique numerical label assigned to every single device connected to a computer network that uses the Internet Protocol for communication, serving two essential purposes: it identifies that specific device on the network (much like a postal address identifies a specific house), and it provides the information needed for data packets to be correctly routed to and from that device across the network. Without a properly assigned, unique IP address, a device would have no way to send or receive data reliably, since routers and other network equipment rely entirely on these addresses to determine where to direct incoming and outgoing traffic.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------
const englishData = books("english", [
  {
    class: "11",
    questions: [
      {
        title: "Grammar: Tenses",
        type: "Theory",
        question: "What is the difference between the present perfect tense and the simple past tense?",
        answer:
          "The simple past tense is used to describe an action that started and completely finished at a specific, identifiable point of time in the past, and it is often used alongside time markers like 'yesterday', 'last week', or 'in 2010' — for example, 'She visited Paris last year.' The present perfect tense is used to describe an action that happened at some unspecified time in the past, but whose result or relevance still connects meaningfully to the present moment, or an action that began in the past and is still continuing; it is formed using 'has/have' plus the past participle, and no specific past time marker is typically used — for example, 'She has visited Paris' (at some point in her life, we don't know exactly when, but it's relevant now that she has this experience).",
      },
      {
        title: "Grammar: Voice",
        type: "Theory",
        question: "What is the difference between active voice and passive voice? Give an example of each.",
        answer:
          "In active voice, the subject of the sentence performs the action described by the verb, directly acting upon an object; the structure follows a clear subject-verb-object order, as in the example 'The chef cooked the meal', where 'the chef' (subject) actively performs the cooking. In passive voice, the subject of the sentence instead receives the action, rather than performing it, and the original object of the active sentence is promoted to become the subject, often with the original performer either mentioned afterwards using 'by' or omitted entirely; the same idea in passive voice becomes 'The meal was cooked by the chef', or simply 'The meal was cooked' if the performer isn't important to mention.",
      },
      {
        title: "Literary Devices",
        type: "Theory",
        question: "What is a metaphor, and how is it different from a simile?",
        answer:
          "A metaphor is a figure of speech that directly describes one thing by stating that it IS another, completely different thing, implying a resemblance or shared quality between them without using connecting words like 'like' or 'as' — for example, 'Time is a thief' directly equates time with a thief to suggest that time steals moments away from us. A simile makes a similar kind of comparison between two unlike things, but does so explicitly, using the connecting words 'like' or 'as' to signal the comparison clearly — for example, 'Time flies like an arrow' explicitly compares the swift passage of time to the swift flight of an arrow, rather than directly equating the two.",
      },
      {
        title: "Literary Devices",
        type: "Theory",
        question: "What is personification? Give an example.",
        answer:
          "Personification is a literary device in which human qualities, characteristics, emotions, or actions are attributed to non-human things, such as animals, objects, or abstract ideas, in order to create a more vivid, relatable, or emotionally engaging description. A common example is the sentence 'The wind whispered through the trees', where the wind — an inanimate natural force incapable of actually speaking — is given the very human action of 'whispering', helping the reader imagine the soft, gentle sound of the wind in a more evocative and imaginative way than a purely literal description would allow.",
      },
      {
        title: "Writing Skills: Essay Writing",
        type: "Theory",
        question: "What are the three essential parts of a well-structured essay?",
        answer:
          "A well-structured essay is generally organised into three essential parts: the introduction, which opens the essay by grabbing the reader's attention and clearly presenting the main topic or thesis statement that the rest of the essay will develop and support; the body, usually made up of several paragraphs, each of which develops one distinct supporting point, argument, or piece of evidence related to the thesis, typically arranged in a logical order; and the conclusion, which summarises the main points covered, restates the thesis in light of the evidence presented, and often leaves the reader with a final, memorable thought or a call to action.",
      },
      {
        title: "Writing Skills: Letter Writing",
        type: "Theory",
        question: "What is the key difference between a formal letter and an informal letter?",
        answer:
          "A formal letter is written for official, professional, or business purposes — such as applying for a job, making a complaint to a company, or writing to a government office — and it follows a strict, standardised structure, uses respectful and impersonal language (avoiding slang or contractions), and typically addresses the recipient with a formal salutation like 'Dear Sir/Madam' and a formal closing like 'Yours faithfully'. An informal letter is written to someone the writer knows personally, such as a friend or family member, and it can be much more flexible in structure, uses casual, warm, and personal language, and can include informal greetings like 'Hi' or 'Dear [Name]' with a casual closing like 'Love' or 'Take care'.",
      },
      {
        title: "Reading Comprehension",
        type: "Theory",
        question: "What is the difference between the main idea of a passage and a supporting detail?",
        answer:
          "The main idea of a passage is the single, central point or overall message that the author is trying to communicate throughout the entire piece of writing; it is the key takeaway that all other sentences in the passage work together to support, and it can usually be summarised in one clear sentence. A supporting detail, by contrast, is a specific piece of evidence, example, fact, statistic, or explanation that the author provides within the passage specifically to back up, illustrate, or further explain the main idea; a passage will typically contain several supporting details, but only one central main idea that ties them all together.",
      },
      {
        title: "Vocabulary: Synonyms and Antonyms",
        type: "Theory",
        question: "Give one synonym and one antonym for the word 'benevolent'.",
        answer:
          "The word 'benevolent' means kind, generous, or well-meaning, typically describing someone who genuinely wishes to do good for others. A suitable synonym (a word with a similar meaning) for 'benevolent' would be 'kind' or 'charitable'. A suitable antonym (a word with the opposite meaning) for 'benevolent' would be 'malevolent' or 'cruel', describing someone who wishes harm or ill will upon others instead.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Grammar: Modals",
        type: "Theory",
        question: "What is the difference in meaning between the modal verbs 'must' and 'should'?",
        answer:
          "The modal verb 'must' is used to express a strong sense of obligation, necessity, or near-certainty, often implying that there is no real choice or alternative in the matter — for example, 'You must submit the form by Friday' conveys a strict, non-negotiable requirement. The modal verb 'should' is used to express a recommendation, a piece of advice, or a milder sense of obligation, acknowledging that the action is advisable or expected, but leaving more room for choice than 'must' does — for example, 'You should submit the form by Friday' is a strong suggestion or piece of advice, but carries less absolute force than saying 'must'.",
      },
      {
        title: "Grammar: Clauses",
        type: "Theory",
        question: "What is the difference between an independent clause and a dependent clause?",
        answer:
          "An independent clause is a group of words that contains both a subject and a verb and expresses a complete thought, meaning it can stand alone as a grammatically correct sentence by itself — for example, 'She studied hard' is a complete independent clause. A dependent clause (also called a subordinate clause) also contains a subject and a verb, but it does not express a complete thought on its own and cannot stand alone as a sentence; it depends on being attached to an independent clause to make complete sense, and it is typically introduced by a subordinating conjunction such as 'because', 'although', or 'when' — for example, 'because she studied hard' is a dependent clause that requires an independent clause to complete its meaning, as in 'She passed the exam because she studied hard.'",
      },
      {
        title: "Literary Devices: Irony",
        type: "Theory",
        question: "Explain the difference between dramatic irony and situational irony.",
        answer:
          "Dramatic irony occurs in a story or play when the audience or reader is aware of crucial information about a situation or a character's circumstances that the characters within the story themselves do not know, which creates tension or a sense of foreboding as the audience watches the characters act without that key knowledge. Situational irony occurs when the actual outcome of a particular situation turns out to be strikingly different from, or the exact opposite of, what was generally expected to happen, often highlighting a sharp and sometimes darkly humorous contrast between appearance and reality — a classic example would be a fire station burning down.",
      },
      {
        title: "Poetry Appreciation",
        type: "Theory",
        question: "What is enjambment in poetry, and what effect does it create?",
        answer:
          "Enjambment is a poetic technique in which a sentence, phrase, or thought is deliberately continued from one line of poetry into the next line without any pause, punctuation, or natural grammatical break at the end of the first line, meaning the reader must continue reading into the following line to complete the sense of the thought. This technique is often used by poets to create a sense of momentum, urgency, or flowing movement in the poem, to build suspense by delaying the resolution of a thought, or to place special emphasis on a particular word by positioning it unexpectedly at the very start or end of a line.",
      },
      {
        title: "Writing Skills: Report Writing",
        type: "Theory",
        question: "What are the key features that distinguish a good report from a general essay?",
        answer:
          "A good report is distinguished by several key features: it is typically organised under clear headings and subheadings (rather than flowing continuous paragraphs) to make specific information easy to locate quickly; it presents factual, objective information based on observation, investigation, or data, generally avoiding the writer's personal opinions or emotional language; it usually follows a standardised, impersonal structure appropriate to its specific purpose (such as a newspaper report, a survey report, or a factual event report), often beginning with a concise summary of the key facts (who, what, when, where); whereas a general essay tends to be written in continuous, flowing prose, can incorporate the writer's own opinions, arguments, or personal voice, and does not typically rely on headings to organise its content.",
      },
      {
        title: "Writing Skills: Note Making",
        type: "Theory",
        question: "What is the purpose of note-making, and what key technique does it typically involve?",
        answer:
          "The purpose of note-making is to condense a longer piece of text or spoken information down into a shorter, clearer, and more organised form that captures only the essential facts, ideas, and their logical relationships, making the material much easier to review, remember, and study later without having to re-read the entire original source. A key technique involved is to identify the main heading and various sub-headings/sub-points within the material, use short phrases rather than full, grammatically complete sentences wherever possible, employ standard abbreviations and symbols to save space and time, and arrange these points in a structured, indented outline format that visually reflects the hierarchy and logical relationship between the main ideas and their supporting details.",
      },
      {
        title: "Vocabulary: Idioms and Phrases",
        type: "Theory",
        question: "Explain the meaning of the idiom 'to bite the bullet'.",
        answer:
          "The idiom 'to bite the bullet' means to force oneself to bravely endure a painful, difficult, or unpleasant situation or decision that cannot be avoided, often because putting it off any longer would only make things worse — for example, 'After months of hesitation, she finally decided to bite the bullet and have the difficult conversation with her boss.' The phrase is believed to originate from a time before modern anaesthesia, when wounded soldiers were sometimes given a bullet (or a piece of leather) to clench between their teeth to help them endure the severe pain of surgery or amputation.",
      },
      {
        title: "Comprehension: Inference",
        type: "Theory",
        question: "What does it mean to 'make an inference' while reading a passage, and why is this skill important?",
        answer:
          "Making an inference while reading means going beyond the information that is directly and explicitly stated in the text, and instead using the clues, evidence, and details the author does provide — combined with the reader's own existing knowledge and reasoning — to logically arrive at a reasonable conclusion about something the text implies but does not say outright, such as a character's hidden feelings or motivations. This skill is important because authors frequently rely on readers to actively interpret meaning rather than spelling everything out explicitly, and strong inferential reading skills allow a reader to grasp a much deeper, more nuanced understanding of a text's themes, characters, and messages than a purely literal, surface-level reading would ever reveal.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// HISTORY
// ---------------------------------------------------------------------------
const historyData = books("history", [
  {
    class: "11",
    questions: [
      {
        title: "Early Societies",
        type: "Theory",
        question: "What characterised the earliest human societies, and how did they sustain themselves?",
        answer:
          "The earliest human societies were typically organised as small, mobile bands of hunter-gatherers, who sustained themselves by hunting wild animals, fishing, and gathering edible plants, fruits, nuts, and roots from their surrounding natural environment, rather than growing their own food through agriculture. Because they depended entirely on the natural, seasonal availability of food resources in a given area, these groups had to remain largely nomadic, moving from place to place as local resources were depleted or as the seasons changed, which also meant they generally could not accumulate large amounts of permanent possessions or build permanent settlements.",
      },
      {
        title: "Early Societies",
        type: "Theory",
        question: "What was the significance of the Neolithic Revolution?",
        answer:
          "The Neolithic Revolution refers to the fundamental and far-reaching transition, beginning roughly 10,000 years ago in various parts of the world, from a nomadic lifestyle based on hunting and gathering to a settled way of life based on the deliberate domestication of plants (agriculture) and animals. This shift was profoundly significant because it allowed human communities, for the first time, to produce reliable and often surplus food supplies, which in turn made permanent villages and settlements possible, supported significant population growth, encouraged the development of specialised non-farming occupations (like pottery, weaving and metalworking), and ultimately laid the essential economic and social foundations for the rise of more complex civilisations.",
      },
      {
        title: "Mesopotamia: The First Cities",
        type: "Theory",
        question: "Why is the region of Mesopotamia often referred to as the 'cradle of civilisation'?",
        answer:
          "Mesopotamia, the fertile land lying between the Tigris and Euphrates rivers (largely in present-day Iraq), is often called the 'cradle of civilisation' because it was home to some of the very earliest known urban civilisations, including the Sumerians, who developed several foundational innovations that profoundly shaped the course of human history. These included some of the world's first cities with organised governance, one of the earliest known writing systems (cuneiform), the invention of the wheel, early forms of mathematics and astronomy, and sophisticated systems of law, such as the famous Code of Hammurabi, which collectively mark Mesopotamia as a pioneering centre of early human civilisation.",
      },
      {
        title: "The Three Orders: Medieval Europe",
        type: "Theory",
        question: "What were the 'Three Orders' of medieval European society, and what was each order's role?",
        answer:
          "Medieval European society, particularly from around the 9th to 11th centuries, was conventionally described as being divided into three distinct orders, each with a defined social function: those who prayed (the clergy, including priests, monks and bishops), who were responsible for the spiritual welfare of society and often held significant land and influence; those who fought (the nobility and knights), who were responsible for providing military protection and maintaining order, in exchange for which they typically held land and demanded labour or tribute from those below them; and those who worked (the vast majority of the population, mainly peasants and serfs), who laboured on the land to produce the food and resources that sustained the entire structure of society.",
      },
      {
        title: "The Mongols",
        type: "Theory",
        question: "What factors allowed the Mongols to build one of the largest land empires in history?",
        answer:
          "The Mongols, under the leadership of Genghis Khan and his successors in the 13th century, built one of the largest contiguous land empires in human history through a combination of exceptional military innovation and organisational discipline, including highly mobile, skilled mounted archers who could rapidly cover vast distances and strike with devastating speed and coordination. They also benefited from an effective system of meritocratic leadership and loyalty within their armies, a sophisticated and efficient communication and intelligence-gathering network across their vast territories, and a general policy of relative religious and administrative tolerance toward conquered peoples (provided they submitted to Mongol rule), which helped them govern and extract resources from an enormously diverse range of conquered regions stretching from China to Eastern Europe.",
      },
      {
        title: "Confrontation of Cultures",
        type: "Theory",
        question: "What were the immediate and long-term consequences of European contact with the Americas after 1492?",
        answer:
          "The immediate consequence of European contact with the Americas, beginning with Christopher Columbus's voyages from 1492 onwards, was a catastrophic demographic collapse among the indigenous populations of the Americas, caused overwhelmingly by the introduction of new European diseases (such as smallpox and measles) to which native peoples had no prior immunity, compounded by violent conquest and brutal forced labour systems imposed by the colonisers. In the longer term, this contact led to the establishment of vast European colonial empires across the Americas, the forced displacement and enslavement of millions of Africans to replace the devastated indigenous labour force (the transatlantic slave trade), and a massive global exchange of plants, animals, and diseases between the Old World and the New World, known as the Columbian Exchange, which permanently reshaped economies, diets, and populations across the entire world.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Bricks, Beads and Bones: The Harappan Civilisation",
        type: "Theory",
        question: "What evidence suggests that Harappan cities had sophisticated town planning?",
        answer:
          "Archaeological evidence from Harappan sites such as Mohenjo-daro and Harappa strongly suggests a remarkably sophisticated and standardised approach to town planning for their time, including a distinctive layout dividing the settlement into a smaller, elevated 'Citadel' area (likely used for public or ceremonial buildings) and a larger 'Lower Town' where most residential housing was located. Notably, streets were laid out in an organised grid pattern that frequently intersected at right angles, and the cities featured an advanced and carefully engineered drainage system, with covered drains running along streets and connecting to individual houses, indicating centralised planning, civic organisation, and a strong concern for sanitation that was highly advanced compared to many contemporary civilisations.",
      },
      {
        title: "Kings, Farmers and Towns: Early States and Economies",
        type: "Theory",
        question: "What role did the Mauryan administration play in governing their vast empire?",
        answer:
          "The Mauryan Empire, at its height under rulers such as Ashoka, governed its vast and diverse territory through a relatively centralised administrative system, dividing the empire into several provinces, each overseen by a governor (often a prince or close royal relative) who reported back to the emperor and the central administration at the capital, Pataliputra. The administration maintained an extensive and well-organised bureaucracy responsible for critical functions such as tax collection, maintaining law and order, overseeing public works, and gathering intelligence through an extensive network of spies and informants, all of which are described in considerable administrative detail in the ancient political treatise known as the Arthashastra, traditionally attributed to Chanakya (Kautilya).",
      },
      {
        title: "Kinship, Caste and Class: Early Societies",
        type: "Theory",
        question: "How did the Mahabharata serve as a historical source for understanding early Indian society?",
        answer:
          "The Mahabharata, though fundamentally a vast epic narrative centred on the conflict between the Kauravas and the Pandavas, also serves historians as an invaluable source for understanding the social norms, values, kinship structures, and ideals of early Indian society, since the text was composed, added to, and reshaped over many centuries, reflecting the evolving concerns of the society that produced it. Historians carefully analyse the text to understand ideas about family relationships, the practice and debates surrounding polyandry and social norms around women, the functioning of the varna (caste) system and the duties (dharma) associated with each, and the ongoing negotiations and tensions between differing social and political ideals, treating the epic as a complex, layered historical source rather than simply a work of literature.",
      },
      {
        title: "Nationalism in India",
        type: "Theory",
        question: "What role did the Non-Cooperation Movement play in the growth of Indian nationalism?",
        answer:
          "The Non-Cooperation Movement, launched by Mahatma Gandhi in 1920 in response to events including the Rowlatt Act and the Jallianwala Bagh massacre, marked a crucial turning point in the growth of Indian nationalism by mobilising ordinary Indians across the country — not just the educated elite — into an active, mass movement of peaceful resistance against British colonial rule, which included boycotting British goods, educational institutions, and government titles and honours. While the movement was eventually called off by Gandhi following the violent Chauri Chaura incident in 1922, it fundamentally transformed the Indian National Congress from a relatively elite organisation into a genuine mass movement with broad popular participation, and it firmly established non-violent civil disobedience as a central and defining strategy of the subsequent Indian independence struggle.",
      },
      {
        title: "The Partition of India",
        type: "Theory",
        question: "What were some of the key factors that led to the Partition of India in 1947?",
        answer:
          "The Partition of India in 1947, which divided British India into the two independent nations of India and Pakistan, resulted from a complex combination of factors, including the gradual growth of distinct communal political identities and the demand for a separate Muslim homeland championed by the Muslim League under Muhammad Ali Jinnah, particularly following the League's 1940 Lahore Resolution. This was further shaped by deepening mutual distrust and political disagreements between the Congress and the Muslim League over the shape of post-independence governance, increasing and often violently manipulated communal tensions between religious communities in the final years of British rule, and the British colonial government's own decisions and timeline for a hurried withdrawal from India, all of which converged to make partition seem, to many political leaders at the time, the only viable path to a swift transfer of power.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// GEOGRAPHY
// ---------------------------------------------------------------------------
const geographyData = books("geography", [
  {
    class: "11",
    questions: [
      {
        title: "Geomorphology: Interior of the Earth",
        type: "Theory",
        question: "Describe the three main layers of the Earth's interior.",
        answer:
          "The Earth's interior is broadly divided into three main concentric layers, distinguished by their composition, density, and physical state. The outermost layer is the crust, a relatively thin and rigid layer of solid rock (further divided into continental and oceanic crust) on which we live; beneath this lies the mantle, by far the thickest layer, made of hot, dense, semi-solid rock that can flow very slowly over geological timescales, driving processes like plate tectonics; and at the very centre lies the core, divided into a liquid outer core (whose convective movement of molten iron and nickel generates Earth's magnetic field) and an intensely hot, extremely high-pressure solid inner core, made predominantly of iron and nickel.",
      },
      {
        title: "Geomorphology: Landforms",
        type: "Theory",
        question: "What is the difference between weathering and erosion?",
        answer:
          "Weathering is the process by which rocks and minerals are broken down and decomposed in place, at or very near the Earth's surface, through physical, chemical, or biological processes (such as temperature-driven cracking, chemical reactions with water and air, or the action of plant roots), without the resulting broken material being significantly transported away from its original location. Erosion, by contrast, is the process by which these already weathered (or sometimes unweathered) materials are actively picked up and transported away from their original location by an agent of movement such as flowing water, wind, moving ice (glaciers), or gravity, gradually reshaping the landscape in the process; weathering essentially prepares material for erosion to then carry it elsewhere.",
      },
      {
        title: "Climatology: Atmosphere",
        type: "Theory",
        question: "What are the main layers of the Earth's atmosphere, from lowest to highest?",
        answer:
          "The Earth's atmosphere is divided into several distinct layers based primarily on how temperature changes with increasing altitude. From lowest to highest, these are: the troposphere, the layer closest to the Earth's surface where almost all weather phenomena occur and where temperature generally decreases with height; the stratosphere, which contains the protective ozone layer that absorbs harmful ultraviolet radiation and where temperature actually increases with height due to this ozone absorption; the mesosphere, where temperature decreases again with height and which is the coldest atmospheric layer; and the thermosphere, the outermost significant layer, where temperature rises dramatically with height due to the direct absorption of high-energy solar radiation, and which contains the ionosphere, important for radio wave transmission.",
      },
      {
        title: "Climatology: Pressure and Winds",
        type: "Theory",
        question: "Explain the difference between the trade winds and the westerlies.",
        answer:
          "The trade winds are a system of persistent, relatively steady surface winds that blow from the subtropical high-pressure belts (around 30° latitude) towards the equatorial low-pressure belt, blowing from the northeast in the Northern Hemisphere and from the southeast in the Southern Hemisphere (deflected by the Coriolis effect), and they were historically relied upon heavily by sailing ships travelling toward the equator. The westerlies are a separate system of prevailing winds that blow in approximately the opposite direction, from the subtropical high-pressure belts towards the subpolar low-pressure belts (roughly between 30° and 60° latitude), blowing predominantly from the southwest in the Northern Hemisphere and from the northwest in the Southern Hemisphere, and they are typically associated with more variable, stormier weather than the relatively steady trade winds.",
      },
      {
        title: "India: Physical Environment",
        type: "Theory",
        question: "What are the four major physiographic divisions of India?",
        answer:
          "India's physical landscape is broadly divided into four major physiographic divisions, each with distinct geological origins and characteristics. These are: the Himalayan Mountains, the youngest and highest fold mountain system in the world, formed by the ongoing collision of the Indian and Eurasian tectonic plates; the Northern Plains, a vast, fertile, and flat region formed by the deposition of alluvial sediment carried by the Indus, Ganga and Brahmaputra river systems; the Peninsular Plateau, a much older and geologically stable region of ancient, hard rock formations (including the Deccan Plateau) in the southern part of the country; and the Coastal Plains and Islands, including the narrow western and eastern coastal strips and island groups such as the Andaman and Nicobar Islands and Lakshadweep.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Human Geography: Population",
        type: "Theory",
        question: "What is the difference between the birth rate and the death rate, and how do they together determine natural population growth?",
        answer:
          "The birth rate (or crude birth rate) is defined as the number of live births occurring per 1,000 people in a given population over the course of one year, providing a measure of how quickly new members are being added to a population through reproduction. The death rate (or crude death rate) is defined as the number of deaths occurring per 1,000 people in a given population over the course of one year, measuring how quickly members are being lost from the population. The natural growth rate of a population is calculated simply as the difference between the birth rate and the death rate; a birth rate higher than the death rate results in positive natural population growth, while a death rate higher than the birth rate results in a natural population decline.",
      },
      {
        title: "Human Geography: Migration",
        type: "Theory",
        question: "What are 'push factors' and 'pull factors' in the context of human migration?",
        answer:
          "Push factors are the negative conditions or circumstances present in a migrant's place of origin that encourage or force them to leave, such as poverty, unemployment, lack of adequate services, political persecution, conflict, or environmental disasters; these are effectively factors that 'push' people away from their current location. Pull factors are the positive conditions or attractions present at a potential destination that draw migrants towards it, such as better employment opportunities, higher wages, access to improved education or healthcare, political stability, or the presence of family and community already established there; these are factors that 'pull' people towards a new location, and most real-world migration decisions result from a combination of both push factors at the origin and pull factors at the destination being weighed together.",
      },
      {
        title: "Human Geography: Economic Activities",
        type: "Theory",
        question: "Differentiate between the primary, secondary, and tertiary sectors of economic activity.",
        answer:
          "The primary sector of economic activity involves the direct extraction or harvesting of natural resources from the Earth, including activities such as agriculture, fishing, forestry, and mining, and it generally forms the foundational base of most economies, particularly less industrialised ones. The secondary sector involves the processing and transformation of these raw materials obtained from the primary sector into finished or semi-finished manufactured goods, encompassing activities such as manufacturing, construction, and industrial production. The tertiary sector, often called the services sector, involves the provision of services rather than tangible physical goods, encompassing a very broad range of activities such as banking, education, healthcare, retail trade, tourism, and transportation, and this sector tends to employ an increasingly large share of the workforce as an economy develops and matures.",
      },
      {
        title: "India: People and Economy",
        type: "Theory",
        question: "What is meant by the 'demographic dividend', and why is it significant for India?",
        answer:
          "The 'demographic dividend' refers to the potential economic growth benefit that a country can experience when it has a relatively large proportion of its population in the working-age group (typically defined as 15 to 64 years old) compared to the dependent population of children and elderly, since a larger working-age population can, in principle, produce more economic output relative to the number of dependents it needs to support. This is particularly significant for India because the country currently has one of the youngest population profiles among major world economies, with a very large share of its population in or entering the working-age bracket; if this large workforce is provided with adequate education, skills training, and sufficient employment opportunities, India stands to gain substantial economic growth from this demographic advantage over the coming decades, though failing to create enough productive jobs could instead turn this large young population into a social and economic challenge rather than a dividend.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ECONOMICS
// ---------------------------------------------------------------------------
const economicsData = books("economics", [
  {
    class: "11",
    questions: [
      {
        title: "Introduction to Microeconomics",
        type: "Theory",
        question: "What is the fundamental economic problem of scarcity, and how does it relate to the need for choice?",
        answer:
          "The fundamental economic problem of scarcity arises from the basic reality that human wants and desires are effectively unlimited, while the resources available to satisfy those wants — including land, labour, capital, and raw materials — are limited (finite) at any given point in time. Because resources are scarce relative to the wants they must satisfy, individuals, firms, and entire societies are constantly forced to make choices about how to allocate those limited resources among many competing, alternative uses; this unavoidable necessity to choose, in turn, gives rise to the concept of opportunity cost, since choosing to use a scarce resource for one particular purpose necessarily means giving up the next-best alternative use of that same resource.",
      },
      {
        title: "Introduction to Microeconomics",
        type: "Theory",
        question: "What is opportunity cost? Give a simple example.",
        answer:
          "Opportunity cost is defined as the value of the next-best alternative option that must be given up or forgone when a particular choice is made, reflecting the true economic cost of any decision in a world of scarce resources, beyond just its direct monetary price. For example, if a student has only one free evening and must choose between studying for an upcoming exam or going to watch a movie with friends, and the student chooses to study, the opportunity cost of that decision is the enjoyment and social time they would have gained from watching the movie instead — it is not a monetary cost, but rather the value of the best alternative that was sacrificed by making that particular choice.",
      },
      {
        title: "Theory of Demand and Supply",
        type: "Theory",
        question: "State the Law of Demand and explain the general reason behind it.",
        answer:
          "The Law of Demand states that, all other factors being held constant (ceteris paribus), there exists an inverse relationship between the price of a good and the quantity of that good that consumers are willing and able to purchase — specifically, as the price of a good rises, the quantity demanded of it generally falls, and as the price falls, the quantity demanded generally rises. This inverse relationship generally occurs due to two underlying effects: the substitution effect, where consumers switch towards relatively cheaper alternative goods when a good's price rises, and the income effect, where a price rise effectively reduces a consumer's real purchasing power, causing them to buy less of that good (and often other goods) than before.",
      },
      {
        title: "Theory of Demand and Supply",
        type: "Numerical",
        question: "If the price of a good rises from ₹10 to ₹12 and the quantity demanded falls from 100 units to 90 units, calculate the price elasticity of demand.",
        answer:
          "Given: initial price P1 = ₹10, new price P2 = ₹12, initial quantity Q1 = 100 units, new quantity Q2 = 90 units. Step 1: percentage change in quantity demanded = ((Q2−Q1)/Q1) × 100 = ((90−100)/100) × 100 = −10%. Step 2: percentage change in price = ((P2−P1)/P1) × 100 = ((12−10)/10) × 100 = +20%. Step 3 (formula): price elasticity of demand (Ed) = (% change in quantity demanded) / (% change in price) = −10/20 = −0.5. Therefore, the price elasticity of demand is −0.5 (often reported as 0.5 in magnitude), indicating that demand for this good is relatively inelastic, since the percentage change in quantity demanded is smaller than the percentage change in price.",
      },
      {
        title: "Production and Costs",
        type: "Theory",
        question: "What is the difference between fixed cost and variable cost in production?",
        answer:
          "Fixed cost refers to the portion of a firm's total production cost that does not change at all with the level of output produced in the short run — these costs must be paid even if the firm produces zero output, and examples include rent on a factory building, insurance premiums, and salaries of permanent administrative staff. Variable cost refers to the portion of total cost that does change directly with the level of output — as a firm produces more units, its variable costs rise (and if it produces nothing, variable costs fall to zero), with common examples including the cost of raw materials, cost of direct labour engaged in production, and electricity used directly in the manufacturing process; the sum of fixed cost and variable cost at any output level gives the firm's total cost.",
      },
      {
        title: "Indian Economic Development: Pre-Independence",
        type: "Theory",
        question: "How did British colonial policies affect the structure of the Indian economy before independence?",
        answer:
          "British colonial economic policies fundamentally reshaped and, in many ways, deliberately underdeveloped the Indian economy to primarily serve British commercial and industrial interests, rather than India's own development needs. This included systematically de-industrialising India's traditional, globally renowned handicraft and textile industries by imposing discriminatory tariffs that favoured imported British manufactured goods, while simultaneously converting India into primarily a supplier of cheap raw materials (such as raw cotton, jute and indigo) for British factories and a captive market for finished British products; additionally, despite some infrastructure investment (particularly railways), this was largely designed to facilitate the extraction and export of raw materials and the movement of British troops, rather than being planned to serve the genuine, balanced economic development and industrialisation needs of the Indian population itself.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "National Income Accounting",
        type: "Theory",
        question: "What is the difference between Gross Domestic Product (GDP) and Gross National Product (GNP)?",
        answer:
          "Gross Domestic Product (GDP) measures the total monetary value of all final goods and services produced within the geographical boundaries of a country during a specific time period (usually a year), regardless of whether the production was carried out by that country's own residents/citizens or by foreign-owned entities operating within its borders. Gross National Product (GNP) measures the total monetary value of all final goods and services produced by the normal residents (nationals) of a country during a given time period, regardless of whether that production physically took place within the country's own borders or abroad; the relationship between the two is GNP = GDP + Net Factor Income from Abroad (income earned by a country's residents from assets/work abroad, minus income earned by foreign residents from assets/work within the country).",
      },
      {
        title: "Money and Banking",
        type: "Theory",
        question: "What are the primary functions of a central bank, such as the Reserve Bank of India (RBI)?",
        answer:
          "A central bank, such as India's Reserve Bank of India (RBI), performs several critical functions essential to a country's financial and monetary system: it holds the sole authority to issue and regulate the country's currency notes, ensuring an adequate and controlled money supply; it acts as a 'banker's bank', holding reserves for and lending to commercial banks, and supervising and regulating the overall banking sector to maintain financial stability; it acts as the banker and financial advisor to the government, managing public debt and government accounts; and importantly, it formulates and implements monetary policy, using tools such as adjusting interest rates and reserve requirements to control inflation, manage the money supply, and support overall macroeconomic stability and growth.",
      },
      {
        title: "Determination of Income and Employment",
        type: "Theory",
        question: "What is meant by 'aggregate demand' in macroeconomics?",
        answer:
          "Aggregate demand refers to the total demand for all final goods and services that exists within an entire economy during a given period of time, at a given overall price level, and it is conventionally calculated as the sum of four major components: consumption expenditure by households, investment expenditure by businesses, government expenditure on goods and services, and net exports (the value of a country's exports minus its imports). Understanding fluctuations in aggregate demand is central to macroeconomic analysis, since a significant shortfall in aggregate demand relative to an economy's productive capacity can lead to unsold goods, reduced production, and rising unemployment, which is why governments often try to actively manage aggregate demand (for example, through fiscal or monetary policy) to stabilise economic output and employment.",
      },
      {
        title: "Government Budget and the Economy",
        type: "Theory",
        question: "What is the difference between a fiscal deficit and a revenue deficit in a government budget?",
        answer:
          "A fiscal deficit represents the overall gap between a government's total expenditure (both revenue and capital spending) and its total receipts, excluding any money the government borrows to cover that gap; it essentially measures how much the government needs to borrow in total during a given fiscal year to meet all of its planned spending commitments, and it is considered a key indicator of the government's overall financial health and borrowing requirement. A revenue deficit, more specifically, refers only to the gap between the government's revenue expenditure (routine spending on things like salaries, subsidies, and interest payments, which does not create any long-term physical or financial asset) and its revenue receipts (regular income from taxes and non-tax sources); a revenue deficit is generally seen as a more concerning signal than a fiscal deficit used mainly for productive capital investment, since it implies the government is borrowing merely to cover its routine, day-to-day running expenses rather than to build future productive capacity.",
      },
      {
        title: "Open Economy Macroeconomics",
        type: "Theory",
        question: "What is a balance of payments, and what are its two main components?",
        answer:
          "A country's balance of payments is a comprehensive, systematic record of all economic transactions that take place between the residents of that country and the residents of the rest of the world, over a specific period of time, typically one year, and in a well-constructed account, it must always balance to zero in an accounting sense. It is conventionally divided into two main components: the current account, which records transactions relating to the trade of goods and services (exports and imports), income flows (such as remittances and investment income), and current transfers; and the capital account, which records transactions relating to changes in a country's foreign financial assets and liabilities, including foreign investment flows, loans, and changes in a country's foreign exchange reserves.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ENVIRONMENTAL SCIENCE
// ---------------------------------------------------------------------------
const environmentalScienceData = books("environmental science", [
  {
    class: "11",
    questions: [
      {
        title: "Ecosystems and Biodiversity",
        type: "Theory",
        question: "What is biodiversity and why is it important?",
        answer:
          "Biodiversity refers to the full variety of life on Earth at every level — genetic diversity within a species, species diversity across an ecosystem, and ecosystem diversity across a region. It is important because a more biodiverse ecosystem is generally more resilient and stable, better able to withstand disturbances like disease or climate shifts, and it provides essential services such as pollination, soil formation, water purification, and the genetic resources used in medicine and agriculture.",
      },
      {
        title: "Ecosystems and Biodiversity",
        type: "Theory",
        question: "What is the difference between in-situ and ex-situ conservation of biodiversity?",
        answer:
          "In-situ conservation protects species within their own natural habitat, such as through national parks, wildlife sanctuaries, and biosphere reserves, allowing species to continue evolving and interacting naturally with their ecosystem. Ex-situ conservation protects species outside their natural habitat, such as in zoos, botanical gardens, and seed banks, which is particularly useful for critically endangered species that need intensive, controlled breeding or protection programs to survive.",
      },
      {
        title: "Pollution and Waste Management",
        type: "Theory",
        question: "What is eutrophication, and what typically causes it?",
        answer:
          "Eutrophication is the process by which a body of water becomes excessively enriched with nutrients, especially nitrogen and phosphorus, often from agricultural fertiliser runoff or untreated sewage. This nutrient surplus triggers explosive algal growth (an algal bloom), and when these algae eventually die and decompose, the decomposition process consumes large amounts of dissolved oxygen in the water, creating oxygen-depleted 'dead zones' that suffocate fish and other aquatic life.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Climate Change",
        type: "Theory",
        question: "What is the greenhouse effect, and how does it relate to global warming?",
        answer:
          "The greenhouse effect is the natural process by which certain atmospheric gases, called greenhouse gases (such as carbon dioxide, methane, and water vapour), trap a portion of the Sun's heat that would otherwise radiate back into space, keeping the Earth's surface warm enough to support life. Global warming occurs when human activities, especially the burning of fossil fuels and deforestation, release excess greenhouse gases into the atmosphere, intensifying this natural effect beyond its normal balance and causing the planet's average surface temperature to rise over time.",
      },
      {
        title: "Climate Change",
        type: "Theory",
        question: "What is the difference between climate change mitigation and climate change adaptation?",
        answer:
          "Mitigation refers to efforts aimed at reducing or preventing the emission of greenhouse gases in the first place, such as switching to renewable energy, improving energy efficiency, and protecting forests that absorb carbon dioxide, tackling the root cause of climate change. Adaptation refers to efforts aimed at adjusting human systems and practices to cope with the climate change that is already occurring or is unavoidable, such as building sea walls against rising sea levels, developing drought-resistant crops, or improving early warning systems for extreme weather.",
      },
      {
        title: "Sustainable Development",
        type: "Theory",
        question: "What is meant by 'sustainable development'?",
        answer:
          "Sustainable development is a widely used approach to development, famously defined by the Brundtland Commission in 1987, that meets the needs of the present generation without compromising the ability of future generations to meet their own needs. In practice, it requires balancing three interconnected pillars — economic growth, social equity, and environmental protection — rather than pursuing any one of them at the expense of the others.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// PSYCHOLOGY
// ---------------------------------------------------------------------------
const psychologyData = books("psychology", [
  {
    class: "11",
    questions: [
      {
        title: "Introduction to Psychology",
        type: "Theory",
        question: "What is the difference between nature and nurture in explaining human behaviour?",
        answer:
          "'Nature' refers to the influence of an individual's inherited genetic makeup on their behaviour, personality, and abilities, while 'nurture' refers to the influence of their environment and experiences, including upbringing, culture, and learning. Modern psychology generally rejects a strict either/or view, instead recognising that nature and nurture interact continuously and inseparably to shape who a person becomes, with genetics often setting a range of potential that environment and experience then shape within.",
      },
      {
        title: "Introduction to Psychology",
        type: "Theory",
        question: "What is the difference between classical conditioning and operant conditioning?",
        answer:
          "Classical conditioning, demonstrated famously by Ivan Pavlov, is a form of learning in which a neutral stimulus becomes associated with a meaningful stimulus through repeated pairing, eventually triggering the same response on its own (as when Pavlov's dogs learned to salivate at the sound of a bell paired with food). Operant conditioning, developed by B.F. Skinner, is a form of learning in which the likelihood of a voluntary behaviour is increased or decreased based on the consequences (reinforcement or punishment) that follow it, rather than through simple association between two stimuli.",
      },
      {
        title: "Attention and Perception",
        type: "Theory",
        question: "What is selective attention?",
        answer:
          "Selective attention is the cognitive process by which a person focuses their mental resources on one specific source of information or stimulus in their environment while filtering out, or significantly reducing awareness of, competing or irrelevant stimuli occurring at the same time. A well-known real-world example is the 'cocktail party effect', where a person can follow a single conversation in a noisy, crowded room while largely tuning out all the other simultaneous conversations around them.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Theories of Personality",
        type: "Theory",
        question: "What are the 'Big Five' personality traits?",
        answer:
          "The Big Five is a widely accepted model in personality psychology describing personality along five broad dimensions, often remembered with the acronym OCEAN: Openness to experience (curiosity and imagination), Conscientiousness (organisation and discipline), Extraversion (sociability and energy), Agreeableness (compassion and cooperativeness), and Neuroticism (emotional instability and tendency toward negative emotions). Each person's personality can be described as falling somewhere along a continuum for each of these five traits, rather than fitting into a small number of fixed personality 'types'.",
      },
      {
        title: "Psychological Disorders",
        type: "Theory",
        question: "What is the difference between anxiety and a clinically diagnosable anxiety disorder?",
        answer:
          "Anxiety is a normal, universal human emotion characterised by feelings of worry, tension, or unease, typically triggered by a specific stressful situation, and it usually subsides once that situation passes. An anxiety disorder, by contrast, is diagnosed when this anxiety becomes excessive, persistent, and disproportionate to the actual situation, significantly interferes with a person's daily functioning, relationships, or work, and lasts for an extended period, meeting specific clinical criteria set out in diagnostic manuals.",
      },
      {
        title: "Therapeutic Approaches",
        type: "Theory",
        question: "What is Cognitive Behavioural Therapy (CBT), and what is its core underlying idea?",
        answer:
          "Cognitive Behavioural Therapy (CBT) is a widely practised, evidence-based form of psychotherapy built on the core idea that a person's thoughts, feelings, and behaviours are all closely interconnected, meaning that distorted or unhelpful thought patterns can directly produce negative emotions and unhelpful behaviours. The therapy works by helping a person identify and actively challenge these distorted thinking patterns and gradually replace unhelpful behaviours with more constructive ones, thereby improving their emotional wellbeing without necessarily needing to dwell extensively on past causes.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// POLITICAL SCIENCE
// ---------------------------------------------------------------------------
const politicalScienceData = books("political science", [
  {
    class: "11",
    questions: [
      {
        title: "Constitution and Democracy",
        type: "Theory",
        question: "What is a constitution, and what key functions does it serve in a country?",
        answer:
          "A constitution is the fundamental, supreme body of law of a country, establishing the basic structure, powers, and limits of its government, as well as the fundamental rights and duties of its citizens. It serves several key functions: it specifies who holds decision-making authority, limits that authority to prevent its abuse, establishes shared goals and values for a nation, and provides a stable, predictable framework within which ordinary laws and government actions are made and judged.",
      },
      {
        title: "Constitution and Democracy",
        type: "Theory",
        question: "What is the separation of powers, and why is it considered important for democracy?",
        answer:
          "The separation of powers is a principle of governance in which a state's power is divided among three distinct branches — the legislature (which makes laws), the executive (which implements and enforces laws), and the judiciary (which interprets laws and resolves disputes) — each operating independently of the others. This separation is considered important because it prevents any single branch from accumulating excessive, unchecked power, creating a system of checks and balances that helps protect individual liberty and the rule of law.",
      },
      {
        title: "Rights in Democracy",
        type: "Theory",
        question: "What is the difference between a fundamental right and a legal right?",
        answer:
          "A fundamental right is a basic, especially important right that is explicitly guaranteed and protected by a country's constitution itself, making it very difficult for an ordinary law to take away or significantly restrict, and often directly enforceable through the courts. A legal (or ordinary) right is a right granted to citizens through regular legislation passed by a legislature, which, while legally binding and enforceable, can generally be modified, expanded, or even repealed by that same legislature through the normal lawmaking process, without needing to amend the constitution itself.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "The Cold War Era",
        type: "Theory",
        question: "What was the Cold War, and why did it not escalate into a direct 'hot' war between the superpowers?",
        answer:
          "The Cold War was a prolonged period of geopolitical tension, ideological rivalry, and indirect confrontation between the United States and its allies (broadly representing capitalism and democracy) and the Soviet Union and its allies (representing communism), lasting from roughly the end of World War II until the early 1990s. It did not escalate into a direct 'hot' war between the two superpowers largely due to the doctrine of mutually assured destruction, since both sides possessed nuclear arsenals capable of causing catastrophic, unsurvivable damage to each other, making direct military confrontation between them an irrational and self-destructive choice for both sides.",
      },
      {
        title: "International Organisations",
        type: "Theory",
        question: "What are the primary purposes of the United Nations?",
        answer:
          "The United Nations, established in 1945 in the aftermath of World War II, was created with several primary purposes: to maintain international peace and security by preventing and resolving conflicts between nations; to develop friendly relations among nations based on equal rights and self-determination of peoples; to promote international cooperation in solving economic, social, cultural, and humanitarian problems; and to serve as a forum where nations can coordinate their actions and harmonise their collective efforts toward these common ends.",
      },
      {
        title: "Indian Politics: Coalition Governments",
        type: "Theory",
        question: "What is a coalition government, and under what circumstances does one typically form?",
        answer:
          "A coalition government is a government formed by an alliance of two or more political parties that agree to work together, typically because no single party has managed to win an outright majority of seats in the legislature on its own. Coalition governments typically form in parliamentary systems with multiple competing political parties and a proportional or fragmented electoral outcome, requiring the parties involved to negotiate and compromise on a shared policy agenda and the distribution of ministerial positions in order to govern effectively together.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// SOCIOLOGY
// ---------------------------------------------------------------------------
const sociologyData = books("sociology", [
  {
    class: "11",
    questions: [
      {
        title: "Introducing Sociology",
        type: "Theory",
        question: "What is the sociological imagination, as described by C. Wright Mills?",
        answer:
          "The sociological imagination, a concept introduced by sociologist C. Wright Mills, refers to the ability to see the connection between an individual's personal experiences and troubles and the broader social structures, historical forces, and patterns at work in the wider society. It encourages people to understand that seemingly private, personal problems — such as unemployment or divorce — are often shaped by, and best understood in light of, larger social forces, rather than viewed as purely individual failings.",
      },
      {
        title: "Social Structure",
        type: "Theory",
        question: "What is the difference between a social status and a social role?",
        answer:
          "A social status is a recognised position that a person occupies within a social structure, such as 'student', 'parent', or 'doctor', which can be either ascribed (assigned at birth, such as one's caste or gender in many societies) or achieved (earned through one's own efforts, such as one's occupation). A social role is the set of expected behaviours, rights, and obligations associated with a particular status; while status describes WHO a person is within the social structure, role describes WHAT behaviour society expects of someone holding that status.",
      },
      {
        title: "Social Institutions",
        type: "Theory",
        question: "What is the primary function of the family as a social institution?",
        answer:
          "The family is one of society's most fundamental social institutions, and across most cultures it performs several essential core functions: it provides for the reproduction and physical care of children, it is the primary agent of early socialisation, teaching children a society's norms, values, and language, it provides economic cooperation and mutual support among its members, and it regulates sexual behaviour and companionship through culturally recognised relationships such as marriage.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Social Change and Social Order",
        type: "Theory",
        question: "What is the difference between social change and social order?",
        answer:
          "Social order refers to the relatively stable, patterned arrangement of social institutions, norms, and relationships that allow a society to function predictably and cohesively over time, maintained through shared values, laws, and customs. Social change refers to any significant alteration over time in these social structures, patterns of behaviour, or cultural values within a society, which can occur gradually (such as through generational shifts in attitudes) or rapidly (such as through a revolution or a major technological innovation).",
      },
      {
        title: "Social Movements",
        type: "Theory",
        question: "What is a social movement, and what distinguishes it from a single protest event?",
        answer:
          "A social movement is a large, organised, and sustained collective effort by a group of people to bring about, or sometimes resist, significant social, political, or cultural change over an extended period of time, typically involving ongoing organisation, shared goals, and a persistent identity among participants. It is distinguished from a single, isolated protest event by this sustained and organised character — a single protest might be one visible expression or tactic used within a much broader, longer-running social movement working toward a larger goal.",
      },
      {
        title: "Globalisation and Social Change",
        type: "Theory",
        question: "How has globalisation affected traditional social and cultural patterns?",
        answer:
          "Globalisation — the increasing interconnectedness of economies, cultures, and societies worldwide through trade, migration, communication technology, and media — has significantly reshaped traditional social and cultural patterns by exposing communities to outside influences, ideas, and consumer goods at an unprecedented scale and speed. This has produced complex, often contradictory effects: it has eroded some traditional local practices and increased cultural homogenisation in certain respects, while simultaneously triggering renewed assertions of local, regional, and religious identity in response to these outside pressures.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// PHILOSOPHY
// ---------------------------------------------------------------------------
const philosophyData = books("philosophy", [
  {
    class: "11",
    questions: [
      {
        title: "Introduction to Philosophy",
        type: "Theory",
        question: "What are the three traditional core branches of philosophy?",
        answer:
          "The three traditional core branches of philosophy are metaphysics, which investigates the fundamental nature of reality, existence, and being (asking questions like 'what is real?'); epistemology, which investigates the nature, sources, and limits of human knowledge (asking 'how do we know what we know?'); and ethics, which investigates questions of morality, right and wrong conduct, and how one ought to live. A further major branch, logic, studies the principles of valid and sound reasoning that underlie rigorous argument in all these areas.",
      },
      {
        title: "Logic and Reasoning",
        type: "Theory",
        question: "What is the difference between a deductive argument and an inductive argument?",
        answer:
          "A deductive argument is structured so that, if its premises are true, its conclusion must necessarily also be true — the conclusion follows with logical certainty directly from the premises, as in the classic example: all men are mortal, Socrates is a man, therefore Socrates is mortal. An inductive argument, by contrast, draws a conclusion that is only probable or likely, based on specific observed patterns or evidence, meaning that even if all its premises are true, the conclusion could still turn out to be false — for example, concluding that the sun will rise tomorrow because it has risen every day observed so far.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Ethics and Moral Philosophy",
        type: "Theory",
        question: "What is the key difference between utilitarian ethics and deontological ethics?",
        answer:
          "Utilitarian ethics, most closely associated with philosophers like Jeremy Bentham and John Stuart Mill, judges the morality of an action primarily by its consequences, holding that the right action is the one that produces the greatest overall happiness or well-being for the greatest number of people. Deontological ethics, most closely associated with Immanuel Kant, judges the morality of an action based on whether it adheres to certain fixed moral duties, rules, or principles, regardless of its consequences — meaning some actions can be considered inherently right or wrong, independent of the outcome they produce.",
      },
      {
        title: "Indian Philosophical Traditions",
        type: "Theory",
        question: "What is the concept of 'dharma' in Indian philosophical thought?",
        answer:
          "Dharma is a central, multifaceted concept in Indian philosophical and religious thought that does not have a single precise English equivalent, but broadly refers to one's righteous duty, moral order, and the natural law that sustains harmony and right conduct, both for an individual and for the cosmos as a whole. A person's specific dharma can vary depending on their particular stage of life, social role, and circumstances, but it is generally understood as the ethical path of living in accordance with truth, duty, and cosmic order.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// STATISTICS
// ---------------------------------------------------------------------------
const statisticsData = books("statistics", [
  {
    class: "11",
    questions: [
      {
        title: "Measures of Central Tendency",
        type: "Theory",
        question: "What is the difference between mean, median, and mode?",
        answer:
          "The mean is the arithmetic average of a dataset, calculated by summing all the values and dividing by the total number of values; it is sensitive to extreme outlier values. The median is the middle value of a dataset when all values are arranged in ascending or descending order (or the average of the two middle values if there is an even number of values); it is not significantly affected by outliers, making it a more robust measure for skewed data. The mode is simply the value that occurs most frequently in a dataset, and unlike the mean and median, a dataset can have more than one mode, or no mode at all if no value repeats.",
      },
      {
        title: "Measures of Central Tendency",
        type: "Numerical",
        question: "Find the mean of the following data set: 4, 8, 6, 5, 3, 7.",
        answer:
          "Given: data set = {4, 8, 6, 5, 3, 7}, number of values n = 6. Formula: mean = (sum of all values) / n. Calculation: sum = 4+8+6+5+3+7 = 33, mean = 33/6 = 5.5. Therefore, the mean of this data set is 5.5.",
      },
      {
        title: "Measures of Dispersion",
        type: "Theory",
        question: "What does standard deviation measure, in simple terms?",
        answer:
          "Standard deviation measures, in simple terms, how spread out or 'scattered' a set of data values typically is around its mean (average) value. A small standard deviation indicates that most data points lie very close to the mean, meaning the data is tightly clustered and consistent, while a large standard deviation indicates that the data points are spread widely apart from the mean, meaning there is greater variability or inconsistency within the dataset.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Probability Distributions",
        type: "Theory",
        question: "What is a normal distribution, and what is its characteristic shape?",
        answer:
          "A normal distribution is a very common and important continuous probability distribution that is perfectly symmetric around its mean, forming the familiar 'bell curve' shape, where values close to the mean occur most frequently and the frequency of values tapers off smoothly and symmetrically as you move further away from the mean in either direction. Many naturally occurring phenomena, such as human height or measurement errors, tend to approximately follow a normal distribution, which is why it is so central to statistical theory and inference.",
      },
      {
        title: "Correlation and Regression",
        type: "Theory",
        question: "What does a correlation coefficient tell us, and what is an important limitation to keep in mind when interpreting it?",
        answer:
          "A correlation coefficient is a numerical value, typically ranging from −1 to +1, that measures both the strength and direction of a linear relationship between two variables — a value close to +1 indicates a strong positive relationship (as one variable increases, so does the other), a value close to −1 indicates a strong negative relationship, and a value close to 0 indicates little to no linear relationship. An important limitation to remember is that correlation does not imply causation: even a very strong correlation between two variables does not, by itself, prove that changes in one variable are actually causing the changes in the other, since both could be influenced by some unseen third factor, or the relationship could simply be a coincidence.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ASTRONOMY
// ---------------------------------------------------------------------------
const astronomyData = books("astronomy", [
  {
    class: "11",
    questions: [
      {
        title: "The Solar System",
        type: "Theory",
        question: "What distinguishes a planet from a dwarf planet, according to the International Astronomical Union?",
        answer:
          "According to the International Astronomical Union's 2006 definition, a full planet must satisfy three criteria: it must orbit the Sun, it must have enough mass for its own gravity to pull it into a roughly round (spherical) shape, and crucially, it must have 'cleared its orbital neighbourhood' of other similarly sized debris. A dwarf planet, such as Pluto, satisfies the first two criteria but fails the third — it shares its orbital region with many other objects of comparable size and has not gravitationally dominated and cleared that region, which is exactly why Pluto was formally reclassified from a planet to a dwarf planet.",
      },
      {
        title: "Stars and Stellar Evolution",
        type: "Theory",
        question: "What process powers the energy output of stars like the Sun?",
        answer:
          "Stars like the Sun are powered by nuclear fusion occurring continuously in their extremely hot, dense cores, where immense gravitational pressure forces hydrogen nuclei (protons) to overcome their natural electromagnetic repulsion and fuse together to form helium nuclei. This fusion process converts a small amount of mass directly into an enormous amount of energy (following Einstein's famous relation, E = mc²), and this energy radiates outward through the star, ultimately providing the light and heat that we observe from Earth.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Galaxies and the Universe",
        type: "Theory",
        question: "What evidence supports the Big Bang theory of the universe's origin?",
        answer:
          "Several major pieces of observational evidence support the Big Bang theory: the observed redshift of distant galaxies (first measured carefully by Edwin Hubble) shows that virtually all galaxies are moving away from us, and from each other, with speeds proportional to their distance, indicating that the universe as a whole is expanding from an earlier, much denser and hotter state. Additionally, the discovery of the cosmic microwave background radiation — a faint, uniform glow of radiation detected in every direction in space — is widely interpreted as the residual afterglow of the hot, dense early universe, cooled by billions of years of subsequent cosmic expansion.",
      },
      {
        title: "Black Holes",
        type: "Theory",
        question: "What is a black hole, and what is an 'event horizon'?",
        answer:
          "A black hole is an extraordinarily dense region of spacetime where gravity is so overwhelmingly strong that nothing, not even light, can escape its pull once past a certain boundary, typically forming from the gravitational collapse of a sufficiently massive dying star. The event horizon is precisely that boundary — the theoretical 'point of no return' surrounding a black hole beyond which the escape velocity needed to break free exceeds the speed of light, meaning any matter or radiation that crosses it can never return to the outside universe.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ACCOUNTANCY
// ---------------------------------------------------------------------------
const accountancyData = books("accountancy", [
  {
    class: "11",
    questions: [
      {
        title: "Fundamentals of Accounting",
        type: "Theory",
        question: "What is the dual aspect (accounting equation) concept in accounting?",
        answer:
          "The dual aspect concept, the foundational principle underlying double-entry bookkeeping, states that every single business transaction has two equal and opposite effects, which together must always keep the fundamental accounting equation in balance: Assets = Liabilities + Capital (Owner's Equity). This means that for every transaction recorded, at least two accounts are affected, and the total debits recorded must always exactly equal the total credits recorded, keeping the books perpetually balanced.",
      },
      {
        title: "Recording Transactions",
        type: "Theory",
        question: "What is the 'Golden Rule' for a Personal Account in traditional bookkeeping?",
        answer:
          "The Golden Rule for a Personal Account (an account relating to a specific individual, firm, or organisation) states: 'Debit the Receiver, Credit the Giver.' This means that when a transaction involves giving something of value to a particular person or entity (such as making a payment to a supplier), that recipient's personal account is debited, while when a transaction involves receiving something of value from a particular person or entity (such as receiving cash from a customer), that provider's personal account is credited.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Partnership Accounts",
        type: "Theory",
        question: "What happens to the profit-sharing ratio when a new partner is admitted into a partnership firm?",
        answer:
          "When a new partner is admitted into a partnership firm, the existing partners must sacrifice a portion of their individual share of profits to accommodate the new partner's agreed share, since the total of all partners' shares must still add up to exactly 100%. This required reduction is calculated through what is called the 'sacrificing ratio', which determines precisely how much of their old profit share each existing partner gives up, and the new partner typically compensates the sacrificing partners for this, often in the form of a goodwill premium.",
      },
      {
        title: "Company Accounts",
        type: "Theory",
        question: "What is the difference between authorised capital and issued capital of a company?",
        answer:
          "Authorised capital (also called nominal or registered capital) is the maximum amount of share capital that a company is legally permitted to raise from shareholders, as specified in its memorandum of association; this figure represents a ceiling and can be legally increased later if the company follows the proper procedure. Issued capital is the specific portion of that authorised capital which the company has actually chosen to offer and issue to shareholders at a given point in time, and it will always be less than or equal to the authorised capital, since a company need not issue its entire authorised limit at once.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// BUSINESS STUDIES
// ---------------------------------------------------------------------------
const businessStudiesData = books("business studies", [
  {
    class: "11",
    questions: [
      {
        title: "Nature and Purpose of Business",
        type: "Theory",
        question: "What is the difference between a sole proprietorship and a partnership as forms of business organisation?",
        answer:
          "A sole proprietorship is a business owned, managed, and controlled entirely by a single individual, who alone bears all the profits, losses, and unlimited personal liability for the business's debts, making it the simplest and most common form of business organisation to set up. A partnership is a business owned and jointly managed by two or more individuals (partners) who agree to share the profits, losses, and responsibilities of the business according to a mutually agreed ratio, typically formalised through a partnership deed, with the partners generally also sharing unlimited liability for the firm's debts.",
      },
      {
        title: "Forms of Business Organisation",
        type: "Theory",
        question: "What does 'limited liability' mean for shareholders of a company?",
        answer:
          "Limited liability means that the shareholders (owners) of a company are only financially responsible for the company's debts up to the amount of capital they have personally invested in purchasing its shares; their personal assets beyond that investment cannot be seized to pay off the company's outstanding debts, even if the company fails completely. This stands in sharp contrast to a sole proprietorship or traditional partnership, where owners typically bear unlimited personal liability, and this protection is one of the key reasons people choose to incorporate a company.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Principles of Management",
        type: "Theory",
        question: "What are the key functions of management, as traditionally described?",
        answer:
          "Management is traditionally described as performing five key interconnected functions: planning (setting objectives and deciding in advance the best course of action to achieve them), organising (arranging resources and tasks into a coherent structure), staffing (recruiting and placing the right people in the right roles), directing (guiding, motivating, and supervising employees to carry out plans), and controlling (monitoring actual performance against planned objectives and taking corrective action where needed).",
      },
      {
        title: "Marketing Management",
        type: "Theory",
        question: "What is the 'marketing mix', and what are its traditional four components?",
        answer:
          "The marketing mix refers to the specific combination of key controllable elements that a company blends together to effectively promote and sell its product or service to its chosen target market. The traditional four components, often called the '4 Ps', are Product (what is being offered and its features), Price (what customers must pay for it), Place (how and where the product reaches the customer), and Promotion (how the company communicates the product's value to potential customers through advertising and other means).",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// HINDI
// ---------------------------------------------------------------------------
const hindiData = books("hindi", [
  {
    class: "11",
    questions: [
      {
        title: "व्याकरण (Grammar): संज्ञा और सर्वनाम",
        type: "Theory",
        question: "संज्ञा (Sangya/Noun) की परिभाषा क्या है और इसके कितने भेद होते हैं?",
        answer:
          "संज्ञा वह शब्द है जिससे किसी व्यक्ति, वस्तु, स्थान, गुण या भाव के नाम का बोध होता है। संज्ञा के मुख्यतः तीन भेद माने जाते हैं: व्यक्तिवाचक संज्ञा (किसी विशेष व्यक्ति या स्थान का नाम, जैसे 'दिल्ली'), जातिवाचक संज्ञा (किसी पूरी जाति या वर्ग का सामान्य नाम, जैसे 'शहर'), और भाववाचक संज्ञा (किसी गुण, दशा या भाव का नाम, जैसे 'ईमानदारी')। कुछ व्याकरणविद् इसमें द्रव्यवाचक और समूहवाचक संज्ञा को भी अलग भेद मानते हैं।",
      },
      {
        title: "व्याकरण (Grammar): संज्ञा और सर्वनाम",
        type: "Theory",
        question: "सर्वनाम किसे कहते हैं? एक उदाहरण दीजिए।",
        answer:
          "सर्वनाम वह शब्द है जो संज्ञा के स्थान पर प्रयोग किया जाता है, ताकि एक ही संज्ञा शब्द को बार-बार न दोहराना पड़े। उदाहरण के लिए, 'राम ने कहा कि वह आएगा' वाक्य में 'वह' शब्द 'राम' के स्थान पर प्रयोग हुआ सर्वनाम है, जिससे वाक्य संक्षिप्त और सहज बन जाता है।",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "काव्य (Poetry) और रस",
        type: "Theory",
        question: "रस किसे कहते हैं और इसके कितने प्रकार माने गए हैं?",
        answer:
          "रस वह आनंददायक अनुभूति है जो किसी काव्य या नाटक को पढ़ने, सुनने या देखने से पाठक अथवा दर्शक के मन में उत्पन्न होती है; इसे काव्य की आत्मा भी कहा जाता है। भारतीय काव्यशास्त्र में परंपरागत रूप से नौ रस माने गए हैं — श्रृंगार, हास्य, करुण, रौद्र, वीर, भयानक, बीभत्स, अद्भुत और शांत — जिनमें से प्रत्येक रस का अपना एक स्थायी भाव होता है जो विभाव, अनुभाव और संचारी भावों के संयोग से पुष्ट होकर रस रूप में परिणत होता है।",
      },
      {
        title: "गद्य (Prose): निबंध लेखन",
        type: "Theory",
        question: "एक अच्छे निबंध की क्या विशेषताएँ होनी चाहिए?",
        answer:
          "एक अच्छे निबंध में विषय के साथ स्पष्ट सामंजस्य, विचारों में तारतम्यता और तार्किक क्रम होना चाहिए, जिससे पाठक आरंभ से अंत तक सहजता से विषय को समझ सके। इसके अतिरिक्त, भाषा सरल, प्रवाहपूर्ण और शुद्ध होनी चाहिए, विचारों की मौलिकता झलकनी चाहिए, और निबंध का समापन विषय का सार संक्षेप में प्रस्तुत करते हुए प्रभावशाली ढंग से होना चाहिए।",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// FRENCH
// ---------------------------------------------------------------------------
const frenchData = books("french", [
  {
    class: "11",
    questions: [
      {
        title: "Grammaire: Les Articles",
        type: "Theory",
        question: "Quelle est la différence entre les articles définis et indéfinis en français?",
        answer:
          "Les articles définis (le, la, les) sont utilisés pour désigner quelque chose de spécifique ou déjà connu, comme dans 'le livre' (a specific, already-identified book). Les articles indéfinis (un, une, des) sont utilisés pour désigner quelque chose de non spécifique ou mentionné pour la première fois, comme dans 'un livre' (some unspecified book) — le choix entre les deux dépend donc de si l'objet dont on parle est déjà précisément identifié par l'interlocuteur ou non.",
      },
      {
        title: "Grammaire: Le Présent",
        type: "Theory",
        question: "Comment conjugue-t-on un verbe régulier du premier groupe (-er) au présent, par exemple 'parler'?",
        answer:
          "Les verbes réguliers du premier groupe, se terminant par '-er' à l'infinitif comme 'parler', se conjuguent au présent en retirant la terminaison '-er' et en ajoutant les terminaisons suivantes selon le sujet: je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent. Ce modèle de conjugaison régulier s'applique à la grande majorité des verbes français se terminant en '-er'.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Grammaire: Le Subjonctif",
        type: "Theory",
        question: "Quand utilise-t-on le mode subjonctif en français?",
        answer:
          "Le subjonctif est principalement utilisé dans une proposition subordonnée introduite par 'que', après des verbes ou expressions exprimant la volonté, le doute, l'émotion, ou la nécessité, comme 'il faut que', 'je veux que', ou 'je doute que'. Contrairement à l'indicatif, qui exprime des faits considérés comme certains ou réels, le subjonctif exprime une action perçue comme subjective, incertaine, souhaitée, ou simplement envisagée dans l'esprit de celui qui parle.",
      },
      {
        title: "Littérature Francophone",
        type: "Theory",
        question: "Qu'est-ce que la francophonie?",
        answer:
          "La francophonie désigne l'ensemble des pays, régions et communautés à travers le monde où la langue française est parlée, que ce soit comme langue officielle, langue maternelle, ou langue d'enseignement et de culture partagée, incluant des pays d'Europe, d'Afrique, d'Amérique du Nord et d'ailleurs. Le terme désigne aussi plus spécifiquement l'organisation institutionnelle internationale qui rassemble ces pays autour de la langue et de valeurs culturelles communes, favorisant la coopération et les échanges entre eux.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// SPANISH
// ---------------------------------------------------------------------------
const spanishData = books("spanish", [
  {
    class: "11",
    questions: [
      {
        title: "Gramática: Ser y Estar",
        type: "Theory",
        question: "¿Cuál es la diferencia entre los verbos 'ser' y 'estar' en español?",
        answer:
          "El verbo 'ser' se utiliza generalmente para describir características permanentes o inherentes de algo o alguien, como la identidad, el origen, la profesión o la personalidad (por ejemplo, 'ella es doctora'). El verbo 'estar', en cambio, se utiliza generalmente para describir estados temporales, ubicaciones, o condiciones que pueden cambiar con el tiempo, como el estado de ánimo o la posición física (por ejemplo, 'ella está cansada'); esta distinción entre lo permanente y lo temporal no existe de la misma forma en inglés, lo que la hace particularmente desafiante para los estudiantes de español.",
      },
      {
        title: "Gramática: El Presente",
        type: "Theory",
        question: "¿Cómo se conjuga un verbo regular terminado en '-ar' en presente, por ejemplo 'hablar'?",
        answer:
          "Los verbos regulares terminados en '-ar', como 'hablar', se conjugan en presente quitando la terminación '-ar' del infinitivo y añadiendo las siguientes terminaciones según el sujeto: yo hablo, tú hablas, él/ella habla, nosotros hablamos, vosotros habláis, ellos/ellas hablan. Este mismo patrón regular se aplica a la gran mayoría de los verbos españoles que terminan en '-ar'.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Gramática: El Subjuntivo",
        type: "Theory",
        question: "¿Cuándo se usa el modo subjuntivo en español?",
        answer:
          "El modo subjuntivo se utiliza principalmente en oraciones subordinadas para expresar deseo, duda, emoción, posibilidad o una acción que no se presenta como un hecho objetivo y seguro, a menudo después de expresiones como 'espero que', 'es posible que', o 'dudo que'. A diferencia del modo indicativo, que se usa para hechos considerados ciertos y reales, el subjuntivo refleja la actitud subjetiva del hablante respecto a la acción que describe, en lugar de afirmarla como un hecho objetivo.",
      },
      {
        title: "Cultura Hispanohablante",
        type: "Theory",
        question: "¿Qué significa el término 'hispanohablante' y a cuántas personas aproximadamente se aplica en el mundo?",
        answer:
          "El término 'hispanohablante' se refiere a cualquier persona que habla español, ya sea como su lengua materna o como lengua adquirida, y se aplica a cientos de millones de personas distribuidas en más de veinte países, principalmente en España y a lo largo de América Latina. Esta amplia distribución geográfica ha dado lugar a una notable diversidad de acentos, vocabulario regional y expresiones culturales dentro del mundo hispanohablante, aunque la lengua española escrita permanece ampliamente comprensible y compartida entre todos ellos.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// SANSKRIT
// ---------------------------------------------------------------------------
const sanskritData = books("sanskrit", [
  {
    class: "11",
    questions: [
      {
        title: "व्याकरणम् (Grammar): सन्धिः",
        type: "Theory",
        question: "सन्धिः किं कथ्यते? इयं कति प्रकारा भवन्ति?",
        answer:
          "यदा द्वयोः वर्णयोः परस्परं मेलनेन कश्चन विकारः उत्पद्यते तदा सा सन्धिः इति कथ्यते। मुख्यतः सन्धयः त्रिविधाः भवन्ति — स्वरसन्धिः (स्वरयोः मेलनेन जाता), व्यञ्जनसन्धिः (व्यञ्जनस्य स्वरस्य वा मेलनेन जाता), तथा विसर्गसन्धिः (विसर्गस्य परवर्णेन सह मेलनेन जाता)। एतासां ज्ञानं संस्कृतभाषायाः शुद्धवाचनाय अत्यावश्यकम् अस्ति।",
      },
      {
        title: "व्याकरणम् (Grammar): विभक्तयः",
        type: "Theory",
        question: "संस्कृते विभक्तयः कति सन्ति, तासां प्रयोजनं च किम्?",
        answer:
          "संस्कृतभाषायां सप्त विभक्तयः सन्ति — प्रथमा, द्वितीया, तृतीया, चतुर्थी, पञ्चमी, षष्ठी, सप्तमी — एतासां सह सम्बोधनम् अपि अष्टमं रूपम् इव गण्यते। एताः विभक्तयः शब्दस्य वाक्ये कर्तृत्वं, कर्मत्वं, करणत्वं वा अन्यत् व्याकरणिकं सम्बन्धं सूचयन्ति, यतः संस्कृते वाक्ये पदानां क्रमः अपेक्षया कम् महत्त्वपूर्णः भवति, विभक्तिः एव अर्थं निश्चिनोति।",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "साहित्यम् (Literature)",
        type: "Theory",
        question: "'रघुवंशम्' महाकाव्यस्य रचयिता कः, तस्य विषयः च कः?",
        answer:
          "'रघुवंशम्' महाकाव्यस्य रचयिता महाकविः कालिदासः अस्ति, यः संस्कृतसाहित्ये श्रेष्ठतमेषु कविषु गण्यते। अस्मिन् महाकाव्ये रघुवंशस्य राज्ञां चरितं वर्णितम् अस्ति, येषु भगवतः रामस्य चरितम् अपि अन्तर्भूतम् अस्ति, तथा च कालिदासस्य काव्यशैल्याः उत्कृष्टं वर्णनकौशलं, रसपूर्णं भाषाप्रयोगं च अत्र स्पष्टतया दृश्यते।",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// MUSIC
// ---------------------------------------------------------------------------
const musicData = books("music", [
  {
    class: "11",
    questions: [
      {
        title: "Fundamentals of Music Theory",
        type: "Theory",
        question: "What is the difference between pitch and rhythm in music?",
        answer:
          "Pitch refers to how high or low a musical sound is perceived to be, determined physically by the frequency of the sound wave producing it, and it is what allows us to distinguish one musical note from another, such as a high C from a low C. Rhythm refers to the pattern and timing of sounds and silences in music over time, including the duration of individual notes and how they are organised into a steady, recurring pulse (the beat) — pitch is concerned with 'which note', while rhythm is concerned with 'when and for how long'.",
      },
      {
        title: "Indian Classical Music",
        type: "Theory",
        question: "What is a 'raga' in Indian classical music?",
        answer:
          "A raga is a fundamental melodic framework in Indian classical music, consisting of a specific set of musical notes, their precise ordering, and characteristic melodic phrases and ornamentations, intended to evoke a particular mood, emotion, or atmosphere in the listener. Unlike a fixed Western musical scale, a raga provides a flexible but well-defined set of rules within which a musician improvises, and traditionally, specific ragas are also associated with particular times of day or seasons believed to best suit their emotional character.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Harmony and Composition",
        type: "Theory",
        question: "What is a musical chord, and what is the most basic type of chord called?",
        answer:
          "A musical chord is a combination of three or more musical notes sounded simultaneously (or thought of as a single harmonic unit), which together produce a sense of harmony that supports and enriches a melody. The most basic and common type of chord is called a triad, built from three notes stacked at intervals of a third apart — the root note, the third above it, and the fifth above the root — forming the harmonic foundation of a great deal of Western music.",
      },
      {
        title: "Music and Technology",
        type: "Theory",
        question: "How has digital technology changed the way music is composed and produced?",
        answer:
          "Digital technology has fundamentally transformed music composition and production by introducing tools such as digital audio workstations (DAWs), which allow musicians to record, edit, arrange, and mix multiple audio tracks entirely on a computer, often without needing access to a traditional physical recording studio. It has also enabled the use of software instruments and samples that can convincingly emulate real acoustic instruments, and algorithmic or AI-assisted composition tools that can generate musical ideas, dramatically lowering the cost and technical barrier for independent musicians to produce professional-sounding music.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// FINE ARTS
// ---------------------------------------------------------------------------
const fineArtsData = books("fine arts", [
  {
    class: "11",
    questions: [
      {
        title: "Elements and Principles of Art",
        type: "Theory",
        question: "What are the basic elements of art?",
        answer:
          "The basic elements of art, which serve as the fundamental visual building blocks that an artist combines to create a work of art, typically include: line, shape, form, space, colour, value (the lightness or darkness of a colour), and texture. Understanding and deliberately manipulating these elements allows an artist to construct a composition's visual structure before even considering the broader principles, such as balance or contrast, that govern how those elements are arranged together.",
      },
      {
        title: "Art Movements",
        type: "Theory",
        question: "What characterised the Impressionist art movement?",
        answer:
          "Impressionism, which emerged in France in the late 19th century, was characterised by an emphasis on capturing the fleeting, immediate visual impression of a scene — particularly the changing effects of natural light — rather than depicting precise, highly detailed realism. Impressionist painters, such as Claude Monet and Pierre-Auguste Renoir, typically used short, visible, and often unmixed brushstrokes applied rapidly, frequently painted outdoors directly from life (en plein air), and favoured everyday, ordinary subject matter over the grand historical or mythological themes favoured by the traditional art establishment of the time.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Modern and Contemporary Art",
        type: "Theory",
        question: "What distinguishes abstract art from representational (figurative) art?",
        answer:
          "Representational (or figurative) art depicts recognisable subjects from the real world — people, objects, landscapes — rendered in a way that a viewer can clearly identify what is being shown. Abstract art, by contrast, does not attempt to accurately represent visual reality in this way; instead, it uses shapes, colours, forms, and gestural marks with a degree of independence from visual references in the world, often aiming to convey a feeling, idea, or purely visual harmony rather than a depiction of any specific recognisable object or scene.",
      },
      {
        title: "Indian Art Traditions",
        type: "Theory",
        question: "What is Madhubani painting, and where does it originate?",
        answer:
          "Madhubani painting is a traditional folk art style that originates from the Mithila region of Bihar, India, and is characterised by intricate geometric patterns, vibrant natural colours, and depictions of nature, mythology, and religious themes, traditionally painted using twigs, brushes, and natural dyes. Historically practised by women and passed down through generations within the household, it was traditionally created directly on the mud walls and floors of homes, particularly during festivals and special family occasions such as weddings, before later being adapted onto cloth and paper for wider commercial and artistic recognition.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// PHYSICAL EDUCATION
// ---------------------------------------------------------------------------
const physicalEducationData = books("physical education", [
  {
    class: "11",
    questions: [
      {
        title: "Physical Fitness and Wellness",
        type: "Theory",
        question: "What are the key components of physical fitness?",
        answer:
          "Physical fitness is generally broken down into several key components: cardiovascular endurance (the ability of the heart and lungs to sustain prolonged physical activity), muscular strength (the maximum force a muscle can exert), muscular endurance (the ability of a muscle to sustain repeated contractions over time), flexibility (the range of motion available at a joint), and body composition (the relative proportion of fat mass to lean mass in the body). A well-rounded fitness program typically aims to develop all of these components together, rather than focusing on just one in isolation.",
      },
      {
        title: "Sports Training",
        type: "Theory",
        question: "What is the difference between aerobic and anaerobic exercise?",
        answer:
          "Aerobic exercise is sustained, moderate-intensity physical activity, such as jogging or swimming, that relies primarily on oxygen to generate energy for the working muscles over an extended period of time, and it is particularly effective at improving cardiovascular endurance. Anaerobic exercise is short-duration, high-intensity physical activity, such as sprinting or heavy weightlifting, where the body's energy demand is so high and immediate that it must be met through energy systems that do not rely on oxygen, which can only be sustained for a brief period before fatigue sets in.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Sports Psychology",
        type: "Theory",
        question: "What is 'arousal' in the context of sports performance, and how does it relate to the Inverted-U theory?",
        answer:
          "In sports psychology, arousal refers to an athlete's level of physiological and psychological activation or alertness, ranging from very low (calm, drowsy) to very high (highly excited, anxious). The Inverted-U theory suggests that performance improves as arousal increases, but only up to an optimal point; beyond that optimal point, further increases in arousal actually begin to harm performance, typically through excessive anxiety or tension, meaning athletes generally perform best at a moderate, individually optimal level of arousal rather than at the very highest or very lowest levels.",
      },
      {
        title: "Sports Injuries",
        type: "Theory",
        question: "What does the RICE method stand for in the initial treatment of a soft-tissue sports injury?",
        answer:
          "RICE is a widely recommended first-aid approach for the initial treatment of many acute soft-tissue sports injuries, such as sprains and strains, and it stands for Rest (avoiding further activity that stresses the injured area), Ice (applying cold to reduce swelling and numb pain), Compression (applying gentle pressure, often with a bandage, to limit swelling), and Elevation (raising the injured area above the level of the heart to further reduce swelling) — together, these four steps aim to minimise initial tissue damage and swelling in the crucial period immediately following an injury.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// LEGAL STUDIES
// ---------------------------------------------------------------------------
const legalStudiesData = books("legal studies", [
  {
    class: "11",
    questions: [
      {
        title: "Introduction to Law",
        type: "Theory",
        question: "What is the difference between civil law and criminal law?",
        answer:
          "Civil law governs disputes between private individuals or organisations, typically over matters such as contracts, property, or personal injury, where the goal of a lawsuit is usually to obtain compensation or some other specific remedy for the wronged party, and cases are generally brought by the affected private party themselves. Criminal law governs offences that are considered wrongs against society or the state as a whole, such as theft or assault, where cases are prosecuted by the state (government) rather than by a private individual, and the goal is typically to punish the offender, through penalties such as fines or imprisonment, rather than simply to compensate a victim.",
      },
      {
        title: "Sources of Law",
        type: "Theory",
        question: "What is the doctrine of precedent (stare decisis) in common law systems?",
        answer:
          "The doctrine of precedent, also known by the Latin phrase 'stare decisis' (meaning 'to stand by things decided'), is a fundamental principle in common law legal systems requiring courts to follow the legal reasoning and decisions established in previous, similar cases decided by courts of equal or higher authority. This doctrine promotes consistency, predictability, and fairness in the application of law, since parties can reasonably anticipate how a court is likely to rule based on how comparable cases have been decided before.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Constitutional Law",
        type: "Theory",
        question: "What is judicial review, and why is it significant?",
        answer:
          "Judicial review is the power held by courts, particularly a country's highest or constitutional court, to examine the actions and laws passed by the legislative and executive branches of government and to declare them invalid if they are found to conflict with the constitution. This power is significant because it acts as a crucial check within the separation of powers, ensuring that no law or government action, however popular or politically convenient, can override the fundamental rights and structural limits established by the constitution itself.",
      },
      {
        title: "Contract Law",
        type: "Theory",
        question: "What are the essential elements required for a legally valid and enforceable contract?",
        answer:
          "A legally valid and enforceable contract generally requires several essential elements: an offer made by one party, a clear and unqualified acceptance of that offer by the other party, consideration (something of value exchanged between the parties, such as money for goods), the intention of both parties to create legally binding obligations, and the legal capacity of both parties to enter into the contract (such as being of sound mind and legal age); a contract missing any one of these essential elements may be considered void, voidable, or unenforceable.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// JOURNALISM AND MASS COMMUNICATION
// ---------------------------------------------------------------------------
const journalismData = books("journalism and mass communication", [
  {
    class: "11",
    questions: [
      {
        title: "Foundations of Journalism",
        type: "Theory",
        question: "What are the '5 Ws and 1 H' that a basic news report is expected to answer?",
        answer:
          "A well-written basic news report is traditionally expected to answer six key questions, often called the '5 Ws and 1 H': Who was involved, What happened, When did it happen, Where did it happen, Why did it happen, and How did it happen. Addressing these questions, typically within the opening paragraph (the 'lead'), ensures that a reader gets the essential core facts of a story immediately, even if they read no further than the first few sentences.",
      },
      {
        title: "News Writing",
        type: "Theory",
        question: "What is the 'inverted pyramid' structure in news writing?",
        answer:
          "The inverted pyramid is a widely used structural convention in news writing in which the most important and newsworthy information is placed right at the very beginning of the article, with progressively less critical, supporting, or background details following afterward in decreasing order of importance. This structure is used because it allows a busy reader to grasp the core of a story just from the opening lines, and it also allows an editor to easily trim a story from the bottom to fit available space without having to rewrite or lose any essential information.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Media Ethics",
        type: "Theory",
        question: "What is a 'conflict of interest' in journalism, and why must it be avoided or disclosed?",
        answer:
          "A conflict of interest in journalism occurs when a journalist's personal, financial, or other outside interests could reasonably be seen to compromise, or actually do compromise, their objectivity and fairness in reporting on a particular subject — for example, a reporter covering a company in which they personally hold financial shares. Such conflicts must be avoided or, where unavoidable, clearly disclosed to the audience, because they threaten the fundamental trust that readers place in journalism to deliver impartial, honest information rather than reporting that is secretly shaped by the reporter's own personal interests.",
      },
      {
        title: "Mass Media and Society",
        type: "Theory",
        question: "What is meant by the 'agenda-setting' function of mass media?",
        answer:
          "The agenda-setting theory of mass media suggests that, while the media may not always be successful in directly telling audiences precisely WHAT to think about any given issue, it is remarkably effective at influencing WHAT issues and topics audiences think ABOUT in the first place, simply through its choices about which stories to cover and how prominently to cover them. By repeatedly and prominently covering certain topics over others, media outlets can significantly shape which issues the general public, and often policymakers, come to view as the most important and pressing concerns of the day.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// AGRICULTURE
// ---------------------------------------------------------------------------
const agricultureData = books("agriculture", [
  {
    class: "11",
    questions: [
      {
        title: "Soil Science",
        type: "Theory",
        question: "What are the main factors that determine soil fertility?",
        answer:
          "Soil fertility is determined by a combination of factors, including the soil's texture and structure (which affects water retention and aeration), its organic matter content (which supplies nutrients and improves soil structure), its nutrient content (particularly nitrogen, phosphorus, and potassium, the three primary macronutrients plants need), its pH level (which affects how available nutrients are to plant roots), and the presence of beneficial soil microorganisms that help break down organic matter and make nutrients accessible to plants.",
      },
      {
        title: "Crop Production",
        type: "Theory",
        question: "What is crop rotation, and why is it practised?",
        answer:
          "Crop rotation is an agricultural practice in which different types of crops are grown in a planned, sequential order on the same piece of land across different growing seasons, rather than growing the same crop repeatedly year after year. It is practised because it helps prevent the depletion of specific soil nutrients that a single repeated crop would otherwise exhaust, naturally breaks the life cycles of pests and diseases that target a particular crop species, and can improve overall soil structure and fertility, especially when nitrogen-fixing legume crops are included in the rotation.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Agricultural Economics",
        type: "Theory",
        question: "What is meant by the 'Green Revolution', and what were some of its key outcomes in India?",
        answer:
          "The Green Revolution refers to a major period of significant agricultural transformation, beginning in India in the mid-1960s, driven by the widespread adoption of high-yielding variety seeds, expanded irrigation, chemical fertilisers, and pesticides, particularly for wheat and rice crops. Its key outcomes included a dramatic increase in overall food grain production that helped India move toward food self-sufficiency and avert feared famines, though it also brought notable challenges, including rising dependence on chemical inputs, groundwater depletion in some regions, and uneven benefits that favoured farmers in already better-resourced regions over others.",
      },
      {
        title: "Sustainable Agriculture",
        type: "Theory",
        question: "What is organic farming, and how does it differ from conventional farming?",
        answer:
          "Organic farming is a method of agricultural production that avoids the use of synthetic chemical fertilisers, pesticides, and genetically modified organisms, relying instead on natural techniques such as composting, crop rotation, biological pest control, and green manure to maintain soil fertility and manage pests. This differs from conventional farming, which commonly relies on synthetic fertilisers and chemical pesticides to maximise yield and control pests more directly, often at a lower short-term cost but with greater long-term concerns around soil health, chemical runoff, and biodiversity impact.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// HOME SCIENCE
// ---------------------------------------------------------------------------
const homeScienceData = books("home science", [
  {
    class: "11",
    questions: [
      {
        title: "Nutrition and Food Science",
        type: "Theory",
        question: "What are macronutrients and micronutrients, and how do they differ?",
        answer:
          "Macronutrients are the nutrients the body requires in relatively large quantities to provide energy and support growth, and they include carbohydrates, proteins, and fats, each measured in grams in a typical diet. Micronutrients are nutrients the body requires only in much smaller quantities, including vitamins and minerals; although needed in far smaller amounts, they are nonetheless essential for a wide range of critical bodily functions, such as immune function, bone health, and nerve signalling, and a deficiency in even a single micronutrient can cause significant health problems.",
      },
      {
        title: "Human Development",
        type: "Theory",
        question: "What are the key developmental milestones typically expected during early childhood?",
        answer:
          "Early childhood development is typically assessed across several interconnected domains: physical development (such as gross motor skills like walking and running, and fine motor skills like holding a pencil), cognitive development (such as problem-solving ability and language acquisition), social development (such as learning to interact and share with peers), and emotional development (such as learning to recognise, express, and regulate emotions) — all of which typically progress together, with delays in one domain sometimes affecting progress in others.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Family Resource Management",
        type: "Theory",
        question: "What is meant by 'family resource management', and what resources does it typically cover?",
        answer:
          "Family resource management is the process by which a family plans, organises, and makes decisions about using its available resources effectively to achieve its goals and meet its needs. It typically covers both tangible resources, such as money, time, and material possessions, and intangible resources, such as knowledge, skills, and energy, requiring the family to set priorities and allocate these limited resources wisely across competing needs and goals.",
      },
      {
        title: "Textiles and Clothing",
        type: "Theory",
        question: "What is the basic difference between natural and synthetic (man-made) textile fibres?",
        answer:
          "Natural textile fibres are derived directly from plant sources (such as cotton and linen) or animal sources (such as wool and silk), and they generally offer good breathability and natural comfort, though they can vary more in strength and durability depending on the source. Synthetic fibres, such as polyester, nylon, and acrylic, are manufactured chemically, typically from petroleum-based materials, and they can be engineered to have specific, highly consistent properties such as greater durability, wrinkle resistance, and lower cost, though they often provide less natural breathability than many natural fibres.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// CIVIL ENGINEERING
// ---------------------------------------------------------------------------
const civilEngineeringData = books("civil engineering", [
  {
    class: "11",
    questions: [
      {
        title: "Building Materials",
        type: "Theory",
        question: "What is the role of reinforcement (such as steel rebar) in reinforced concrete?",
        answer:
          "Plain concrete is very strong under compressive forces (being pushed together or squeezed) but comparatively weak and brittle under tensile forces (being pulled apart or stretched), making it prone to cracking when subjected to bending or pulling loads on its own. Steel reinforcement bars (rebar) are embedded within the concrete specifically to handle these tensile forces, since steel is very strong in tension, and the combination — reinforced concrete — leverages the complementary strengths of both materials to create a structural material that performs well under both compression and tension.",
      },
      {
        title: "Surveying",
        type: "Theory",
        question: "What is the basic purpose of surveying in civil engineering?",
        answer:
          "Surveying is the branch of civil engineering concerned with precisely measuring and mapping the distances, angles, elevations, and positions of points on or near the Earth's surface, in order to accurately determine land boundaries and the natural and constructed features of a site before any construction work begins. Accurate survey data is essential for virtually every civil engineering project, since it forms the foundation for site planning, design, and ensuring that structures are built in the correct location, at the correct elevation, and with correct dimensions.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Structural Engineering",
        type: "Theory",
        question: "What is the difference between a dead load and a live load on a structure?",
        answer:
          "A dead load refers to the permanent, essentially unchanging weight of a structure itself and any permanently fixed elements attached to it, such as the weight of the building's own walls, floors, roof, and fixed equipment — it does not change significantly over the structure's lifetime. A live load refers to temporary, variable weight that a structure must be designed to support, such as the weight of people, furniture, vehicles, or snow accumulation, which can fluctuate considerably depending on how the structure is used at any given moment, and structural designs must safely accommodate the maximum expected combination of both types of load.",
      },
      {
        title: "Environmental Engineering",
        type: "Theory",
        question: "What is the purpose of a water treatment plant?",
        answer:
          "A water treatment plant exists to process raw water from a natural source, such as a river, lake, or groundwater well, removing contaminants, pathogens, and impurities through a series of physical, chemical, and biological processes, in order to produce water that is safe and suitable for human consumption and municipal use. Typical treatment stages include coagulation and flocculation (clumping together fine suspended particles), sedimentation (allowing the clumped particles to settle out), filtration (removing remaining fine particles), and disinfection (killing remaining harmful microorganisms, often using chlorine or UV light), before the treated water is distributed to the community.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// MECHANICAL ENGINEERING
// ---------------------------------------------------------------------------
const mechanicalEngineeringData = books("mechanical engineering", [
  {
    class: "11",
    questions: [
      {
        title: "Engineering Mechanics",
        type: "Theory",
        question: "What is the difference between kinematics and kinetics (dynamics) in mechanics?",
        answer:
          "Kinematics is the branch of mechanics concerned purely with describing the geometry of motion — such as an object's position, velocity, and acceleration over time — without any reference to the forces or masses that cause that motion. Kinetics (sometimes called dynamics in this narrower sense) is concerned specifically with the relationship between motion and the forces, torques, and masses that cause or result from it, essentially asking 'why' an object moves as it does, in contrast to kinematics, which simply describes 'how' it moves.",
      },
      {
        title: "Thermal Engineering",
        type: "Theory",
        question: "What is the basic working principle of an internal combustion engine?",
        answer:
          "An internal combustion engine works by igniting a mixture of fuel and air inside an enclosed cylinder, causing a rapid, controlled combustion that releases a large amount of thermal energy and generates a sudden, high-pressure expansion of gas within the cylinder. This expanding gas pushes against a piston, converting the thermal energy of combustion directly into the mechanical, linear motion of the piston, which is then converted into useful rotational motion via a connecting rod and crankshaft, ultimately powering the vehicle or machine.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Manufacturing Processes",
        type: "Theory",
        question: "What is the basic difference between casting and machining as manufacturing processes?",
        answer:
          "Casting is a manufacturing process in which molten material, typically metal, is poured into a pre-shaped mould and allowed to cool and solidify into the desired final shape, making it efficient for producing complex shapes, especially in large quantities. Machining is a manufacturing process that instead starts with a solid block of material and removes unwanted material through cutting, drilling, or grinding tools to achieve the desired final shape and precise dimensions, making it especially well suited for producing parts requiring very tight tolerances and fine surface finishes that casting alone cannot easily achieve.",
      },
      {
        title: "Fluid Mechanics",
        type: "Theory",
        question: "State Bernoulli's principle and give one practical application.",
        answer:
          "Bernoulli's principle states that, for an ideal, non-viscous fluid flowing steadily, an increase in the fluid's velocity (speed) occurs simultaneously with a decrease in its pressure (or potential energy), reflecting the conservation of total mechanical energy along a streamline of flow. A classic practical application is the lift generated by an aircraft wing: the wing's curved shape causes air to flow faster over its upper surface than beneath it, and by Bernoulli's principle, this faster-moving air above the wing has lower pressure than the slower-moving air below it, and this pressure difference generates the net upward lift force that helps keep the aircraft airborne.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ELECTRICAL ENGINEERING
// ---------------------------------------------------------------------------
const electricalEngineeringData = books("electrical engineering", [
  {
    class: "11",
    questions: [
      {
        title: "Circuit Fundamentals",
        type: "Theory",
        question: "What is the difference between alternating current (AC) and direct current (DC)?",
        answer:
          "Direct current (DC) flows consistently in only one single direction through a circuit, with a generally constant (or at least non-reversing) voltage, and is the type of current produced by sources such as batteries and solar cells. Alternating current (AC) periodically reverses its direction of flow at a regular, repeating frequency, with its voltage continuously oscillating between positive and negative values over time, and it is the standard form of electricity delivered to homes and businesses through the power grid, largely because it can be efficiently generated and transmitted over long distances at high voltages.",
      },
      {
        title: "Electrical Machines",
        type: "Theory",
        question: "What is the basic working principle of an electric transformer?",
        answer:
          "A transformer works on the principle of electromagnetic induction, using two separate coils of wire — a primary coil and a secondary coil — wound around a common, shared iron core, without any direct electrical connection between the two coils. An alternating current flowing through the primary coil creates a continuously changing magnetic field in the shared core, and this changing magnetic field induces a corresponding alternating voltage in the secondary coil, with the ratio of the number of turns in each coil determining whether the transformer steps the voltage up or down between the primary and secondary sides.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Power Systems",
        type: "Theory",
        question: "Why is electrical power typically transmitted over long distances at very high voltages?",
        answer:
          "Electrical power is transmitted at very high voltages over long distances primarily to minimise energy losses, since the power lost to resistive heating in a transmission line is proportional to the square of the current flowing through it; by stepping up the voltage (using a transformer) for a given amount of power, the corresponding current is proportionately reduced, which dramatically cuts down on these resistive losses over the long transmission distance. The voltage is then stepped back down to safer, usable levels through further transformers once the power nears its final residential or commercial destination.",
      },
      {
        title: "Electronics",
        type: "Theory",
        question: "What is the basic function of a semiconductor diode?",
        answer:
          "A semiconductor diode is a basic electronic component, typically made from a p-n junction of semiconductor material, that allows electric current to flow easily through it in only one direction (forward bias) while strongly blocking current flow in the opposite direction (reverse bias). This one-directional behaviour makes diodes extremely useful for applications such as rectification — converting alternating current (AC) into direct current (DC) — since the diode effectively blocks the reversed half of each AC cycle, allowing only the current flowing in the permitted direction to pass through.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// ANTHROPOLOGY
// ---------------------------------------------------------------------------
const anthropologyData = books("anthropology", [
  {
    class: "11",
    questions: [
      {
        title: "Introduction to Anthropology",
        type: "Theory",
        question: "What is the difference between physical (biological) anthropology and cultural (social) anthropology?",
        answer:
          "Physical (biological) anthropology studies the biological and evolutionary aspects of human beings, including human evolution, genetics, primatology (the study of related primate species), and variation in human biology across different populations. Cultural (social) anthropology, by contrast, studies the learned beliefs, customs, social institutions, and practices of human societies and communities, often through immersive, long-term fieldwork methods such as participant observation, seeking to understand how different groups of people organise their lives and give meaning to their world.",
      },
      {
        title: "Human Evolution",
        type: "Theory",
        question: "What evidence do anthropologists use to study human evolution?",
        answer:
          "Anthropologists studying human evolution rely on several key types of evidence: fossil evidence (the preserved bones of ancient hominin species, which reveal changes in physical anatomy over millions of years), archaeological evidence (tools, artefacts, and other remains left behind by ancient human ancestors), comparative anatomy and genetics (comparing the physical traits and DNA of humans with closely related living primates, such as chimpanzees), and geological dating methods (which help establish the precise age of fossil and archaeological finds).",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Kinship and Social Organisation",
        type: "Theory",
        question: "What is kinship, and why is it considered central to the study of many human societies?",
        answer:
          "Kinship refers to the socially and culturally recognised relationships between individuals based on descent (blood relation), marriage, or sometimes other forms of culturally defined connection, which structure rights, obligations, and social roles within a community. It is considered central to the study of many human societies, especially smaller-scale or traditional ones, because kinship ties often organise crucial aspects of social life — including inheritance, marriage rules, political alliances, and economic cooperation — functioning as one of the primary organising structures of the entire society.",
      },
      {
        title: "Cultural Relativism",
        type: "Theory",
        question: "What is cultural relativism, and how does it differ from ethnocentrism?",
        answer:
          "Cultural relativism is the anthropological principle that a particular culture's beliefs, values, and practices should be understood and evaluated within the context of that culture's own standards, rather than being judged against the standards of an outside, different culture. Ethnocentrism, by contrast, is the tendency to judge other cultures by the standards and values of one's own culture, often unconsciously assuming that one's own cultural practices are the normal or superior reference point — anthropologists generally strive to practise cultural relativism specifically in order to avoid the distorting bias of ethnocentrism in their analysis.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------
// NUTRITION AND DIETETICS
// ---------------------------------------------------------------------------
const nutritionData = books("nutrition and dietetics", [
  {
    class: "11",
    questions: [
      {
        title: "Basics of Nutrition",
        type: "Theory",
        question: "What is the difference between a calorie and a nutrient?",
        answer:
          "A calorie is simply a unit used to measure the amount of energy that a particular food provides to the body when it is metabolised, essentially quantifying 'how much energy' a food contains, regardless of what that food is made of. A nutrient is an actual chemical substance found within food — such as a specific vitamin, mineral, protein, carbohydrate, or fat — that the body requires to function properly, grow, and maintain health; a food's nutrient profile describes WHAT it provides the body, whereas its calorie count describes only HOW MUCH energy it provides.",
      },
      {
        title: "Balanced Diet",
        type: "Theory",
        question: "What is meant by a 'balanced diet'?",
        answer:
          "A balanced diet is one that provides all the essential nutrients — including adequate carbohydrates, proteins, fats, vitamins, minerals, fibre, and water — in appropriate proportions and quantities to meet an individual's specific energy and nutritional needs, which can vary based on factors such as age, sex, activity level, and health status. A truly balanced diet aims to avoid both nutrient deficiencies (not getting enough of something essential) and nutrient excesses (consuming too much of something, such as saturated fat or added sugar), supporting overall long-term health rather than focusing narrowly on just calorie counting.",
      },
    ],
  },
  {
    class: "12",
    questions: [
      {
        title: "Nutrition Through the Life Cycle",
        type: "Theory",
        question: "Why do nutritional requirements change significantly during pregnancy?",
        answer:
          "Nutritional requirements increase significantly during pregnancy because the mother's body must simultaneously support its own ongoing metabolic needs while also providing all the energy and nutrients required for the rapid growth and development of the foetus, as well as supporting associated changes such as increased blood volume and the growth of the placenta. Specific nutrients become especially critical during this period, including folic acid (crucial for preventing neural tube defects, especially early in pregnancy), iron (to support the significant increase in maternal blood volume), and calcium (to support the development of the foetal skeleton).",
      },
      {
        title: "Diet-Related Disorders",
        type: "Theory",
        question: "What is the difference between Type 1 and Type 2 diabetes from a nutritional and physiological standpoint?",
        answer:
          "Type 1 diabetes is an autoimmune condition in which the body's own immune system mistakenly destroys the insulin-producing cells in the pancreas, meaning the body produces little to no insulin at all and the person must manage the condition through external insulin administration for life, often alongside careful dietary monitoring. Type 2 diabetes, by far the more common form, typically develops when the body's cells become increasingly resistant to the effects of insulin, often associated with excess body weight, physical inactivity, and genetic predisposition, and while it can sometimes be managed or even significantly improved through dietary changes, weight management, and increased physical activity, many individuals eventually require medication as well.",
      },
    ],
  },
]);

// ---------------------------------------------------------------------------

const allBooks = [
  ...biologyData,
  ...chemistryData,
  ...physicsData,
  ...mathematicsData,
  ...computerScienceData,
  ...englishData,
  ...historyData,
  ...geographyData,
  ...economicsData,
  ...environmentalScienceData,
  ...psychologyData,
  ...politicalScienceData,
  ...sociologyData,
  ...philosophyData,
  ...statisticsData,
  ...astronomyData,
  ...accountancyData,
  ...businessStudiesData,
  ...hindiData,
  ...frenchData,
  ...spanishData,
  ...sanskritData,
  ...musicData,
  ...fineArtsData,
  ...physicalEducationData,
  ...legalStudiesData,
  ...journalismData,
  ...agricultureData,
  ...homeScienceData,
  ...civilEngineeringData,
  ...mechanicalEngineeringData,
  ...electricalEngineeringData,
  ...anthropologyData,
  ...nutritionData,
];

async function seed() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.error("MONGO_URL is not set in the environment. Aborting seed.");
    process.exit(1);
  }

  await mongoose.connect(mongoUrl);
  console.log("Connected to database for seeding:", mongoUrl.replace(/\/\/.*@/, "//<credentials>@"));

  await Book.deleteMany({});
  console.log("Cleared existing books collection");

  await Book.insertMany(allBooks);

  const totalQuestions = allBooks.reduce((sum, doc) => sum + doc.questions.length, 0);
  const subjects = [...new Set(allBooks.map((b) => b.subject))];
  console.log(
    `Seeded ${allBooks.length} book documents with ${totalQuestions} questions total, across ${subjects.length} subjects: ${subjects.join(", ")}.`
  );

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
