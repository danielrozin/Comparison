/**
 * Names that Wikipedia uses for something else.
 *
 * The automatic lookup (image-service) takes the lead picture of the article
 * whose title is the entity's name. For these names that article is not about
 * what we compare: "Steam" is a geyser, "Signal" a Victorian painting,
 * "Obsidian" a rock. Checked on Wikipedia on 2026-12-26.
 *
 * The value is the right picture, or null when Wikipedia has none, and then the
 * page shows the letter tile. It applies by name, whatever the entity's slug
 * (the database has "steam", "steam-features" and "steam-infrastructure"). A
 * picture a page sets on another host still wins.
 */
const WIKIMEDIA = "https://thumb.wikimedia.org/wikipedia";

const SHARED_NAME_PICTURES: ReadonlyMap<string, string | null> = new Map([
  // Live TV services (28 Dec 2026): letter tiles, so an automatic lookup can't
  // bring in another subject's picture (Fubo and DirecTV share names with other things).
  ["directv", null],
  ["fubo", null],
  ["youtube tv", null],
  // Daily build 1 Jan 2027: "Sling TV" and "Grok" share names with other things (a sling, a
  // word from a novel); the two special operations units get tiles so no photo of people is used.
  // Four-field wave 1 Jan 2027: ideas and powders, where a looked-up picture would say nothing.
  ["honda odyssey", null], // an off-road buggy of the 1980s; ours is the minivan
  ["nominal gdp", null],
  ["real gdp", null],
  ["creatine hcl", null],
  ["creatine monohydrate", null],
  ["magnesium citrate", null],
  ["magnesium glycinate", null],
  ["vitamin c", null],
  ["vitamin d", null],
  ["d2 ergocalciferol", null],
  ["d3 cholecalciferol", null],
  ["sling tv", null],
  // Daily build 2 Jan 2027: letter tiles, so no office or storefront photo stands in for the software.
  ["turbotax", null],
  ["h&r block", null],
  ["grok", null],
  ["army rangers (75th ranger regiment)", null],
  ["green berets (u.s. army special forces command)", null],
  // Not announced: any picture would be a render or a different console
  ["playstation 6 (ps6)", null],
  // Daily build 29 Dec 2026: letter tiles. "Microsoft To Do" and "Todoist" would
  // bring app screenshots; GEICO and USAA head-office photos; Petco and PetSmart storefronts.
  // Security group 31 Dec 2026: "1Password" and "Kaspersky Internet Security" bring app screenshots.
  ["1password", null],
  ["kaspersky", null],
  ["kaspersky internet security", null],
  ["microsoft to do", null],
  ["todoist", null],
  ["geico", null],
  ["usaa", null],
  ["petco", null],
  ["petsmart", null],

  // Another subject has the title
  ["aura", null], // a list of meanings; ours is the identity protection service
  ["norton", null], // a list of meanings; ours is the security software
  ["amplitude", null], // the height of a wave; ours is the analytics company
  ["clover", null], // the plant; ours is the till
  ["drip", null], // a list of meanings; ours is the email tool
  ["greenhouse", null], // a glass house; ours is the hiring software
  ["gusto", null], // a list of meanings; ours is the payroll software
  ["intercom", null], // a door phone; ours is the support inbox
  ["klaviyo", null], // a photo of its office building
  ["lattice", null], // a list of meanings; ours is the HR software
  ["medium", null], // a list of meanings; ours is the publishing site
  ["pendo", null], // a Kenyan TV series; ours is the product analytics tool
  ["postscript", null], // the P.S. in a letter; ours is the text message tool
  ["sigma", null], // the Greek letter; ours is the analytics tool
  ["stripe", null], // a list of meanings; ours is the payments company
  ["wave", null], // the sea; ours is the accounting software
  ["basecamp", null], // a mountain camp; ours is the project app
  ["coda", null], // the end of a piece of music; ours is the document app
  ["confluence", null], // where two rivers meet; ours is the team wiki
  ["quip", null], // a witty remark; ours is the document app
  ["shortcut", null], // a computer shortcut; ours is the issue tracker
  ["aider", null], // a helper; ours is the coding tool
  ["chatgpt images", null], // the stored photo was made with the retired DALL-E
  ["framer", null], // someone who builds frames; ours is the website builder
  ["invision", null], // several companies; ours is the closed prototype tool
  ["opencloud", null],
  ["outlook", null], // a view or a forecast; ours is the mail service
  ["sketch", null], // a quick drawing; ours is the design app
  ["sweep", null], // a list of meanings; ours is the coding tool
  ["asana", null], // yoga poses; ours is the project management app
  ["brick", null], // a building brick; ours is the phone blocker
  ["carnival", `${WIKIMEDIA}/commons/thumb/4/4e/Carnival_Corporation_house_flag.svg/330px-Carnival_Corporation_house_flag.svg.png`], // the festival
  ["corvette", `${WIKIMEDIA}/commons/thumb/a/a2/2021_Chevrolet_Corvette_C8.jpg/330px-2021_Chevrolet_Corvette_C8.jpg`], // a warship
  ["fidelity", `${WIKIMEDIA}/commons/thumb/b/b8/245_Summer_Street_Boston_MA_cropped.jpeg/330px-245_Summer_Street_Boston_MA_cropped.jpeg`], // a carved capital in Venice
  ["ghost", `${WIKIMEDIA}/en/thumb/6/65/Ghost_%28blogging_platform%29_screenshot_%282013%29.png/330px-Ghost_%28blogging_platform%29_screenshot_%282013%29.png`], // an apparition
  ["java", `${WIKIMEDIA}/en/thumb/3/30/Java_programming_language_logo.svg/330px-Java_programming_language_logo.svg.png`], // the island
  ["kayak", `${WIKIMEDIA}/en/thumb/0/02/Kayak.com_screenshot.jpg/330px-Kayak.com_screenshot.jpg`], // boats
  ["linear", null], // mathematics; ours is the issue tracker
  ["obsidian", null], // the rock
  ["opal", null], // the gemstone; ours is the screen-time app
  ["paddle", null], // a boat paddle; ours is the payments company
  ["pandora", null], // the Greek myth; ours is the music service
  ["patagonia", null], // a map of the region; ours is the clothing brand
  ["pinecone", null], // a conifer cone; ours is the vector database
  ["rosetta stone", `${WIKIMEDIA}/en/thumb/a/ae/Rosettastonev3.jpg/330px-Rosettastonev3.jpg`], // the stone
  ["safari", "https://upload.wikimedia.org/wikipedia/en/7/71/Safari_Liquid_Glass_icon.png"], // a game drive
  ["signal", `${WIKIMEDIA}/commons/thumb/6/60/Signal-Logo-Ultramarine_%282024%29.svg/330px-Signal-Logo-Ultramarine_%282024%29.svg.png`], // a painting
  ["square", null], // the shape; ours is the payments company
  ["steam", `${WIKIMEDIA}/en/thumb/9/9c/Steam_%28service%29.png/330px-Steam_%28service%29.png`], // a geyser
  ["surface", `${WIKIMEDIA}/commons/thumb/b/b4/Microsoft_Surface_Pro.jpg/330px-Microsoft_Surface_Pro.jpg`], // an apple
  ["telegram", `${WIKIMEDIA}/commons/thumb/8/83/Telegram_2019_Logo.svg/330px-Telegram_2019_Logo.svg.png`], // a 1955 paper telegram
  ["windsurf", null], // windsurfers; ours is the code editor

  // The article is close, but its picture shows a different product
  ["kamov ka-52 alligator", null], // the single-seat Ka-50
  ["mini led", null], // an old iPod's backlight
  ["playstation 5 pro", null], // the standard PS5
  ["ps5 pro", null], // the standard PS5
  ["ultrasonic humidifier", null], // a furnace humidifier
  ["wegovy", null], // an Ozempic pen, the drug it is compared with

  // Browsers (27 Dec 2026)
  ["brave", `${WIKIMEDIA}/commons/thumb/c/c4/Brave_Browser_Phone_%26_Desktop_screenshot%2C_2025.10.05.png/330px-Brave_Browser_Phone_%26_Desktop_screenshot%2C_2025.10.05.png`], // a name many things share; ours is the browser
  ["dia", null], // a name many things share; ours is The Browser Company browser
  ["vivaldi", `${WIKIMEDIA}/commons/thumb/e/e4/Vivaldi_web_browser_logo.svg/330px-Vivaldi_web_browser_logo.svg.png`], // the composer; ours is the browser

  // Never a cast photo: many of the HBO series' actors are children
  ["harry potter hbo series", null],
  ["harry potter movies", null],

  // Daily build 30 Dec 2026: letter tiles. The Frontier's lookup brought the 2021 model, an older body
  // than the 2027 truck; T-Mobile and Verizon would bring buildings or logos; the water heater names
  // have no reliable picture.
  ["t-mobile", null],
  ["verizon", null],
  ["nissan frontier", null],
  ["toyota tacoma", null],
  ["tank water heater", null],
  ["tankless water heater", null],

  // Daily build 31 Dec 2026: letter tiles. No reliable picture of these exact mattresses or of a
  // certificate or degree; a lookup could bring another product or a diploma stock photo.
  ["nectar classic memory foam mattress", null],
  ["purple mattress", null],
  ["certificate (professional/technical)", null],
  ["degree (associate's or bachelor's)", null],
]);

/**
 * GeForce cards share one article per generation, whose picture is the top card
 * (RTX 4090, RTX 5090), so every smaller card would show the wrong one.
 */
const SMALLER_GEFORCE = /^(nvidia )?(geforce )?rtx (40|50)[5-8]0\b/;

/**
 * The picture to use in place of the automatic one: a URL, null for "show the
 * letter tile", or undefined when the name is safe to look up.
 */
export function getSharedNamePicture(entityName: string): string | null | undefined {
  const name = entityName.trim().toLowerCase();
  if (SMALLER_GEFORCE.test(name)) return null;
  return SHARED_NAME_PICTURES.get(name);
}
