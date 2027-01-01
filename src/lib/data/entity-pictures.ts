/**
 * Pictures chosen by hand, by entity slug.
 *
 * Pages in this repo carry no picture of their own (`imageUrl: null`), so
 * without an entry here they depend on a live Wikipedia lookup every time the
 * page is rebuilt. Wikipedia often answers that lookup with a 429 (too many
 * requests), and it finds nothing when a name is shared: "Apple TV" is a
 * disambiguation page there, with no picture. Either way the page falls back to
 * initials.
 *
 * Add the slug here when a comparison moves from the database into the repo and
 * its old page showed a picture. A picture set on the page itself still wins.
 * Hosts must be allowed in next.config (images.remotePatterns).
 */
const WIKIMEDIA = "https://thumb.wikimedia.org/wikipedia";
const HULU = `${WIKIMEDIA}/commons/thumb/f/f9/Hulu_logo_%282018%29.svg/330px-Hulu_logo_%282018%29.svg.png`;
const BRAVE = `${WIKIMEDIA}/commons/thumb/c/c4/Brave_Browser_Phone_%26_Desktop_screenshot%2C_2025.10.05.png/330px-Brave_Browser_Phone_%26_Desktop_screenshot%2C_2025.10.05.png`;
const VIVALDI = `${WIKIMEDIA}/commons/thumb/e/e4/Vivaldi_web_browser_logo.svg/330px-Vivaldi_web_browser_logo.svg.png`;
const XBOX_SERIES = `${WIKIMEDIA}/commons/thumb/9/90/Xbox_Series_X_S_color.svg/330px-Xbox_Series_X_S_color.svg.png`;

const ENTITY_PICTURES: ReadonlyMap<string, string> = new Map([
  // Streaming services
  ["amazon-prime-video", `${WIKIMEDIA}/commons/thumb/7/78/Amazon_Prime_Video_example_screenshot.png/330px-Amazon_Prime_Video_example_screenshot.png`],
  ["apple-tv-plus", `${WIKIMEDIA}/en/thumb/a/ae/Apple_TV_%28logo%29.svg/330px-Apple_TV_%28logo%29.svg.png`],
  ["disney-plus", `${WIKIMEDIA}/commons/thumb/6/64/Disney%2B_2024.svg/330px-Disney%2B_2024.svg.png`],
  ["hbo-max", `${WIKIMEDIA}/commons/thumb/b/b3/HBO_Max_%282025%29.svg/330px-HBO_Max_%282025%29.svg.png`],
  ["hulu", HULU],
  ["netflix", `${WIKIMEDIA}/en/thumb/3/3c/Netflix_UI_for_Web.png/330px-Netflix_UI_for_Web.png`],
  ["paramount-plus", `${WIKIMEDIA}/commons/thumb/a/a5/Paramount_Plus.svg/330px-Paramount_Plus.svg.png`],

  // Consoles and tablets. ps5-pro is left out on purpose: the picture its old
  // page showed is the standard PS5.
  ["ipad", `${WIKIMEDIA}/commons/thumb/1/1a/IPad_mini_Air_Pro.png/330px-IPad_mini_Air_Pro.png`],
  ["ipad-air", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/IPad_Air_2020_%2851012790753%29.jpg/330px-IPad_Air_2020_%2851012790753%29.jpg"],
  ["ipad-pro", `${WIKIMEDIA}/commons/thumb/c/cb/Wikipedia_on_iPad_Pro.jpg/330px-Wikipedia_on_iPad_Pro.jpg`],
  ["ps5", `${WIKIMEDIA}/commons/thumb/7/77/Black_and_white_Playstation_5_base_edition_with_controller.png/330px-Black_and_white_Playstation_5_base_edition_with_controller.png`],
  ["xbox-series-s", XBOX_SERIES],
  ["xbox-series-x", XBOX_SERIES],

  // Browsers (27 Dec 2026): the pictures the database pages showed, by slug.
  ["arc", `${WIKIMEDIA}/commons/thumb/3/37/Arc_%28browser%29_logo.svg/330px-Arc_%28browser%29_logo.svg.png`],
  ["brave", BRAVE],
  ["chrome", `${WIKIMEDIA}/commons/thumb/e/e1/Google_Chrome_icon_%28February_2022%29.svg/330px-Google_Chrome_icon_%28February_2022%29.svg.png`],
  ["firefox", `${WIKIMEDIA}/commons/thumb/a/a0/Firefox_logo%2C_2019.svg/330px-Firefox_logo%2C_2019.svg.png`],
  ["vivaldi", VIVALDI],

  // Coffee (27 Dec 2026): the cups the database page showed.
  ["flat-white", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Flat_white_coffee_with_pretty_feather_pattern.jpg/330px-Flat_white_coffee_with_pretty_feather_pattern.jpg"],
  ["latte", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Caffe_Latte_at_Pulse_Cafe.jpg/330px-Caffe_Latte_at_Pulse_Cafe.jpg"],

  // Cars, luxury brands and countries (1 Jan 2027): the pictures the live database pages show.
  ["toyota-camry", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg/330px-2018_Toyota_Camry_%28ASV70R%29_Ascent_sedan_%282018-08-27%29_01.jpg"],
  ["honda-accord", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/2023_Honda_Accord_LX%2C_front_left%2C_07-13-2023.jpg/330px-2023_Honda_Accord_LX%2C_front_left%2C_07-13-2023.jpg"],
  ["gucci", `${WIKIMEDIA}/commons/thumb/7/72/Gucci_NYC_Flagship_%2848064046878%29.jpg/330px-Gucci_NYC_Flagship_%2848064046878%29.jpg`],
  ["louis-vuitton", `${WIKIMEDIA}/commons/thumb/7/70/Gecina_-101_champs_elysees.jpg/330px-Gecina_-101_champs_elysees.jpg`],
  ["united-states", `${WIKIMEDIA}/commons/thumb/9/96/Flag_of_the_United_States_%28DDD-F-416E_specifications%29.svg/330px-Flag_of_the_United_States_%28DDD-F-416E_specifications%29.svg.png`],
  ["india", `${WIKIMEDIA}/en/thumb/4/41/Flag_of_India.svg/330px-Flag_of_India.svg.png`],
]);

export function getEntityPicture(slug: string): string | null {
  return ENTITY_PICTURES.get(slug) ?? null;
}
