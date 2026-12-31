const tooltipList = [
  {
    searchString: ["spm"],
    mainText: "Socialist Party of Mars",
    subText: "This is us: a democratic socialist party representing the Martian working class. Born out of the earliest labor struggles on Mars, we have long been the most popular socialist party on the Red Planet.",
    img: "img/spm_logo.png",
  },
  {
    searchString: ["mnlp"],
    mainText: "Martian National Liberal Party",
    subText: "A big-tent center-left to center-right party formed soon after the establishment of the Martian Parliament to represent the interests of the Marsian middle and upper classes, as well as moderate independentists.",
    img: "img/mnlp_logo.png",
  },
  {
    searchString: ["plfm"],
    mainText: "People's Liberation Front for Mars",
    subText: "The PLFM is the political wing of a broader constellation of radical left militants, drawing its main support from Martian miners. Ranging from moderate cells to uncompromising radicals, the PLFM generally adheres to MLM principles and rallies around Mao Zedong's 'On Guerrilla Warfare'.",
    img: "img/plfm_logo.png",
  },
  {
    searchString: ["ffm"],
    mainText: "Front for Mars",
    subText: "Born from a split within the PLFM, the Front for Mars is a national-syndicalist party that claims adherence to the principles of Sansepolcrismo and Sorelianism.",
    img: "img/ffm_logo.png",
  },
  {
    searchString: ["p"],
    mainText: "Phobos",
    subText: "An accelerationist party with both left-wing and right-wing factions. While relatively strong among the Martian upper class, the party lacks significant allies and currently finds itself isolated from mainstream politics.",
    img: "img/p_logo.png",
  },
  {
    searchString: ["pec"],
    mainText: "Pro-Earth Camp",
    subText: "Less a traditional party and more an extension of Earth's power on Mars, the PEC has governed since the establishment of the Martian Parliament, primarily protecting the interests of Earth-aligned business owners and space conglomerates.",
    img: "img/pec_logo.png",
  },

  {
    searchString: ["SOCIAL DEMOCRACY"],
    mainText: "Social Democracy",
    subText: "This ideology is a variant of <strong>Socialism</strong><br><br>Social democracy is a political philosophy that emerged from a split within the broader socialist tradition. Positioned on the reformist wing of the socialist spectrum, social democrats advocate for managing and reforming capitalism within a mixed economy rather than abolishing it. They seek to ensure social justice through a strong welfare state, regulation, and robust public services, pursuing these goals strictly through peaceful, parliamentary, and democratic means.",
    img: "img/social_democracy_ideology.png",
  },
  
  {
    searchString: ["LIBERALISM"],
    mainText: "Liberalism",
    subText: "Liberalism is a foundational political philosophy that originated during the Enlightenment. Liberalism fundamentally shifted political legitimacy away from absolute monarchy and divine right, grounding it instead in the social contract and natural rights. While its branches diverge on economic policy and state intervention, core liberal thought universally emphasizes the rule of law, constitutional government, freedom of speech and religion, and the protection of minority rights against majority overreach.",
    img: "img/liberalism_ideology.png",
  },
  
  {
    searchString: ["MARKET LIBERALISM"],
    mainText: "Market Liberalism",
    subText: "This ideology is a variant of <strong>Liberalism</strong><br><br>Market liberalism, commonly referred to as liberism or right-liberalism, is a political philosophy centered on individual liberty, private property, and free markets. It advocates for minimal state intervention in the economy, emphasizing fiscal discipline, extensive deregulation, the privatization of state assets, and strict constitutional limits on government economic authority.",
    img: "img/market_liberalism_ideology.png",
  },
  
  {
    searchString: ["MARXISM LENINISM MAOISM"],
    mainText: "Marxism-Leninism-Maoism",
    subText: "This ideology is a variant of <strong>Communism</strong><br><br>Marxism–Leninism–Maoism (MLM) is a political philosophy that synthesizes classical Marxist analysis, Leninist party organization, and Maoist strategy. Formally developed in the late 20th century, its proponents consider it the final stage of Marxist philosophy, asserting that its principles are universally applicable rather than limited to specific historical conditions. MLM emphasizes anti-imperialism and continuous class struggle to prevent capitalist restoration following a socialist revolution.",
    img: "img/maoism_ideology.png",
  },

  {
   searchString: ["ACCELLERATIONISM"],
    mainText: "Accellerationism",
    subText: "Accellerationism believes in the hastening of economic, social, and energetic developement, proposing that instead of avoiding the crises and challenges that developement may create, humanity should seek to slingshot off the momentum these provide. Following the crisis of Classical Accellerationism in the aftermath of the failures of electronic computing in reaching a digital singularity, most modern accellerationists (also neo-accellerationists or bio-accellerationists) subscribe to the works of Dr. Averie Gregory and her research on bio-computing.",
    img: "img/accellerationism_ideology.png",
  },

 {
   searchString: ["NATIONAL SYNDACALISM"],
    mainText: "National-Syndacalism",
    subText: "This ideology is a variant of <strong>Third Position</strong><br><br>National-Syndacalism is a protofascist ideology that takes inspiration from socialist syndacalism, fundamentally replacing internationalist class solidarity with interclass national solidarity. National-Syndacalists believe ",
    img: "img/natsyn_ideology.png",
  },
  
  {
    searchString: ["gclm"],
    mainText: "General Confederation of Labourers and Miners",
    subText: "The General Confederation of Labourers and Miners is an industrial syndicate primarily composed of miners and technicians. While the SPM acts as their chief legislative shield in parliament, we face intense competition from the radical PLFM for the minds of the most militant workers and in the mines.",
    img: "img/gclm_logo.png",
  },

  {
    searchString: ["mfpe"],
    mainText: "Martian Federation of Professional Employees",
    subText: "The Martian Federation of Professional Employees represents the white-collar workforce, including researchers, administrators, bureaucrats and planners. Though officially non-partisan and detached from overt party allegiances, the federation traditionally supports Marsist candidates. A vocal minority within their leadership quietly sympathizes with the agenda of P, though it remains completely unofficial.",
    img: "img/mfpe_logo.png",
  },

  {
    searchString: ["pma"],
    mainText: "Planetary Manufacturers Association",
    subText: "The Planetary Manufacturers Association represents independent business owners, transport syndicates, and local light-industrial consortia. It functions far more like a corporate trade cartel than a traditional labor union, yet it retains significant tax exemptions under that classification. The association makes no secret of its close ideological alignment with the liberal MNLP.",
    img: "img/pma_logo.png",
  }
];

