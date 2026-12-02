/* ==========================================
   MICAN CBT HUB - SMART QUESTION GENERATOR
   OFFLINE MULTI-SUBJECT EDITION
========================================== */

(function () {
  "use strict";

  function norm(value) {
    return String(value ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  }


  let generatedQuestions = [];

  const SUBJECTS = {
    "Mathematics": [
      "Mixed", "Algebra", "Linear Equations", "Quadratic Equations",
      "Simultaneous Equations", "Indices", "Logarithms", "Trigonometry",
      "Geometry", "Diagrams", "Mensuration", "Percentage", "Probability",
      "Statistics", "Sequences and Series", "Differentiation",
      "Integration", "Fractions", "Ratio", "Area and Perimeter"
    ],
    "English Language": [
      "Mixed", "Grammar", "Parts of Speech", "Tenses", "Comprehension",
      "Vocabulary", "Figures of Speech", "Sentence Structure",
      "Concord", "Punctuation"
    ],
    "Basic Science": [
      "Mixed", "Living Things", "Matter", "Energy", "Human Body",
      "Environment", "Force", "Health"
    ],
    "Basic Technology": [
      "Mixed", "Tools", "Materials", "Drawing", "Machines",
      "Safety", "Structures"
    ],
    "Biology": [
      "Mixed", "Cell Biology", "Nutrition", "Respiration",
      "Genetics", "Ecology", "Reproduction", "Evolution"
    ],
    "Chemistry": [
      "Mixed", "Atomic Structure", "Chemical Bonding",
      "Acids and Bases", "Periodic Table", "Mole Concept",
      "Organic Chemistry", "Chemical Reactions"
    ],
    "Physics": [
      "Mixed", "Motion", "Force", "Energy", "Waves",
      "Electricity", "Light", "Heat", "Magnetism"
    ],
    "Further Mathematics": [
      "Mixed", "Matrices", "Calculus", "Vectors",
      "Differentiation", "Integration", "Trigonometry",
      "Coordinate Geometry"
    ],
    "Agricultural Science": [
      "Mixed", "Soil Science", "Crop Production",
      "Animal Production", "Farm Tools", "Agricultural Economics"
    ],
    "Economics": [
      "Mixed", "Demand and Supply", "Production",
      "National Income", "Inflation", "Money", "Market Structures"
    ],
    "Government": [
      "Mixed", "Constitution", "Democracy", "Arms of Government",
      "Political Parties", "Citizenship", "Public Administration"
    ],
    "Commerce": [
      "Mixed", "Trade", "Banking", "Insurance",
      "Transportation", "Business Organisations"
    ],
    "Financial Accounting": [
      "Mixed", "Accounting Principles", "Ledger",
      "Trial Balance", "Depreciation", "Balance Sheet"
    ],
    "Geography": [
      "Mixed", "Weather and Climate", "Map Reading",
      "Rocks", "Population", "Erosion", "Agriculture"
    ],
    "Civic Education": [
      "Mixed", "Human Rights", "Democracy", "Values",
      "National Identity", "Rule of Law", "Responsibilities"
    ],
    "Computer Studies": [
      "Mixed", "Computer Hardware", "Software",
      "Internet", "Data Processing", "Programming",
      "Computer Safety"
    ],
    "Literature in English": [
      "Mixed", "Drama", "Prose", "Poetry",
      "Literary Devices", "Characterisation"
    ],
    "Christian Religious Studies": [
      "Mixed", "Creation", "Moses", "Jesus Christ",
      "The Apostles", "Christian Living"
    ],
    "Islamic Religious Studies": [
      "Mixed", "Qur'an", "Hadith", "Salah",
      "Zakat", "Fasting", "Islamic History"
    ],
    "History": [
      "Mixed", "Nigerian History", "Pre-colonial Nigeria",
      "Colonialism", "Independence", "World History"
    ],
    "Business Studies": [
      "Mixed", "Office Practice", "Bookkeeping",
      "Entrepreneurship", "Trade", "Business Documents"
    ],
    "Home Economics": [
      "Mixed", "Nutrition", "Food Preparation",
      "Clothing", "Family Living", "Consumer Education"
    ],
    "French": [
      "Mixed", "Greetings", "Vocabulary", "Grammar",
      "Numbers", "Sentence Construction"
    ],
    "Physical and Health Education": [
      "Mixed", "Fitness", "Sports", "First Aid",
      "Personal Hygiene", "Health Education"
    ]
  };

  // Offline starter question bank.
  // Junior questions are used for JSS classes.
  // Senior questions are used for SS classes.

  const BANK = {
    "English Language": {
      junior: [
        ["Grammar", "Which word is a noun in the sentence: The boy kicked the ball?", ["boy", "kicked", "the", "quickly"], 0],
        ["Tenses", "Choose the correct past tense of 'go'.", ["goed", "went", "gone", "going"], 1],
        ["Parts of Speech", "Which of these is an adjective?", ["Beautiful", "Run", "Quickly", "Table"], 0],
        ["Punctuation", "Which punctuation mark ends a direct question?", [".", ",", "?", "!"], 2],
        ["Vocabulary", "The opposite of 'ancient' is ____.", ["old", "modern", "historic", "past"], 1]
      ],
      senior: [
        ["Concord", "Choose the correct expression: Neither the teacher nor the students ____ present.", ["was", "is", "were", "has"], 2],
        ["Grammar", "Identify the clause in: 'Although it rained, we continued.'", ["Noun clause", "Adverbial clause", "Relative clause", "Main clause"], 1],
        ["Figures of Speech", "The expression 'The wind whispered' is an example of ____.", ["Irony", "Personification", "Hyperbole", "Litotes"], 1],
        ["Tenses", "By next year, she ____ here for ten years.", ["will work", "will have worked", "has worked", "worked"], 1],
        ["Vocabulary", "A person who compiles dictionaries is called a ____.", ["Biographer", "Lexicographer", "Photographer", "Geographer"], 1]
      ]
    },
    "Basic Science": {
      junior: [
        ["Living Things", "Which feature is common to all living organisms?", ["Movement only", "Respiration", "Flying", "Speaking"], 1],
        ["Matter", "Water changes into vapour through ____.", ["freezing", "melting", "evaporation", "condensation"], 2],
        ["Human Body", "Which organ pumps blood around the body?", ["Liver", "Heart", "Kidney", "Lung"], 1],
        ["Energy", "The main natural source of energy for Earth is the ____.", ["Moon", "Sun", "Wind", "Ocean"], 1]
      ],
      senior: [
        ["Energy", "The SI unit of work is the ____.", ["Watt", "Joule", "Newton", "Pascal"], 1],
        ["Environment", "The gradual increase of harmful substances in organisms along a food chain is called ____.", ["Pollination", "Biomagnification", "Transpiration", "Fermentation"], 1]
      ]
    },
    "Basic Technology": {
      junior: [
        ["Tools", "Which tool is mainly used for tightening a nut?", ["Hammer", "Spanner", "Saw", "File"], 1],
        ["Drawing", "An instrument used to draw circles is a ____.", ["Ruler", "Compass", "Set square", "Protractor"], 1],
        ["Safety", "The main purpose of safety goggles is to protect the ____.", ["ears", "eyes", "hands", "feet"], 1]
      ],
      senior: [
        ["Materials", "A material that allows electric current to pass easily is a ____.", ["insulator", "conductor", "ceramic", "lubricant"], 1],
        ["Machines", "The mechanical advantage of a machine is the ratio of ____.", ["effort to load", "load to effort", "distance to time", "work to power"], 1]
      ]
    },
    "Biology": {
      junior: [
        ["Cell Biology", "The basic structural and functional unit of life is the ____.", ["organ", "cell", "tissue", "system"], 1],
        ["Nutrition", "Green plants manufacture food through ____.", ["respiration", "photosynthesis", "digestion", "excretion"], 1],
        ["Ecology", "A group of organisms of the same species living in an area is a ____.", ["community", "population", "habitat", "ecosystem"], 1]
      ],
      senior: [
        ["Genetics", "If T represents tallness and t represents shortness, what is the genotype of a heterozygous tall plant?", ["TT", "Tt", "tt", "tTt"], 1],
        ["Cell Biology", "Which organelle is the main site of aerobic respiration?", ["Ribosome", "Mitochondrion", "Chloroplast", "Golgi body"], 1],
        ["Evolution", "The scientist strongly associated with natural selection is ____.", ["Gregor Mendel", "Charles Darwin", "Louis Pasteur", "Robert Hooke"], 1],
        ["Reproduction", "The fusion of male and female gametes is called ____.", ["pollination", "fertilisation", "germination", "budding"], 1]
      ]
    },
    "Chemistry": {
      junior: [
        ["Matter", "The smallest particle of an element that retains its chemical properties is an ____.", ["atom", "mixture", "compound", "solution"], 0],
        ["Acids and Bases", "Blue litmus paper turns ____ in an acidic solution.", ["blue", "red", "green", "white"], 1]
      ],
      senior: [
        ["Atomic Structure", "The atomic number of an element is equal to the number of ____.", ["neutrons", "protons", "nucleons", "shells"], 1],
        ["Chemical Bonding", "The bond formed by transfer of electrons is called ____.", ["covalent", "ionic", "metallic", "hydrogen"], 1],
        ["Mole Concept", "The number of particles in one mole is approximately ____.", ["6.02 × 10²³", "3.00 × 10⁸", "9.81", "1.60 × 10⁻¹⁹"], 0],
        ["Periodic Table", "Elements in the same group of the periodic table generally have the same number of ____.", ["neutron shells", "valence electrons", "isotopes", "nucleons"], 1],
        ["Acids and Bases", "A solution with pH 2 is best described as ____.", ["strongly acidic", "neutral", "alkaline", "weakly alkaline"], 0]
      ]
    },
    "Physics": {
      junior: [
        ["Motion", "The SI unit of speed is ____.", ["metre", "metre per second", "second", "kilogram"], 1],
        ["Force", "The SI unit of force is the ____.", ["Joule", "Newton", "Watt", "Pascal"], 1],
        ["Energy", "Energy possessed by a moving object is ____ energy.", ["potential", "kinetic", "chemical", "nuclear"], 1]
      ],
      senior: [
        ["Motion", "A body changes velocity from 5 m/s to 25 m/s in 4 s. Its acceleration is ____.", ["4 m/s²", "5 m/s²", "6 m/s²", "8 m/s²"], 1],
        ["Electricity", "A 12 Ω resistor is connected to a 24 V supply. The current is ____.", ["0.5 A", "2 A", "12 A", "288 A"], 1],
        ["Waves", "The product of frequency and wavelength gives the ____.", ["period", "wave speed", "amplitude", "intensity"], 1],
        ["Energy", "The work done by a force is zero when the angle between force and displacement is ____.", ["0°", "45°", "90°", "180°"], 2]
      ]
    },
    "Further Mathematics": {
      junior: [
        ["Algebra", "Simplify 3x + 2x.", ["5", "5x", "6x", "x"], 1]
      ],
      senior: [
        ["Matrices", "The determinant of [[a,b],[c,d]] is ____.", ["ab - cd", "ad - bc", "ac - bd", "ad + bc"], 1],
        ["Calculus", "If y = x³, dy/dx is ____.", ["x²", "2x", "3x²", "3x"], 2],
        ["Vectors", "The magnitude of vector (3,4) is ____.", ["5", "7", "12", "25"], 0],
        ["Trigonometry", "The identity sin²θ + cos²θ is equal to ____.", ["0", "1", "tan θ", "2"], 1]
      ]
    },
    "Agricultural Science": {
      junior: [
        ["Farm Tools", "Which tool is commonly used for loosening soil?", ["Cutlass", "Hoe", "Basket", "Watering can"], 1],
        ["Crop Production", "The process of transferring pollen to a flower's stigma is ____.", ["fertilisation", "pollination", "germination", "harvesting"], 1]
      ],
      senior: [
        ["Soil Science", "The soil horizon richest in humus is generally the ____.", ["A horizon", "B horizon", "C horizon", "bedrock"], 0],
        ["Animal Production", "The practice of keeping bees for useful products is called ____.", ["apiculture", "sericulture", "horticulture", "aquaculture"], 0],
        ["Agricultural Economics", "The cost that does not change with output in the short run is ____ cost.", ["variable", "fixed", "marginal", "opportunity"], 1]
      ]
    },
    "Economics": {
      junior: [
        ["Production", "The reward for labour is ____.", ["rent", "wage", "interest", "profit"], 1],
        ["Demand and Supply", "The desire for a good backed by ability to pay is called ____.", ["supply", "demand", "utility", "scarcity"], 1]
      ],
      senior: [
        ["Demand and Supply", "Other things being equal, a rise in price usually causes quantity demanded to ____.", ["rise", "fall", "remain infinite", "double"], 1],
        ["Inflation", "A persistent general increase in the price level is called ____.", ["deflation", "inflation", "recession", "devaluation"], 1],
        ["National Income", "GDP measures the value of final goods and services produced ____.", ["by citizens abroad only", "within a country", "by government only", "by firms only"], 1],
        ["Market Structures", "A market with a single seller is known as ____.", ["perfect competition", "monopoly", "oligopoly", "monopsony"], 1]
      ]
    },
    "Government": {
      junior: [
        ["Democracy", "A system of government in which people choose their leaders is ____.", ["monarchy", "democracy", "military rule", "oligarchy"], 1],
        ["Citizenship", "A person who legally belongs to a country is a ____.", ["tourist", "citizen", "visitor", "refugee"], 1]
      ],
      senior: [
        ["Arms of Government", "The primary function of the judiciary is to ____.", ["make laws", "interpret laws", "conduct elections", "collect taxes"], 1],
        ["Constitution", "A constitution is best described as the ____.", ["campaign document", "fundamental law of a state", "party manifesto", "court judgement"], 1],
        ["Political Parties", "A major function of political parties in a democracy is to ____.", ["abolish elections", "contest elections", "control the courts", "replace the constitution"], 1]
      ]
    },
    "Commerce": {
      junior: [
        ["Trade", "Buying and selling of goods is known as ____.", ["production", "trade", "consumption", "advertising"], 1],
        ["Transportation", "Which means of transport is most suitable for bulky goods over oceans?", ["Air", "Sea", "Road", "Pipeline"], 1]
      ],
      senior: [
        ["Banking", "A commercial bank's main role includes accepting deposits and ____.", ["printing currency", "granting loans", "making laws", "conducting census"], 1],
        ["Insurance", "The amount paid by an insured person to an insurer is called ____.", ["premium", "dividend", "commission", "tariff"], 0],
        ["Business Organisations", "A business owned by one person is a ____.", ["public corporation", "sole proprietorship", "co-operative", "partnership"], 1]
      ]
    },
    "Financial Accounting": {
      junior: [
        ["Bookkeeping", "The book in which transactions are first recorded is the ____.", ["ledger", "journal", "balance sheet", "cash budget"], 1]
      ],
      senior: [
        ["Accounting Principles", "The accounting equation is ____.", ["Assets = Capital - Liabilities", "Assets = Capital + Liabilities", "Capital = Assets + Liabilities", "Assets = Expenses + Income"], 1],
        ["Trial Balance", "A trial balance is prepared mainly to test the ____.", ["profitability", "arithmetical accuracy of ledger balances", "market value", "cash flow"], 1],
        ["Depreciation", "Depreciation is the systematic allocation of an asset's ____.", ["market price", "depreciable amount", "selling price", "purchase discount"], 1]
      ]
    },
    "Geography": {
      junior: [
        ["Weather and Climate", "The instrument used to measure rainfall is a ____.", ["barometer", "rain gauge", "thermometer", "wind vane"], 1],
        ["Rocks", "Molten rock beneath the Earth's surface is called ____.", ["lava", "magma", "soil", "moraine"], 1]
      ],
      senior: [
        ["Weather and Climate", "Lines joining places of equal atmospheric pressure are called ____.", ["isotherms", "isobars", "contours", "isohyets"], 1],
        ["Map Reading", "A map scale of 1:50,000 means 1 cm on the map represents ____ on the ground.", ["50 m", "500 m", "5 km", "50 km"], 1],
        ["Erosion", "The wearing away and removal of soil by running water is ____ erosion.", ["sheet", "rill", "gully", "alluvial"], 2]
      ]
    },
    "Civic Education": {
      junior: [
        ["Values", "Showing respect for rules and lawful authority is an example of ____.", ["discipline", "corruption", "violence", "nepotism"], 0],
        ["National Identity", "The Nigerian national flag has ____ main colours.", ["one", "two", "three", "four"], 1]
      ],
      senior: [
        ["Rule of Law", "The rule of law means that ____.", ["leaders are above the law", "everyone is subject to the law", "only citizens obey laws", "courts make all policies"], 1],
        ["Human Rights", "Rights that belong to people by virtue of being human are called ____.", ["privileges", "fundamental human rights", "party benefits", "customs"], 1],
        ["Democracy", "The principle of separation of powers helps to prevent ____.", ["accountability", "abuse of power", "citizen participation", "elections"], 1]
      ]
    },
    "Computer Studies": {
      junior: [
        ["Computer Hardware", "Which of these is an output device?", ["Keyboard", "Mouse", "Monitor", "Scanner"], 2],
        ["Software", "A set of instructions that tells a computer what to do is ____.", ["hardware", "software", "firmware only", "electricity"], 1]
      ],
      senior: [
        ["Data Processing", "In computing, RAM is described as volatile because it ____.", ["stores data permanently", "loses its contents when power is off", "cannot be written to", "is an input device"], 1],
        ["Programming", "A loop in programming is used to ____.", ["repeat instructions", "delete the operating system", "increase screen size", "print hardware"], 0],
        ["Internet", "The secure version of HTTP is ____.", ["FTP", "HTTPS", "SMTP", "HTML"], 1]
      ]
    },
    "Literature in English": {
      junior: [
        ["Poetry", "A poem is commonly arranged in ____.", ["paragraphs only", "lines and stanzas", "chapters only", "acts only"], 1],
        ["Drama", "The written text of a play is called a ____.", ["novel", "script", "journal", "memoir"], 1]
      ],
      senior: [
        ["Literary Devices", "A comparison using 'like' or 'as' is a ____.", ["metaphor", "simile", "irony", "paradox"], 1],
        ["Drama", "A speech made by a character alone on stage, revealing thoughts, is a ____.", ["dialogue", "soliloquy", "chorus", "prologue"], 1],
        ["Prose", "The perspective from which a story is narrated is its ____.", ["setting", "point of view", "plot", "conflict"], 1]
      ]
    },
    "Christian Religious Studies": {
      junior: [
        ["Creation", "According to Genesis, the first man was ____.", ["Noah", "Adam", "Abraham", "Moses"], 1],
        ["Moses", "Moses led the Israelites out of ____.", ["Babylon", "Egypt", "Rome", "Canaan"], 1]
      ],
      senior: [
        ["Jesus Christ", "The parable of the Good Samaritan teaches the importance of ____.", ["revenge", "love for one's neighbour", "wealth", "political power"], 1],
        ["The Apostles", "The event traditionally associated with the coming of the Holy Spirit upon the disciples is ____.", ["Passover", "Pentecost", "Ascension", "Epiphany"], 1]
      ]
    },
    "Islamic Religious Studies": {
      junior: [
        ["Salah", "The obligatory daily prayers in Islam are performed ____ times.", ["three", "four", "five", "six"], 2],
        ["Fasting", "The obligatory fasting month in Islam is ____.", ["Shawwal", "Ramadan", "Muharram", "Rajab"], 1]
      ],
      senior: [
        ["Zakat", "Zakat is primarily an act of ____.", ["charity and purification of wealth", "pilgrimage", "fasting", "travel"], 0],
        ["Qur'an", "The first revelation is traditionally associated with which cave?", ["Thawr", "Hira", "Uhud", "Safaa"], 1]
      ]
    },
    "History": {
      junior: [
        ["Nigerian History", "Nigeria gained independence in ____.", ["1957", "1960", "1963", "1970"], 1],
        ["World History", "The ancient pyramids are strongly associated with ____.", ["Egypt", "China", "Greece", "Brazil"], 0]
      ],
      senior: [
        ["Independence", "Nigeria became a republic in ____.", ["1960", "1963", "1966", "1979"], 1],
        ["Colonialism", "The Berlin Conference of 1884–1885 was mainly concerned with ____.", ["the unification of Europe", "the partition of Africa", "the end of World War I", "the creation of the UN"], 1]
      ]
    },
    "Business Studies": {
      junior: [
        ["Office Practice", "A person who receives and directs visitors in an office is a ____.", ["messenger", "receptionist", "auditor", "driver"], 1],
        ["Business Documents", "A document requesting payment for goods supplied is an ____.", ["invoice", "receipt", "cheque", "catalogue"], 0]
      ],
      senior: [
        ["Entrepreneurship", "The process of identifying and starting a business opportunity is ____.", ["entrepreneurship", "consumption", "auditing", "bartering"], 0],
        ["Bookkeeping", "A document acknowledging money received is a ____.", ["invoice", "receipt", "order form", "statement"], 1]
      ]
    },
    "Home Economics": {
      junior: [
        ["Nutrition", "Which nutrient is mainly needed for growth and repair of body tissues?", ["Protein", "Carbohydrate", "Water", "Fibre"], 0],
        ["Clothing", "The tool used to take body measurements is a ____.", ["ruler", "tape measure", "compass", "thermometer"], 1]
      ],
      senior: [
        ["Nutrition", "A balanced diet contains ____.", ["only proteins", "all essential nutrients in suitable proportions", "only vitamins", "only carbohydrates"], 1],
        ["Consumer Education", "A household budget is used mainly to ____.", ["increase prices", "plan income and expenditure", "avoid saving", "borrow money"], 1]
      ]
    },
    "French": {
      junior: [
        ["Greetings", "The French word 'Bonjour' means ____.", ["Good night", "Good morning/Hello", "Goodbye", "Thank you"], 1],
        ["Numbers", "The French word for 'three' is ____.", ["deux", "trois", "quatre", "cinq"], 1]
      ],
      senior: [
        ["Grammar", "Choose the correct form: Nous ____ étudiants.", ["suis", "êtes", "sommes", "sont"], 2],
        ["Vocabulary", "The French word 'bibliothèque' means ____.", ["bookshop", "library", "classroom", "office"], 1]
      ]
    },
    "Physical and Health Education": {
      junior: [
        ["Fitness", "Which activity helps improve cardiovascular endurance?", ["Long-distance running", "Sleeping", "Reading", "Drawing"], 0],
        ["Sports", "How many players from one team are on the court in standard basketball?", ["Five", "Six", "Seven", "Eleven"], 0]
      ],
      senior: [
        ["Fitness", "The ability of a joint to move through its full range is ____.", ["strength", "flexibility", "speed", "power"], 1],
        ["First Aid", "The immediate assistance given to an injured person before professional treatment is ____.", ["diagnosis", "first aid", "surgery", "rehabilitation"], 1]
      ]
    }
  };


  // MICAN_EXTRA_2026
  const MICAN_EXTRA_2026 = {
    "Physics": {
      junior: [
        ["Motion", "Which instrument measures the distance travelled by a vehicle?", ["Speedometer", "Odometer", "Thermometer", "Barometer"], 1],
        ["Force", "The SI unit of force is the:", ["Joule", "Watt", "Newton", "Pascal"], 2],
        ["Energy", "Which energy is stored in a stretched spring?", ["Chemical", "Elastic potential", "Sound", "Nuclear"], 1],
        ["Waves", "The number of complete waves passing a point per second is called:", ["Amplitude", "Frequency", "Wavelength", "Speed"], 1],
        ["Electricity", "Which instrument measures electric current?", ["Voltmeter", "Ammeter", "Thermometer", "Hydrometer"], 1]
      ],
      senior: [
        ["Motion", "A body changes velocity from 10 m/s to 30 m/s in 5 s. Its acceleration is:", ["2 m/s²", "4 m/s²", "5 m/s²", "8 m/s²"], 1],
        ["Force", "A force of 20 N acts on a mass of 4 kg. The acceleration is:", ["4 m/s²", "5 m/s²", "16 m/s²", "80 m/s²"], 1],
        ["Energy", "A 2 kg object moves at 5 m/s. Its kinetic energy is:", ["10 J", "20 J", "25 J", "50 J"], 2],
        ["Waves", "A wave has frequency 50 Hz and wavelength 4 m. Its speed is:", ["12.5 m/s", "46 m/s", "54 m/s", "200 m/s"], 3],
        ["Electricity", "A 12 V battery is connected across a 4 ohm resistor. The current is:", ["0.3 A", "3 A", "8 A", "48 A"], 1],
        ["Light", "The bending of light as it passes from one medium into another is:", ["Reflection", "Diffraction", "Refraction", "Dispersion"], 2]
      ]
    },
    "Chemistry": {
      junior: [
        ["Atomic Structure", "The centre of an atom is called the:", ["Shell", "Nucleus", "Orbit", "Molecule"], 1],
        ["Periodic Table", "Elements in the same group of the periodic table generally have the same number of:", ["Neutrons", "Electron shells", "Valence electrons", "Protons"], 2],
        ["Acids and Bases", "A substance with pH 2 is:", ["Strongly acidic", "Neutral", "Weakly alkaline", "Strongly alkaline"], 0],
        ["Chemical Reactions", "The chemical symbol for oxygen is:", ["Ox", "O", "Oy", "Og"], 1],
        ["Chemical Bonding", "A bond formed by sharing electrons is called:", ["Ionic", "Metallic", "Covalent", "Hydrogen"], 2]
      ],
      senior: [
        ["Mole Concept", "How many moles are present in 18 g of water? (H₂O = 18 g/mol)", ["0.5", "1", "2", "18"], 1],
        ["Atomic Structure", "The atomic number of an element is equal to the number of:", ["Neutrons", "Protons", "Nucleons", "Shells"], 1],
        ["Acids and Bases", "What volume of 0.1 mol/dm³ NaOH contains 0.01 mol of NaOH?", ["10 cm³", "50 cm³", "100 cm³", "200 cm³"], 2],
        ["Chemical Reactions", "In a redox reaction, oxidation involves:", ["Gain of electrons", "Loss of electrons", "Gain of neutrons", "Loss of protons"], 1],
        ["Organic Chemistry", "The functional group of alcohols is:", ["–COOH", "–CHO", "–OH", "–CO–"], 2],
        ["Chemical Bonding", "The bond in sodium chloride is mainly:", ["Covalent", "Ionic", "Metallic", "Hydrogen"], 1]
      ]
    },
    "Government": {
      junior: [
        ["Constitution", "A constitution is best described as:", ["A school timetable", "The fundamental law of a state", "A political campaign", "A court judgment"], 1],
        ["Democracy", "In a democracy, political power ultimately belongs to the:", ["Military", "People", "Judges", "Civil servants"], 1],
        ["Arms of Government", "The arm responsible for interpreting laws is the:", ["Executive", "Legislature", "Judiciary", "Civil service"], 2],
        ["Citizenship", "A person who legally belongs to a country is a:", ["Tourist", "Citizen", "Visitor", "Refugee"], 1],
        ["Political Parties", "The main purpose of a political party is to:", ["Organise elections only", "Gain political power through elections", "Control all courts", "Replace the constitution"], 1]
      ],
      senior: [
        ["Constitution", "The principle that government powers should be divided among separate institutions is:", ["Popular sovereignty", "Separation of powers", "Political apathy", "Delegated legislation"], 1],
        ["Democracy", "The rule of law means that:", ["Only leaders obey the law", "Everyone is subject to the law", "Judges make all policies", "The military controls the courts"], 1],
        ["Arms of Government", "A legislature with two chambers is described as:", ["Unicameral", "Bicameral", "Federal", "Unitary"], 1],
        ["Public Administration", "The permanent officials who assist in implementing government policies are the:", ["Electorate", "Civil servants", "Party agents", "Legislators"], 1],
        ["Citizenship", "The legal process by which a foreigner becomes a citizen is called:", ["Extradition", "Naturalisation", "Devolution", "Referendum"], 1],
        ["Political Parties", "A system in which several political parties compete for power is:", ["One-party system", "Multi-party system", "Military rule", "Absolute monarchy"], 1]
      ]
    },
    "Christian Religious Studies": {
      junior: [
        ["Creation", "According to Genesis, what did God create on the first day?", ["Animals", "Light", "Human beings", "The sun and moon"], 1],
        ["Moses", "Who led the Israelites out of Egypt?", ["Aaron", "Joshua", "Moses", "David"], 2],
        ["Jesus Christ", "In which town was Jesus born?", ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], 1],
        ["The Apostles", "How many apostles did Jesus choose?", ["Ten", "Twelve", "Fourteen", "Seventy"], 1],
        ["Christian Living", "Which quality is encouraged by the command to love your neighbour?", ["Selfishness", "Kindness", "Pride", "Dishonesty"], 1]
      ],
      senior: [
        ["Creation", "In Genesis, humanity is described as being created in the image of:", ["Angels", "God", "Nature", "Kings"], 1],
        ["Moses", "What was the central purpose of the Passover in the Exodus account?", ["To celebrate harvest", "To remember deliverance from Egypt", "To appoint judges", "To build the temple"], 1],
        ["Jesus Christ", "In the parable of the Good Samaritan, the central lesson concerns:", ["Wealth", "Love for one's neighbour", "Political authority", "Fasting"], 1],
        ["The Apostles", "Who was chosen to replace Judas Iscariot among the apostles?", ["Barnabas", "Matthias", "Stephen", "Silas"], 1],
        ["Christian Living", "According to the teaching of Jesus, forgiveness should be:", ["Limited to once", "Practised generously", "Given only to friends", "Avoided"], 1],
        ["Jesus Christ", "The Beatitudes are found in the Gospel account of the:", ["Sermon on the Mount", "Last Supper", "Triumphal Entry", "Road to Emmaus"], 0]
      ]
    }
  };

  for (const subject of Object.keys(MICAN_EXTRA_2026)) {
    if (BANK[subject]) {
      BANK[subject].junior.push(...MICAN_EXTRA_2026[subject].junior);
      BANK[subject].senior.push(...MICAN_EXTRA_2026[subject].senior);
    }
  }


  // MICAN_EXTRA_2026B
  const MICAN_EXTRA_2026B = {
    "Physics": {
      junior: [
        ["Motion", "Which quantity is calculated by dividing distance by time?", ["Force", "Speed", "Pressure", "Work"], 1],
        ["Force", "Which force opposes motion between two surfaces in contact?", ["Gravity", "Friction", "Magnetism", "Upthrust"], 1],
        ["Energy", "The energy possessed by a moving object is called:", ["Potential energy", "Kinetic energy", "Chemical energy", "Heat energy"], 1],
        ["Waves", "Sound cannot travel through:", ["Air", "Water", "Steel", "A vacuum"], 3],
        ["Heat", "The transfer of heat through a solid mainly occurs by:", ["Conduction", "Convection", "Radiation", "Reflection"], 0],
        ["Electricity", "A material that allows electric current to pass easily is a:", ["Conductor", "Insulator", "Resistor", "Switch"], 0]
      ],
      senior: [
        ["Motion", "A car travels 150 m in 10 s. Its average speed is:", ["10 m/s", "15 m/s", "20 m/s", "25 m/s"], 1],
        ["Force", "The momentum of a 5 kg object moving at 4 m/s is:", ["9 kg m/s", "20 kg m/s", "25 kg m/s", "40 kg m/s"], 1],
        ["Energy", "A machine does 600 J of work in 20 s. Its power is:", ["20 W", "30 W", "40 W", "60 W"], 1],
        ["Waves", "A wave travels at 300 m/s with frequency 150 Hz. Its wavelength is:", ["0.5 m", "2 m", "150 m", "450 m"], 1],
        ["Electricity", "Two resistors of 2 ohms and 3 ohms are connected in series. Total resistance is:", ["1 ohm", "1.5 ohms", "5 ohms", "6 ohms"], 2],
        ["Heat", "The quantity of heat required to raise the temperature of 2 kg of a substance by 5°C, if its specific heat capacity is 400 J/kg°C, is:", ["400 J", "1,000 J", "4,000 J", "8,000 J"], 2]
      ]
    },
    "Chemistry": {
      junior: [
        ["Atomic Structure", "Which particle has a negative electrical charge?", ["Proton", "Neutron", "Electron", "Nucleus"], 2],
        ["Periodic Table", "The horizontal rows in the periodic table are called:", ["Groups", "Periods", "Families", "Blocks"], 1],
        ["Acids and Bases", "Blue litmus paper turns red in:", ["An acid", "A base", "Pure water", "Salt solution"], 0],
        ["Chemical Reactions", "The process by which a solid changes directly into gas is:", ["Freezing", "Sublimation", "Condensation", "Melting"], 1],
        ["Chemical Bonding", "Which type of bond involves transfer of electrons?", ["Covalent", "Ionic", "Metallic", "Hydrogen"], 1],
        ["Organic Chemistry", "The main elements found in most organic compounds are:", ["Carbon and hydrogen", "Sodium and chlorine", "Iron and copper", "Calcium and oxygen"], 0]
      ],
      senior: [
        ["Mole Concept", "How many moles are in 44 g of carbon dioxide? (Molar mass = 44 g/mol)", ["0.5", "1", "2", "44"], 1],
        ["Atomic Structure", "Isotopes of an element have the same number of:", ["Neutrons", "Protons", "Nucleons", "Neutron shells"], 1],
        ["Acids and Bases", "A solution with pH 7 at 25°C is:", ["Acidic", "Alkaline", "Neutral", "Concentrated"], 2],
        ["Chemical Reactions", "A catalyst increases reaction rate by:", ["Increasing product mass", "Lowering activation energy", "Increasing atomic number", "Changing the products"], 1],
        ["Organic Chemistry", "The general formula of alkanes is:", ["CnH2n", "CnH2n+2", "CnH2n-2", "CnHn"], 1],
        ["Chemical Bonding", "The shape of a methane molecule is:", ["Linear", "Trigonal planar", "Tetrahedral", "Bent"], 2]
      ]
    },
    "Government": {
      junior: [
        ["Democracy", "An election conducted to choose representatives is an example of:", ["Direct taxation", "Political participation", "Judicial review", "Military command"], 1],
        ["Arms of Government", "The body that makes laws in a democratic state is the:", ["Legislature", "Judiciary", "Police", "Civil service"], 0],
        ["Citizenship", "Which of these is a civic responsibility?", ["Breaking laws", "Obeying lawful rules", "Avoiding elections", "Destroying public property"], 1],
        ["Political Parties", "A political party usually presents candidates for:", ["Public elections", "Court trials", "Police training", "Religious ceremonies"], 0],
        ["Constitution", "A written constitution is one that is:", ["Recorded in a formal document", "Never amended", "Known only by judges", "Based entirely on customs"], 0],
        ["Public Administration", "The implementation of government policies is mainly an activity of:", ["Public administration", "Private entertainment", "Political advertising", "Traditional worship"], 0]
      ],
      senior: [
        ["Constitution", "A constitution that is difficult to amend is described as:", ["Flexible", "Rigid", "Unwritten", "Temporary"], 1],
        ["Democracy", "The right of citizens to vote in elections is known as:", ["Suffrage", "Veto", "Tenure", "Immunity"], 0],
        ["Arms of Government", "The power of a court to declare an action unconstitutional is called:", ["Judicial review", "Delegated legislation", "Executive privilege", "Collective responsibility"], 0],
        ["Political Parties", "A manifesto is a document that contains a party's:", ["Policies and programmes", "Court judgments", "Military orders", "Population records"], 0],
        ["Citizenship", "The right to be treated equally under the law is an example of:", ["Civil right", "Tax exemption", "Diplomatic immunity", "Political appointment"], 0],
        ["Public Administration", "The principle that public officials should answer for their actions is:", ["Accountability", "Nepotism", "Censorship", "Secrecy"], 0]
      ]
    },
    "Christian Religious Studies": {
      junior: [
        ["Creation", "According to Genesis, Adam was formed from:", ["Water", "Dust of the ground", "Fire", "Wood"], 1],
        ["Moses", "What did Moses receive on Mount Sinai?", ["The Ten Commandments", "A crown", "A sword", "A royal robe"], 0],
        ["Jesus Christ", "Who baptised Jesus?", ["Peter", "John the Baptist", "Paul", "James"], 1],
        ["The Apostles", "Which apostle denied knowing Jesus three times?", ["John", "Peter", "Andrew", "Thomas"], 1],
        ["Christian Living", "The Christian teaching to speak truthfully encourages:", ["Honesty", "Greed", "Pride", "Revenge"], 0],
        ["Jesus Christ", "Jesus used parables mainly to:", ["Teach spiritual lessons", "Write Roman laws", "Collect taxes", "Train soldiers"], 0]
      ],
      senior: [
        ["Creation", "The account of creation in Genesis teaches that creation is:", ["Accidental", "God's work", "A human invention", "A Roman project"], 1],
        ["Moses", "Why did Moses initially hesitate when God called him?", ["He felt unable to speak well", "He wanted to be king", "He had forgotten Egypt", "He disliked his brother"], 0],
        ["Jesus Christ", "In the temptation narrative, Jesus responded to temptation by:", ["Using Scripture", "Calling an army", "Seeking wealth", "Leaving the country"], 0],
        ["The Apostles", "At Pentecost, the disciples received:", ["The Holy Spirit", "A new constitution", "Roman citizenship", "A royal title"], 0],
        ["Christian Living", "The parable of the talents teaches the importance of:", ["Faithful use of entrusted gifts", "Hiding every ability", "Avoiding responsibility", "Seeking popularity"], 0],
        ["Jesus Christ", "The Last Supper is closely associated with the institution of:", ["The Lord's Supper", "Baptism by John", "The Passover in Egypt", "The Sabbath law"], 0]
      ]
    }
  };

  for (const subject of Object.keys(MICAN_EXTRA_2026B)) {
    if (BANK[subject]) {
      BANK[subject].junior.push(...MICAN_EXTRA_2026B[subject].junior);
      BANK[subject].senior.push(...MICAN_EXTRA_2026B[subject].senior);
    }
  }


  // MICAN_CHALLENGE_2026C
  const MICAN_CHALLENGE_2026C = {
    "Physics": {
      junior: [
        ["Motion", "A student walks 60 m in 12 seconds. What is the average speed?", ["3 m/s", "5 m/s", "6 m/s", "12 m/s"], 1],
        ["Force", "A force of 15 N acts on a body of mass 3 kg. Find its acceleration.", ["3 m/s²", "5 m/s²", "12 m/s²", "45 m/s²"], 1],
        ["Energy", "A 4 kg object is raised through a height of 5 m. Taking g = 10 m/s², its gain in potential energy is:", ["20 J", "50 J", "200 J", "400 J"], 2],
        ["Waves", "A sound wave has a frequency of 250 Hz and wavelength of 1.2 m. Its speed is:", ["208.3 m/s", "250 m/s", "300 m/s", "500 m/s"], 2],
        ["Electricity", "A current of 2 A flows for 30 seconds. How much charge passes a point?", ["15 C", "32 C", "60 C", "90 C"], 2],
        ["Heat", "Heat transfer through a vacuum occurs mainly by:", ["Conduction", "Convection", "Radiation", "Evaporation"], 2],
        ["Light", "An image formed by a plane mirror is always:", ["Real and inverted", "Virtual and upright", "Real and enlarged", "Virtual and inverted"], 1],
        ["Magnetism", "Which material is most suitable for making a temporary electromagnet core?", ["Soft iron", "Copper", "Glass", "Aluminium"], 0],
        ["Force", "The turning effect of a force about a pivot is called:", ["Pressure", "Moment", "Momentum", "Impulse"], 1],
        ["Energy", "A machine has an input energy of 500 J and useful output energy of 350 J. Its efficiency is:", ["35%", "50%", "70%", "85%"], 2]
      ],
      senior: [
        ["Motion", "A body starts from rest and accelerates uniformly at 3 m/s² for 8 s. Its final velocity is:", ["11 m/s", "18 m/s", "24 m/s", "32 m/s"], 2],
        ["Motion", "A car moving at 20 m/s is brought to rest in 5 s. Its acceleration is:", ["−4 m/s²", "−2 m/s²", "4 m/s²", "5 m/s²"], 0],
        ["Force", "A 0.2 kg ball changes velocity from 10 m/s to −5 m/s. The magnitude of its change in momentum is:", ["1 kg m/s", "2 kg m/s", "3 kg m/s", "5 kg m/s"], 2],
        ["Energy", "A 60 kg person climbs a vertical height of 4 m in 3 s. Taking g = 10 m/s², the power developed is approximately:", ["200 W", "400 W", "800 W", "1,200 W"], 1],
        ["Waves", "A source produces 500 waves in 2 seconds. If the wavelength is 0.8 m, the wave speed is:", ["100 m/s", "200 m/s", "250 m/s", "400 m/s"], 1],
        ["Electricity", "A 6 ohm resistor and a 3 ohm resistor are connected in parallel. Their effective resistance is:", ["2 ohms", "3 ohms", "4.5 ohms", "9 ohms"], 0],
        ["Electricity", "A 12 V battery supplies a current of 3 A for 2 minutes. The electrical energy supplied is:", ["72 J", "360 J", "720 J", "4,320 J"], 3],
        ["Light", "An object is placed 30 cm from a converging lens of focal length 15 cm. The image distance is:", ["10 cm", "15 cm", "30 cm", "45 cm"], 2],
        ["Heat", "How much heat is needed to raise 0.5 kg of water by 10°C? (Specific heat capacity = 4200 J/kg°C)", ["2,100 J", "4,200 J", "21,000 J", "42,000 J"], 2],
        ["Magnetism", "The direction of the magnetic field around a straight current-carrying wire is determined by the:", ["Right-hand grip rule", "Law of reflection", "Principle of moments", "Archimedes' principle"], 0]
      ]
    },
    "Chemistry": {
      junior: [
        ["Atomic Structure", "An atom has 11 protons and 12 neutrons. Its mass number is:", ["11", "12", "23", "24"], 2],
        ["Periodic Table", "Which of these elements is a noble gas?", ["Sodium", "Chlorine", "Argon", "Calcium"], 2],
        ["Acids and Bases", "What is the product when an acid reacts with a base?", ["Salt and water", "Hydrogen only", "Oxygen and water", "Carbon and salt"], 0],
        ["Chemical Reactions", "Which change is evidence that a chemical reaction may have occurred?", ["A change in shape only", "Formation of a new gas", "Cutting paper", "Melting ice"], 1],
        ["Chemical Bonding", "An atom that loses electrons becomes a:", ["Negative ion", "Positive ion", "Neutron", "Molecule"], 1],
        ["Organic Chemistry", "Which of these is a hydrocarbon?", ["CH₄", "H₂O", "NaCl", "NH₃"], 0],
        ["Mole Concept", "What is the relative molecular mass of CO₂? (C = 12, O = 16)", ["28", "32", "44", "48"], 2],
        ["Periodic Table", "Elements in Group 1 are commonly known as:", ["Halogens", "Noble gases", "Alkali metals", "Transition metals"], 2],
        ["Acids and Bases", "Which of these is commonly used to test for an acid?", ["Red litmus only", "Blue litmus paper", "Sodium metal", "Copper wire"], 1],
        ["Chemical Reactions", "A reaction in which heat is released to the surroundings is:", ["Endothermic", "Exothermic", "Reversible only", "Neutral"], 1]
      ],
      senior: [
        ["Mole Concept", "What is the number of moles in 9 g of water? (H₂O = 18 g/mol)", ["0.25 mol", "0.5 mol", "1 mol", "2 mol"], 1],
        ["Mole Concept", "At room conditions, one mole of an ideal gas occupies approximately:", ["2.4 dm³", "12 dm³", "24 dm³", "240 dm³"], 2],
        ["Chemical Reactions", "In the equation 2H₂ + O₂ → 2H₂O, how many moles of water form from 3 moles of oxygen if hydrogen is in excess?", ["2", "3", "4", "6"], 3],
        ["Atomic Structure", "An element has electronic configuration 2,8,7. Its group in the modern periodic table is:", ["1", "7", "17", "18"], 2],
        ["Acids and Bases", "What is the pH of a solution with hydrogen ion concentration of 1 × 10⁻³ mol/dm³?", ["2", "3", "7", "11"], 1],
        ["Organic Chemistry", "Which compound is an unsaturated hydrocarbon?", ["Ethane", "Propane", "Ethene", "Methane"], 2],
        ["Chemical Bonding", "Which molecule has a linear shape?", ["H₂O", "NH₃", "CO₂", "CH₄"], 2],
        ["Periodic Table", "Across a period from left to right, atomic radius generally:", ["Increases", "Decreases", "Remains constant", "Doubles"], 1],
        ["Chemical Reactions", "For a reaction at equilibrium, increasing pressure favours the side with:", ["More gas molecules", "Fewer gas molecules", "More solid particles", "More liquid molecules"], 1],
        ["Organic Chemistry", "The product formed when ethanol is oxidised completely under suitable conditions is:", ["Ethene", "Ethanoic acid", "Methane", "Ethane"], 1]
      ]
    },
    "Government": {
      junior: [
        ["Constitution", "The main purpose of a constitution is to:", ["Provide rules for governing a state", "Select football teams", "Control private families", "Replace all courts"], 0],
        ["Democracy", "The process by which citizens choose leaders through voting is:", ["Election", "Census", "Appointment", "Impeachment"], 0],
        ["Arms of Government", "Which arm of government normally approves national budgets?", ["Legislature", "Judiciary", "Police", "Electoral commission"], 0],
        ["Citizenship", "Which action demonstrates responsible citizenship?", ["Destroying public facilities", "Participating peacefully in civic activities", "Ignoring lawful duties", "Bribing officials"], 1],
        ["Political Parties", "A group formed to contest elections and influence government is a:", ["Political party", "Pressure group only", "Court", "Traditional council"], 0],
        ["Public Administration", "The main responsibility of public servants is to:", ["Implement government policies", "Campaign for every party", "Make court judgments", "Conduct private business"], 0],
        ["Democracy", "The freedom to express opinions peacefully is known as:", ["Freedom of expression", "Judicial immunity", "Military command", "Collective punishment"], 0],
        ["Constitution", "A federal system of government divides powers between:", ["National and regional governments", "Only the courts", "Only traditional rulers", "Political parties alone"], 0],
        ["Citizenship", "Which document commonly provides evidence of a person's nationality?", ["National passport", "Shopping receipt", "School timetable", "Bus ticket"], 0],
        ["Arms of Government", "The executive arm is mainly responsible for:", ["Implementing laws and policies", "Interpreting laws", "Making all court rulings", "Conducting the census alone"], 0]
      ],
      senior: [
        ["Constitution", "The principle of constitutional supremacy means that:", ["The constitution is the highest law", "The president is above the law", "Courts cannot interpret laws", "Political parties control the constitution"], 0],
        ["Democracy", "A referendum allows citizens to:", ["Vote directly on a specific public issue", "Appoint all judges", "Replace the civil service", "Cancel every election"], 0],
        ["Arms of Government", "The doctrine of checks and balances is intended to:", ["Prevent abuse of governmental power", "Give one arm unlimited power", "Remove judicial independence", "End legislative scrutiny"], 0],
        ["Political Parties", "A party's ideology refers mainly to its:", ["Guiding political beliefs and principles", "List of registered voters", "Election date", "Court structure"], 0],
        ["Citizenship", "Dual citizenship means that a person:", ["Holds citizenship of two countries", "Has no nationality", "Votes twice in one election", "Works for two governments"], 0],
        ["Public Administration", "The merit principle in recruitment requires selection based mainly on:", ["Qualification and ability", "Family connections", "Political loyalty", "Personal wealth"], 0],
        ["Democracy", "An independent electoral commission is important because it helps to:", ["Promote credible elections", "Choose the ruling party", "Write court judgments", "Control the national army"], 0],
        ["Constitution", "A constitution that can be amended through the ordinary legislative process is generally described as:", ["Flexible", "Rigid", "Unwritten only", "Supreme by convention"], 0],
        ["Public Administration", "The process of transferring some decision-making authority to lower levels of an organisation is:", ["Delegation", "Centralisation", "Privatisation", "Judicial review"], 0],
        ["Political Parties", "A coalition government is most likely formed when:", ["Several parties cooperate to form a government", "One party bans all others", "The judiciary takes over the executive", "Elections are permanently suspended"], 0]
      ]
    },
    "Christian Religious Studies": {
      junior: [
        ["Creation", "Which command did God give Adam and Eve concerning the tree of the knowledge of good and evil?", ["They must not eat from it", "They must worship it", "They must cut it down", "They must give it to Noah"], 0],
        ["Moses", "Who was the brother of Moses and his spokesman before Pharaoh?", ["Aaron", "Joshua", "Caleb", "Samuel"], 0],
        ["Jesus Christ", "Which miracle involved Jesus feeding five thousand people?", ["Turning water into wine", "Multiplication of loaves and fish", "Walking on water", "Healing the blind man"], 1],
        ["The Apostles", "Who was a tax collector before becoming one of Jesus' disciples?", ["Matthew", "Peter", "John", "Andrew"], 0],
        ["Christian Living", "The Christian teaching of loving enemies encourages:", ["Forgiveness and goodwill", "Revenge", "Hatred", "Dishonesty"], 0],
        ["Jesus Christ", "In the parable of the sower, the seed represents the:", ["Word of God", "Roman army", "Temple tax", "Kingdom's soldiers"], 0],
        ["Moses", "The Israelites crossed the Red Sea during their:", ["Exodus from Egypt", "Return from Babylon", "Journey to Bethlehem", "Building of the temple"], 0],
        ["The Apostles", "Which apostle is traditionally associated with the phrase 'Doubting Thomas'?", ["Thomas", "James", "Philip", "Matthew"], 0],
        ["Creation", "According to Genesis, the seventh day was set apart as a day of:", ["Rest", "War", "Harvest", "Travel"], 0],
        ["Christian Living", "The parable of the Good Samaritan teaches people to:", ["Show compassion beyond social boundaries", "Help only relatives", "Avoid strangers", "Seek public praise"], 0]
      ],
      senior: [
        ["Creation", "In Genesis, the creation of humanity highlights human beings' responsibility to:", ["Care for God's creation", "Destroy the earth", "Worship created objects", "Avoid all work"], 0],
        ["Moses", "The covenant at Sinai established a special relationship between God and:", ["Israel", "Egypt", "Rome", "Philistia"], 0],
        ["Jesus Christ", "In the temptation narrative, Jesus rejected the offer of worldly kingdoms because:", ["He refused to worship Satan", "He wanted to become a Roman soldier", "He had no disciples", "He was unable to travel"], 0],
        ["The Apostles", "In Acts, the appointment of the seven was connected with the need to:", ["Ensure fair distribution of daily assistance", "Choose a new emperor", "Build a Roman palace", "Replace the apostles with soldiers"], 0],
        ["Christian Living", "Paul's teaching on spiritual gifts in 1 Corinthians 12 emphasises that:", ["Different gifts serve one body", "Every believer has the same gift", "Gifts are for personal fame", "Only leaders can serve"], 0],
        ["Jesus Christ", "The parable of the prodigal son chiefly illustrates:", ["Repentance and the father's forgiveness", "The importance of military strength", "The value of wealth", "The power of Roman law"], 0],
        ["The Apostles", "At Pentecost, speaking in different languages enabled the disciples to:", ["Communicate the message to people from different places", "Establish a new empire", "Replace the temple", "End all persecution immediately"], 0],
        ["Moses", "The appointment of elders to assist Moses in judging the people followed the advice of:", ["Jethro", "Pharaoh", "Aaron's sons", "Joshua"], 0],
        ["Christian Living", "According to James, faith without works is:", ["Dead", "Complete", "A political system", "A form of wealth"], 0],
        ["Jesus Christ", "In the account of the washing of the disciples' feet, Jesus demonstrated:", ["Servant leadership", "Political ambition", "Military authority", "Wealth accumulation"], 0]
      ]
    }
  };

  for (const subject of Object.keys(MICAN_CHALLENGE_2026C)) {
    if (BANK[subject]) {
      BANK[subject].junior.push(...MICAN_CHALLENGE_2026C[subject].junior);
      BANK[subject].senior.push(...MICAN_CHALLENGE_2026C[subject].senior);
    }
  }


  // MICAN_HARD_BANK_2026D
  const MICAN_HARD_BANK_2026D = {"Physics":{"junior":[["Mixed","A machine applies a force of 40 N over a distance of 5 m. How much work is done?",["8 J","45 J","200 J","400 J"],2],["Mixed","A body has a mass of 6 kg and a volume of 0.002 m³. Its density is:",["300 kg/m³","3,000 kg/m³","12,000 kg/m³","30,000 kg/m³"],1],["Mixed","A 2 kg object accelerates at 4 m/s². What resultant force acts on it?",["2 N","6 N","8 N","16 N"],2],["Mixed","A 100 W lamp operates for 60 seconds. The energy used is:",["100 J","600 J","6,000 J","60,000 J"],2],["Mixed","Which change would increase the pressure exerted by a solid on a surface?",["Increasing its contact area","Reducing its weight","Reducing its contact area","Removing gravity"],2],["Mixed","A wave has a period of 0.02 seconds. Its frequency is:",["20 Hz","25 Hz","50 Hz","100 Hz"],2],["Mixed","Why does a metal spoon become hot when left in hot tea?",["Convection","Conduction","Radiation only","Evaporation"],1],["Mixed","A transformer has 500 turns in its primary coil and 100 turns in its secondary coil. If the primary voltage is 200 V, the secondary voltage is:",["20 V","40 V","100 V","1,000 V"],1]],"senior":[["Mixed","A projectile is launched horizontally at 20 m/s from a height of 45 m. Taking g = 10 m/s², how far horizontally does it travel before hitting the ground?",["30 m","45 m","60 m","90 m"],2],["Mixed","A 2 kg body moving at 8 m/s collides with a stationary 2 kg body. They stick together. Their common velocity is:",["2 m/s","4 m/s","6 m/s","8 m/s"],1],["Mixed","A 4 μF capacitor is charged to 100 V. The charge stored is:",["4 μC","40 μC","400 μC","4,000 μC"],2],["Mixed","A radioactive sample has a half-life of 5 hours. What fraction remains after 15 hours?",["1/2","1/4","1/8","1/16"],2],["Mixed","A 3 Ω resistor is connected in series with a parallel combination of 6 Ω and 3 Ω. The total resistance is:",["2 Ω","3 Ω","5 Ω","9 Ω"],2],["Mixed","An object is placed 20 cm from a converging lens of focal length 10 cm. The image is formed:",["10 cm away","15 cm away","20 cm away","30 cm away"],2],["Mixed","A wire's length is doubled while its cross-sectional area remains unchanged. Its resistance becomes:",["Half","Twice","Four times","Unchanged"],1],["Mixed","A gas absorbs 500 J of heat and does 200 J of work on its surroundings. Its change in internal energy is:",["200 J","300 J","500 J","700 J"],1]]},"Chemistry":{"junior":[["Mixed","An element has 17 protons and 18 electrons. What is its electrical charge?",["+1","−1","0","+2"],1],["Mixed","Which mixture can be separated most suitably by fractional distillation?",["Sand and iron filings","Ethanol and water","Salt and sand","Sulphur and carbon"],1],["Mixed","Which gas turns limewater milky?",["Oxygen","Hydrogen","Carbon dioxide","Nitrogen"],2],["Mixed","An atom has electronic arrangement 2,8,2. How many electrons does it need to lose to obtain a stable outer shell?",["1","2","6","8"],1],["Mixed","Which method is most suitable for obtaining pure water from seawater?",["Filtration","Decantation","Simple distillation","Magnetic separation"],2],["Mixed","A solution contains 10 g of salt in 90 g of water. What is its percentage by mass?",["10%","11.1%","20%","90%"],0],["Mixed","Which substance is a compound rather than an element?",["Oxygen","Copper","Water","Sulphur"],2],["Mixed","When magnesium burns in oxygen, the white product formed is:",["Magnesium chloride","Magnesium oxide","Magnesium sulphate","Magnesium carbonate"],1]],"senior":[["Mixed","What volume of 0.2 mol/dm³ NaOH is needed to neutralise 25 cm³ of 0.1 mol/dm³ HCl?",["6.25 cm³","12.5 cm³","25 cm³","50 cm³"],1],["Mixed","A compound contains 40% carbon, 6.7% hydrogen and 53.3% oxygen. Its empirical formula is:",["CH₂O","C₂H₄O","CHO₂","CH₄O"],0],["Mixed","For the equilibrium N₂ + 3H₂ ⇌ 2NH₃, increasing pressure favours:",["The reverse reaction","The forward reaction","Neither reaction","Decomposition of nitrogen"],1],["Mixed","Which of these has the highest boiling point?",["CH₄","NH₃","H₂O","H₂S"],2],["Mixed","A gas occupies 200 cm³ at 27°C. At constant pressure, what volume will it occupy at 127°C?",["150 cm³","200 cm³","267 cm³","400 cm³"],2],["Mixed","Which reagent can distinguish an aldehyde from a ketone?",["Tollens' reagent","Sodium chloride","Dilute hydrochloric acid","Ethanol"],0],["Mixed","The oxidation number of sulphur in H₂SO₄ is:",["+2","+4","+6","−2"],2],["Mixed","During electrolysis of concentrated aqueous sodium chloride using inert electrodes, the gas produced at the anode is mainly:",["Hydrogen","Oxygen","Chlorine","Nitrogen"],2]]},"Government":{"junior":[["Mixed","A situation in which no individual is above the law is an example of:",["Rule of law","Absolute monarchy","Dictatorship","Political apathy"],0],["Mixed","The main purpose of a secret ballot is to:",["Increase election costs","Protect voters' choices from intimidation","Prevent citizens from voting","Allow officials to choose winners"],1],["Mixed","Which institution is responsible for interpreting the constitution in Nigeria?",["The judiciary","The police","Political parties","The civil service"],0],["Mixed","When citizens remove a representative before the end of the term through a constitutional procedure, it is called:",["Recall","Impeachment","Census","Referendum"],0],["Mixed","The main purpose of a pressure group is to:",["Contest every election","Influence public policy","Replace the legislature","Appoint judges"],1],["Mixed","A government in which power is shared between central and regional authorities is:",["Federal","Unitary","Absolute","Military"],0],["Mixed","The right of citizens to seek information about public decisions supports:",["Transparency","Secrecy","Censorship","Nepotism"],0],["Mixed","A person who votes based on a candidate's policies rather than gifts is exercising:",["Informed political choice","Political violence","Electoral malpractice","Political apathy"],0]],"senior":[["Mixed","The doctrine of collective responsibility in a parliamentary system means that:",["Ministers publicly support agreed cabinet decisions","Judges control the cabinet","Each minister ignores cabinet decisions","The opposition appoints all ministers"],0],["Mixed","A legislature's power to investigate executive activities is an example of:",["Oversight function","Judicial review","Naturalisation","Diplomatic immunity"],0],["Mixed","The principle of federal character in Nigeria is primarily intended to promote:",["Fair representation of the country's diverse groups","One-party rule","Military control","Abolition of state governments"],0],["Mixed","When a legislature delegates rule-making authority to an executive agency, the resulting rules are known as:",["Delegated legislation","Constitutional conventions","Judicial precedents","Treaties"],0],["Mixed","A bicameral legislature may help prevent hasty law-making because:",["Bills receive consideration in two chambers","Only one chamber can debate","Courts write all bills","Elections are suspended"],0],["Mixed","The concept of sovereignty refers to:",["Supreme authority of a state","The number of political parties","The length of a constitution","The size of the civil service"],0],["Mixed","Which situation best illustrates judicial independence?",["A judge decides a case without improper political pressure","A judge follows instructions from a party leader","A minister determines court verdicts","A legislator selects the outcome of a trial"],0],["Mixed","A vote of no confidence in a parliamentary system is directed against:",["The government or its leadership","The national anthem","The electoral register","The constitution itself"],0]]},"Christian Religious Studies":{"junior":[["Mixed","In the account of Joseph, which action showed his refusal to betray his master's trust?",["He refused the advances of Potiphar's wife","He left Egypt immediately","He sold his brothers","He refused to interpret dreams"],0],["Mixed","Which quality did David demonstrate when he spared Saul's life?",["Mercy","Greed","Jealousy","Dishonesty"],0],["Mixed","In the parable of the talents, the servant who buried his talent was criticised mainly for:",["Failing to use what was entrusted to him","Giving too much away","Travelling abroad","Helping the poor"],0],["Mixed","What was the main reason the Good Samaritan helped the injured traveller?",["Compassion","Political ambition","Fear of punishment","Desire for payment"],0],["Mixed","Which event demonstrated Jesus' authority over nature?",["Calming the storm","Writing a letter","Paying a tax","Visiting a synagogue"],0],["Mixed","The story of Zacchaeus demonstrates that genuine repentance should lead to:",["Changed behaviour and restitution","Greater dishonesty","Public boasting","Avoiding responsibility"],0],["Mixed","Which action by the early Christians showed communal concern?",["Sharing resources with those in need","Refusing all visitors","Keeping food from the poor","Rejecting every new believer"],0],["Mixed","In the parable of the lost sheep, the shepherd's search illustrates:",["God's concern for the lost","The importance of wealth","The power of kings","The value of military strength"],0]],"senior":[["Mixed","In Romans 13, Paul's teaching on governing authorities emphasises that Christians should:",["Respect lawful authority while remaining accountable to God","Obey every human command regardless of morality","Reject all forms of government","Replace courts with private groups"],0],["Mixed","The Jerusalem Council in Acts 15 addressed the question of:",["Whether Gentile converts had to observe the full requirements of Jewish law","Who should become Roman emperor","Where Jesus was born","How to rebuild the temple"],0],["Mixed","In Paul's teaching on justification, righteousness is received through:",["Faith in Christ","Wealth and social status","Strict adherence to human traditions alone","Political office"],0],["Mixed","The conflict between Paul and Peter in Galatians concerned:",["Peter's conduct towards Gentile believers","The building of Noah's ark","The selection of David as king","The feeding of the five thousand"],0],["Mixed","In the parable of the sheep and goats, judgement is associated with:",["Practical acts of compassion towards others","Political influence","Family background","Public reputation alone"],0],["Mixed","The account of Ananias and Sapphira in Acts 5 warns against:",["Deceit and hypocrisy","Generosity","Hospitality","Courage"],0],["Mixed","In 1 Corinthians 13, Paul presents love as:",["Greater than faith and hope","Less important than public speaking","A gift reserved for leaders","A replacement for all service"],0],["Mixed","The conversion of Saul on the road to Damascus led to his:",["Becoming a major missionary for Christ","Becoming a Roman governor","Returning to persecute Christians","Becoming high priest in Jerusalem"],0]]},"Literature":{"junior":[["Mixed","A narrator who knows the thoughts and feelings of all characters uses:",["First-person narration","Omniscient narration","Dramatic dialogue","Stream of consciousness"],1],["Mixed","When an audience knows something a character does not know, the effect is:",["Dramatic irony","Personification","Alliteration","Onomatopoeia"],0],["Mixed","A poem that expresses grief over someone's death is called:",["Ode","Elegy","Ballad","Epic"],1],["Mixed","The repetition of consonant sounds at the beginning of nearby words is:",["Assonance","Alliteration","Enjambment","Metaphor"],1],["Mixed","A character who opposes the main character is the:",["Protagonist","Antagonist","Narrator","Chorus"],1],["Mixed","A comparison using 'like' or 'as' is a:",["Metaphor","Simile","Irony","Hyperbole"],1],["Mixed","The conversation between characters in a play is called:",["Dialogue","Stage direction","Setting","Plot"],0],["Mixed","The turning point of greatest tension in a plot is the:",["Exposition","Climax","Resolution","Prologue"],1]],"senior":[["Mixed","A character whose complexity and development reveal conflicting motives is best described as:",["Flat","Round","Stock","Static only"],1],["Mixed","When the outcome of a situation is opposite to what is expected, the device is:",["Situational irony","Assonance","Euphemism","Apostrophe"],0],["Mixed","A poet's choice of words, including their associations and shades of meaning, is called:",["Diction","Stanza","Rhyme scheme","Scansion"],0],["Mixed","The interruption of a sentence at the end of a poetic line without a pause is:",["Caesura","Enjambment","Refrain","Allusion"],1],["Mixed","A play in which a serious flaw contributes to the downfall of the central character is typically:",["Tragedy","Farce","Pastoral","Comedy of manners"],0],["Mixed","An object that represents a deeper idea beyond its literal meaning functions as:",["Symbolism","Onomatopoeia","Pun","Understatement"],0],["Mixed","A narrator whose account is distorted by limited knowledge or personal bias is:",["Unreliable narrator","Omniscient narrator","Objective chorus","Stage manager"],0],["Mixed","The use of a mild expression in place of one considered harsh or unpleasant is:",["Euphemism","Oxymoron","Paradox","Litotes"],0]]},"Biology":{"junior":[["Mixed","A plant cell placed in a concentrated salt solution loses water and its cell membrane pulls away from the cell wall. This is:",["Osmosis","Plasmolysis","Diffusion","Transpiration"],1],["Mixed","Which blood component is mainly responsible for transporting oxygen?",["Platelets","Red blood cells","White blood cells","Plasma proteins"],1],["Mixed","The structure that controls the movement of substances into and out of a cell is the:",["Cell wall","Cell membrane","Nucleus","Vacuole"],1],["Mixed","Which part of the digestive system absorbs most digested nutrients?",["Stomach","Small intestine","Large intestine","Oesophagus"],1],["Mixed","A food test that produces a blue-black colour indicates the presence of:",["Protein","Fat","Starch","Vitamin C"],2],["Mixed","Which process releases energy from glucose in living cells?",["Respiration","Photosynthesis","Transpiration","Pollination"],0],["Mixed","The main function of xylem tissue is to transport:",["Manufactured food","Water and mineral salts","Hormones only","Oxygen to leaves"],1],["Mixed","Which relationship benefits one organism while harming the other?",["Mutualism","Commensalism","Parasitism","Neutralism"],2]],"senior":[["Mixed","In a monohybrid cross between two heterozygous tall plants (Tt × Tt), what is the probability of a short offspring?",["0%","25%","50%","75%"],1],["Mixed","A DNA molecule contains 20% adenine. What percentage of cytosine does it contain?",["20%","30%","40%","60%"],1],["Mixed","The oxygen released during photosynthesis comes directly from the splitting of:",["Carbon dioxide","Water","Glucose","Chlorophyll"],1],["Mixed","If the producer level in a food chain contains 20,000 kJ, approximately how much energy may reach the secondary consumers using the 10% rule?",["20 kJ","200 kJ","2,000 kJ","10,000 kJ"],1],["Mixed","Which process ensures that chromosome number remains constant across generations in sexually reproducing organisms?",["Mitosis","Meiosis followed by fertilisation","Binary fission","Budding"],1],["Mixed","A person with blood group AB can generally receive red blood cells from:",["AB only","A and B only","A, B, AB and O","O only"],2],["Mixed","In a population at Hardy-Weinberg equilibrium, if the recessive allele frequency q = 0.2, what proportion is expected to be homozygous recessive?",["0.04","0.16","0.20","0.40"],0],["Mixed","Which hormone lowers blood glucose concentration by promoting cellular uptake of glucose?",["Adrenaline","Insulin","Glucagon","Thyroxine"],1]]}};

  const MICAN_HARD_SUBJECT_KEYS = {"Physics": "Physics", "Chemistry": "Chemistry", "Government": "Government", "Christian Religious Studies": "Christian Religious Studies", "Literature": "Literature in English", "Biology": "Biology"};

  for (const subject of Object.keys(MICAN_HARD_SUBJECT_KEYS)) {
    const actual = MICAN_HARD_SUBJECT_KEYS[subject];
    if (BANK[actual]) {
      BANK[actual].junior.push(...MICAN_HARD_BANK_2026D[subject].junior);
      BANK[actual].senior.push(...MICAN_HARD_BANK_2026D[subject].senior);
    }
  }


  // MICAN_ALL_SUBJECTS_2026E
  const MICAN_ALL_SUBJECTS_2026E = {"Mathematics": {"junior": [["Mixed", "Solve 3(2x - 5) = 21.", ["5", "6", "7", "8"], 1], ["Mixed", "A triangle has angles x, 2x and 3x. Find the largest angle.", ["60°", "90°", "100°", "120°"], 3], ["Mixed", "Express 0.00072 in standard form.", ["7.2 × 10⁻⁴", "72 × 10⁻⁴", "7.2 × 10⁴", "0.72 × 10⁻³"], 0], ["Mixed", "A trader buys an item for ₦8,000 and sells it for ₦9,200. Find the percentage profit.", ["10%", "12%", "15%", "20%"], 2]], "senior": [["Mixed", "Solve x² - 7x + 12 = 0.", ["x = 2 or 6", "x = 3 or 4", "x = -3 or -4", "x = 1 or 12"], 1], ["Mixed", "If sin θ = 3/5 and θ is acute, find tan θ.", ["3/4", "4/3", "3/5", "5/4"], 0], ["Mixed", "Differentiate y = 3x³ - 4x² + 7 with respect to x.", ["9x² - 8x", "3x² - 8x", "9x³ - 8x", "9x² - 4x"], 0], ["Mixed", "The first term of an arithmetic progression is 5 and the common difference is 3. Find the 20th term.", ["59", "60", "62", "65"], 2]]}, "English Language": {"junior": [["Mixed", "Choose the correctly punctuated sentence.", ["Where are you going.", "Where are you going?", "Where are you going!", "Where, are you going"], 1], ["Mixed", "Choose the word nearest in meaning to 'reluctant'.", ["Unwilling", "Excited", "Careless", "Confident"], 0], ["Mixed", "Identify the adjective in: 'The brilliant student solved the problem.'", ["Student", "Solved", "Brilliant", "Problem"], 2], ["Mixed", "Choose the correct completion: Neither the teacher nor the students ___ present.", ["was", "were", "is", "has"], 1]], "senior": [["Mixed", "Choose the sentence with correct subject-verb agreement.", ["The list of items are missing.", "The list of items is missing.", "The list of items were missing.", "The list of items have missing."], 1], ["Mixed", "The expression 'the pen is mightier than the sword' is an example of:", ["Metonymy", "Onomatopoeia", "Alliteration", "Oxymoron"], 0], ["Mixed", "Choose the word opposite in meaning to 'obsolete'.", ["Outdated", "Modern", "Ancient", "Useless"], 1], ["Mixed", "Identify the clause in: 'Although it was raining, they continued playing.'", ["Independent clause only", "Subordinate concessive clause", "Noun clause", "Relative clause"], 1]]}, "Physics": {"junior": [["Mixed", "A 5 kg object has a weight of 50 N. What value of gravitational field strength is being used?", ["5 N/kg", "10 N/kg", "25 N/kg", "250 N/kg"], 1], ["Mixed", "A machine lifts a 200 N load using an effort of 50 N. Its mechanical advantage is:", ["2", "3", "4", "5"], 2], ["Mixed", "Which phenomenon explains the formation of a rainbow?", ["Reflection only", "Dispersion of light", "Magnetic induction", "Conduction"], 1], ["Mixed", "A current of 0.5 A flows through a conductor for 20 seconds. Calculate the charge.", ["5 C", "10 C", "20 C", "40 C"], 1]], "senior": [["Mixed", "A 2 kg body moving at 10 m/s has kinetic energy of:", ["20 J", "50 J", "100 J", "200 J"], 2], ["Mixed", "A transformer has 1,000 primary turns and 200 secondary turns. If the input voltage is 240 V, the output voltage is:", ["24 V", "48 V", "120 V", "480 V"], 1], ["Mixed", "A radioactive substance decreases from 80 g to 10 g in 12 hours. Its half-life is:", ["2 hours", "3 hours", "4 hours", "6 hours"], 2], ["Mixed", "A 4 Ω resistor carries a current of 3 A. The power dissipated is:", ["12 W", "24 W", "36 W", "48 W"], 2]]}, "Chemistry": {"junior": [["Mixed", "Which of these is a chemical change?", ["Melting wax", "Rusting iron", "Breaking glass", "Boiling water"], 1], ["Mixed", "An element with atomic number 12 has how many electrons in its neutral atom?", ["10", "11", "12", "24"], 2], ["Mixed", "Which technique separates coloured substances in ink?", ["Filtration", "Chromatography", "Sublimation", "Decantation"], 1], ["Mixed", "Which gas is produced when a reactive metal reacts with dilute hydrochloric acid?", ["Oxygen", "Hydrogen", "Nitrogen", "Carbon dioxide"], 1]], "senior": [["Mixed", "What is the oxidation number of manganese in KMnO₄?", ["+2", "+4", "+6", "+7"], 3], ["Mixed", "A gas occupies 300 cm³ at 300 K. At constant pressure, what volume will it occupy at 450 K?", ["200 cm³", "350 cm³", "450 cm³", "600 cm³"], 2], ["Mixed", "Which compound gives a positive test with Fehling's solution?", ["Ethanal", "Benzene", "Ethane", "Ethene"], 0], ["Mixed", "For a first-order reaction, the half-life is 10 minutes. How long will it take for 75% of the reactant to decompose?", ["10 minutes", "15 minutes", "20 minutes", "30 minutes"], 2]]}, "Government": {"junior": [["Mixed", "The removal of a president or governor through a constitutional process for serious misconduct is called:", ["Recall", "Impeachment", "Referendum", "Prorogation"], 1], ["Mixed", "Which of these is a feature of a democratic election?", ["Secret ballot", "Forced voting", "Multiple voting", "Intimidation"], 0], ["Mixed", "A state with a government that derives its authority from a constitution is a:", ["Constitutional state", "Stateless society", "Military camp", "Private association"], 0], ["Mixed", "Which organisation is primarily responsible for maintaining international peace and security?", ["United Nations", "ECOWAS Parliament only", "African Union Commission only", "World Bank"], 0]], "senior": [["Mixed", "The principle of non-alignment during the Cold War meant that a state:", ["Avoided formal alignment with either major power bloc", "Refused all international trade", "Left the United Nations", "Abolished its armed forces"], 0], ["Mixed", "The main purpose of an ombudsman is to:", ["Investigate complaints of maladministration", "Conduct general elections", "Write the national constitution", "Command the armed forces"], 0], ["Mixed", "A confederation differs from a federation because its central authority is generally:", ["Weaker and dependent on member states", "Supreme over all member states", "Controlled by the judiciary", "Appointed by foreign governments"], 0], ["Mixed", "The principle of separation of powers is most closely associated with:", ["Montesquieu", "Karl Marx", "Thomas Hobbes", "Niccolò Machiavelli"], 0]]}, "Christian Religious Studies": {"junior": [["Mixed", "Which action best demonstrates the Christian teaching of stewardship?", ["Carefully protecting the environment", "Wasting public resources", "Destroying natural habitats", "Ignoring community needs"], 0], ["Mixed", "In the story of the feeding of the five thousand, how many loaves were available initially?", ["Three", "Five", "Seven", "Twelve"], 1], ["Mixed", "Who interpreted Pharaoh's dreams in Egypt?", ["Joseph", "Moses", "Aaron", "Joshua"], 0], ["Mixed", "The fruit of the Spirit listed in Galatians includes:", ["Love and self-control", "Pride and revenge", "Greed and envy", "Dishonesty and hatred"], 0]], "senior": [["Mixed", "In Acts 6, the selection of seven men to assist with distribution illustrates:", ["Delegation and responsible leadership", "The rejection of the apostles", "The end of communal worship", "The appointment of Roman officials"], 0], ["Mixed", "Paul's metaphor of the Church as one body in 1 Corinthians 12 stresses:", ["Unity and interdependence despite different gifts", "The superiority of one member", "The rejection of spiritual gifts", "The separation of believers"], 0], ["Mixed", "The account of the Council of Jerusalem demonstrates the early Church's approach to:", ["Resolving doctrinal disagreements collectively", "Selecting a Roman emperor", "Ending missionary activity", "Replacing all Jewish scriptures"], 0], ["Mixed", "In Philippians 2, the example of Christ emphasises:", ["Humility and selfless service", "Political domination", "Personal wealth", "Social superiority"], 0]]}, "Literature": {"junior": [["Mixed", "A contrast between what a character says and what the character actually means is:", ["Verbal irony", "Alliteration", "Simile", "Euphemism"], 0], ["Mixed", "The atmosphere or emotional feeling created in a literary work is its:", ["Mood", "Plot", "Conflict", "Setting"], 0], ["Mixed", "A long narrative poem celebrating heroic deeds is an:", ["Epic", "Elegy", "Ode", "Limerick"], 0], ["Mixed", "A speech delivered by a character alone on stage to reveal private thoughts is a:", ["Soliloquy", "Dialogue", "Aside by another character", "Prologue"], 0]], "senior": [["Mixed", "The deliberate use of an earlier literary work within a new work is known as:", ["Intertextuality", "Personification", "Caesura", "Bathos"], 0], ["Mixed", "A tragic hero's error of judgement is traditionally called:", ["Hamartia", "Catharsis", "Peripeteia", "Anagnorisis"], 0], ["Mixed", "The sudden reversal of a character's fortune in tragedy is:", ["Peripeteia", "Exposition", "Denouement", "Foreshadowing"], 0], ["Mixed", "The emotional purification or release experienced by an audience after tragedy is:", ["Catharsis", "Hubris", "Satire", "Parody"], 0]]}, "Biology": {"junior": [["Mixed", "Which organelle is responsible for modifying and packaging proteins?", ["Golgi apparatus", "Ribosome", "Nucleus", "Chloroplast"], 0], ["Mixed", "The loss of water vapour from plant leaves mainly occurs through:", ["Stomata", "Root hairs", "Xylem vessels", "Pollen grains"], 0], ["Mixed", "Which type of cell division produces two genetically identical daughter cells?", ["Mitosis", "Meiosis", "Fertilisation", "Mutation"], 0], ["Mixed", "Which part of the human brain coordinates balance and muscular movement?", ["Cerebellum", "Medulla", "Cerebrum", "Hypothalamus"], 0]], "senior": [["Mixed", "In a dihybrid cross AaBb × AaBb, assuming independent assortment, what is the probability of an aabb offspring?", ["1/4", "1/8", "1/16", "3/16"], 2], ["Mixed", "The enzyme that joins Okazaki fragments during DNA replication is:", ["DNA ligase", "Amylase", "Helicase", "RNA polymerase"], 0], ["Mixed", "In a population, the frequency of a recessive phenotype is 0.09. Under Hardy-Weinberg conditions, the frequency of the dominant allele is:", ["0.3", "0.7", "0.49", "0.91"], 1], ["Mixed", "Which ecological pyramid can be inverted in some aquatic ecosystems?", ["Pyramid of biomass", "Pyramid of energy", "Pyramid of numbers in all ecosystems", "None of these"], 0]]}};

  const MICAN_EXTRA_KEY_MAP = {
    "Mathematics": "Mathematics",
    "English Language": "English Language",
    "Physics": "Physics",
    "Chemistry": "Chemistry",
    "Government": "Government",
    "Christian Religious Studies": "Christian Religious Studies",
    "Literature": "Literature",
    "Biology": "Biology"
  };
  for (const [label, bankKey] of Object.entries(MICAN_EXTRA_KEY_MAP)) {
    if (BANK[bankKey]) {
      BANK[bankKey].junior.push(...MICAN_ALL_SUBJECTS_2026E[label].junior);
      BANK[bankKey].senior.push(...MICAN_ALL_SUBJECTS_2026E[label].senior);
    }
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
      const j = randomInt(0, i);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function makeQuestion(text, options, correct, subject, className, topic) {
    const originalCorrect = String(options[correct]);
    const mixed = shuffle(options.map(String));
    return {
      text,
      options: mixed,
      answer: mixed.indexOf(originalCorrect),
      subject,
      className,
      topic,
      image: ""
    };
  }


  function mathQuestion(topic, difficulty, className, seed = 0) {
    const t = String(topic || "Mixed").toLowerCase();
    const safeClassName = String(className || "JSS1");
    const classOffset = safeClassName.startsWith("SS") ? 7 : 0;
    const n = seed + 1 + classOffset;
    const mixedFamilies = [
      "linear", "quadratic", "indices", "logarithms",
      "percentage", "area", "perimeter", "fraction", "ratio",
      "statistics", "geometry", "sequence", "probability",
      "simultaneous", "differentiation", "integration",
      "trigonometry", "arithmetic"
    ];

    let family = "arithmetic";

    if (t.includes("mixed")) family = mixedFamilies[seed % mixedFamilies.length];
    else if (t.includes("quadratic")) family = "quadratic";
    else if (t.includes("simultaneous")) family = "simultaneous";
    else if (t.includes("linear") || t.includes("algebra") || t.includes("equation")) family = "linear";
    else if (t.includes("log")) family = "logarithms";
    else if (t.includes("indice")) family = "indices";
    else if (t.includes("trig")) family = "trigonometry";
    else if (t.includes("differentiation")) family = "differentiation";
    else if (t.includes("integration")) family = "integration";
    else if (t.includes("sequence")) family = "sequence";
    else if (t.includes("probability")) family = "probability";
    else if (t.includes("percentage")) family = "percentage";
    else if (t.includes("area") || t.includes("mensuration")) family = "area";
    else if (t.includes("perimeter")) family = "perimeter";
    else if (t.includes("fraction")) family = "fraction";
    else if (t.includes("ratio")) family = "ratio";
    else if (t.includes("statistics")) family = "statistics";
    else if (t.includes("geometry") || t.includes("diagram")) family = "geometry";

    const put = (text, answer, wrongs) => {
      const correct = String(answer);
      const options = [correct];
      for (const w of wrongs) {
        const value = String(w);
        if (!options.includes(value)) options.push(value);
        if (options.length === 4) break;
      }
      let extra = 1;
      while (options.length < 4) {
        let value;
        if (Number.isFinite(Number(correct))) {
          value = String(Number(correct) + extra * 3);
        } else {
          value = `Alternative ${extra}`;
        }

        if (!options.includes(value)) options.push(value);
        extra++;
      }
      return makeQuestion(text, options, 0, "Mathematics", className, topic);
    };

    let a, b, c, answer, text;

    switch (family) {
      case "linear": {
        a = 2 + (n % 19);
        b = (n % 17) - 8;
        c = 1 + Math.floor(n / 19);
        answer = c;
        const rhs = a * c + b;
        text = `Solve for x: ${a}x ${b < 0 ? "- " + Math.abs(b) : "+ " + b} = ${rhs}.`;
        return put(text, answer, [c + 1, c - 1, a + c]);
      }

      case "quadratic": {
        a = 1 + (n % 30);
        b = 31 + Math.floor(n / 30);
        answer = `${a} and ${b}`;
        text = `Solve x² - ${a + b}x + ${a * b} = 0.`;
        return put(text, answer, [`${a + 1} and ${b + 1}`, `${a} and ${-b}`, `${a * b} and ${a + b}`]);
      }

      case "logarithms": {
        const base = 2 + (seed % 4);
        const p = 2 + (Math.floor(seed / 4) % 5);
        const q = 1 + (Math.floor(seed / 7) % 4);
        const m = 2 + (seed % 8);
        const r = 2 + (Math.floor(seed / 3) % 7);

        switch (seed % 12) {
          case 0: {
            const value = base ** p;
            return put(
              `Evaluate log_${base}(${value}).`,
              p,
              [p + 1, p - 1, value]
            );
          }

          case 1: {
            const value = base ** p;
            return put(
              `If log_${base}(x) = ${p}, find x.`,
              value,
              [value + base, value - 1, base * p]
            );
          }

          case 2:
            return put(
              `Express log_${base}(x) + log_${base}(y) as a single logarithm.`,
              `log_${base}(xy)`,
              [`log_${base}(x + y)`, `log_${base}(x/y)`, `log_${base}(x - y)`]
            );

          case 3:
            return put(
              `Express log_${base}(x) - log_${base}(y) as a single logarithm.`,
              `log_${base}(x/y)`,
              [`log_${base}(xy)`, `log_${base}(x - y)`, `log_${base}(y/x)`]
            );

          case 4:
            return put(
              `Simplify ${p}log_${base}(x) using the power law of logarithms.`,
              `log_${base}(x^${p})`,
              [`log_${base}(${p}x)`, `log_${base}(x + ${p})`, `log_${base}(x/${p})`]
            );

          case 5:
            return put(
              `Expand log_${base}(xy/z) using the laws of logarithms.`,
              `log_${base}(x) + log_${base}(y) - log_${base}(z)`,
              [
                `log_${base}(x) + log_${base}(y) + log_${base}(z)`,
                `log_${base}(xz) - log_${base}(y)`,
                `log_${base}(x + y - z)`
              ]
            );

          case 6:
            return put(
              `Condense log_${base}(x) + log_${base}(y) - log_${base}(z) into one logarithm.`,
              `log_${base}(xy/z)`,
              [
                `log_${base}(xyz)`,
                `log_${base}(x + y - z)`,
                `log_${base}(xz/y)`
              ]
            );

          case 7: {
            const first = base ** p;
            const second = base ** q;
            return put(
              `Evaluate log_${base}(${first}) + log_${base}(${second}).`,
              p + q,
              [p * q, p - q, first + second]
            );
          }

          case 8: {
            const value = base ** p;
            return put(
              `Using the change-of-base formula, express log_${base}(${value}).`,
              `log(${value})/log(${base})`,
              [
                `log(${base})/log(${value})`,
                `log(${value}) × log(${base})`,
                `log(${value} + ${base})`
              ]
            );
          }

          case 9: {
            const value = base ** p;
            return put(
              `Write ${base}^${p} = ${value} in logarithmic form.`,
              `log_${base}(${value}) = ${p}`,
              [
                `log_${value}(${base}) = ${p}`,
                `log_${base}(${p}) = ${value}`,
                `log_${p}(${value}) = ${base}`
              ]
            );
          }

          case 10:
            return put(
              `What is the value of log_${base}(1)?`,
              0,
              [1, base, -1]
            );

          default: {
            const value = base ** p;
            return put(
              `Solve log_${base}(x - ${m}) = ${p}.`,
              value + m,
              [value - m, value * m, value + p]
            );
          }
        }
      }

      case "indices": {
        a = 2 + (n % 9);
        b = 2 + Math.floor(n / 9);
        answer = a;
        text = `Evaluate ${a}^${b} ÷ ${a}^${b - 1}.`;
        return put(text, answer, [b + 1, b - 1, a + b]);
      }

      case "percentage": {
        a = 5 * (1 + (n % 19));
        b = 100 + 10 * Math.floor(n / 19);
        answer = a * b / 100;
        text = `Calculate ${a}% of ${b}.`;
        return put(text, answer, [answer + 5, answer - 5, answer * 2]);
      }

      case "area": {
        a = 2 + (n % 30);
        b = 3 + Math.floor(n / 30);
        answer = a * b;
        text = `Find the area of a rectangle measuring ${a} cm by ${b} cm.`;
        return put(text, answer, [2 * (a + b), answer + a, answer - b]);
      }

      case "perimeter": {
        a = 2 + (n % 30);
        b = 3 + Math.floor(n / 30);
        answer = 2 * (a + b);
        text = `Find the perimeter of a rectangle with length ${a} cm and width ${b} cm.`;
        return put(text, answer, [a * b, a + b, answer + 4]);
      }

      case "fraction": {
        a = 1 + (n % 20);
        b = 2 + Math.floor(n / 20);
        answer = `${2 * a}/${b}`;
        text = `Evaluate ${a}/${b} + ${a}/${b}.`;
        return put(text, answer, [`${a}/${2 * b}`, `${a + b}/${b}`, `${2 * a}/${2 * b}`]);
      }

      case "ratio": {
        a = 2 + (n % 13);
        b = 3 + Math.floor(n / 13);
        c = 5 + (n % 7);
        answer = a * c;
        text = `Divide ${(a + b) * c} in the ratio ${a}:${b}. Find the first share.`;
        return put(text, answer, [b * c, a + b, a * b]);
      }

      case "statistics": {
        a = n;
        b = n + 3;
        c = n + 6;
        answer = n + 3;
        text = `Find the mean of ${a}, ${b} and ${c}.`;
        return put(text, answer, [a + b + c, c, n + 2]);
      }

      case "geometry": {
        a = 20 + (n % 50);
        b = 30 + Math.floor(n / 50);
        answer = 180 - a - b;
        text = `Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`;
        return put(text, answer, [180 - a, 180 - b, a + b]);
      }

      case "sequence": {
        a = 2 + (n % 30);
        b = 2 + Math.floor(n / 30);
        c = 3 + (n % 10);
        answer = a + (c - 1) * b;
        text = `Find the ${c}th term of the arithmetic sequence ${a}, ${a + b}, ${a + 2 * b}, ...`;
        return put(text, answer, [a + c * b, a + (c - 1) * (b + 1), a * c]);
      }

      case "probability": {
        a = 1 + (n % 30);
        b = 2 + Math.floor(n / 30);
        answer = `${a}/${a + b}`;
        text = `A bag contains ${a} red counters and ${b} blue counters. What is the probability of selecting a red counter?`;
        return put(text, answer, [`${b}/${a + b}`, `${a}/${b}`, `${b}/${a}`]);
      }

      case "simultaneous": {
        a = 1 + (n % 30);
        b = 2 + Math.floor(n / 30);
        text = `Solve x + y = ${a + b} and x - y = ${a - b}. Find x.`;
        return put(text, a, [b, a + b, a - b]);
      }

      case "differentiation": {
        a = 2 + (n % 29);
        b = 2 + Math.floor(n / 29);
        answer = `${a * b}x^${b - 1}`;
        text = `Differentiate y = ${a}x^${b} with respect to x.`;
        return put(text, answer, [`${a}x^${b - 1}`, `${a * b}x^${b}`, `${b}x^${a - 1}`]);
      }

      case "integration": {
        a = 2 * (1 + (n % 20));
        b = 1 + Math.floor(n / 20);
        answer = `${a}/${b + 1}x^${b + 1} + C`;
        text = `Evaluate ∫ ${a}x^${b} dx.`;
        return put(text, answer, [`${a}x^${b + 1} + C`, `${a * b}x^${b - 1} + C`, `${a}/${b}x^${b} + C`]);
      }

      case "trigonometry": {
        a = 2 + (n % 17);
        b = 1 + Math.floor(n / 17);
        const opposite = 2 * a * b;
        const adjacent = a * a - b * b;
        const hypotenuse = a * a + b * b;
        answer = `${adjacent}/${hypotenuse}`;
        text = `In a right-angled triangle, the opposite and hypotenuse are ${opposite} and ${hypotenuse} respectively. If the adjacent side is ${adjacent}, find cos θ.`;
        return put(text, answer, [`${opposite}/${hypotenuse}`, `${hypotenuse}/${adjacent}`, `${adjacent}/${opposite}`]);
      }

      default: {
        a = 100 + n * 3;
        b = 2 + (n % 17);
        c = 2 + Math.floor(n / 17);
        answer = a + b * c;
        text = `Evaluate ${a} + ${b} × ${c}.`;
        return put(text, answer, [(a + b) * c, a + b + c, a * b + c]);
      }
    }
  }


  function englishQuestion(topic, difficulty, className, seed = 0) {
    const pick = (arr, n) => arr[n % arr.length];
    const make = (text, answer, wrong, actualTopic = topic) =>
      makeQuestion(text, [answer, ...wrong], 0,
        "English Language", className, actualTopic);

    const subjects = [
      "The teacher", "My brother", "The students", "Our neighbour",
      "The farmer", "A young girl", "The players", "The doctor",
      "The children", "My parents", "The driver", "The visitors",
      "The principal", "The workers", "A careful student",
      "The little boy", "The musicians", "Our classmates",
      "The woman", "The police officer"
    ];

    const nouns = [
      "garden", "river", "market", "school", "book", "village",
      "window", "bicycle", "teacher", "hospital", "football",
      "computer", "farmer", "journey", "library", "mountain",
      "letter", "market", "lesson", "bridge"
    ];

    const adjectives = [
      "bright", "careful", "honest", "beautiful", "ancient",
      "useful", "brave", "gentle", "enormous", "curious",
      "patient", "colourful", "narrow", "clever", "peaceful"
    ];

    const verbs = [
      ["write", "writes", "wrote", "written"],
      ["speak", "speaks", "spoke", "spoken"],
      ["choose", "chooses", "chose", "chosen"],
      ["bring", "brings", "brought", "brought"],
      ["teach", "teaches", "taught", "taught"],
      ["drive", "drives", "drove", "driven"],
      ["begin", "begins", "began", "begun"],
      ["break", "breaks", "broke", "broken"],
      ["take", "takes", "took", "taken"],
      ["eat", "eats", "ate", "eaten"],
      ["sing", "sings", "sang", "sung"],
      ["build", "builds", "built", "built"],
      ["go", "goes", "went", "gone"],
      ["see", "sees", "saw", "seen"],
      ["give", "gives", "gave", "given"]
    ];

    const familyMap = {
      "Grammar": 0,
      "Parts of Speech": 1,
      "Tenses": 2,
      "Comprehension": 3,
      "Vocabulary": 4,
      "Figures of Speech": 5,
      "Sentence Structure": 6,
      "Concord": 7,
      "Punctuation": 8
    };

    const family = topic === "Mixed"
      ? seed % 9
      : (familyMap[topic] ?? 0);

    const n = seed;
    const subject = pick(subjects, n);
    const noun = pick(nouns, n * 3 + Math.floor(n / 7));
    const adjective = pick(adjectives, n * 5 + Math.floor(n / 11));
    const verb = pick(verbs, n * 7 + Math.floor(n / 13));

    switch (family) {
      case 0: {
        const types = [
          ["quickly", "adverb", ["adjective", "noun", "pronoun"]],
          ["they", "pronoun", ["verb", "adjective", "preposition"]],
          ["under", "preposition", ["conjunction", "noun", "adverb"]],
          ["although", "conjunction", ["interjection", "pronoun", "verb"]],
          ["beautiful", "adjective", ["adverb", "preposition", "conjunction"]],
          ["honestly", "adverb", ["noun", "adjective", "pronoun"]],
          ["we", "pronoun", ["article", "verb", "adverb"]],
          ["between", "preposition", ["adjective", "conjunction", "interjection"]],
          ["and", "conjunction", ["noun", "adverb", "pronoun"]],
          ["teacher", "noun", ["verb", "adjective", "preposition"]]
        ];
        const item = pick(types, n);
        return make(
          `In the sentence "${subject} saw the ${adjective} ${noun} ${item[0]}", what part of speech is "${item[0]}"?`,
          item[1], item[2]
        );
      }

      case 1: {
        const items = [
          ["quickly", "adverb"], ["honesty", "noun"],
          ["they", "pronoun"], ["beautiful", "adjective"],
          ["beneath", "preposition"], ["but", "conjunction"],
          ["sing", "verb"], ["wow", "interjection"],
          ["carefully", "adverb"], ["friendship", "noun"],
          ["we", "pronoun"], ["bright", "adjective"],
          ["because", "conjunction"], ["inside", "preposition"],
          ["dance", "verb"]
        ];
        const item = pick(items, n);
        const frames = [
          `Identify the part of speech of "${item[0]}".`,
          `Which part of speech does the word "${item[0]}" belong to?`,
          `In English grammar, how is "${item[0]}" classified?`
        ];
        return make(pick(frames, Math.floor(n / 15)) ,
          item[1], ["noun", "verb", "adjective"].filter(x => x !== item[1]).concat(["preposition"]));
      }

      case 2: {
        const tense = n % 3;
        const forms = tense === 0
          ? [verb[0], verb[1], verb[2], "present"]
          : tense === 1
            ? [verb[2], verb[0], verb[1], "past"]
            : [verb[0], verb[2], verb[1], "future"];
        const time = tense === 0 ? "every morning" :
          tense === 1 ? "yesterday" : "tomorrow";
        const correct = tense === 2 ? `will ${verb[0]}` : forms[0];
        const wrong = tense === 2
          ? [verb[1], verb[2], `will ${verb[2]}`]
          : [forms[1], forms[2], `will ${verb[0]}`];
        return make(
          `Choose the correct verb: "${subject} ___ the work ${time}."`,
          correct, wrong, "Tenses"
        );
      }

      case 3: {
        const names = ["Ada", "Bola", "Chidi", "David", "Emeka",
          "Fatima", "Grace", "Hauwa", "Ife", "John"];
        const activities = ["read a science book", "planted vegetables",
          "helped clean the classroom", "visited the community library",
          "prepared for a spelling competition", "collected water samples",
          "repaired a broken desk", "practised a musical instrument",
          "studied a map", "wrote a short story"];
        const places = ["at school", "in the village", "at the library",
          "beside the river", "in the family garden"];
        const name = pick(names, n);
        const activity = pick(activities, n * 3 + Math.floor(n / 10));
        const place = pick(places, n * 7 + Math.floor(n / 6));
        const passage = `${name} ${pick(["spent the afternoon", "went early", "worked carefully", "visited the area"] , n)} ${place}. ${name} ${activity}. The activity helped ${name} learn something useful.`;
        return make(
          `Read this passage: "${passage}" What did ${name} do?`,
          `${name} ${activity}.`,
          [
            `${name} travelled abroad.`,
            `${name} refused to take part.`,
            `${name} slept throughout the afternoon.`
          ], "Comprehension"
        );
      }

      case 4: {
        const pairs = [
          ["rapid", "quick", "slow", "weak"],
          ["ancient", "old", "modern", "young"],
          ["assist", "help", "refuse", "prevent"],
          ["silent", "quiet", "noisy", "rough"],
          ["purchase", "buy", "sell", "borrow"],
          ["honest", "truthful", "deceitful", "careless"],
          ["vacant", "empty", "occupied", "crowded"],
          ["fragile", "delicate", "strong", "heavy"],
          ["difficult", "hard", "simple", "easy"],
          ["generous", "kind", "selfish", "greedy"],
          ["scarce", "rare", "plentiful", "common"],
          ["fortunate", "lucky", "unlucky", "unhappy"],
          ["permit", "allow", "forbid", "reject"],
          ["depart", "leave", "arrive", "remain"],
          ["accurate", "correct", "false", "careless"],
          ["expand", "enlarge", "reduce", "shorten"],
          ["frequent", "common", "rare", "unusual"],
          ["wealthy", "rich", "poor", "needy"],
          ["conceal", "hide", "reveal", "display"],
          ["victory", "success", "defeat", "failure"]
        ];
        const item = pick(pairs, n);
        const opposite = Math.floor(n / 20) % 2 === 1;
        const answer = opposite ? item[2] : item[1];
        const wrong = opposite
          ? [item[1], item[3], "beautiful"]
          : [item[2], item[3], "difficult"];
        return make(
          `Choose the ${opposite ? "antonym" : "synonym"} of "${item[0]}".`,
          answer, wrong, "Vocabulary"
        );
      }

      case 5: {
        const figures = [
          ["Her smile was like sunshine.", "simile"],
          ["The classroom was a zoo.", "metaphor"],
          ["The wind whispered through the trees.", "personification"],
          ["I have told you a million times.", "hyperbole"],
          ["Peter Piper picked a peck of peppers.", "alliteration"],
          ["The bees buzzed around the flowers.", "onomatopoeia"],
          ["The stars danced in the sky.", "personification"],
          ["He is as brave as a lion.", "simile"],
          ["Time is a thief.", "metaphor"],
          ["The thunder went boom.", "onomatopoeia"],
          ["She sells seashells by the seashore.", "alliteration"],
          ["This bag weighs a ton.", "hyperbole"]
        ];
        const item = pick(figures, n);
        return make(
          `Identify the figure of speech in "${item[0]}"`,
          item[1],
          ["irony", "metaphor", "simile"].filter(x => x !== item[1]).concat(["alliteration"]),
          "Figures of Speech"
        );
      }

      case 6: {
        const types = [
          ["The boy laughed.", "simple"],
          ["I arrived, but she had left.", "compound"],
          ["When the bell rang, the pupils entered.", "complex"],
          ["The rain stopped, and the children went outside.", "compound"],
          ["Although it was late, we continued working.", "complex"],
          ["The sun rose.", "simple"],
          ["She cooked while he washed the plates.", "complex"],
          ["He opened the door and entered the room.", "simple"],
          ["I wanted to go, but it was raining.", "compound"],
          ["Because she studied, she passed the examination.", "complex"]
        ];
        const item = pick(types, n);
        return make(
          `What type of sentence is "${item[0]}"?`,
          item[1], ["simple", "compound", "complex"].filter(x => x !== item[1]).concat(["interrogative"]),
          "Sentence Structure"
        );
      }

      case 7: {
        const plural = n % 2 === 1;
        const nounSubject = plural
          ? pick(["The boys", "My friends", "The teachers", "Those women", "Our neighbours"], n)
          : pick(["The boy", "My friend", "The teacher", "That woman", "Our neighbour"], n);
        const correct = plural ? "are" : "is";
        const wrong = plural ? ["is", "was", "has"] : ["are", "were", "have"];
        return make(
          `Choose the verb that agrees with the subject: "${nounSubject} ___ ready for the lesson."`,
          correct, wrong, "Concord"
        );
      }

      case 8: {
        const names = ["Ada", "Chidi", "Fatima", "Emeka", "Grace",
          "John", "Bola", "Hauwa", "Ife", "David"];
        const activities2 = ["went to the market", "finished her assignment",
          "visited the new school", "bought a notebook", "played football",
          "read an interesting story", "helped the younger pupils",
          "arrived before noon", "prepared the meal", "cleaned the classroom"];
        const name = pick(names, n);
        const activity = pick(activities2, n * 3 + Math.floor(n / 8));
        const correct = `${name} ${activity}.`;
        return make(
          `Choose the correctly punctuated sentence.`,
          correct,
          [
            `${name.toLowerCase()} ${activity}.`,
            `${name} ${activity}`,
            `${name} ${activity}?`
          ], "Punctuation"
        );
      }

      default:
        return make(
          `Which word correctly completes this sentence: "${subject} ___ the ${adjective} ${noun}."`,
          verb[1], [verb[0], verb[2], verb[3]], "Grammar"
        );
    }
  }

  
// MICAN_JAMB_BATCH_2026F
(function () {
  const batch = {
    "Mathematics": [
      ["JAMB","If 3x - 5 = 2x + 7, find the value of x.",["2","7","12","14"],2],
      ["JAMB","Solve the equation x² - 7x + 12 = 0.",["x = 2 or 6","x = 3 or 4","x = -3 or -4","x = 1 or 12"],1],
      ["JAMB","A bag contains 5 red and 3 blue balls. What is the probability of selecting a blue ball?",["3/5","5/8","3/8","1/3"],2],
      ["JAMB","Evaluate log₂ 32 + log₃ 27.",["6","7","8","9"],1],
      ["JAMB","Find the gradient of the line joining (2, 3) and (6, 11).",["1","2","3","4"],1],
      ["JAMB","Differentiate y = 3x³ - 4x² + 5 with respect to x.",["9x² - 8x","9x³ - 8x","3x² - 4x","6x - 8"],0],
      ["JAMB","The sum of the interior angles of a polygon is 1260°. How many sides has it?",["7","8","9","10"],2],
      ["JAMB","If sin θ = 3/5 and θ is acute, find cos θ.",["2/5","3/4","4/5","5/4"],2]
    ],
    "English Language": [
      ["JAMB","Choose the option nearest in meaning to 'meticulous'.",["Careless","Very careful","Impatient","Ordinary"],1],
      ["JAMB","Choose the word opposite in meaning to 'obsolete'.",["Ancient","Outdated","Current","Useless"],2],
      ["JAMB","Choose the correct completion: Neither the principal nor the teachers ___ present.",["was","is","were","has"],2],
      ["JAMB","Identify the figure of speech: 'The wind whispered through the trees.'",["Irony","Personification","Hyperbole","Oxymoron"],1],
      ["JAMB","Choose the correctly punctuated sentence.",["The teacher said, 'Work hard.'","The teacher said 'Work hard'.","The teacher said, Work hard.","The teacher, said 'Work hard.'"],0],
      ["JAMB","In the sentence 'Despite the heavy rain, the match continued', the word 'Despite' expresses",["cause","contrast","purpose","result"],1],
      ["JAMB","Choose the correct option: If I ___ you, I would apologise.",["am","was","were","be"],2],
      ["JAMB","A person who compiles a dictionary is called a",["biographer","lexicographer","photographer","geographer"],1]
    ],
    "Physics": [
      ["JAMB","A body starts from rest and accelerates uniformly at 4 m/s² for 5 seconds. Find its final velocity.",["9 m/s","15 m/s","20 m/s","25 m/s"],2],
      ["JAMB","A force of 20 N moves an object through 6 m in the direction of the force. Calculate the work done.",["26 J","60 J","120 J","240 J"],2],
      ["JAMB","A resistor of 4 Ω is connected to a 12 V battery. What current flows?",["0.33 A","2 A","3 A","48 A"],2],
      ["JAMB","An object has a mass of 200 g and a volume of 50 cm³. Determine its density.",["0.25 g/cm³","2 g/cm³","4 g/cm³","10 g/cm³"],2],
      ["JAMB","A wave has frequency 50 Hz and wavelength 4 m. Calculate its speed.",["12.5 m/s","46 m/s","54 m/s","200 m/s"],3],
      ["JAMB","Which quantity remains constant when light passes obliquely from air into glass?",["Speed","Wavelength","Frequency","Direction"],2],
      ["JAMB","A machine has a mechanical advantage of 4 and an efficiency of 80%. Find its velocity ratio.",["3.2","4.0","4.8","5.0"],3],
      ["JAMB","Two resistors of 6 Ω each are connected in parallel. Find their effective resistance.",["3 Ω","6 Ω","12 Ω","36 Ω"],0]
    ],
    "Chemistry": [
      ["JAMB","How many moles are present in 11 g of carbon dioxide? (C = 12, O = 16)",["0.20","0.25","0.50","2.00"],1],
      ["JAMB","What volume will 2 moles of an ideal gas occupy at STP, using 22.4 dm³ per mole?",["11.2 dm³","22.4 dm³","44.8 dm³","67.2 dm³"],2],
      ["JAMB","Which of the following elements has the electronic configuration 2,8,7?",["Sodium","Chlorine","Argon","Calcium"],1],
      ["JAMB","What is the oxidation number of sulphur in H₂SO₄?",["+2","+4","+6","-2"],2],
      ["JAMB","Which gas is liberated when dilute hydrochloric acid reacts with zinc?",["Oxygen","Hydrogen","Chlorine","Nitrogen"],1],
      ["JAMB","A solution with pH 3 is how many times more acidic in hydrogen-ion concentration than a solution with pH 5?",["2","10","100","1000"],2],
      ["JAMB","Which process is used to separate crude petroleum into useful fractions?",["Crystallisation","Fractional distillation","Filtration","Sublimation"],1],
      ["JAMB","What is the empirical formula of a compound containing 40% carbon, 6.7% hydrogen and 53.3% oxygen?",["CH₂O","C₂H₄O₂","CHO₂","CH₄O"],0]
    ],
    "Government": [
      ["JAMB","The principle of separation of powers is primarily intended to",["increase executive authority","prevent concentration of governmental power","abolish the legislature","make the judiciary subordinate"],1],
      ["JAMB","A constitution that is difficult to amend is described as",["flexible","unwritten","rigid","conventional"],2],
      ["JAMB","The rule of law requires that",["leaders are above the law","only citizens obey the law","everyone is subject to the law","courts obey political parties"],2],
      ["JAMB","In a federal system, powers are constitutionally divided between",["the military and police","central and component governments","the courts and parties","traditional rulers and voters"],1],
      ["JAMB","The main function of an electoral commission is to",["make laws","interpret the constitution","organise and supervise elections","appoint ministers"],2],
      ["JAMB","A legislature with two chambers is described as",["unicameral","bicameral","unitary","confederal"],1],
      ["JAMB","The process by which citizens choose representatives is called",["delegation","election","impeachment","referendum"],1],
      ["JAMB","Which of these is a major feature of a pressure group?",["It seeks to capture political power directly","It influences public policy without necessarily contesting elections","It appoints judges","It controls the armed forces"],1]
    ],
    "Christian Religious Studies": [
      ["JAMB","In the account of the Good Samaritan, Jesus used the parable mainly to teach",["the importance of wealth","who qualifies as a neighbour","the need for political power","the superiority of priests"],1],
      ["JAMB","According to the New Testament, the fruit of the Spirit is listed in",["Romans 8","Galatians 5","Acts 2","Hebrews 11"],1],
      ["JAMB","At Pentecost, the disciples received",["the crown of David","the Holy Spirit","the tablets of stone","the Ark of the Covenant"],1],
      ["JAMB","Peter denied Jesus how many times before the cock crowed?",["Once","Twice","Three times","Four times"],2],
      ["JAMB","The central message of the parable of the prodigal son is",["revenge","forgiveness and repentance","military victory","religious status"],1],
      ["JAMB","Who was chosen to replace Judas Iscariot among the apostles?",["Barnabas","Matthias","Stephen","Philip"],1],
      ["JAMB","Paul's encounter with Christ on the road to Damascus led to his",["appointment as king","conversion","imprisonment in Egypt","return to Jerusalem as a fisherman"],1],
      ["JAMB","James teaches that faith without works is",["always sufficient","dead","greater than love","the same as wisdom"],1]
    ],
    "Literature": [
      ["JAMB","A character who provides a contrast to another character is known as a",["protagonist","foil","narrator","chorus"],1],
      ["JAMB","The point at which the conflict reaches its greatest intensity is the",["exposition","climax","resolution","setting"],1],
      ["JAMB","A poem of fourteen lines traditionally associated with a fixed rhyme scheme is a",["ballad","sonnet","limerick","dirge"],1],
      ["JAMB","When the audience knows something a character does not know, the device is",["dramatic irony","metaphor","alliteration","euphemism"],0],
      ["JAMB","The voice that speaks in a poem is called the",["playwright","persona","publisher","critic"],1],
      ["JAMB","A brief reference to a well-known person, event or text is an",["allusion","aside","allegory","anaphora"],0],
      ["JAMB","The arrangement of events in a literary work is its",["diction","plot","mood","imagery"],1],
      ["JAMB","A speech by a character alone on stage, revealing inner thoughts, is a",["dialogue","soliloquy","prologue","chorus"],1]
    ],
    "Biology": [
      ["JAMB","In a monohybrid cross between two heterozygous tall plants (Tt × Tt), what proportion of offspring is expected to be short?",["0%","25%","50%","75%"],1],
      ["JAMB","Which part of the nephron is mainly responsible for ultrafiltration?",["Loop of Henle","Glomerulus","Collecting duct","Distal convoluted tubule"],1],
      ["JAMB","The oxygen released during photosynthesis comes directly from",["carbon dioxide","glucose","water","chlorophyll"],2],
      ["JAMB","Which blood component is mainly responsible for clotting?",["Red blood cells","White blood cells","Platelets","Plasma proteins only"],2],
      ["JAMB","In an ecosystem, organisms that convert light energy into chemical energy are",["consumers","decomposers","producers","parasites"],2],
      ["JAMB","The structure that controls the movement of substances into and out of a cell is the",["cell wall","cell membrane","nucleus","ribosome"],1],
      ["JAMB","If a DNA template strand has the sequence TAC GGA, the complementary mRNA sequence is",["AUG CCU","UAC GGA","ATG CCT","AUG GGA"],0],
      ["JAMB","Which hormone lowers blood glucose concentration?",["Adrenaline","Glucagon","Insulin","Thyroxine"],2]
    ]
  };

  function resolveKey(name) {
    const keys = Object.keys(BANK);
    const exact = keys.find(k => k.toLowerCase() === name.toLowerCase());
    if (exact) return exact;
    if (name === "Literature") return keys.find(k => k.toLowerCase().includes("literature"));
    if (name === "Christian Religious Studies")
      return keys.find(k => k.toLowerCase().includes("christian") || k.toLowerCase() === "crs");
    return undefined;
  }

  for (const [name, items] of Object.entries(batch)) {
    const key = resolveKey(name);
    if (!key) {
      console.warn("MICAN JAMB batch: subject not found in BANK:", name);
      continue;
    }
    if (!BANK[key].senior) BANK[key].senior = [];
    for (const item of items) {
      if (!BANK[key].senior.some(q => q[1] === item[1])) {
        BANK[key].senior.push(item);
      }
    }
  }
})();



// MICAN_JAMB_WAEC_BATCH_2026G
(function () {
  const batch = {
    "Mathematics": [
      ["JAMB/WAEC","Solve 2(3x - 1) = 4x + 10.",["4","5","6","7"],2],
      ["JAMB/WAEC","The fifth term of an arithmetic progression is 17 and the tenth term is 32. Find the sum of the first 20 terms.",["570","620","670","720"],2],
      ["JAMB/WAEC","Find the roots of x² - 5x + 6 = 0.",["1 and 6","2 and 3","-2 and -3","-1 and -6"],1],
      ["JAMB/WAEC","An article marked ₦8,000 is sold at a discount of 15%. Find the selling price.",["₦6,400","₦6,600","₦6,800","₦7,200"],2],
      ["JAMB/WAEC","If tan θ = 5/12 and θ is acute, find sin θ.",["5/13","12/13","5/12","12/5"],0],
      ["JAMB/WAEC","Evaluate the determinant of the matrix [[3,2],[5,4]].",["-2","0","2","22"],2],
      ["JAMB/WAEC","Evaluate the integral of 6x² - 4x with respect to x.",["2x³ - 2x² + C","6x³ - 4x² + C","3x² - 4 + C","2x² - 2x + C"],0],
      ["JAMB/WAEC","Two fair dice are thrown. What is the probability that their scores add up to 7?",["1/3","1/6","1/9","1/12"],1],
      ["JAMB/WAEC","Find the circumference of a circle of radius 7 cm. Use π = 22/7.",["22 cm","44 cm","77 cm","154 cm"],1],
      ["JAMB/WAEC","Solve simultaneously: 3x + 2y = 12 and x - y = 1.",["x = 2, y = 1","x = 2.8, y = 1.8","x = 3, y = 2","x = 4, y = 1"],1]
    ],
    "English Language": [
      ["JAMB/WAEC","Choose the option nearest in meaning to ' alleviate '.",["Worsen","Relieve","Increase","Ignore"],1],
      ["JAMB/WAEC","Choose the opposite of ' transparent '.",["Clear","Obvious","Opaque","Visible"],2],
      ["JAMB/WAEC","Neither the students nor their teacher ___ aware of the change.",["were","are","was","have been"],2],
      ["JAMB/WAEC","Choose the correct reported speech: He said, 'I am tired.'",["He said that I am tired.","He said that he was tired.","He says he had tired.","He said he is tiring."],1],
      ["JAMB/WAEC","The expression 'to hit the nail on the head' means to",["cause an accident","say exactly the right thing","work as a carpenter","make a serious mistake"],1],
      ["JAMB/WAEC","Choose the correctly spelt word.",["Accomodation","Acommodation","Accommodation","Acommodattion"],2],
      ["JAMB/WAEC","In the sentence 'Although she was ill, she attended the meeting', the subordinate clause expresses",["reason","concession","purpose","condition"],1],
      ["JAMB/WAEC","Choose the correct question tag: You hardly know him, ___?",["do you","don't you","did you","aren't you"],0],
      ["JAMB/WAEC","A person who cannot read or write is described as",["illegible","illiterate","ineligible","innumerate"],1],
      ["JAMB/WAEC","Choose the word that has the same vowel sound as the underlined sound in 'seat'.",["Sit","Set","Beat","Sat"],2]
    ],
    "Physics": [
      ["JAMB/WAEC","A body of mass 5 kg moves at 4 m/s. Calculate its momentum.",["9 kg m/s","20 kg m/s","25 kg m/s","40 kg m/s"],1],
      ["JAMB/WAEC","A force of 100 N acts on an area of 0.5 m². Calculate the pressure.",["50 Pa","100 Pa","200 Pa","500 Pa"],2],
      ["JAMB/WAEC","A machine does 600 J of work in 10 seconds. Calculate its power.",["6 W","60 W","600 W","6,000 W"],1],
      ["JAMB/WAEC","A car travels 150 m in 5 seconds at uniform speed. Find its speed.",["15 m/s","25 m/s","30 m/s","45 m/s"],2],
      ["JAMB/WAEC","An object weighs 80 N on Earth. What is its mass if g = 10 m/s²?",["0.8 kg","8 kg","10 kg","800 kg"],1],
      ["JAMB/WAEC","Which instrument is used to measure potential difference?",["Ammeter","Voltmeter","Galvanometer only","Hydrometer"],1],
      ["JAMB/WAEC","A 2 kg body is raised through a vertical height of 5 m. Calculate its gain in potential energy. Take g = 10 m/s².",["10 J","25 J","50 J","100 J"],3],
      ["JAMB/WAEC","The image formed by a plane mirror is always",["real and inverted","virtual and upright","real and magnified","virtual and inverted"],1],
      ["JAMB/WAEC","A transformer has 200 turns in its primary coil and 50 turns in its secondary coil. If the primary voltage is 240 V, find the secondary voltage.",["30 V","60 V","120 V","960 V"],1],
      ["JAMB/WAEC","Which type of radiation has the greatest penetrating power?",["Alpha","Beta","Gamma","Infrared"],2]
    ],
    "Chemistry": [
      ["JAMB/WAEC","Calculate the relative molecular mass of CaCO₃. (Ca = 40, C = 12, O = 16)",["68","84","100","116"],2],
      ["JAMB/WAEC","What is the oxidation number of manganese in KMnO₄?",["+2","+4","+6","+7"],3],
      ["JAMB/WAEC","Which gas turns limewater milky?",["Hydrogen","Oxygen","Carbon dioxide","Ammonia"],2],
      ["JAMB/WAEC","Which of the following is a strong acid?",["Ethanoic acid","Hydrochloric acid","Carbonic acid","Citric acid"],1],
      ["JAMB/WAEC","The bond formed by the transfer of electrons from one atom to another is",["covalent","metallic","ionic","hydrogen"],2],
      ["JAMB/WAEC","How many electrons are present in a neutral atom with atomic number 17?",["7","17","18","35"],1],
      ["JAMB/WAEC","Which method is most suitable for separating a mixture of ethanol and water?",["Filtration","Separating funnel","Fractional distillation","Magnetic separation"],2],
      ["JAMB/WAEC","What is the product when an acid reacts with a carbonate?",["Salt, water and carbon dioxide","Salt and hydrogen","Water and oxygen","Salt only"],0],
      ["JAMB/WAEC","Which homologous series has the general formula CₙH₂ₙ₊₂?",["Alkenes","Alkanes","Alkynes","Alcohols"],1],
      ["JAMB/WAEC","A catalyst increases the rate of a reaction by",["increasing the mass of products","lowering the activation energy","raising the equilibrium constant","being permanently consumed"],1]
    ],
    "Government": [
      ["JAMB/WAEC","The power of a court to declare an action unconstitutional is an example of",["judicial review","delegated legislation","executive privilege","collective responsibility"],0],
      ["JAMB/WAEC","A system in which the head of state is different from the head of government is commonly associated with",["presidential system","parliamentary system","military rule","absolute monarchy"],1],
      ["JAMB/WAEC","The main purpose of a bicameral legislature is to",["remove elections","provide an additional level of legislative scrutiny","abolish opposition parties","transfer judicial powers"],1],
      ["JAMB/WAEC","Universal adult suffrage means that",["only educated adults can vote","all qualified adults have the right to vote","only taxpayers can vote","voting is restricted to public servants"],1],
      ["JAMB/WAEC","A government formed by two or more political parties is called a",["one-party government","coalition government","caretaker court","unitary government"],1],
      ["JAMB/WAEC","The doctrine of collective responsibility applies mainly to",["the cabinet","the judiciary","the civil service alone","electoral observers"],0],
      ["JAMB/WAEC","Which institution is primarily responsible for interpreting laws?",["Legislature","Executive","Judiciary","Political parties"],2],
      ["JAMB/WAEC","A referendum allows citizens to",["appoint ministers directly","vote on a specific public issue","remove all courts","write every government budget"],1],
      ["JAMB/WAEC","The civil service is expected to be politically",["partisan","neutral","militant","electoral"],1],
      ["JAMB/WAEC","The principle of checks and balances ensures that",["one arm controls all others","each arm can limit the excesses of the others","the legislature appoints every judge","the executive makes all court decisions"],1]
    ],
    "Christian Religious Studies": [
      ["JAMB/WAEC","In the parable of the sower, the seed that fell on good soil represents those who",["reject the word immediately","hear the word and bear fruit","are distracted by wealth","have no understanding"],1],
      ["JAMB/WAEC","According to the Sermon on the Mount, the peacemakers shall be called",["prophets","children of God","rulers","priests"],1],
      ["JAMB/WAEC","Who interpreted Pharaoh's dreams in Egypt?",["Moses","Joseph","Aaron","Joshua"],1],
      ["JAMB/WAEC","The covenant between God and Abraham included the promise that",["his descendants would become a great nation","he would rule Egypt","he would build the temple","he would lead Israel out of Babylon"],0],
      ["JAMB/WAEC","In Acts, the first Christian martyr was",["Peter","Stephen","James","Barnabas"],1],
      ["JAMB/WAEC","The council held in Jerusalem in Acts 15 discussed mainly",["the building of the temple","whether Gentile converts must observe the Mosaic law","the appointment of Roman governors","the division of the kingdom"],1],
      ["JAMB/WAEC","Jesus washed the disciples' feet to demonstrate",["political authority","humble service","military leadership","personal ambition"],1],
      ["JAMB/WAEC","In Paul's teaching, the greatest of faith, hope and love is",["faith","hope","love","all are equal"],2],
      ["JAMB/WAEC","Who succeeded Moses as leader of the Israelites?",["Caleb","Joshua","Aaron","Samuel"],1],
      ["JAMB/WAEC","The parable of the talents teaches the importance of",["burying one's abilities","faithful use of entrusted gifts","avoiding responsibility","seeking public praise"],1]
    ],
    "Literature": [
      ["JAMB/WAEC","The use of words that imitate natural sounds is called",["onomatopoeia","euphemism","paradox","metonymy"],0],
      ["JAMB/WAEC","A character who undergoes significant development during a story is described as",["static","dynamic","flat","minor"],1],
      ["JAMB/WAEC","The atmosphere or emotional feeling created in a literary work is its",["mood","plot","rhyme","setting"],0],
      ["JAMB/WAEC","A traditional story that explains the origin of a people or natural feature is a",["myth","sonnet","farce","epigram"],0],
      ["JAMB/WAEC","The repetition of consonant sounds at the beginning of nearby words is",["assonance","alliteration","enjambment","irony"],1],
      ["JAMB/WAEC","A poem that laments the death of a person is an",["ode","elegy","epic","ballad"],1],
      ["JAMB/WAEC","The struggle between opposing forces in a literary work is called",["conflict","resolution","exposition","diction"],0],
      ["JAMB/WAEC","A play that ends happily and often resolves its conflicts is generally a",["tragedy","comedy","melodrama","threnody"],1],
      ["JAMB/WAEC","The deliberate exaggeration of an idea for emphasis is",["litotes","hyperbole","paradox","understatement"],1],
      ["JAMB/WAEC","A narrator who knows the thoughts and feelings of all characters is",["first-person limited","omniscient","unreliable only","objective observer"],1]
    ],
    "Biology": [
      ["JAMB/WAEC","In a cross between Aa and aa, what percentage of the offspring is expected to show the dominant phenotype?",["0%","25%","50%","100%"],2],
      ["JAMB/WAEC","Which process produces genetically identical daughter cells?",["Meiosis","Mitosis","Fertilisation","Crossing over"],1],
      ["JAMB/WAEC","The functional unit of the lung where gaseous exchange occurs is the",["bronchus","alveolus","trachea","larynx"],1],
      ["JAMB/WAEC","Which part of the brain controls balance and coordination?",["Cerebrum","Cerebellum","Medulla","Hypothalamus"],1],
      ["JAMB/WAEC","The movement of water molecules through a selectively permeable membrane is",["diffusion","osmosis","active transport","transpiration"],1],
      ["JAMB/WAEC","Which organism is commonly used as an indicator of water pollution by organic waste?",["Lichen","Tubifex worm","Earthworm","Butterfly"],1],
      ["JAMB/WAEC","In humans, fertilisation normally takes place in the",["uterus","ovary","oviduct","cervix"],2],
      ["JAMB/WAEC","Which ecological pyramid is always upright?",["Pyramid of numbers","Pyramid of biomass","Pyramid of energy","All pyramids"],2],
      ["JAMB/WAEC","The main function of the xylem in flowering plants is to transport",["manufactured food","water and mineral salts","hormones only","oxygen"],1],
      ["JAMB/WAEC","Which blood vessel carries oxygenated blood from the lungs to the heart?",["Pulmonary artery","Pulmonary vein","Vena cava","Aorta"],1]
    ]
  };

  function resolveKey(name) {
    const keys = Object.keys(BANK);
    const exact = keys.find(k => k.toLowerCase() === name.toLowerCase());
    if (exact) return exact;
    if (name === "Literature")
      return keys.find(k => k.toLowerCase().includes("literature"));
    if (name === "Christian Religious Studies")
      return keys.find(k => k.toLowerCase().includes("christian") || k.toLowerCase() === "crs");
    return undefined;
  }

  for (const [name, items] of Object.entries(batch)) {
    const key = resolveKey(name);
    if (!key) {
      console.warn("MICAN batch: subject not found:", name);
      continue;
    }
    if (!BANK[key].senior) BANK[key].senior = [];
    for (const item of items) {
      if (!BANK[key].senior.some(q => q[1] === item[1])) {
        BANK[key].senior.push(item);
      }
    }
  }
})();



// MICAN_JAMB_WAEC_BATCH_2026H
(function () {
  const batch = {
    "Mathematics": [
      ["JAMB/WAEC","Solve 5x + 3 = 2x + 18.",["3","5","7","9"],1],
      ["JAMB/WAEC","Find the eighth term of the geometric progression 3, 6, 12, 24, ...",["192","256","384","768"],2],
      ["JAMB/WAEC","Calculate the simple interest on ₦5,000 at 8% per annum for 2 years.",["₦400","₦800","₦1,000","₦1,600"],1],
      ["JAMB/WAEC","Find the area of a circle whose radius is 14 cm. Use π = 22/7.",["154 cm²","308 cm²","616 cm²","1,232 cm²"],2],
      ["JAMB/WAEC","A right-angled triangle has sides 8 cm, 15 cm and 17 cm. Find the cosine of the angle opposite the side of length 8 cm.",["8/17","15/17","8/15","17/15"],1],
      ["JAMB/WAEC","y varies inversely as x. If y = 12 when x = 2, find y when x = 8.",["2","3","6","48"],1],
      ["JAMB/WAEC","Evaluate log₁₀ 1000.",["2","3","10","100"],1],
      ["JAMB/WAEC","The mean of 4, 7, 9, 10 and x is 8. Find x.",["8","9","10","12"],2],
      ["JAMB/WAEC","Convert 0.375 to a fraction in its lowest terms.",["3/4","3/8","5/8","7/8"],1],
      ["JAMB/WAEC","Find the equation of a straight line with gradient 3 passing through (2, 5).",["y = 3x - 1","y = 3x + 1","y = 2x + 3","y = 5x - 2"],0]
    ],
    "English Language": [
      ["JAMB/WAEC","Choose the option nearest in meaning to 'candid'.",["Secretive","Frank","Uncertain","Hostile"],1],
      ["JAMB/WAEC","Choose the opposite of 'expand'.",["Enlarge","Extend","Contract","Increase"],2],
      ["JAMB/WAEC","The committee ___ submitted its report.",["have","has","are","were"],1],
      ["JAMB/WAEC","Choose the correct completion: Hardly had he arrived ___ the rain started.",["than","when","while","then"],1],
      ["JAMB/WAEC","The expression 'a blessing in disguise' refers to",["a hidden danger","something that seems bad but turns out well","an obvious reward","a deliberate insult"],1],
      ["JAMB/WAEC","Choose the correctly spelt word.",["Conscience","Concience","Consciense","Consience"],0],
      ["JAMB/WAEC","Which word is a conjunction in this sentence: 'She studied hard because she wanted to succeed'?",["studied","hard","because","succeed"],2],
      ["JAMB/WAEC","Choose the correct option: The news ___ encouraging.",["are","were","is","have"],2],
      ["JAMB/WAEC","A statement that appears self-contradictory but contains a truth is a",["paradox","pun","simile","euphemism"],0],
      ["JAMB/WAEC","Choose the correct plural form of 'criterion'.",["criterions","criterias","criteria","criteriones"],2]
    ],
    "Physics": [
      ["JAMB/WAEC","A 10 kg object is acted upon by a resultant force of 30 N. Calculate its acceleration.",["0.3 m/s²","3 m/s²","20 m/s²","300 m/s²"],1],
      ["JAMB/WAEC","A stone is dropped from rest and falls for 3 seconds. Calculate the distance fallen, taking g = 10 m/s².",["15 m","30 m","45 m","90 m"],2],
      ["JAMB/WAEC","A 60 W lamp is used for 5 hours. How much electrical energy does it consume?",["12 Wh","65 Wh","300 Wh","3,000 Wh"],2],
      ["JAMB/WAEC","A wave travels at 340 m/s and has a frequency of 170 Hz. Find its wavelength.",["0.5 m","2 m","170 m","510 m"],1],
      ["JAMB/WAEC","Which phenomenon explains the splitting of white light into its component colours?",["Reflection","Diffraction","Dispersion","Interference"],2],
      ["JAMB/WAEC","A 12 V battery supplies a current of 2 A. Calculate its electrical power.",["6 W","10 W","14 W","24 W"],3],
      ["JAMB/WAEC","The SI unit of capacitance is the",["tesla","farad","henry","weber"],1],
      ["JAMB/WAEC","Which instrument is used to measure relative humidity?",["Barometer","Hygrometer","Thermometer","Anemometer"],1],
      ["JAMB/WAEC","A convex lens forms a real image when the object is placed",["between the lens and its focus","at the optical centre","beyond its focal point","at infinity only"],2],
      ["JAMB/WAEC","The upward force exerted by a fluid on an immersed body is called",["friction","upthrust","tension","centripetal force"],1]
    ],
    "Chemistry": [
      ["JAMB/WAEC","What is the mass of 0.5 mole of sodium hydroxide? (Na = 23, O = 16, H = 1)",["10 g","20 g","40 g","80 g"],1],
      ["JAMB/WAEC","Which gas is produced at the cathode during the electrolysis of acidified water?",["Oxygen","Hydrogen","Chlorine","Nitrogen"],1],
      ["JAMB/WAEC","The number of particles in one mole of a substance is",["6.02 × 10²³","3.00 × 10⁸","9.81 × 10²","1.60 × 10⁻¹⁹"],0],
      ["JAMB/WAEC","Which of these substances is an amphoteric oxide?",["Na₂O","CO₂","Al₂O₃","SO₂"],2],
      ["JAMB/WAEC","The functional group present in alcohols is",["–COOH","–OH","–CHO","–COO–"],1],
      ["JAMB/WAEC","Which element is the most electronegative?",["Sodium","Chlorine","Fluorine","Carbon"],2],
      ["JAMB/WAEC","A reaction in which heat is released to the surroundings is described as",["endothermic","exothermic","reversible","neutral"],1],
      ["JAMB/WAEC","What is the chemical formula of ammonium sulphate?",["NH₄SO₄","(NH₄)₂SO₄","NH₄HSO₄","(NH₄)₂S"],1],
      ["JAMB/WAEC","Which technique is most suitable for obtaining pure crystals of copper(II) sulphate from its solution?",["Filtration only","Crystallisation","Decantation","Chromatography"],1],
      ["JAMB/WAEC","The catalyst used in the Haber process is mainly",["iron","nickel","platinum","manganese(IV) oxide"],0]
    ],
    "Government": [
      ["JAMB/WAEC","A political system in which sovereignty rests with the people is",["autocracy","democracy","oligarchy","monarchy"],1],
      ["JAMB/WAEC","The process of removing a public officer from office for misconduct through a constitutional procedure is",["delegation","impeachment","ratification","censorship"],1],
      ["JAMB/WAEC","Which of these is a source of revenue for local government?",["Customs duties","Personal income tax only","Market and motor-park fees","Foreign exchange reserves"],2],
      ["JAMB/WAEC","The main purpose of a constitution is to",["abolish political parties","provide the basic framework for government","replace all customary laws","give unlimited power to one leader"],1],
      ["JAMB/WAEC","A state is recognised in international law when it has population, territory, government and",["a national airline","sovereignty","a large army","one political party"],1],
      ["JAMB/WAEC","The process of transferring authority from central government to lower levels is",["decentralisation","nationalisation","privatisation","colonisation"],0],
      ["JAMB/WAEC","Which of these best describes public opinion?",["The views held by members of the public on issues","The private decision of a judge","The policy of one ministry","The personal view of a monarch"],0],
      ["JAMB/WAEC","A political party's manifesto is a document that states its",["court judgments","policies and programmes","membership ages only","electoral offences"],1],
      ["JAMB/WAEC","The African Union replaced the",["ECOWAS","OAU","UN","Commonwealth"],1],
      ["JAMB/WAEC","The principle that government actions must have legal authority is known as",["rule by decree","constitutionalism","nepotism","militarism"],1]
    ],
    "Christian Religious Studies": [
      ["JAMB/WAEC","In Genesis, the sign of God's covenant with Noah was the",["rainbow","burning bush","pillar of fire","circumcision"],0],
      ["JAMB/WAEC","Who was the mother of Samuel?",["Ruth","Hannah","Deborah","Elizabeth"],1],
      ["JAMB/WAEC","The prophet who challenged the prophets of Baal on Mount Carmel was",["Elisha","Isaiah","Elijah","Jeremiah"],2],
      ["JAMB/WAEC","Jesus' response to the question about paying taxes to Caesar emphasised",["refusing every tax","giving Caesar what belongs to Caesar and God what belongs to God","obeying rulers without question","replacing Roman coins"],1],
      ["JAMB/WAEC","In the book of Acts, the conversion of Cornelius demonstrated that",["the gospel was only for Jews","Gentiles could also receive the Holy Spirit","the apostles rejected all Gentiles","circumcision was required before hearing the gospel"],1],
      ["JAMB/WAEC","Who was the Roman governor who presided over Jesus' trial?",["Herod Antipas","Pontius Pilate","Felix","Festus"],1],
      ["JAMB/WAEC","The Beatitudes are found in the",["Sermon on the Mount","parable of the talents","journey to Emmaus","letters to Timothy"],0],
      ["JAMB/WAEC","According to Paul's teaching, Christians form one body with",["many unrelated purposes","many members with different functions","one member only","no responsibility to one another"],1],
      ["JAMB/WAEC","Which king asked God for wisdom to govern Israel?",["Saul","David","Solomon","Ahab"],2],
      ["JAMB/WAEC","The Christian practice of sharing possessions in the early church is described in",["Acts 2","Genesis 12","Exodus 20","Revelation 1"],0]
    ],
    "Literature": [
      ["JAMB/WAEC","A contrast between what is expected and what actually happens is known as",["irony","assonance","rhyme","symbolism"],0],
      ["JAMB/WAEC","A long narrative poem celebrating heroic deeds is an",["epic","ode","elegy","sonnet"],0],
      ["JAMB/WAEC","The stage direction that tells an actor how to move or speak is an example of",["dramatic instruction","rhyme scheme","narrative voice","setting only"],0],
      ["JAMB/WAEC","The use of an object to represent a deeper idea is called",["symbolism","alliteration","onomatopoeia","enjambment"],0],
      ["JAMB/WAEC","A narrator whose account cannot be fully trusted is described as",["omniscient","unreliable","objective","dramatic"],1],
      ["JAMB/WAEC","The sequence of stressed and unstressed syllables in a poem creates its",["metre","setting","theme","prose"],0],
      ["JAMB/WAEC","A short humorous play intended to entertain is a",["farce","tragedy","elegy","epic"],0],
      ["JAMB/WAEC","The central idea explored in a literary work is its",["theme","plot","dialogue","stage"],0],
      ["JAMB/WAEC","When a sentence continues beyond the end of a poetic line without a pause, it is",["enjambment","caesura","refrain","allusion"],0],
      ["JAMB/WAEC","A conversation between two or more characters in a play is",["soliloquy","dialogue","aside","monologue"],1]
    ],
    "Biology": [
      ["JAMB/WAEC","Which organelle is the main site of aerobic respiration in a cell?",["Ribosome","Mitochondrion","Golgi body","Lysosome"],1],
      ["JAMB/WAEC","The part of the flower that develops into a fruit after fertilisation is the",["ovule","ovary","stigma","anther"],1],
      ["JAMB/WAEC","Which type of immunity results from receiving antibodies made by another organism?",["Active natural immunity","Passive immunity","Genetic immunity","Cellular respiration"],1],
      ["JAMB/WAEC","The process by which green plants lose water vapour mainly through their leaves is",["translocation","transpiration","respiration","germination"],1],
      ["JAMB/WAEC","Which of these is a vestigial structure in humans?",["Heart","Appendix","Liver","Kidney"],1],
      ["JAMB/WAEC","The transfer of pollen grains from anther to stigma is called",["fertilisation","pollination","germination","dispersal"],1],
      ["JAMB/WAEC","Which component of blood transports most oxygen?",["Platelets","Plasma","Haemoglobin in red blood cells","White blood cells"],2],
      ["JAMB/WAEC","The relationship in which both organisms benefit is called",["parasitism","mutualism","predation","competition"],1],
      ["JAMB/WAEC","Which part of the human eye controls the amount of light entering?",["Retina","Iris","Cornea","Optic nerve"],1],
      ["JAMB/WAEC","The basic unit of inheritance is the",["tissue","gene","organ","chromatid"],1]
    ]
  };

  function resolveKey(name) {
    const keys = Object.keys(BANK);
    const exact = keys.find(k => k.toLowerCase() === name.toLowerCase());
    if (exact) return exact;
    if (name === "Literature")
      return keys.find(k => k.toLowerCase().includes("literature"));
    if (name === "Christian Religious Studies")
      return keys.find(k => k.toLowerCase().includes("christian") || k.toLowerCase() === "crs");
    return undefined;
  }

  for (const [name, items] of Object.entries(batch)) {
    const key = resolveKey(name);
    if (!key) {
      console.warn("MICAN batch: subject not found:", name);
      continue;
    }
    if (!BANK[key].senior) BANK[key].senior = [];
    for (const item of items) {
      if (!BANK[key].senior.some(q => q[1] === item[1])) {
        BANK[key].senior.push(item);
      }
    }
  }
})();



// MICAN_JAMB_WAEC_BATCH_2026I
(function () {
  const batch = {
    "Mathematics": [
      ["JAMB/WAEC","Solve 4x - 7 = 2x + 9.",["6","7","8","9"],2],
      ["JAMB/WAEC","Find the sum of the first 12 terms of the progression 2, 5, 8, 11, ...",["210","216","222","228"],2],
      ["JAMB/WAEC","The ratio of boys to girls in a class is 3:5. If there are 64 students, how many are girls?",["24","32","40","48"],2],
      ["JAMB/WAEC","Solve 2x² - 7x + 3 = 0.",["x = 3 or 1/2","x = 2 or 3","x = -3 or -1/2","x = 1 or 6"],0],
      ["JAMB/WAEC","Two fair coins are tossed. What is the probability of obtaining exactly one head?",["1/4","1/3","1/2","3/4"],2],
      ["JAMB/WAEC","Evaluate sin 30° + cos 60°.",["0","1/2","1","2"],2],
      ["JAMB/WAEC","Find the compound interest on ₦10,000 for 2 years at 10% per annum, compounded annually.",["₦1,000","₦2,000","₦2,100","₦12,100"],2],
      ["JAMB/WAEC","Evaluate log₂ 8 + log₂ 4.",["4","5","6","7"],1],
      ["JAMB/WAEC","Find the determinant of the matrix [[4,1],[2,3]].",["8","9","10","12"],2],
      ["JAMB/WAEC","Differentiate y = 5x⁴ - 3x² + 7 with respect to x.",["20x³ - 6x","5x³ - 3x","20x⁴ - 6x²","20x³ - 3x"],0]
    ],
    "English Language": [
      ["JAMB/WAEC","Choose the option nearest in meaning to 'impartial'.",["Biased","Unfair","Neutral","Hostile"],2],
      ["JAMB/WAEC","Choose the opposite of 'scarce'.",["Rare","Abundant","Limited","Insufficient"],1],
      ["JAMB/WAEC","Each of the candidates ___ submitted the required documents.",["have","has","are","were"],1],
      ["JAMB/WAEC","No sooner had the bell rung ___ the students rushed out.",["when","then","than","while"],2],
      ["JAMB/WAEC","Choose the correct passive form of: 'The committee approved the proposal.'",["The proposal approved the committee.","The proposal was approved by the committee.","The committee was approved by the proposal.","The proposal has approve."],1],
      ["JAMB/WAEC","A person who speaks many languages is described as",["ambiguous","multilingual","anonymous","articulate"],1],
      ["JAMB/WAEC","Choose the correctly spelt word.",["Entrepreneur","Enterpreneur","Entreprenur","Entreprenuer"],0],
      ["JAMB/WAEC","In the sentence 'The boy ran quickly', the word 'quickly' functions as an",["adjective","adverb","noun","conjunction"],1],
      ["JAMB/WAEC","Choose the correct completion: She prefers reading ___ watching television.",["than","from","to","over than"],2],
      ["JAMB/WAEC","The expression 'to spill the beans' means to",["cook a meal","reveal a secret","waste food","make a promise"],1]
    ],
    "Physics": [
      ["JAMB/WAEC","A 2 kg object moving at 6 m/s is brought to rest. Calculate the magnitude of the change in its momentum.",["3 kg m/s","8 kg m/s","12 kg m/s","18 kg m/s"],2],
      ["JAMB/WAEC","A 500 W electric heater operates for 4 minutes. Calculate the energy consumed.",["120 J","2,000 J","12,000 J","120,000 J"],3],
      ["JAMB/WAEC","A force of 40 N acts on a body of mass 8 kg. What is its acceleration?",["4 m/s²","5 m/s²","8 m/s²","32 m/s²"],1],
      ["JAMB/WAEC","A sound wave has a speed of 330 m/s and a wavelength of 1.5 m. Find its frequency.",["110 Hz","220 Hz","330 Hz","495 Hz"],1],
      ["JAMB/WAEC","A 6 Ω resistor carries a current of 3 A. Calculate the potential difference across it.",["2 V","9 V","18 V","54 V"],2],
      ["JAMB/WAEC","Which of the following is a scalar quantity?",["Velocity","Acceleration","Force","Temperature"],3],
      ["JAMB/WAEC","The angle of incidence of a ray on a plane mirror is 35°. What is the angle between the incident and reflected rays?",["35°","55°","70°","90°"],2],
      ["JAMB/WAEC","A body has a mass of 4 kg and a kinetic energy of 200 J. Calculate its speed.",["5 m/s","10 m/s","20 m/s","50 m/s"],1],
      ["JAMB/WAEC","Which device converts mechanical energy directly into electrical energy?",["Electric motor","Generator","Transformer","Rectifier"],1],
      ["JAMB/WAEC","The half-life of a radioactive substance is 4 hours. What fraction remains after 12 hours?",["1/2","1/4","1/8","1/16"],2]
    ],
    "Chemistry": [
      ["JAMB/WAEC","What is the number of neutrons in an atom of sodium-23 with atomic number 11?",["11","12","23","34"],1],
      ["JAMB/WAEC","Calculate the percentage by mass of oxygen in water. (H = 1, O = 16)",["11.1%","50%","88.9%","94.1%"],2],
      ["JAMB/WAEC","Which substance is used as the electrolyte in a lead-acid car battery?",["Dilute sulphuric acid","Concentrated nitric acid","Sodium chloride solution","Ethanol"],0],
      ["JAMB/WAEC","What is the product of complete combustion of methane in excess oxygen?",["Carbon monoxide and water","Carbon dioxide and water","Carbon and hydrogen","Methanol and oxygen"],1],
      ["JAMB/WAEC","Which of these metals is commonly extracted by electrolysis of its molten compound?",["Iron","Copper","Aluminium","Zinc"],2],
      ["JAMB/WAEC","What is the pH of a neutral aqueous solution at 25°C?",["0","5","7","14"],2],
      ["JAMB/WAEC","Which allotrope of carbon is commonly used in electrodes because it conducts electricity?",["Diamond","Graphite","Fullerene only","Charcoal"],1],
      ["JAMB/WAEC","The reaction between an acid and a base to form salt and water is called",["oxidation","neutralisation","decomposition","polymerisation"],1],
      ["JAMB/WAEC","Which gas is commonly used in the manufacture of ammonia by the Haber process?",["Hydrogen","Carbon dioxide","Sulphur dioxide","Chlorine"],0],
      ["JAMB/WAEC","A substance that speeds up a chemical reaction without being permanently used up is a",["reactant","catalyst","solvent","precipitate"],1]
    ],
    "Government": [
      ["JAMB/WAEC","The power to make laws for a country is primarily vested in the",["judiciary","legislature","civil service","police"],1],
      ["JAMB/WAEC","A government in which religious leaders exercise political authority is called",["theocracy","plutocracy","democracy","federalism"],0],
      ["JAMB/WAEC","The right of a citizen to seek legal redress when government violates their rights is associated with",["rule of law","military rule","censorship","nepotism"],0],
      ["JAMB/WAEC","Which of these is a feature of a confederal system?",["A very powerful central government","Component units retain substantial sovereignty","No regional governments exist","The judiciary controls elections"],1],
      ["JAMB/WAEC","The main role of an opposition party in a democracy is to",["abolish the constitution","scrutinise and challenge government policies","control the courts","prevent all legislation"],1],
      ["JAMB/WAEC","A policy of non-alignment during the Cold War meant",["supporting only one superpower","avoiding formal alignment with either major power bloc","ending all international relations","joining every military alliance"],1],
      ["JAMB/WAEC","The term 'franchise' in electoral politics refers to the",["right to vote","right to own a business","power to appoint judges","right to form a court"],0],
      ["JAMB/WAEC","Which institution settles disputes between states in Nigeria?",["National Assembly","Supreme Court","Police Service Commission","Federal Executive Council"],1],
      ["JAMB/WAEC","The process of making public institutions answerable for their actions is called",["accountability","colonisation","separation","privatisation"],0],
      ["JAMB/WAEC","ECOWAS was established mainly to promote",["European integration","economic cooperation in West Africa","military rule in Africa","global currency control"],1]
    ],
    "Christian Religious Studies": [
      ["JAMB/WAEC","Who was sold by his brothers and later became a ruler in Egypt?",["Benjamin","Joseph","Judah","Reuben"],1],
      ["JAMB/WAEC","The commandment 'Honour your father and your mother' is found in",["the Ten Commandments","the Beatitudes","the Lord's Prayer","the parable of the sower"],0],
      ["JAMB/WAEC","Which judge of Israel was known for his great strength?",["Gideon","Samson","Deborah","Ehud"],1],
      ["JAMB/WAEC","In the parable of the lost sheep, the shepherd's response illustrates",["indifference to the lost","concern for the one who has gone astray","punishment without mercy","rejection of the community"],1],
      ["JAMB/WAEC","Who baptised Jesus in the River Jordan?",["Peter","John the Baptist","Andrew","Nicodemus"],1],
      ["JAMB/WAEC","The apostle who was formerly known as Saul was",["Paul","Thomas","Matthew","James"],0],
      ["JAMB/WAEC","In the account of creation, human beings were created in the image of",["angels","God","animals","the earth"],1],
      ["JAMB/WAEC","Which woman became queen and helped save the Jewish people in Persia?",["Ruth","Esther","Miriam","Martha"],1],
      ["JAMB/WAEC","Jesus taught that the greatest commandment is to love",["only one's family","God with all one's heart","only religious leaders","wealth above all"],1],
      ["JAMB/WAEC","The early Christians chose seven men to assist with the distribution of food so that the apostles could focus on",["military training","prayer and the ministry of the word","collecting taxes","building a palace"],1]
    ],
    "Literature": [
      ["JAMB/WAEC","A reference to a person, event or work outside the text is called",["allusion","illusion","elision","collusion"],0],
      ["JAMB/WAEC","A pause within a line of poetry is known as",["caesura","enjambment","refrain","stanza"],0],
      ["JAMB/WAEC","A character who opposes the main character is the",["antagonist","protagonist","persona","narrator"],0],
      ["JAMB/WAEC","The introductory section of a play is called the",["epilogue","prologue","climax","denouement"],1],
      ["JAMB/WAEC","A poem that praises a person, object or event is commonly called an",["ode","elegy","epitaph","dirge"],0],
      ["JAMB/WAEC","The use of a part to represent the whole is known as",["synecdoche","simile","parody","pun"],0],
      ["JAMB/WAEC","A story told within another story is described as a",["frame narrative","dramatic monologue","sonnet","tragedy"],0],
      ["JAMB/WAEC","The final resolution of the complications in a plot is the",["exposition","denouement","rising action","foreshadowing"],1],
      ["JAMB/WAEC","A speech delivered by a character to the audience while other characters supposedly do not hear is an",["aside","ode","epic","elegy"],0],
      ["JAMB/WAEC","The choice and use of words by a writer is known as",["diction","setting","plot","metre"],0]
    ],
    "Biology": [
      ["JAMB/WAEC","Which organ produces bile in humans?",["Pancreas","Liver","Gall bladder","Stomach"],1],
      ["JAMB/WAEC","The movement of manufactured food through the phloem is called",["transpiration","translocation","diffusion","guttation"],1],
      ["JAMB/WAEC","Which part of the female reproductive system receives the fertilised egg for implantation?",["Oviduct","Uterus","Ovary","Vagina"],1],
      ["JAMB/WAEC","An organism that feeds on dead and decaying organic matter is described as a",["producer","saprophyte","autotroph","predator"],1],
      ["JAMB/WAEC","Which of these is an example of a sex-linked disorder?",["Haemophilia","Malaria","Cholera","Tuberculosis"],0],
      ["JAMB/WAEC","The first trophic level in a food chain is occupied by",["herbivores","carnivores","producers","decomposers"],2],
      ["JAMB/WAEC","Which structure in the kidney selectively reabsorbs useful substances from the filtrate?",["Renal tubule","Ureter","Renal artery","Urinary bladder"],0],
      ["JAMB/WAEC","The opening and closing of stomata are controlled by",["xylem vessels","guard cells","root hairs","palisade cells"],1],
      ["JAMB/WAEC","Which of these diseases is caused by a virus?",["Tuberculosis","Malaria","Measles","Ringworm"],2],
      ["JAMB/WAEC","The loss of biodiversity in an ecosystem is most likely to",["increase ecological stability in every case","disrupt food webs and ecosystem balance","stop all competition","increase the number of all species"],1]
    ]
  };

  function resolveKey(name) {
    const keys = Object.keys(BANK);
    const exact = keys.find(k => k.toLowerCase() === name.toLowerCase());
    if (exact) return exact;
    if (name === "Literature")
      return keys.find(k => k.toLowerCase().includes("literature"));
    if (name === "Christian Religious Studies")
      return keys.find(k => k.toLowerCase().includes("christian") || k.toLowerCase() === "crs");
    return undefined;
  }

  let added = 0;
  let duplicates = 0;

  for (const [name, items] of Object.entries(batch)) {
    const key = resolveKey(name);
    if (!key) {
      console.warn("MICAN batch: subject not found:", name);
      continue;
    }
    if (!BANK[key].senior) BANK[key].senior = [];
    for (const item of items) {
      const question = String(item[1]).trim().toLowerCase();
      if (BANK[key].senior.some(q => String(q[1]).trim().toLowerCase() === question)) {
        duplicates++;
        continue;
      }
      BANK[key].senior.push(item);
      added++;
    }
  }
  console.log("MICAN batch 2026I: added", added, "questions; skipped", duplicates, "exact duplicates.");
})();



// MICAN_JAMB_WAEC_BATCH_2026J
(function () {
  const batch = {
    "Mathematics": [
      ["JAMB/WAEC","Solve 7x + 4 = 3x + 20.",["3","4","5","6"],1],
      ["JAMB/WAEC","Find the 12th term of the arithmetic progression 7, 11, 15, 19, ...",["47","49","51","55"],2],
      ["JAMB/WAEC","Calculate 35% of 240.",["72","80","84","96"],2],
      ["JAMB/WAEC","Solve x² - 9 = 0.",["x = 3 only","x = -3 only","x = ±3","x = ±9"],2],
      ["JAMB/WAEC","If 3ˣ = 81, find x.",["2","3","4","5"],2],
      ["JAMB/WAEC","Find the magnitude of the vector (6, 8).",["8","10","12","14"],1],
      ["JAMB/WAEC","Find the median of 3, 5, 8, 9 and 15.",["5","8","9","15"],1],
      ["JAMB/WAEC","Solve simultaneously: 2x + 3y = 13 and x + y = 5.",["x = 1, y = 4","x = 2, y = 3","x = 3, y = 2","x = 4, y = 1"],1],
      ["JAMB/WAEC","Find the total surface area of a cube of side 4 cm.",["16 cm²","48 cm²","64 cm²","96 cm²"],3],
      ["JAMB/WAEC","Differentiate y = x² + 3x - 5 with respect to x.",["2x + 3","x + 3","2x - 5","x² + 3"],0]
    ],
    "English Language": [
      ["JAMB/WAEC","Choose the option nearest in meaning to 'diligent'.",["Lazy","Hardworking","Careless","Uncertain"],1],
      ["JAMB/WAEC","Choose the opposite of 'hostile'.",["Aggressive","Unfriendly","Friendly","Violent"],2],
      ["JAMB/WAEC","The quality of the goods ___ satisfactory.",["are","were","is","have"],2],
      ["JAMB/WAEC","Choose the correct completion: Were I rich, I ___ build a hospital.",["will","would","shall","can"],1],
      ["JAMB/WAEC","Choose the correct indirect speech: She said, 'I have finished my work.'",["She said that she has finished her work.","She said that she had finished her work.","She said that I finished my work.","She says she had finished her work."],1],
      ["JAMB/WAEC","A person who studies the origin and development of words is an",["etymologist","entomologist","economist","ethnologist"],0],
      ["JAMB/WAEC","Choose the correctly spelt word.",["Maintenance","Maintainance","Maintanance","Maintenence"],0],
      ["JAMB/WAEC","In the sentence 'The extremely tall building collapsed', the word 'extremely' modifies",["building","collapsed","tall","the"],2],
      ["JAMB/WAEC","Choose the correct option: The accused was charged ___ theft.",["for","of","with","by"],2],
      ["JAMB/WAEC","The expression 'once in a blue moon' means",["every day","very rarely","twice a week","at night"],1]
    ],
    "Physics": [
      ["JAMB/WAEC","A 4 kg body moving at 5 m/s has what kinetic energy?",["10 J","20 J","40 J","50 J"],3],
      ["JAMB/WAEC","A force of 15 N moves an object 8 m in its direction. Calculate the work done.",["23 J","60 J","120 J","150 J"],2],
      ["JAMB/WAEC","A car increases its velocity from 10 m/s to 30 m/s in 5 seconds. Find its acceleration.",["2 m/s²","4 m/s²","5 m/s²","8 m/s²"],1],
      ["JAMB/WAEC","A 2 kW electric motor operates for 3 hours. How much energy does it consume?",["2 kWh","3 kWh","5 kWh","6 kWh"],3],
      ["JAMB/WAEC","Which property of a material describes its opposition to the flow of electric current?",["Conductance","Resistance","Capacitance","Inductance"],1],
      ["JAMB/WAEC","A ray of light travels from air into glass. It bends towards the normal because",["its frequency increases","its speed decreases","its wavelength increases","its speed increases"],1],
      ["JAMB/WAEC","A 100 g object displaces 40 cm³ of water. Find its density.",["0.4 g/cm³","2.5 g/cm³","4 g/cm³","40 g/cm³"],1],
      ["JAMB/WAEC","The time taken for one complete oscillation is called the",["frequency","amplitude","period","wavelength"],2],
      ["JAMB/WAEC","Which of these is an example of electromagnetic radiation?",["Sound wave","Water wave","Radio wave","Seismic wave"],2],
      ["JAMB/WAEC","A transformer has 500 turns in its primary coil and 100 turns in its secondary coil. If the primary voltage is 200 V, calculate the secondary voltage.",["20 V","40 V","100 V","1,000 V"],1]
    ],
    "Chemistry": [
      ["JAMB/WAEC","What is the relative molecular mass of H₂SO₄? (H = 1, S = 32, O = 16)",["49","64","98","100"],2],
      ["JAMB/WAEC","Which of these elements belongs to Group 18 of the periodic table?",["Sodium","Chlorine","Neon","Magnesium"],2],
      ["JAMB/WAEC","What is the oxidation number of nitrogen in NH₃?",["-3","+1","+3","+5"],0],
      ["JAMB/WAEC","Which gas is released when an ammonium salt is warmed with an alkali?",["Carbon dioxide","Ammonia","Hydrogen","Sulphur dioxide"],1],
      ["JAMB/WAEC","The process by which a solid changes directly into a gas is",["condensation","sublimation","evaporation","freezing"],1],
      ["JAMB/WAEC","Which of these compounds is an ester?",["CH₃COOH","CH₃COOCH₃","C₂H₅OH","CH₃CHO"],1],
      ["JAMB/WAEC","What is the charge on a sulphate ion?",["1-","2-","1+","2+"],1],
      ["JAMB/WAEC","Which method is suitable for separating coloured dyes in ink?",["Filtration","Chromatography","Decantation","Crystallisation"],1],
      ["JAMB/WAEC","In the periodic table, atomic radius generally decreases across a period from left to right because",["the number of shells increases","nuclear attraction increases","electrons are removed","atomic mass decreases"],1],
      ["JAMB/WAEC","Which of the following is a chemical change?",["Melting ice","Dissolving sugar","Rusting iron","Breaking glass"],2]
    ],
    "Government": [
      ["JAMB/WAEC","The right of a citizen to participate in public affairs is an aspect of",["political participation","judicial immunity","diplomatic privilege","economic isolation"],0],
      ["JAMB/WAEC","A government controlled by a small group of powerful people is called",["democracy","oligarchy","theocracy","federalism"],1],
      ["JAMB/WAEC","The main purpose of a public corporation is to",["provide public services or operate a public enterprise","contest general elections","interpret the constitution","replace the legislature"],0],
      ["JAMB/WAEC","The process of reviewing and changing a constitution according to its provisions is called",["amendment","impeachment","censorship","dissolution"],0],
      ["JAMB/WAEC","Which of these is a major function of the United Nations General Assembly?",["Electing every national president","Providing a forum for member states to discuss international issues","Controlling all national courts","Commanding every country's army"],1],
      ["JAMB/WAEC","The doctrine of popular sovereignty means that ultimate political authority belongs to",["the monarch","the people","the military","the civil service"],1],
      ["JAMB/WAEC","A by-election is usually held to",["elect a representative to fill a vacant seat","replace the constitution","appoint a chief justice","choose a new political system"],0],
      ["JAMB/WAEC","Which of these is an example of a fundamental human right?",["Right to commit a crime","Right to personal liberty subject to law","Right to ignore court orders","Right to control another citizen"],1],
      ["JAMB/WAEC","The policy of apartheid was historically associated with",["South Africa","Ghana","Nigeria","Senegal"],0],
      ["JAMB/WAEC","The main function of a country's foreign policy is to",["manage its relations with other countries","appoint local school principals","control every private business","replace domestic legislation"],0]
    ],
    "Christian Religious Studies": [
      ["JAMB/WAEC","Who led the Israelites across the River Jordan into the Promised Land?",["Moses","Joshua","Aaron","Samuel"],1],
      ["JAMB/WAEC","The prophet Nathan confronted King David over his sin involving",["Bathsheba and Uriah","the golden calf","the building of the ark","the census of Persia"],0],
      ["JAMB/WAEC","In the New Testament, the tax collector who climbed a sycamore tree to see Jesus was",["Matthew","Zacchaeus","Nicodemus","Bartimaeus"],1],
      ["JAMB/WAEC","The parable of the unforgiving servant teaches the importance of",["forgiving others","seeking revenge","accumulating wealth","avoiding strangers"],0],
      ["JAMB/WAEC","Who was the first king of Israel?",["David","Solomon","Saul","Hezekiah"],2],
      ["JAMB/WAEC","The apostle Thomas initially doubted the resurrection until",["he saw and encountered the risen Jesus","Paul wrote to him","Peter became king","the temple was rebuilt"],0],
      ["JAMB/WAEC","In Paul's teaching, the armour of God is discussed in",["Ephesians 6","Genesis 1","Luke 2","Acts 1"],0],
      ["JAMB/WAEC","Which woman served as a judge and prophetess in Israel?",["Deborah","Delilah","Jezebel","Naomi"],0],
      ["JAMB/WAEC","Jesus' entry into Jerusalem shortly before his crucifixion is commonly called",["the Transfiguration","the Triumphal Entry","the Ascension","the Pentecost"],1],
      ["JAMB/WAEC","The Christian teaching of reconciliation emphasises",["restoring a broken relationship","seeking personal revenge","rejecting forgiveness","avoiding responsibility"],0]
    ],
    "Literature": [
      ["JAMB/WAEC","A poem in which a speaker addresses an absent person or an abstract idea is an example of",["apostrophe","alliteration","assonance","parody"],0],
      ["JAMB/WAEC","The deliberate interruption of chronological order in a narrative is called",["analepsis or flashback","rhyme","resolution","exposition"],0],
      ["JAMB/WAEC","A character who undergoes little or no change during a story is described as",["dynamic","static","round","complex"],1],
      ["JAMB/WAEC","A humorous imitation of a serious literary work or style is called",["parody","elegy","epic","ode"],0],
      ["JAMB/WAEC","The repetition of vowel sounds in nearby words is",["assonance","alliteration","consonance","onomatopoeia"],0],
      ["JAMB/WAEC","A long speech by one character addressed to other characters is a",["monologue","aside","stage direction","refrain"],0],
      ["JAMB/WAEC","The contrast between a character's words and actual meaning is an example of",["verbal irony","simile","metre","personification"],0],
      ["JAMB/WAEC","The person or voice that tells a story is the",["narrator","antagonist","playwright","audience"],0],
      ["JAMB/WAEC","A recurring idea, image or phrase in a literary work is called a",["motif","climax","subplot","setting"],0],
      ["JAMB/WAEC","A traditional narrative poem that tells a story and is often intended to be sung is a",["ballad","sonnet","ode","epigram"],0]
    ],
    "Biology": [
      ["JAMB/WAEC","Which enzyme in saliva begins the digestion of starch?",["Pepsin","Amylase","Lipase","Trypsin"],1],
      ["JAMB/WAEC","The exchange of gases between the blood and body tissues occurs mainly by",["osmosis","diffusion","active transport","transpiration"],1],
      ["JAMB/WAEC","Which part of the brain regulates body temperature?",["Cerebellum","Hypothalamus","Medulla","Cerebrum"],1],
      ["JAMB/WAEC","The male reproductive cell in flowering plants is carried in the",["pollen grain","ovary","sepal","root hair"],0],
      ["JAMB/WAEC","Which type of cell division reduces the chromosome number by half?",["Mitosis","Meiosis","Binary fission","Budding"],1],
      ["JAMB/WAEC","A disease transmitted by the female Anopheles mosquito is",["cholera","malaria","tuberculosis","measles"],1],
      ["JAMB/WAEC","Which part of the blood is primarily responsible for defending the body against pathogens?",["Red blood cells","White blood cells","Platelets","Haemoglobin"],1],
      ["JAMB/WAEC","The association between a tapeworm and its human host is an example of",["mutualism","parasitism","commensalism","saprophytism"],1],
      ["JAMB/WAEC","Which plant tissue is responsible for transporting manufactured food?",["Xylem","Phloem","Epidermis","Cortex"],1],
      ["JAMB/WAEC","The gradual change in inherited characteristics of populations over generations is called",["respiration","evolution","excretion","succession"],1]
    ]
  };

  function resolveKey(name) {
    const keys = Object.keys(BANK);
    const exact = keys.find(k => k.toLowerCase() === name.toLowerCase());
    if (exact) return exact;
    if (name === "Literature")
      return keys.find(k => k.toLowerCase().includes("literature"));
    if (name === "Christian Religious Studies")
      return keys.find(k => k.toLowerCase().includes("christian") || k.toLowerCase() === "crs");
    return undefined;
  }

  let added = 0;
  let duplicates = 0;

  for (const [name, items] of Object.entries(batch)) {
    const key = resolveKey(name);
    if (!key) {
      console.warn("MICAN batch: subject not found:", name);
      continue;
    }
    if (!BANK[key].senior) BANK[key].senior = [];

    for (const item of items) {
      const question = String(item[1]).trim().toLowerCase();
      const exists = BANK[key].senior.some(
        q => String(q[1]).trim().toLowerCase() === question
      );
      if (exists) {
        duplicates++;
        continue;
      }
      BANK[key].senior.push(item);
      added++;
    }
  }

  console.log("MICAN batch 2026J: added", added, "questions; skipped", duplicates, "exact duplicates.");
})();



/* MICAN_JAMB_WAEC_BATCH_2026K */
(function () {
  const additions = {'Mathematics': [('JAMB/WAEC', 'If the roots of x² - 7x + 10 = 0 are α and β, find α² + β².', ['29', '49', '39', '19'], 0), ('JAMB/WAEC', 'Simplify (3√8 - √18) / √2.', ['3', '2', '4', '5'], 0), ('JAMB/WAEC', 'If log₂(x - 1) = 3, find x.', ['9', '7', '8', '6'], 0), ('JAMB/WAEC', 'Find the gradient of the line 3x + 2y - 8 = 0.', ['-3/2', '3/2', '-2/3', '2/3'], 0), ('JAMB/WAEC', 'Evaluate sin 30° cos 60° + cos 30° sin 60°.', ['1', '1/2', '√3/2', '0'], 0), ('JAMB/WAEC', 'Find the sum of the first 20 terms of an arithmetic progression with first term 3 and common difference 4.', ['820', '800', '780', '760'], 0), ('JAMB/WAEC', 'If f(x) = 2x² - 3x + 1, find f(-2).', ['15', '11', '9', '7'], 0), ('JAMB/WAEC', 'A bag contains 5 red and 3 blue balls. What is the probability of selecting a blue ball?', ['3/8', '5/8', '1/3', '1/5'], 0), ('JAMB/WAEC', 'Differentiate y = 4x³ - 5x² + 2x.', ['12x² - 10x + 2', '12x² - 5x + 2', '4x² - 10x + 2', '12x³ - 10x'], 0), ('JAMB/WAEC', 'Solve simultaneously: 2x + y = 11 and x - y = 1.', ['x=4, y=3', 'x=3, y=5', 'x=5, y=1', 'x=2, y=7'], 0)], 'English Language': [('JAMB/WAEC', "Choose the word nearest in meaning to 'meticulous'.", ['Careful', 'Careless', 'Hasty', 'Uncertain'], 0), ('JAMB/WAEC', "Choose the word opposite in meaning to 'obsolete'.", ['Modern', 'Ancient', 'Outdated', 'Useless'], 0), ('JAMB/WAEC', "Identify the clause in: 'Although he was tired, he completed the work.'", ['Although he was tired', 'He completed the work', 'Was tired', 'The work'], 0), ('JAMB/WAEC', 'Choose the correct option: Neither the principal nor the teachers _____ present.', ['were', 'was', 'is', 'has'], 0), ('JAMB/WAEC', "The expression 'to spill the beans' means to _____.", ['Reveal a secret', 'Waste food', 'Make a mistake', 'Start an argument'], 0), ('JAMB/WAEC', "Identify the figure of speech in 'The wind whispered through the trees.'", ['Personification', 'Hyperbole', 'Irony', 'Oxymoron'], 0), ('JAMB/WAEC', 'Choose the correctly punctuated sentence.', ['She asked, “Are you ready?”', 'She asked “Are you ready”.', 'She asked, Are you ready?', 'She asked “Are you ready?”.'], 0), ('JAMB/WAEC', 'Choose the correct completion: Hardly had the match begun _____ it started raining.', ['when', 'than', 'then', 'while'], 0), ('JAMB/WAEC', 'A person who studies the origin of words is an _____.', ['Etymologist', 'Entomologist', 'Ecologist', 'Archaeologist'], 0), ('JAMB/WAEC', "Choose the correct passive form: 'The committee approved the proposal.'", ['The proposal was approved by the committee.', 'The proposal is approving the committee.', 'The committee was approved by the proposal.', 'The proposal has approve.'], 0)], 'Physics': [('JAMB/WAEC', 'A body starts from rest and accelerates uniformly at 3 m/s² for 4 seconds. Find its final velocity.', ['12 m/s', '7 m/s', '16 m/s', '24 m/s'], 0), ('JAMB/WAEC', 'A 2 kg object moving at 5 m/s has kinetic energy of _____.', ['25 J', '10 J', '50 J', '5 J'], 0), ('JAMB/WAEC', 'A machine does 600 J of work in 20 seconds. Calculate its power.', ['30 W', '120 W', '600 W', '12 W'], 0), ('JAMB/WAEC', 'Two resistors of 4 Ω and 6 Ω are connected in series. Their total resistance is _____.', ['10 Ω', '2.4 Ω', '6 Ω', '24 Ω'], 0), ('JAMB/WAEC', 'A wave has frequency 50 Hz and wavelength 2 m. Find its speed.', ['100 m/s', '25 m/s', '52 m/s', '10 m/s'], 0), ('JAMB/WAEC', 'Which quantity remains constant for a freely falling body when air resistance is ignored?', ['Acceleration', 'Velocity', 'Kinetic energy', 'Momentum'], 0), ('JAMB/WAEC', 'A force of 20 N acts on a body of mass 5 kg. Find its acceleration.', ['4 m/s²', '15 m/s²', '25 m/s²', '100 m/s²'], 0), ('JAMB/WAEC', 'The image formed by a plane mirror is always _____.', ['Virtual and erect', 'Real and inverted', 'Real and erect', 'Virtual and inverted'], 0), ('JAMB/WAEC', 'The SI unit of electric charge is the _____.', ['Coulomb', 'Ampere', 'Volt', 'Ohm'], 0), ('JAMB/WAEC', 'A transformer has 200 turns in its primary coil and 50 in its secondary coil. If the primary voltage is 240 V, the secondary voltage is _____.', ['60 V', '120 V', '480 V', '960 V'], 0)], 'Chemistry': [('JAMB/WAEC', 'What is the oxidation number of sulphur in H₂SO₄?', ['+6', '+4', '+2', '-2'], 0), ('JAMB/WAEC', 'Which gas is produced when dilute hydrochloric acid reacts with zinc?', ['Hydrogen', 'Oxygen', 'Chlorine', 'Nitrogen'], 0), ('JAMB/WAEC', 'How many moles are present in 11 g of carbon dioxide? (C=12, O=16)', ['0.25 mol', '0.5 mol', '1 mol', '2 mol'], 0), ('JAMB/WAEC', 'Which of the following is an example of a homologous series?', ['Alkanes', 'Oxides', 'Salts', 'Acids'], 0), ('JAMB/WAEC', 'The bond formed by transfer of electrons is called _____.', ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'], 0), ('JAMB/WAEC', 'Which method is most suitable for separating ethanol from water?', ['Fractional distillation', 'Filtration', 'Decantation', 'Sublimation'], 0), ('JAMB/WAEC', 'A solution with pH 2 is _____.', ['Strongly acidic', 'Neutral', 'Weakly alkaline', 'Strongly alkaline'], 0), ('JAMB/WAEC', 'Which particle determines the atomic number of an element?', ['Proton', 'Neutron', 'Electron', 'Nucleon'], 0), ('JAMB/WAEC', 'What is the product at the cathode during electrolysis of molten sodium chloride?', ['Sodium', 'Chlorine', 'Hydrogen', 'Oxygen'], 0), ('JAMB/WAEC', 'Which of these elements belongs to Group  noble gases?', ['Neon', 'Sodium', 'Chlorine', 'Calcium'], 0)], 'Government': [('JAMB/WAEC', 'The principle of separation of powers is mainly intended to _____.', ['Prevent concentration of power', 'Promote dictatorship', 'Remove the judiciary', 'Abolish elections'], 0), ('JAMB/WAEC', 'A constitution that is difficult to amend is described as _____.', ['Rigid', 'Flexible', 'Unitary', 'Unwritten'], 0), ('JAMB/WAEC', 'The process by which citizens choose their representatives is called _____.', ['Election', 'Appointment', 'Delegation', 'Impeachment'], 0), ('JAMB/WAEC', 'Which institution interprets the constitution in a constitutional democracy?', ['Judiciary', 'Executive', 'Civil service', 'Political party'], 0), ('JAMB/WAEC', 'A system in which power is shared between central and regional governments is _____.', ['Federalism', 'Unitary system', 'Monarchy', 'Confederation'], 0), ('JAMB/WAEC', 'The right to vote in an election is known as _____.', ['Franchise', 'Veto', 'Mandate', 'Referendum'], 0), ('JAMB/WAEC', 'A government formed by two or more political parties is called _____.', ['Coalition government', 'Military government', 'Caretaker government', 'One-party government'], 0), ('JAMB/WAEC', 'The main function of an opposition party in a democracy is to _____.', ['Check and criticise government policies', 'Control the courts', 'Appoint ministers', 'Conduct the census'], 0), ('JAMB/WAEC', 'A referendum allows citizens to _____.', ['Vote directly on a specific issue', 'Choose judges', 'Appoint civil servants', 'Select traditional rulers'], 0), ('JAMB/WAEC', 'The civil service is expected to be politically _____.', ['Neutral', 'Partisan', 'Militant', 'Elective'], 0)], 'Christian Religious Studies': [('JAMB/WAEC', 'In the account of creation in Genesis, humanity was created in the image of _____.', ['God', 'Adam', 'Angels', 'Moses'], 0), ('JAMB/WAEC', "Who interpreted Pharaoh's dreams in Egypt?", ['Joseph', 'Moses', 'Aaron', 'Joshua'], 0), ('JAMB/WAEC', 'Which quality did the Good Samaritan demonstrate?', ['Compassion', 'Pride', 'Greed', 'Jealousy'], 0), ('JAMB/WAEC', 'According to the Beatitudes, the peacemakers shall be called _____.', ['Children of God', 'Kings of the earth', 'Prophets of Israel', 'Servants of Caesar'], 0), ('JAMB/WAEC', 'Who denied Jesus three times before the cock crowed?', ['Peter', 'John', 'James', 'Andrew'], 0), ('JAMB/WAEC', 'The fruit of the Spirit listed in Galatians includes _____.', ['Self-control', 'Revenge', 'Pride', 'Greed'], 0), ('JAMB/WAEC', 'Who was chosen to replace Judas Iscariot among the apostles?', ['Matthias', 'Barnabas', 'Stephen', 'Philip'], 0), ('JAMB/WAEC', 'In the parable of the prodigal son, the father represents _____.', ["God's forgiving love", 'Roman authority', 'The law of Moses', 'Earthly wealth'], 0), ('JAMB/WAEC', 'Which apostle was formerly known as Saul?', ['Paul', 'Peter', 'Thomas', 'Matthew'], 0), ('JAMB/WAEC', 'Jesus taught that the greatest commandment is to love _____.', ["God with all one's heart", 'Money above all things', "Only one's friends", 'Political leaders'], 0)], 'Literature in English': [('JAMB/WAEC', 'The struggle between opposing forces in a literary work is called _____.', ['Conflict', 'Setting', 'Mood', 'Diction'], 0), ('JAMB/WAEC', 'A character who changes significantly during a story is described as _____.', ['Dynamic', 'Static', 'Flat', 'Minor'], 0), ('JAMB/WAEC', 'A poem of fourteen lines is traditionally called a _____.', ['Sonnet', 'Ballad', 'Ode', 'Elegy'], 0), ('JAMB/WAEC', 'The voice speaking in a poem is the _____.', ['Persona', 'Playwright', 'Audience', 'Chorus'], 0), ('JAMB/WAEC', 'A humorous imitation of a serious literary style is called _____.', ['Parody', 'Tragedy', 'Elegy', 'Epic'], 0), ('JAMB/WAEC', 'The point at which tension reaches its highest level is the _____.', ['Climax', 'Exposition', 'Resolution', 'Prologue'], 0), ('JAMB/WAEC', 'A speech made by a character alone on stage, revealing inner thoughts, is a _____.', ['Soliloquy', 'Dialogue', 'Aside', 'Prologue'], 0), ('JAMB/WAEC', 'The use of hints about events that will happen later is called _____.', ['Foreshadowing', 'Flashback', 'Satire', 'Symbolism'], 0), ('JAMB/WAEC', 'A narrative in which characters and events represent wider ideas is an _____.', ['Allegory', 'Farce', 'Elegy', 'Ballad'], 0), ('JAMB/WAEC', 'The time and place in which a literary work occurs is its _____.', ['Setting', 'Plot', 'Theme', 'Tone'], 0)], 'Biology': [('JAMB/WAEC', 'Which organelle is responsible for modifying and packaging proteins?', ['Golgi apparatus', 'Ribosome', 'Nucleus', 'Lysosome'], 0), ('JAMB/WAEC', 'The movement of water molecules through a selectively permeable membrane is _____.', ['Osmosis', 'Diffusion', 'Active transport', 'Transpiration'], 0), ('JAMB/WAEC', 'Which blood component is mainly responsible for clotting?', ['Platelets', 'Red blood cells', 'Plasma', 'Lymphocytes'], 0), ('JAMB/WAEC', 'The functional unit of the kidney is the _____.', ['Nephron', 'Neuron', 'Alveolus', 'Villus'], 0), ('JAMB/WAEC', 'Which part of the flower develops into a fruit after fertilisation?', ['Ovary', 'Stigma', 'Anther', 'Petal'], 0), ('JAMB/WAEC', 'In humans, fertilisation normally occurs in the _____.', ['Fallopian tube', 'Uterus', 'Vagina', 'Cervix'], 0), ('JAMB/WAEC', 'Which ecological relationship benefits one organism while harming the other?', ['Parasitism', 'Mutualism', 'Commensalism', 'Neutralism'], 0), ('JAMB/WAEC', 'The process by which green plants lose water vapour mainly through their leaves is _____.', ['Transpiration', 'Respiration', 'Photosynthesis', 'Germination'], 0), ('JAMB/WAEC', 'Which nitrogenous base is found in RNA but not DNA?', ['Uracil', 'Thymine', 'Guanine', 'Cytosine'], 0), ('JAMB/WAEC', 'The observable characteristics of an organism are known as its _____.', ['Phenotype', 'Genotype', 'Allele', 'Genome'], 0)]};

  function resolveKey(name) {
    const keys = Object.keys(BANK);
    if (BANK[name]) return name;
    const n = name.toLowerCase();
    return keys.find(k => k.toLowerCase() === n) ||
      keys.find(k => n.includes("literature") && k.toLowerCase().includes("literature")) ||
      keys.find(k => n.includes("christian") && k.toLowerCase().includes("christian")) ||
      keys.find(k => n === "mathematics" && k.toLowerCase().includes("math")) ||
      keys.find(k => n === "english language" && k.toLowerCase().includes("english"));
  }
  let added = 0, skipped = 0;
  for (const [name, items] of Object.entries(additions)) {
    const key = resolveKey(name);
    if (!key) { console.warn("MICAN batch: subject not found:", name); continue; }
    BANK[key] ||= {};
    BANK[key].senior ||= [];
    const existing = new Set(BANK[key].senior.map(q => norm(q[1])));
    for (const q of items) {
      const signature = norm(q[1]);
      if (existing.has(signature)) { skipped++; continue; }
      BANK[key].senior.push(q);
      existing.add(signature);
      added++;
    }
  }
  console.log("MICAN Batch 2026K: added", added, "questions; skipped", skipped, "exact duplicates.");
})();



/* MICAN_CHALLENGE_BATCH_2026L */
(function () {
  const additions = {"Mathematics": [["JAMB/WAEC", "If 2x² - 5x - 3 = 0, find the sum of the reciprocals of its roots.", ["-5/3", "5/3", "-3/5", "3/5"], 0], ["JAMB/WAEC", "Evaluate the determinant of the matrix [[3, 2], [5, 4]].", ["2", "-2", "22", "12"], 0], ["JAMB/WAEC", "If tan θ = 3/4 and θ is acute, find sin 2θ.", ["24/25", "7/25", "12/25", "3/5"], 0], ["JAMB/WAEC", "Find the coefficient of x² in the expansion of (2x - 3)⁴.", ["216", "-216", "54", "-108"], 0], ["JAMB/WAEC", "A geometric progression has first term 3 and common ratio 2. Find the sum of its first 6 terms.", ["189", "192", "96", "126"], 0], ["JAMB/WAEC", "Evaluate ∫(6x² - 4x + 3) dx.", ["2x³ - 2x² + 3x + C", "18x³ - 8x² + 3x + C", "2x³ - 4x² + 3 + C", "6x³ - 2x² + 3x + C"], 0], ["JAMB/WAEC", "The equation of a circle has centre (2, -1) and radius 5. Find its equation.", ["(x - 2)² + (y + 1)² = 25", "(x + 2)² + (y - 1)² = 25", "(x - 2)² + (y + 1)² = 5", "(x + 2)² + (y + 1)² = 25"], 0], ["JAMB/WAEC", "A fair die is thrown twice. Find the probability that the sum is 9.", ["1/9", "1/6", "1/12", "1/18"], 0]], "English Language": [["JAMB/WAEC", "Choose the option that best completes: 'If I _____ about the meeting, I would have attended.'", ["had known", "have known", "knew", "would know"], 0], ["JAMB/WAEC", "Choose the sentence with correct subject-verb agreement.", ["The quality of the products is excellent.", "The quality of the products are excellent.", "The qualities of the product is excellent.", "The quality of products were excellent."], 0], ["JAMB/WAEC", "In the sentence 'No sooner had she arrived than the lights went out', the expression 'no sooner' requires which conjunction?", ["than", "when", "while", "because"], 0], ["JAMB/WAEC", "Choose the word nearest in meaning to 'equivocal'.", ["Ambiguous", "Certain", "Obvious", "Decisive"], 0], ["JAMB/WAEC", "Choose the word opposite in meaning to 'exonerate'.", ["Incriminate", "Acquit", "Absolve", "Pardon"], 0], ["JAMB/WAEC", "Identify the figure of speech in 'The silence was deafening.'", ["Oxymoron", "Simile", "Euphemism", "Alliteration"], 0], ["JAMB/WAEC", "Choose the correctly reported form of: He said, 'I am leaving tomorrow.'", ["He said that he was leaving the following day.", "He said that I am leaving tomorrow.", "He said he is leaving yesterday.", "He said that he had leave tomorrow."], 0], ["JAMB/WAEC", "In 'The accused was acquitted of the charge', 'acquitted' means _____.", ["Found not guilty", "Found guilty", "Sentenced to prison", "Asked to pay a fine"], 0]], "Physics": [["JAMB/WAEC", "A projectile is launched horizontally at 20 m/s from a 45 m high cliff. Taking g = 10 m/s², how far horizontally does it travel before landing?", ["60 m", "45 m", "90 m", "30 m"], 0], ["JAMB/WAEC", "A 4 Ω resistor carries a current of 3 A for 2 minutes. Calculate the heat produced.", ["4320 J", "1440 J", "720 J", "8640 J"], 0], ["JAMB/WAEC", "A 0.5 kg body moving at 8 m/s collides with a stationary 1.5 kg body. They move together. Find their common velocity.", ["2 m/s", "4 m/s", "6 m/s", "8 m/s"], 0], ["JAMB/WAEC", "An object is placed 30 cm from a converging lens of focal length 10 cm. Find the image distance.", ["15 cm", "20 cm", "30 cm", "10 cm"], 0], ["JAMB/WAEC", "A radioactive sample has a half-life of 5 hours. What fraction remains after 15 hours?", ["1/8", "1/4", "1/16", "1/2"], 0], ["JAMB/WAEC", "A 2 kg object is raised vertically through 5 m. Taking g = 10 m/s², calculate the gain in gravitational potential energy.", ["100 J", "50 J", "25 J", "200 J"], 0], ["JAMB/WAEC", "A wire of resistance 8 Ω is stretched to twice its original length without changing its volume. What is its new resistance?", ["32 Ω", "16 Ω", "8 Ω", "4 Ω"], 0], ["JAMB/WAEC", "A gas occupies 600 cm³ at 300 K. At constant pressure, what volume will it occupy at 450 K?", ["900 cm³", "750 cm³", "400 cm³", "1200 cm³"], 0]], "Chemistry": [["JAMB/WAEC", "What volume of oxygen at the same temperature and pressure is required to burn 10 cm³ of methane completely? CH₄ + 2O₂ → CO₂ + 2H₂O.", ["20 cm³", "10 cm³", "5 cm³", "40 cm³"], 0], ["JAMB/WAEC", "Calculate the oxidation number of manganese in KMnO₄.", ["+7", "+4", "+6", "+2"], 0], ["JAMB/WAEC", "How many grams of NaOH are needed to prepare 500 cm³ of a 0.2 mol/dm³ solution? (Na=23, O=16, H=1)", ["4 g", "2 g", "8 g", "10 g"], 0], ["JAMB/WAEC", "Which statement best explains why graphite conducts electricity?", ["It has delocalised electrons", "It contains mobile positive ions", "It is made of separate molecules", "Its carbon atoms are unbonded"], 0], ["JAMB/WAEC", "For the equilibrium N₂ + 3H₂ ⇌ 2NH₃, what happens when pressure is increased at constant temperature?", ["Equilibrium shifts to the right", "Equilibrium shifts to the left", "No shift occurs", "Ammonia decomposes completely"], 0], ["JAMB/WAEC", "Which compound gives a positive test with Fehling's solution?", ["Ethanal", "Propanone", "Benzene", "Ethanol"], 0], ["JAMB/WAEC", "A catalyst increases the rate of a reversible reaction by _____.", ["Lowering activation energy for both directions", "Increasing the equilibrium constant", "Increasing the enthalpy change", "Changing the final product"], 0], ["JAMB/WAEC", "Which type of reaction occurs when ethene reacts with bromine?", ["Addition", "Substitution", "Elimination", "Neutralisation"], 0]], "Government": [["JAMB/WAEC", "The doctrine of collective responsibility in a parliamentary system means that cabinet members must _____.", ["Publicly support agreed cabinet decisions", "Vote against every government bill", "Serve independently of parliament", "Be appointed by the judiciary"], 0], ["JAMB/WAEC", "Which feature most clearly distinguishes a presidential system from a parliamentary system?", ["Separation of executive and legislative tenure", "Fusion of executive and legislature", "Executive dependence on a confidence vote", "A ceremonial head of state only"], 0], ["JAMB/WAEC", "The principle of judicial review empowers courts to _____.", ["Declare unconstitutional actions invalid", "Write the national budget", "Conduct general elections", "Appoint members of parliament"], 0], ["JAMB/WAEC", "A pressure group differs from a political party mainly because it seeks to _____.", ["Influence policy without directly seeking governmental power", "Form the national government", "Present candidates for every election", "Replace the constitution"], 0], ["JAMB/WAEC", "In a federal state, residual powers are powers _____.", ["Not specifically assigned to the central government", "Reserved only for the judiciary", "Shared equally by all political parties", "Exercised exclusively by the armed forces"], 0], ["JAMB/WAEC", "The principle of rule of law requires that _____.", ["Government officials are subject to the law", "Leaders may act above the law", "Only citizens obey court orders", "Judges are controlled by political parties"], 0], ["JAMB/WAEC", "A bicameral legislature consists of _____.", ["Two chambers", "One chamber", "Three chambers", "Four chambers"], 0], ["JAMB/WAEC", "The main purpose of an independent electoral commission is to _____.", ["Promote credible and impartial elections", "Select candidates for political parties", "Control the judiciary", "Form the cabinet"], 0]], "Christian Religious Studies": [["JAMB/WAEC", "In Paul's teaching in 1 Corinthians 12, the church is compared to a body to emphasise _____.", ["Unity and diversity of spiritual gifts", "The superiority of one member", "The rejection of spiritual gifts", "The separation of believers"], 0], ["JAMB/WAEC", "At the Jerusalem Council in Acts 15, the apostles considered the question of _____.", ["Whether Gentile converts must observe the Mosaic law", "Who should become king of Israel", "The rebuilding of the temple", "The appointment of Roman governors"], 0], ["JAMB/WAEC", "In the parable of the talents, the servant who buried his talent was condemned mainly for _____.", ["Failing to use what had been entrusted to him", "Giving too much to the poor", "Losing money through trade", "Refusing to collect interest"], 0], ["JAMB/WAEC", "According to Romans 13, Christians are instructed to respect governing authorities because _____.", ["Authority has a place under God's order", "Every ruler is morally perfect", "Government replaces the church", "Civil laws are always identical to scripture"], 0], ["JAMB/WAEC", "The conversion of Saul on the road to Damascus demonstrated _____.", ["The transforming power of divine grace", "The military strength of Rome", "The end of missionary work", "The rejection of Gentile believers"], 0], ["JAMB/WAEC", "In James 2, faith without works is described as _____.", ["Dead", "Complete", "Invisible", "Perfect"], 0], ["JAMB/WAEC", "The Council of Jerusalem was significant to the early church because it addressed _____.", ["The admission of Gentile converts", "The rebuilding of Jerusalem's walls", "The selection of Israel's first king", "The division of Roman provinces"], 0], ["JAMB/WAEC", "In the story of Ananias and Sapphira, the central wrongdoing was _____.", ["Deception concerning their offering", "Refusal to travel abroad", "Disagreement over food", "Failure to attend a synagogue"], 0]], "Literature in English": [["JAMB/WAEC", "A narrator who knows the thoughts and feelings of all characters is described as _____.", ["Omniscient", "First-person limited", "Unreliable first-person", "Objective observer"], 0], ["JAMB/WAEC", "When the audience knows a fact that a character does not know, the technique is _____.", ["Dramatic irony", "Verbal irony", "Situational irony", "Comic relief"], 0], ["JAMB/WAEC", "A recurring image, phrase, or idea that develops a literary work is called a _____.", ["Motif", "Plot", "Setting", "Denouement"], 0], ["JAMB/WAEC", "The deliberate interruption of a sentence or line before its grammatical completion is called _____.", ["Enjambment", "Caesura", "Rhyme", "Alliteration"], 0], ["JAMB/WAEC", "A character whose main role is to contrast with another character is a _____.", ["Foil", "Protagonist", "Narrator", "Chorus"], 0], ["JAMB/WAEC", "The point at which the central conflict is finally settled is the _____.", ["Resolution", "Exposition", "Rising action", "Inciting incident"], 0], ["JAMB/WAEC", "A poem that mourns the death of a person is an _____.", ["Elegy", "Ode", "Epic", "Satire"], 0], ["JAMB/WAEC", "The use of an object to represent an abstract idea is known as _____.", ["Symbolism", "Onomatopoeia", "Assonance", "Paradox"], 0]], "Biology": [["JAMB/WAEC", "In a monohybrid cross between two heterozygous parents (Aa × Aa), what is the probability of a homozygous recessive offspring?", ["1/4", "1/2", "3/4", "1"], 0], ["JAMB/WAEC", "Which process ensures that the chromosome number remains constant from one generation to the next in sexually reproducing organisms?", ["Meiosis followed by fertilisation", "Mitosis alone", "Binary fission", "Budding"], 0], ["JAMB/WAEC", "In the nephron, ultrafiltration takes place mainly in the _____.", ["Glomerulus", "Loop of Henle", "Collecting duct", "Distal convoluted tubule"], 0], ["JAMB/WAEC", "Which ecological pyramid is always upright?", ["Pyramid of energy", "Pyramid of numbers", "Pyramid of biomass", "All pyramids"], 0], ["JAMB/WAEC", "A DNA template strand has the sequence TAC GGA. What is the corresponding mRNA sequence?", ["AUG CCU", "ATG CCT", "UAC GGA", "AUG GGA"], 0], ["JAMB/WAEC", "Which hormone lowers blood glucose concentration by promoting cellular uptake of glucose?", ["Insulin", "Glucagon", "Adrenaline", "Thyroxine"], 0], ["JAMB/WAEC", "In a population at Hardy-Weinberg equilibrium, if q = 0.2, what is the frequency of heterozygotes?", ["0.32", "0.04", "0.64", "0.16"], 0], ["JAMB/WAEC", "The main role of decomposers in an ecosystem is to _____.", ["Recycle nutrients from dead organic matter", "Produce sunlight", "Consume all primary producers", "Stop energy transfer"], 0]]};
  function resolveKey(name) {
    const keys = Object.keys(BANK);
    if (BANK[name]) return name;
    const n = name.toLowerCase();
    return keys.find(k => k.toLowerCase() === n) ||
      keys.find(k => n.includes("literature") && k.toLowerCase().includes("literature")) ||
      keys.find(k => n.includes("christian") && k.toLowerCase().includes("christian")) ||
      keys.find(k => n === "mathematics" && k.toLowerCase().includes("math")) ||
      keys.find(k => n === "english language" && k.toLowerCase().includes("english"));
  }
  function signature(x) {
    return String(x).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
  }
  let added = 0, skipped = 0;
  for (const [name, items] of Object.entries(additions)) {
    const key = resolveKey(name);
    if (!key) { console.warn("MICAN batch: subject not found:", name); continue; }
    BANK[key].senior ||= [];
    const existing = new Set(BANK[key].senior.map(q => signature(q[1])));
    for (const q of items) {
      const sig = signature(q[1]);
      if (existing.has(sig)) { skipped++; continue; }
      BANK[key].senior.push(q);
      existing.add(sig);
      added++;
    }
  }
  console.log("MICAN Batch 2026L: added", added, "questions; skipped", skipped, "exact duplicates.");
})();


/* MICAN_ADVANCED_BATCH_2026M */
(function () {
  const additions = {"Mathematics": [["JAMB/WAEC", "If log₃(x - 1) + log₃(x + 1) = 2, find the positive value of x.", ["√10", "3", "√8", "10"], 0], ["JAMB/WAEC", "For y = x³ - 6x² + 9x, at which value of x does the graph have a local maximum?", ["1", "2", "3", "0"], 0], ["JAMB/WAEC", "The first and third terms of a geometric progression are 6 and 54 respectively. Find its positive common ratio.", ["3", "9", "6", "2"], 0], ["JAMB/WAEC", "A committee of 3 people is selected from 8 people. How many different committees are possible?", ["56", "24", "336", "48"], 0], ["JAMB/WAEC", "If the roots of x² + px + 12 = 0 are 3 and 4, find p.", ["-7", "7", "12", "-12"], 0], ["JAMB/WAEC", "Evaluate the limit of (x² - 9)/(x - 3) as x approaches 3.", ["6", "3", "9", "0"], 0], ["JAMB/WAEC", "A sector of a circle has radius 7 cm and angle 90°. Find its area. (Use π = 22/7.)", ["38.5 cm²", "77 cm²", "154 cm²", "19.25 cm²"], 0], ["JAMB/WAEC", "The variance of the data 2, 4, 6, 8 is _____.", ["5", "4", "6", "8"], 0]], "English Language": [["JAMB/WAEC", "Choose the correct completion: 'Were the authorities to act promptly, the problem _____ avoided.'", ["could be", "could have", "will have", "would had been"], 0], ["JAMB/WAEC", "Choose the option that best explains 'to cut corners'.", ["To do something cheaply or carelessly", "To take a longer route", "To make a sharp turn", "To avoid making decisions"], 0], ["JAMB/WAEC", "Which sentence contains a dangling modifier?", ["Walking down the road, the rain began to fall.", "Walking down the road, I saw a friend.", "After studying, Ada completed the test.", "Having eaten, they left the room."], 0], ["JAMB/WAEC", "Choose the word nearest in meaning to 'pragmatic'.", ["Practical", "Theoretical", "Emotional", "Careless"], 0], ["JAMB/WAEC", "Choose the word opposite in meaning to 'mitigate'.", ["Aggravate", "Relieve", "Reduce", "Alleviate"], 0], ["JAMB/WAEC", "Choose the correct completion: 'Not only _____ the report, but she also presented it.'", ["did she write", "she wrote", "has she wrote", "she did wrote"], 0], ["JAMB/WAEC", "In the sentence 'The proposal was rejected on the grounds that it was impracticable', 'impracticable' means _____.", ["Impossible to carry out effectively", "Unpopular with everyone", "Too expensive to discuss", "Legally approved"], 0], ["JAMB/WAEC", "Which literary device is used in 'The classroom was a zoo'?", ["Metaphor", "Simile", "Personification", "Alliteration"], 0]], "Physics": [["JAMB/WAEC", "A 2 kg body moving at 10 m/s is brought to rest by a constant opposing force of 5 N. Calculate the stopping distance.", ["20 m", "10 m", "40 m", "5 m"], 0], ["JAMB/WAEC", "A spring of force constant 200 N/m is extended by 0.05 m. Calculate the elastic potential energy stored.", ["0.25 J", "0.5 J", "5 J", "10 J"], 0], ["JAMB/WAEC", "Resistors of 6 Ω and 3 Ω are connected in parallel. Find their equivalent resistance.", ["2 Ω", "9 Ω", "4.5 Ω", "18 Ω"], 0], ["JAMB/WAEC", "An object is placed 20 cm from a converging lens of focal length 15 cm. Find the image distance.", ["60 cm", "30 cm", "12 cm", "15 cm"], 0], ["JAMB/WAEC", "A radioactive substance has a half-life of 4 days. What percentage remains after 12 days?", ["12.5%", "25%", "6.25%", "50%"], 0], ["JAMB/WAEC", "A 0.2 kg ball moving at 15 m/s rebounds in the opposite direction at 10 m/s. Find the magnitude of its change in momentum.", ["5 kg m/s", "1 kg m/s", "3 kg m/s", "2 kg m/s"], 0], ["JAMB/WAEC", "A current of 2 A flows through a 12 V device for 5 minutes. Calculate the electrical energy consumed.", ["7200 J", "1200 J", "600 J", "1440 J"], 0], ["JAMB/WAEC", "A gas at 27°C is heated at constant volume until its pressure doubles. Find its final temperature in °C.", ["327°C", "54°C", "600°C", "300°C"], 0]], "Chemistry": [["JAMB/WAEC", "What mass of calcium carbonate is required to produce 4.4 g of carbon dioxide on complete thermal decomposition? (CaCO₃ = 100, CO₂ = 44)", ["10 g", "4.4 g", "20 g", "44 g"], 0], ["JAMB/WAEC", "A 25 cm³ sample of 0.1 mol/dm³ HCl neutralises 20 cm³ of NaOH. Find the concentration of NaOH.", ["0.125 mol/dm³", "0.08 mol/dm³", "0.10 mol/dm³", "0.20 mol/dm³"], 0], ["JAMB/WAEC", "Which condition favours the forward reaction in N₂O₄(g) ⇌ 2NO₂(g) when the system is heated?", ["Increase in temperature", "Decrease in temperature", "Increase in pressure", "Addition of a catalyst"], 0], ["JAMB/WAEC", "Which of the following has the highest first ionisation energy?", ["Neon", "Sodium", "Magnesium", "Aluminium"], 0], ["JAMB/WAEC", "What is the oxidation number of chromium in K₂Cr₂O₇?", ["+6", "+3", "+7", "+2"], 0], ["JAMB/WAEC", "Which product is formed when ethanol is oxidised completely under suitable conditions?", ["Ethanoic acid", "Ethene", "Ethane", "Ethanal only"], 0], ["JAMB/WAEC", "A gas occupies 250 cm³ at 100 kPa. What volume will it occupy at 200 kPa if temperature remains constant?", ["125 cm³", "500 cm³", "250 cm³", "100 cm³"], 0], ["JAMB/WAEC", "Which statement about a buffer solution is correct?", ["It resists significant changes in pH when small amounts of acid or base are added.", "It always has a pH of 7.", "It contains only a strong acid.", "It changes colour whenever water is added."], 0]], "Government": [["JAMB/WAEC", "In a parliamentary system, a successful vote of no confidence usually requires the government to _____.", ["Resign or seek a fresh mandate", "Dissolve the judiciary", "Cancel the constitution", "Suspend all political parties"], 0], ["JAMB/WAEC", "Which of the following is an example of delegated legislation?", ["Regulations made by a minister under authority of an Act", "A new constitution approved by referendum", "A judgment delivered by a court", "A manifesto published by a political party"], 0], ["JAMB/WAEC", "The principle of checks and balances allows each arm of government to _____.", ["Limit or scrutinise the powers of the others", "Perform all the functions of the others", "Operate without constitutional limits", "Replace elected representatives"], 0], ["JAMB/WAEC", "An electoral system based on the percentage of votes received by parties is called _____.", ["Proportional representation", "First-past-the-post", "Secret ballot", "Universal suffrage"], 0], ["JAMB/WAEC", "Which situation best illustrates political socialisation?", ["A young person learns political values through family and school", "A court interprets a statute", "A legislature passes a budget", "A government appoints ambassadors"], 0], ["JAMB/WAEC", "The main purpose of a bicameral legislature in a federal state may include _____.", ["Providing representation for different interests and regions", "Removing the need for elections", "Giving all legislative power to the executive", "Preventing public debate"], 0], ["JAMB/WAEC", "A state that derives its authority from the consent of the governed is based on _____.", ["Popular sovereignty", "Absolute monarchy", "Military supremacy", "Hereditary privilege"], 0], ["JAMB/WAEC", "The recall of an elected representative is a process through which _____.", ["Voters seek to remove the representative before the term ends", "A president appoints a new legislator", "A court rewrites the constitution", "A political party changes its manifesto"], 0]], "Christian Religious Studies": [["JAMB/WAEC", "In Acts 6, the selection of the seven was mainly intended to address _____.", ["Unequal distribution in the daily food assistance", "The appointment of a new high priest", "The rebuilding of the temple", "The collection of Roman taxes"], 0], ["JAMB/WAEC", "In Paul's teaching on the resurrection in 1 Corinthians 15, the resurrection of Christ is presented as _____.", ["The basis of Christian hope in resurrection", "Proof that death is permanent", "A replacement for faith", "A rejection of the gospel"], 0], ["JAMB/WAEC", "The parable of the persistent widow teaches the importance of _____.", ["Perseverance in prayer", "Seeking revenge", "Accumulating wealth", "Avoiding justice"], 0], ["JAMB/WAEC", "In Galatians, Paul's teaching on justification emphasises _____.", ["Faith in Christ rather than reliance on works of the law", "Salvation through wealth", "The superiority of one ethnic group", "The rejection of grace"], 0], ["JAMB/WAEC", "When Jesus washed the disciples' feet, he demonstrated _____.", ["Humble service and leadership", "Political authority", "Military strength", "Religious isolation"], 0], ["JAMB/WAEC", "The conflict between Paul and Barnabas over John Mark resulted in _____.", ["Their separation into different missionary journeys", "The end of missionary activity", "The arrest of all the apostles", "The rejection of Gentile converts"], 0], ["JAMB/WAEC", "In the parable of the sheep and goats, judgement is linked with _____.", ["Practical care for people in need", "Public religious status", "Family wealth", "Political influence"], 0], ["JAMB/WAEC", "The Council of Jerusalem in Acts 15 affirmed that Gentile believers were not required to _____.", ["Undergo circumcision as a condition of salvation", "Believe in Jesus Christ", "Avoid idolatry", "Join the Christian community"], 0]], "Literature in English": [["JAMB/WAEC", "A narrator whose account cannot be fully trusted because of bias or limited understanding is called _____.", ["Unreliable narrator", "Omniscient narrator", "Objective narrator", "Dramatic persona"], 0], ["JAMB/WAEC", "The use of a part to represent the whole, as in 'all hands on deck', is _____.", ["Synecdoche", "Metonymy", "Hyperbole", "Irony"], 0], ["JAMB/WAEC", "A pause within a line of poetry, often marked by punctuation, is called _____.", ["Caesura", "Enjambment", "Refrain", "Couplet"], 0], ["JAMB/WAEC", "A tragic hero's error of judgement that contributes to their downfall is known as _____.", ["Hamartia", "Catharsis", "Peripeteia", "Anagnorisis"], 0], ["JAMB/WAEC", "The sudden reversal of a character's fortune in tragedy is called _____.", ["Peripeteia", "Anagnorisis", "Exposition", "Denouement"], 0], ["JAMB/WAEC", "When a character recognises an important truth about their identity or situation, it is _____.", ["Anagnorisis", "Hamartia", "Suspense", "Foreshadowing"], 0], ["JAMB/WAEC", "A poem that celebrates a person, event or idea in an elevated style is an _____.", ["Ode", "Elegy", "Satire", "Limerick"], 0], ["JAMB/WAEC", "The deliberate exaggeration of a statement for emphasis is _____.", ["Hyperbole", "Litotes", "Euphemism", "Onomatopoeia"], 0]], "Biology": [["JAMB/WAEC", "In a cross between AaBb and AaBb, assuming independent assortment, what is the probability of an offspring being aabb?", ["1/16", "1/8", "1/4", "3/16"], 0], ["JAMB/WAEC", "A population has 36% recessive phenotype under Hardy-Weinberg equilibrium. What is the frequency of the dominant allele?", ["0.4", "0.6", "0.36", "0.64"], 0], ["JAMB/WAEC", "Which stage of meiosis involves the separation of homologous chromosomes?", ["Anaphase I", "Anaphase II", "Metaphase II", "Telophase II"], 0], ["JAMB/WAEC", "The counter-current arrangement in the fish gill is important because it _____.", ["Maintains a diffusion gradient for oxygen uptake", "Prevents blood from entering the gills", "Stops water from flowing over the gills", "Raises the temperature of the blood"], 0], ["JAMB/WAEC", "Which part of the brain is chiefly responsible for regulating breathing and heartbeat?", ["Medulla oblongata", "Cerebrum", "Cerebellum", "Hypothalamus"], 0], ["JAMB/WAEC", "In an ecosystem, only about 10% of energy is commonly transferred from one trophic level to the next. The rest is mainly _____.", ["Lost through metabolic processes and heat", "Stored permanently in producers", "Converted into sunlight", "Transferred back to the soil unchanged"], 0], ["JAMB/WAEC", "Which process introduces new combinations of alleles during meiosis?", ["Crossing over", "Binary fission", "Budding", "Mitosis"], 0], ["JAMB/WAEC", "In a flowering plant, double fertilisation produces a zygote and _____.", ["Endosperm", "Pollen tube", "Seed coat", "Stigma"], 0]]};
  function resolveKey(name) {
    const keys = Object.keys(BANK);
    if (BANK[name]) return name;
    const n = name.toLowerCase();
    return keys.find(k => k.toLowerCase() === n) ||
      keys.find(k => n.includes("literature") && k.toLowerCase().includes("literature")) ||
      keys.find(k => n.includes("christian") && k.toLowerCase().includes("christian")) ||
      keys.find(k => n === "mathematics" && k.toLowerCase().includes("math")) ||
      keys.find(k => n === "english language" && k.toLowerCase().includes("english"));
  }
  function signature(x) {
    return String(x).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }
  let added = 0, skipped = 0;
  for (const [name, items] of Object.entries(additions)) {
    const key = resolveKey(name);
    if (!key) { console.warn("MICAN batch: subject not found:", name); continue; }
    BANK[key].senior ||= [];
    const existing = new Set(BANK[key].senior.map(q => signature(q[1])));
    for (const q of items) {
      const sig = signature(q[1]);
      if (existing.has(sig)) { skipped++; continue; }
      BANK[key].senior.push(q);
      existing.add(sig);
      added++;
    }
  }
  console.log("MICAN Batch 2026M: added", added, "questions; skipped", skipped, "exact duplicates.");
})();


/* MICAN_CHALLENGE_BATCH_2026N */
(function () {
  const additions = {"Mathematics": [["JAMB/WAEC", "If f(x) = x² - 4x + 7, find the minimum value of f(x).", ["3", "4", "7", "-3"], 0], ["JAMB/WAEC", "Solve 3^(2x-1) = 27.", ["x = 2", "x = 3", "x = 1", "x = 4"], 0], ["JAMB/WAEC", "If the sum of the first n terms of a sequence is Sₙ = n² + 3n, find its 10th term.", ["22", "23", "20", "13"], 0], ["JAMB/WAEC", "Find the equation of the line passing through (2, 3) and perpendicular to y = 2x + 1.", ["x + 2y - 8 = 0", "2x - y + 1 = 0", "x - 2y + 4 = 0", "2x + y - 7 = 0"], 0], ["JAMB/WAEC", "A point P divides the line joining A(1, 2) and B(7, 8) internally in the ratio 1:2. Find P.", ["(3, 4)", "(5, 6)", "(4, 5)", "(2, 3)"], 0], ["JAMB/WAEC", "If sin θ = 5/13 and θ is acute, find cos 2θ.", ["119/169", "120/169", "144/169", "25/169"], 0], ["JAMB/WAEC", "A box contains 4 white and 6 black balls. Two balls are drawn without replacement. Find the probability that both are white.", ["2/15", "4/25", "1/5", "1/3"], 0], ["JAMB/WAEC", "Find the coefficient of x³ in the expansion of (1 + 2x)⁵.", ["80", "40", "160", "20"], 0]], "English Language": [["JAMB/WAEC", "Choose the correct completion: 'Scarcely had the visitors arrived _____ the programme began.'", ["when", "than", "while", "since"], 0], ["JAMB/WAEC", "Choose the word nearest in meaning to 'intransigent'.", ["Uncompromising", "Flexible", "Generous", "Indifferent"], 0], ["JAMB/WAEC", "Choose the word opposite in meaning to 'ephemeral'.", ["Permanent", "Temporary", "Brief", "Momentary"], 0], ["JAMB/WAEC", "Which sentence contains a correctly used subjunctive form?", ["The teacher insisted that he be present.", "The teacher insisted that he is present.", "The teacher insisted that he was be present.", "The teacher insisted that he being present."], 0], ["JAMB/WAEC", "The expression 'to throw in the towel' means to _____.", ["Admit defeat", "Start a fight", "Change one's clothes", "Make a promise"], 0], ["JAMB/WAEC", "Identify the figure of speech in 'The White House issued a statement.'", ["Metonymy", "Simile", "Hyperbole", "Onomatopoeia"], 0], ["JAMB/WAEC", "Choose the correctly punctuated sentence.", ["The students, who had revised, passed the examination.", "The students who had revised passed, the examination.", "The students who, had revised passed the examination.", "The students who had revised, passed, the examination."], 0], ["JAMB/WAEC", "A statement that appears self-contradictory but may reveal a truth is a _____.", ["Paradox", "Euphemism", "Pun", "Litotes"], 0]], "Physics": [["JAMB/WAEC", "A 5 kg body is pulled by a horizontal force of 30 N against a frictional force of 5 N. Find its acceleration.", ["5 m/s²", "6 m/s²", "7 m/s²", "25 m/s²"], 0], ["JAMB/WAEC", "A stone is projected vertically upwards at 30 m/s. Taking g = 10 m/s², find the maximum height reached.", ["45 m", "30 m", "60 m", "90 m"], 0], ["JAMB/WAEC", "A 12 V battery supplies a current of 0.5 A for 10 minutes. Calculate the electrical energy supplied.", ["3600 J", "600 J", "720 J", "1200 J"], 0], ["JAMB/WAEC", "A 0.4 kg object moves in a circle of radius 2 m at 5 m/s. Find its centripetal force.", ["5 N", "2.5 N", "10 N", "20 N"], 0], ["JAMB/WAEC", "A wave travels 120 m in 0.4 s. If its frequency is 50 Hz, find its wavelength.", ["6 m", "3 m", "12 m", "2.4 m"], 0], ["JAMB/WAEC", "A 2 kg object at 6 m/s collides with a 4 kg object at rest. If they stick together, find their common speed.", ["2 m/s", "3 m/s", "4 m/s", "6 m/s"], 0], ["JAMB/WAEC", "A transformer has 500 primary turns and 100 secondary turns. If the primary voltage is 240 V, find the secondary voltage.", ["48 V", "120 V", "24 V", "60 V"], 0], ["JAMB/WAEC", "A metal block of mass 0.5 kg receives 2000 J of heat and its temperature rises by 20°C. Find its specific heat capacity.", ["200 J kg⁻¹ °C⁻¹", "100 J kg⁻¹ °C⁻¹", "400 J kg⁻¹ °C⁻¹", "800 J kg⁻¹ °C⁻¹"], 0]], "Chemistry": [["JAMB/WAEC", "What volume of 0.5 mol/dm³ NaOH is required to neutralise 25 cm³ of 0.2 mol/dm³ H₂SO₄? H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.", ["20 cm³", "10 cm³", "25 cm³", "40 cm³"], 0], ["JAMB/WAEC", "Calculate the mass of oxygen in 0.5 mole of O₂. (O = 16)", ["16 g", "8 g", "32 g", "4 g"], 0], ["JAMB/WAEC", "Which species is reduced in the reaction Zn + CuSO₄ → ZnSO₄ + Cu?", ["Cu²⁺", "Zn", "SO₄²⁻", "Zn²⁺"], 0], ["JAMB/WAEC", "Which element has the electron configuration 2,8,7?", ["Chlorine", "Sulphur", "Argon", "Phosphorus"], 0], ["JAMB/WAEC", "Which condition increases the yield of ammonia in the Haber process?", ["Increasing pressure", "Decreasing pressure", "Increasing temperature only", "Removing nitrogen"], 0], ["JAMB/WAEC", "What is the pH of a 0.001 mol/dm³ strong monoprotic acid, assuming complete ionisation?", ["3", "1", "2", "11"], 0], ["JAMB/WAEC", "Which compound is formed when ethanoic acid reacts with ethanol?", ["Ethyl ethanoate", "Ethanal", "Ethene", "Ethanamide"], 0], ["JAMB/WAEC", "Which method is most suitable for obtaining pure crystals of copper(II) sulphate from its solution?", ["Crystallisation", "Filtration", "Decantation", "Chromatography"], 0]], "Government": [["JAMB/WAEC", "The doctrine of parliamentary sovereignty means that _____.", ["Parliament is the supreme law-making authority within its constitutional system", "The executive can ignore all laws", "Courts must write legislation", "Political parties control every court"], 0], ["JAMB/WAEC", "Which of the following is a major feature of a confederation?", ["Member states retain substantial sovereignty", "The central government holds all powers", "Regional governments have no authority", "The judiciary controls the armed forces"], 0], ["JAMB/WAEC", "A government that obtains authority through a military coup is described as _____.", ["De facto government", "De jure government", "Coalition government", "Caretaker parliament"], 0], ["JAMB/WAEC", "The main function of an ombudsman is to _____.", ["Investigate complaints of maladministration", "Conduct national elections", "Interpret international treaties", "Command the armed forces"], 0], ["JAMB/WAEC", "Which electoral system is most likely to produce a legislature reflecting the percentage of votes won by each party?", ["Proportional representation", "First-past-the-post", "Block voting", "Two-round majority voting"], 0], ["JAMB/WAEC", "The concept of popular sovereignty locates ultimate political authority in _____.", ["The people", "The monarch", "The military", "The civil service"], 0], ["JAMB/WAEC", "A constitution is described as supreme when _____.", ["All laws and government actions must conform to it", "The president may suspend it at will", "Only the legislature is bound by it", "Traditional rulers interpret it exclusively"], 0], ["JAMB/WAEC", "Which of these is an example of a pressure group using a non-electoral method?", ["Organising a peaceful public demonstration", "Nominating candidates for parliament", "Forming a cabinet", "Conducting a presidential election"], 0]], "Christian Religious Studies": [["JAMB/WAEC", "In Acts 10, Peter's vision of the sheet containing different animals prepared him to _____.", ["Accept Gentiles as people God welcomes", "Return to fishing in Galilee", "Become high priest in Jerusalem", "Reject all non-Jewish believers"], 0], ["JAMB/WAEC", "Paul's teaching about the armour of God in Ephesians 6 encourages believers to _____.", ["Stand firm in spiritual struggle", "Seek political office", "Depend on physical weapons", "Avoid all community life"], 0], ["JAMB/WAEC", "In the parable of the unforgiving servant, Jesus emphasised that people should _____.", ["Forgive others as they have been forgiven", "Demand repayment from everyone", "Avoid showing mercy", "Forgive only wealthy people"], 0], ["JAMB/WAEC", "The dispute over food distribution in Acts 6 led to the appointment of seven men so that _____.", ["The apostles could focus on prayer and ministry of the word", "The church could stop helping widows", "The Roman authorities could control the church", "The temple could be rebuilt"], 0], ["JAMB/WAEC", "In Romans 12, Paul urges Christians to offer their bodies as _____.", ["A living sacrifice", "A political instrument", "A source of wealth", "A ceremonial object"], 0], ["JAMB/WAEC", "The conversion of Cornelius was significant because it showed that _____.", ["The gospel was also for Gentiles", "Only Jews could receive the Holy Spirit", "Peter had become a Roman official", "The early church rejected outsiders"], 0], ["JAMB/WAEC", "In 1 Corinthians 13, Paul identifies love as greater than faith and hope because _____.", ["Love endures as the greatest virtue", "Faith and hope are always sinful", "Love replaces all knowledge", "Hope is only for leaders"], 0], ["JAMB/WAEC", "The early Christians sharing their possessions in Acts 2 demonstrated _____.", ["Fellowship and concern for one another", "A compulsory Roman tax system", "The abolition of all private work", "The rejection of worship"], 0]], "Literature in English": [["JAMB/WAEC", "The technique of beginning a narrative in the middle of the action is called _____.", ["In medias res", "Flashback", "Foreshadowing", "Stream of consciousness"], 0], ["JAMB/WAEC", "A character who undergoes little or no development throughout a story is _____.", ["Static", "Dynamic", "Round", "Protagonist"], 0], ["JAMB/WAEC", "The contrast between what is expected and what actually happens is _____.", ["Situational irony", "Verbal irony", "Dramatic irony", "Personification"], 0], ["JAMB/WAEC", "A recurring contrast between light and darkness may function as _____.", ["Symbolism", "Onomatopoeia", "Assonance", "Rhyme"], 0], ["JAMB/WAEC", "The emotional release experienced by an audience at the end of a tragedy is called _____.", ["Catharsis", "Hamartia", "Peripeteia", "Anagnorisis"], 0], ["JAMB/WAEC", "A poem written in unrhymed iambic pentameter is commonly called _____.", ["Blank verse", "Free verse", "Heroic couplet", "Ballad"], 0], ["JAMB/WAEC", "The use of a mild expression in place of one considered harsh or unpleasant is _____.", ["Euphemism", "Hyperbole", "Paradox", "Sarcasm"], 0], ["JAMB/WAEC", "A dramatic speech in which a character addresses another character at length is a _____.", ["Monologue", "Soliloquy", "Aside", "Chorus"], 0]], "Biology": [["JAMB/WAEC", "In a dihybrid cross AaBb × AaBb, what is the probability of an offspring showing both dominant phenotypes?", ["9/16", "3/16", "1/16", "6/16"], 0], ["JAMB/WAEC", "Which process produces genetically different gametes through the independent arrangement of homologous chromosome pairs?", ["Independent assortment during meiosis I", "Mitosis", "Binary fission", "DNA replication alone"], 0], ["JAMB/WAEC", "In a food chain, if producers store 20,000 kJ of energy, approximately how much may reach the secondary consumers using the 10% rule?", ["200 kJ", "2,000 kJ", "20 kJ", "10,000 kJ"], 0], ["JAMB/WAEC", "Which structure in the human eye changes shape to focus near and distant objects?", ["Lens", "Cornea", "Retina", "Iris"], 0], ["JAMB/WAEC", "The main function of the pulmonary artery is to carry _____.", ["Deoxygenated blood from the heart to the lungs", "Oxygenated blood from the lungs to the heart", "Deoxygenated blood to the liver", "Oxygenated blood to the body"], 0], ["JAMB/WAEC", "Which type of selection favours individuals at both extremes of a trait and selects against the intermediate form?", ["Disruptive selection", "Directional selection", "Stabilising selection", "Artificial selection"], 0], ["JAMB/WAEC", "A mutation that changes a codon but does not change the amino acid is called a _____.", ["Silent mutation", "Frameshift mutation", "Nonsense mutation", "Missense mutation"], 0], ["JAMB/WAEC", "Which plant tissue transports manufactured food from leaves to other parts of the plant?", ["Phloem", "Xylem", "Cortex", "Epidermis"], 0]]};
  function resolveKey(name) {
    const keys = Object.keys(BANK);
    if (BANK[name]) return name;
    const n = name.toLowerCase();
    return keys.find(k => k.toLowerCase() === n) ||
      keys.find(k => n.includes("literature") && k.toLowerCase().includes("literature")) ||
      keys.find(k => n.includes("christian") && k.toLowerCase().includes("christian")) ||
      keys.find(k => n === "mathematics" && k.toLowerCase().includes("math")) ||
      keys.find(k => n === "english language" && k.toLowerCase().includes("english"));
  }
  function signature(x) {
    return String(x).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  }
  let added = 0, skipped = 0;
  for (const [name, items] of Object.entries(additions)) {
    const key = resolveKey(name);
    if (!key) { console.warn("MICAN batch: subject not found:", name); continue; }
    BANK[key].senior ||= [];
    const existing = new Set(BANK[key].senior.map(q => signature(q[1])));
    for (const q of items) {
      const sig = signature(q[1]);
      if (existing.has(sig)) { skipped++; continue; }
      BANK[key].senior.push(q);
      existing.add(sig);
      added++;
    }
  }
  console.log("MICAN Batch 2026N: added", added, "questions; skipped", skipped, "exact duplicates.");
})();


/* MICAN_ADVANCED_BATCH_2026O */
(function () {
  const additions = {"Mathematics": [["JAMB/WAEC", "Solve |2x - 3| = 7. What is the complete solution set?", ["{-2, 5}", "{-5, 2}", "{2, 5}", "{-2, 3}"], 0], ["JAMB/WAEC", "Find the coefficient of x⁴ in the expansion of (1 - 2x)⁶.", ["240", "-240", "96", "-96"], 0], ["JAMB/WAEC", "If 2x + 3y = 13 and 3x - 2y = 0, find x + y.", ["5", "4", "6", "3"], 0], ["JAMB/WAEC", "A bag contains 5 red and 4 green balls. Two are selected without replacement. Find the probability that both are red.", ["5/18", "5/9", "1/4", "10/81"], 0], ["JAMB/WAEC", "Find the stationary points of y = x² - 8x + 12.", ["At x = 4, y = -4", "At x = 8, y = 12", "At x = -4, y = 12", "At x = 2, y = -4"], 0], ["JAMB/WAEC", "If the sum of the interior angles of a polygon is 1440°, how many sides does it have?", ["10", "8", "12", "9"], 0], ["JAMB/WAEC", "The mean of five numbers is 12. If four of them are 8, 10, 14 and 15, find the fifth number.", ["13", "12", "11", "14"], 0], ["JAMB/WAEC", "A car depreciates by 10% of its value each year. If its initial value is ₦2,000,000, what is its value after two years?", ["₦1,620,000", "₦1,800,000", "₦1,600,000", "₦1,440,000"], 0]], "English Language": [["JAMB/WAEC", "Choose the correct completion: 'The committee recommended that the proposal _____ reconsidered.'", ["be", "is", "was", "being"], 0], ["JAMB/WAEC", "Choose the word nearest in meaning to 'obdurate'.", ["Stubborn", "Generous", "Timid", "Careless"], 0], ["JAMB/WAEC", "Choose the word opposite in meaning to 'lucid'.", ["Confusing", "Clear", "Intelligible", "Transparent"], 0], ["JAMB/WAEC", "Which sentence correctly uses the conditional perfect?", ["If she had studied, she would have passed.", "If she studied, she will have passed.", "If she has studied, she would pass yesterday.", "If she would study, she had passed."], 0], ["JAMB/WAEC", "The expression 'to read between the lines' means to _____.", ["Understand an implied meaning", "Read very quickly", "Skip difficult paragraphs", "Read aloud carefully"], 0], ["JAMB/WAEC", "Identify the figure of speech in 'He has a heart of stone.'", ["Metaphor", "Simile", "Alliteration", "Euphemism"], 0], ["JAMB/WAEC", "Choose the correctly completed sentence: 'Each of the candidates _____ submitted an application.'", ["has", "have", "are", "were"], 0], ["JAMB/WAEC", "A word that imitates a natural sound is an example of _____.", ["Onomatopoeia", "Irony", "Paradox", "Metonymy"], 0]], "Physics": [["JAMB/WAEC", "A 3 kg body moving at 4 m/s accelerates uniformly to 10 m/s. Calculate the change in its kinetic energy.", ["126 J", "84 J", "42 J", "150 J"], 0], ["JAMB/WAEC", "A projectile is fired at 20 m/s at an angle of 30° to the horizontal. Taking g = 10 m/s², find its time of flight.", ["2 s", "1 s", "4 s", "√3 s"], 0], ["JAMB/WAEC", "A 12 Ω resistor and an 8 Ω resistor are connected in parallel. Find their equivalent resistance.", ["4.8 Ω", "20 Ω", "9.6 Ω", "5 Ω"], 0], ["JAMB/WAEC", "A radioactive sample reduces to one-eighth of its original mass in 18 hours. Find its half-life.", ["6 hours", "3 hours", "9 hours", "12 hours"], 0], ["JAMB/WAEC", "A 0.02 m² surface experiences a force of 600 N normally. Calculate the pressure.", ["30,000 Pa", "12,000 Pa", "3,000 Pa", "60,000 Pa"], 0], ["JAMB/WAEC", "A 0.5 kg mass is attached to a spring of force constant 200 N/m. Find its period of oscillation using π = 3.14.", ["0.314 s", "0.157 s", "0.628 s", "1.57 s"], 0], ["JAMB/WAEC", "A 2 kW electric heater operates for 3 hours. How much electrical energy does it consume in kWh?", ["6 kWh", "5 kWh", "3 kWh", "9 kWh"], 0], ["JAMB/WAEC", "The critical angle of a material is 30°. Calculate its refractive index relative to air.", ["2", "1.5", "√2", "0.5"], 0]], "Chemistry": [["JAMB/WAEC", "What volume of 0.2 mol/dm³ HCl is required to neutralise 25 cm³ of 0.1 mol/dm³ Ca(OH)₂?", ["25 cm³", "12.5 cm³", "50 cm³", "10 cm³"], 0], ["JAMB/WAEC", "Calculate the empirical formula of a compound containing 40% carbon, 6.7% hydrogen and 53.3% oxygen. (C=12, H=1, O=16)", ["CH₂O", "C₂H₄O₂", "CHO", "CH₄O"], 0], ["JAMB/WAEC", "Which gas is liberated when an ammonium salt reacts with a strong alkali on warming?", ["Ammonia", "Hydrogen", "Nitrogen", "Carbon dioxide"], 0], ["JAMB/WAEC", "Which of the following is the strongest reducing agent among these metals?", ["Potassium", "Copper", "Silver", "Gold"], 0], ["JAMB/WAEC", "What is the oxidation number of nitrogen in NH₄⁺?", ["-3", "+3", "+5", "-1"], 0], ["JAMB/WAEC", "Which factor does not change the equilibrium constant of a reversible reaction?", ["Addition of a catalyst", "Change in temperature", "None of the listed factors", "Temperature change"], 0], ["JAMB/WAEC", "Which product is formed when propene undergoes addition of hydrogen in the presence of a suitable catalyst?", ["Propane", "Propyne", "Propanol", "Propanoic acid"], 0], ["JAMB/WAEC", "A gas occupies 400 cm³ at 27°C. What volume will it occupy at 127°C at constant pressure?", ["533.3 cm³", "600 cm³", "300 cm³", "800 cm³"], 0]], "Government": [["JAMB/WAEC", "Which principle requires public officials to explain and take responsibility for their decisions?", ["Accountability", "Sovereignty", "Legitimacy", "Federalism"], 0], ["JAMB/WAEC", "A government in which ministers are individually responsible to parliament for their departments is commonly associated with _____.", ["Parliamentary government", "Absolute monarchy", "Military rule", "Direct democracy"], 0], ["JAMB/WAEC", "Which of these is a major function of a constitution?", ["Defining and limiting government powers", "Selecting every political candidate", "Replacing all customary laws automatically", "Controlling private businesses"], 0], ["JAMB/WAEC", "The term 'bicameralism' refers to a legislature with _____.", ["Two chambers", "One chamber", "Three chambers", "Four chambers"], 0], ["JAMB/WAEC", "Which form of political participation involves citizens signing a petition?", ["Conventional civic participation", "Military intervention", "Judicial review", "Administrative adjudication"], 0], ["JAMB/WAEC", "A state whose authority is recognised under its own laws and by other states is described as _____.", ["A sovereign state", "A pressure group", "A political party", "A local council"], 0], ["JAMB/WAEC", "Which institution is primarily responsible for auditing public expenditure?", ["Auditor-General's office", "Electoral commission", "Central bank alone", "Political party secretariat"], 0], ["JAMB/WAEC", "The main purpose of a coalition government is to _____.", ["Allow parties to combine support to form a government", "Remove the need for a legislature", "Give the judiciary executive powers", "Prevent political negotiations"], 0]], "Christian Religious Studies": [["JAMB/WAEC", "In Acts 16, Paul and Silas were imprisoned at Philippi. What happened after they prayed and sang hymns?", ["An earthquake opened the prison doors", "The governor released them immediately", "The prison was converted into a church", "The soldiers joined their journey"], 0], ["JAMB/WAEC", "In Paul's teaching about spiritual gifts in 1 Corinthians 12, gifts are given primarily for _____.", ["The common good of the church", "Personal fame", "Political authority", "Competition among believers"], 0], ["JAMB/WAEC", "The parable of the rich fool warns against _____.", ["Trusting in accumulated wealth instead of being rich toward God", "Planning for the future", "Sharing possessions with others", "Working to provide for one's family"], 0], ["JAMB/WAEC", "In the account of the conversion of Lydia in Acts 16, Lydia was a seller of _____.", ["Purple cloth", "Olive oil", "Grain", "Fish"], 0], ["JAMB/WAEC", "Paul's teaching on the fruit of the Spirit is found in _____.", ["Galatians 5", "Romans 8", "Acts 2", "1 Peter 1"], 0], ["JAMB/WAEC", "The early church's decision to appoint deacons or assistants in Acts 6 helped to promote _____.", ["Fairness in the care of widows", "Military protection", "Roman taxation", "Temple sacrifices"], 0], ["JAMB/WAEC", "In the parable of the ten virgins, the central lesson is to _____.", ["Remain prepared", "Accumulate wealth", "Avoid attending celebrations", "Depend on other people's readiness"], 0], ["JAMB/WAEC", "According to the Sermon on the Mount, Jesus teaches that peacemakers are _____.", ["Children of God", "Rulers of Rome", "Judges of Israel", "Masters of the law"], 0]], "Literature in English": [["JAMB/WAEC", "The deliberate omission of conjunctions between successive clauses is called _____.", ["Asyndeton", "Polysyndeton", "Anaphora", "Epistrophe"], 0], ["JAMB/WAEC", "The repetition of a word or phrase at the beginning of successive clauses is _____.", ["Anaphora", "Epistrophe", "Chiasmus", "Litotes"], 0], ["JAMB/WAEC", "A poem that tells a story and often uses simple language and a regular rhythm is a _____.", ["Ballad", "Ode", "Elegy", "Sonnet"], 0], ["JAMB/WAEC", "The final section of a play that follows the main action is called the _____.", ["Epilogue", "Prologue", "Exposition", "Climax"], 0], ["JAMB/WAEC", "A character who serves as the central figure in a literary work is the _____.", ["Protagonist", "Antagonist", "Foil", "Confidant"], 0], ["JAMB/WAEC", "The repetition of consonant sounds at the beginning of nearby words is _____.", ["Alliteration", "Assonance", "Consonance", "Rhyme"], 0], ["JAMB/WAEC", "A speech addressed to someone who is absent or to an abstract idea is called _____.", ["Apostrophe", "Soliloquy", "Aside", "Dialogue"], 0], ["JAMB/WAEC", "The arrangement of events as they are presented in a narrative is known as _____.", ["Plot structure", "Setting", "Diction", "Theme"], 0]], "Biology": [["JAMB/WAEC", "In a population under Hardy-Weinberg equilibrium, the frequency of the recessive allele is 0.3. What percentage of the population is heterozygous?", ["42%", "9%", "49%", "30%"], 0], ["JAMB/WAEC", "Which structure prevents the backflow of blood from the ventricles into the atria?", ["Atrioventricular valves", "Semilunar valves", "Septum", "Chordae tendineae alone"], 0], ["JAMB/WAEC", "Which part of the chloroplast contains the enzymes responsible for the light-independent reactions?", ["Stroma", "Grana", "Thylakoid membrane", "Intermembrane space"], 0], ["JAMB/WAEC", "A mutation that inserts or deletes a nucleotide not in multiples of three may cause a _____.", ["Frameshift mutation", "Silent mutation", "Substitution only", "Chromosome duplication"], 0], ["JAMB/WAEC", "Which hormone stimulates the breakdown of glycogen into glucose in the liver?", ["Glucagon", "Insulin", "Oestrogen", "Progesterone"], 0], ["JAMB/WAEC", "Which type of immunity results from receiving ready-made antibodies?", ["Passive immunity", "Active immunity", "Cell-mediated immunity", "Innate immunity only"], 0], ["JAMB/WAEC", "The movement of mineral ions into root hair cells against a concentration gradient requires _____.", ["Active transport", "Osmosis", "Simple diffusion", "Transpiration"], 0], ["JAMB/WAEC", "Which evolutionary process increases the frequency of an advantageous inherited trait over generations?", ["Natural selection", "Genetic drift only", "Random mating", "Artificial cloning"], 0]]};
  function resolveKey(name) {
    const keys = Object.keys(BANK);
    if (BANK[name]) return name;
    const n = name.toLowerCase();
    return keys.find(k => k.toLowerCase() === n) ||
      keys.find(k => n.includes("literature") && k.toLowerCase().includes("literature")) ||
      keys.find(k => n.includes("christian") && k.toLowerCase().includes("christian")) ||
      keys.find(k => n === "mathematics" && k.toLowerCase().includes("math")) ||
      keys.find(k => n === "english language" && k.toLowerCase().includes("english"));
  }
  function signature(x) {
    return String(x).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
  }
  let added = 0, skipped = 0;
  for (const [name, items] of Object.entries(additions)) {
    const key = resolveKey(name);
    if (!key) { console.warn("MICAN batch: subject not found:", name); continue; }
    BANK[key].senior ||= [];
    const existing = new Set(BANK[key].senior.map(q => signature(q[1])));
    for (const q of items) {
      const sig = signature(q[1]);
      if (existing.has(sig)) { skipped++; continue; }
      BANK[key].senior.push(q);
      existing.add(sig);
      added++;
    }
  }
  console.log("MICAN Batch 2026O: added", added, "questions; skipped", skipped, "exact duplicates.");
})();

function getBankQuestion(subject, className, topic) {
    const subjectBank = BANK[subject];
    if (!subjectBank) {
      return makeQuestion(
        `Which of the following is an important area of ${subject}?`,
        [topic, "Unrelated activity", "Random guessing", "None of these"],
        0, subject, className, topic
      );
    }

    const safeClassName = String(className || "JSS1");
    const level = safeClassName.startsWith("JSS") ? "junior" : "senior";
    const questions = subjectBank[level] || subjectBank.junior || [];
    let matching = questions.filter(q =>
      topic === "Mixed" ||
      q[0] === "Mixed" ||
      q[0] === "JAMB" ||
      q[0] === "JAMB/WAEC" ||
      q[0].toLowerCase() === topic.toLowerCase()
    );

    if (!matching.length) matching = questions;
    if (!matching.length) matching = subjectBank.junior || [];

    const item = matching[randomInt(0, matching.length - 1)];
    return makeQuestion(item[1], item[2], item[3], subject, className, item[0]);
  }

  function renderTopics() {
    const subject = document.getElementById("micanGenSubject").value;
    const topicSelect = document.getElementById("micanGenTopic");
    const topics = SUBJECTS[subject] || ["Mixed"];

    topicSelect.innerHTML = topics.map(topic =>
      `<option value="${escapeHTML(topic)}">${escapeHTML(topic)}</option>`
    ).join("");
  }

  window.renderOfflineQuestionGenerator = function () {
    return `
      <details class="panel" id="micanGeneratorPanel">
        <summary>
          <b>⚡ MICAN Smart Question Generator</b>
          <span class="pill">FREE · OFFLINE</span>
        </summary>

        <p class="muted">
          Generate, edit and save multiple-choice questions offline.
          Always review questions before adding them to your question bank.
        </p>

        <div class="formgrid">
          <div>
            <label>Subject</label>
            <select id="micanGenSubject" onchange="micanUpdateGeneratorTopics()">
              ${Object.keys(SUBJECTS).map(s =>
                `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`
              ).join("")}
            </select>
          </div>

          <div>
            <label>Class</label>
            <select id="micanGenClass">
              <option>JSS1</option>
              <option>JSS2</option>
              <option>JSS3</option>
              <option>SS1</option>
              <option>SS2</option>
              <option>SS3</option>
            </select>
          </div>

          <div>
            <label>Topic</label>
            <select id="micanGenTopic">
              ${SUBJECTS["Mathematics"].map(topic =>
                `<option value="${escapeHTML(topic)}">${escapeHTML(topic)}</option>`
              ).join("")}
            </select>
          </div>

          <div>
            <label>Difficulty</label>
            <select id="micanGenDifficulty">
              <option>Easy</option>
              <option selected>Medium</option>
              <option>Hard</option>
            </select>
          </div>

          <div>
            <label>Number of questions</label>
            <input id="micanGenCount" type="number" min="1" max="50" value="10">
          </div>
        </div>

        <button type="button" id="micanGenerateButton">
          Generate Questions
        </button>

        <div id="micanGeneratorStatus" class="muted" style="margin-top:12px"></div>
        <div id="micanGeneratedPreview"></div>
      </details>
    `;
  };

  window.micanUpdateGeneratorTopics = function () {
    renderTopics();
  };

  window.micanGenerateQuestions = function () {
    const subject = document.getElementById("micanGenSubject").value;
    const topic = document.getElementById("micanGenTopic").value;
    const difficulty = document.getElementById("micanGenDifficulty").value;
    const className = document.getElementById("micanGenClass").value;
    const count = Number(document.getElementById("micanGenCount").value);

    if (!Number.isInteger(count) || count < 1 || count > 50) {
      alert("Choose between 1 and 50 questions.");
      return;
    }

    generatedQuestions = [];

    if (subject === "Mathematics") {
      const mathPool = Array.from({ length: 300 }, (_, i) =>
        mathQuestion(topic, difficulty, className, i)
      );
      const mathLevel = String(className || "JSS1").startsWith("JSS") ? "junior" : "senior";
      const mathExtras = (BANK["Mathematics"]?.[mathLevel] || [])
        .filter(q => q[0] === "Mixed")
        .map(q => makeQuestion(q[1], q[2], q[3], subject, className, q[0]));
      generatedQuestions = shuffle([...mathPool, ...mathExtras]).slice(0, count);
    } else if (subject === "English Language") {
      const englishPool = Array.from({ length: 300 }, (_, i) =>
        englishQuestion(topic, difficulty, className, i)
      );
      const englishLevel = String(className || "JSS1").startsWith("JSS") ? "junior" : "senior";
      const englishExtras = (BANK["English Language"]?.[englishLevel] || [])
        .filter(q => q[0] === "Mixed")
        .map(q => makeQuestion(q[1], q[2], q[3], subject, className, q[0]));
      generatedQuestions = shuffle([...englishPool, ...englishExtras]).slice(0, count);
    } else {
      const subjectBank = BANK[subject];
      const level = String(className || "JSS1").startsWith("JSS") ? "junior" : "senior";
      const pool = subjectBank ? (subjectBank[level] || subjectBank.junior || []) : [];
      let matching = pool.filter(q => topic === "Mixed" || q[0] === "Mixed" || q[0].toLowerCase() === topic.toLowerCase());
      if (!matching.length) matching = pool;

      const unique = [...new Map(matching.map(q => [q[1].trim().toLowerCase(), q])).values()];
      const selected = shuffle(unique).slice(0, count);

      generatedQuestions = selected.map(q =>
        makeQuestion(q[1], q[2], q[3], subject, className, q[0])
      );

      if (generatedQuestions.length < count) {
        alert("This topic currently has only " + generatedQuestions.length + " unique questions. More questions are needed for the selected amount.");
      }
    }

    
    if ((subject === "Mathematics" || subject === "English Language") &&
        !String(className).startsWith("JSS") && BANK[subject] && BANK[subject].senior) {
      const jambItems = BANK[subject].senior.filter(q => q[0] === "JAMB" || q[0] === "JAMB/WAEC");
      const selectedJamb = shuffle(jambItems).slice(0, Math.min(8, count));
      const convertedJamb = selectedJamb.map(q =>
        makeQuestion(q[1], q[2], q[3], subject, className, q[0])
      );
      if (convertedJamb.length) {
        generatedQuestions = generatedQuestions
          .slice(0, Math.max(0, count - convertedJamb.length))
          .concat(convertedJamb);
      }
    }

document.getElementById("micanGeneratorStatus").textContent =
      `${count} ${subject} questions generated for ${className}. Edit and review before saving.`;

    showGeneratedQuestions();
  };

  window.micanEditGenerated = function (index, field, value) {
    const q = generatedQuestions[index];
    if (!q) return;

    if (field === "text") q.text = value;
    if (field === "option" && Array.isArray(q.options)) {
      const parts = field.split(":");
      const optionIndex = Number(parts[1]);
      if (Number.isInteger(optionIndex) && optionIndex >= 0 && optionIndex < 4) {
        q.options[optionIndex] = value;
      }
    }
    if (field === "answer") q.answer = Number(value);
  };

  window.micanEditGeneratedOption = function (index, optionIndex, value) {
    if (!generatedQuestions[index]) return;
    generatedQuestions[index].options[optionIndex] = value;
  };

  window.micanEditGeneratedAnswer = function (index, value) {
    if (!generatedQuestions[index]) return;
    generatedQuestions[index].answer = Number(value);
  };

  function showGeneratedQuestions() {
    const preview = document.getElementById("micanGeneratedPreview");

    preview.innerHTML = generatedQuestions.map((q, index) => `
      <div class="item" style="margin-top:14px;padding:12px;border:1px solid var(--border,#ccc);border-radius:10px">
        <b>Question ${index + 1}</b>

        <label>Question text</label>
        <textarea rows="3" style="width:100%" oninput="micanEditGenerated(${index},'text',this.value)">${escapeHTML(q.text)}</textarea>

        ${q.options.map((option, i) => `
          <div style="margin-top:8px">
            <label>Option ${"ABCD"[i]}</label>
            <input style="width:100%" value="${escapeHTML(option)}"
              oninput="micanEditGeneratedOption(${index},${i},this.value)">
          </div>
        `).join("")}

        <div style="margin-top:10px">
          <label>Correct answer</label>
          <select style="width:100%" onchange="micanEditGeneratedAnswer(${index},this.value)">
            ${q.options.map((option, i) => `
              <option value="${i}" ${i === q.answer ? "selected" : ""}>
                ${"ABCD"[i]} — ${escapeHTML(option)}
              </option>
            `).join("")}
          </select>
        </div>

        <button type="button" class="secondary" onclick="micanSaveOneQuestion(${index})">
          Save this question
        </button>
        <span id="micanSaved${index}" class="muted"></span>
      </div>
    `).join("");

    if (generatedQuestions.length) {
      preview.innerHTML += `
        <button type="button" onclick="micanSaveAllQuestions()">
          Save all generated questions
        </button>
      `;
    }
  }

  window.micanSaveOneQuestion = async function (index) {
    const q = generatedQuestions[index];
    if (!q) return;

    if (!q.text.trim() || q.options.some(option => !String(option).trim())) {
      alert("Please complete the question and all four options.");
      return;
    }

    const status = document.getElementById("micanSaved" + index);
    if (status) status.textContent = "Saving...";

    try {
      await api("/api/questions", {
        method: "POST",
        body: JSON.stringify(q)
      });
      if (status) status.textContent = "Saved successfully.";
    } catch (error) {
      if (status) status.textContent = error.message || "Could not save.";
    }
  };

  window.micanSaveAllQuestions = async function () {
    const button = document.querySelector("#micanGeneratedPreview > button");
    if (button) button.disabled = true;

    let saved = 0;

    try {
      for (let i = 0; i < generatedQuestions.length; i++) {
        const status = document.getElementById("micanSaved" + i);
        if (status && status.textContent === "Saved successfully.") {
          saved++;
          continue;
        }

        await window.micanSaveOneQuestion(i);

        if (status && status.textContent === "Saved successfully.") {
          saved++;
        }
      }

      alert(`${saved} of ${generatedQuestions.length} questions saved.`);
    } finally {
      if (button) button.disabled = false;
    }
  };


  // Safe error handler for the question generator
  const originalMicanGenerateQuestions = window.micanGenerateQuestions;

  window.micanGenerateQuestions = function () {
    try {
      if (typeof originalMicanGenerateQuestions !== "function") {
        throw new Error("The question generator function did not load.");
      }

      return originalMicanGenerateQuestions.apply(this, arguments);
    } catch (error) {
      console.error("MICAN Generator Error:", error);

      const status = document.getElementById("micanGeneratorStatus");
      if (status) {
        status.textContent = "Generator error: " + error.message;
      }

      alert("Question generator error: " + error.message);
    }
  };


  // Reliable click handling for dynamically rendered generator buttons
  document.addEventListener("click", function (event) {
    const button = event.target.closest("#micanGenerateButton");
    if (!button) return;

    event.preventDefault();

    if (typeof window.micanGenerateQuestions !== "function") {
      alert("The question generator did not load. Please refresh the page.");
      return;
    }

    window.micanGenerateQuestions();
  });

})();