const colourList = [
  { words: ["SPM", "spm"], colour: "#ED7158", style: "font-weight: bold;", transform: "SPM" },
  { words: ["MNLP", "mnlp"], colour: "#D3C24D", style: "font-weight: bold;", transform: "MNLP" },
  { words: ["PLFM", "plfm"], colour: "#540808", style: "font-weight: bold;", transform: "PLFM" },
  { words: ["FfM", "ffm"], colour: "#5C3F1A", style: "font-weight: bold;", transform: "FfM" },
  { words: ["P", "p"], colour: "#12DB95", style: "font-weight: bold;", transform: "P" },
  { words: ["PEC", "pec"], colour: "#22275C", style: "font-weight: bold;", transform: "PEC" },
  
  { words: ["SOCIAL DEMOCRACY", "Social Democracy"], colour: "#ED7158", style: "font-weight: bold;", transform: "Social Democracy" },
  { words: ["LIBERALISM", "Liberalism"], colour: "#D3C24D", style: "font-weight: bold;", transform: "Liberalism" },
  { words: ["MARKET LIBERALISM", "Market Liberalism"], colour: "#D3C24D", style: "font-weight: bold;", transform: "Market Liberalism" },
  { words: ["MARXISM LENINISM MAOISM", "Marxism Leninism Maoism"], colour: "#540808", style: "font-weight: bold;", transform: "Marxism–Leninism–Maoism" },
  { words: ["ACCELLERATIONISM", "Accellerationism"], colour: "#12DB95", style: "font-weight: bold;", transform: "Accellerationism" },
  { words: ["NATIONAL SYNDACALISM", "National Syndacalism"], colour: "#5C3F1A", style: "font-weight: bold;", transform: "National-Syndacalism" },

  { words: ["GCLM", "gclm"], colour: "#78344B", style: "font-weight: bold;", transform: "GCLM" },
  { words: ["MFPE", "mfpe"], colour: "#0086AB", style: "font-weight: bold;", transform: "MFPE" },
  { words: ["PMA", "pma"], colour: "#B88100", style: "font-weight: bold;", transform: "PMA" },
];
