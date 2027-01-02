import type { ComparisonPageData } from "@/types";
import { SIGNAL_VS_WHATSAPP } from "./signal-vs-whatsapp";
import { SIGNAL_VS_TELEGRAM } from "./signal-vs-telegram";
import { WHATSAPP_VS_TELEGRAM } from "./whatsapp-vs-telegram";
import { HOSTINGER_VS_WIX } from "./hostinger-vs-wix";
import { HOSTINGER_VS_SQUARESPACE } from "./hostinger-vs-squarespace";
import { HOSTINGER_VS_SHOPIFY } from "./hostinger-vs-shopify";
import { HOSTINGER_VS_LOVABLE } from "./hostinger-vs-lovable";
import { BASE44_VS_LOVABLE } from "./base44-vs-lovable";
import { IPHONE_17_VS_17_PRO_VS_16_PRO } from "./iphone-17-vs-iphone-17-pro-vs-iphone-16-pro";
import { CARHARTT_VS_DICKIES } from "./carhartt-vs-dickies";
import { SAMSUNG_GALAXY_S24_ULTRA_VS_S25_ULTRA } from "./samsung-galaxy-s24-ultra-vs-samsung-galaxy-s25-ultra";
import { IPHONE_16E_VS_IPHONE_17E } from "./iphone-16e-vs-iphone-17e";
import { PIXEL_9A_VS_PIXEL_9 } from "./pixel-9a-vs-pixel-9";
import { IPHONE_18_PRO_VS_IPHONE_18_PRO_MAX } from "./iphone-18-pro-vs-iphone-18-pro-max";
import { IPHONE_AIR_VS_IPHONE_18_PRO } from "./iphone-air-vs-iphone-18-pro";
import { POLAROID_GO_GEN_2_VS_INSTAX_MINI } from "./polaroid-go-gen-2-vs-fujifilm-instax-mini";
import { GALAXY_Z_FOLD_7_VS_S26_ULTRA } from "./galaxy-z-fold-7-vs-samsung-galaxy-s26-ultra";
import { GOOGLE_MAPS_VS_APPLE_MAPS } from "./google-maps-vs-apple-maps";
import { GOOGLE_MAPS_VS_WAZE } from "./google-maps-vs-waze";
import { BRAVE_VS_CHROME } from "./brave-vs-chrome";
import { IPHONE_17_VS_IPHONE_AIR } from "./iphone-17-vs-iphone-air";
import { CHROME_VS_SAFARI } from "./chrome-vs-safari";
import { CHROME_VS_EDGE } from "./chrome-vs-edge";
import { EPIC_GAMES_VS_STEAM } from "./epic-games-vs-steam";
import { CRONOMETER_VS_MYFITNESSPAL } from "./cronometer-vs-myfitnesspal";
import { IPHONE_17_PRO_VS_S25_ULTRA_VS_S26_ULTRA } from "./iphone-17-pro-vs-samsung-galaxy-s25-ultra-vs-samsung-galaxy-s26-ultra";
import { ONEPLUS_15_VS_S26_ULTRA_VS_S25_ULTRA } from "./oneplus-15-vs-samsung-galaxy-s26-ultra-vs-samsung-galaxy-s25-ultra";
import { ONEPLUS_13_VS_ONEPLUS_13R } from "./oneplus-13-vs-oneplus-13r";
import { ANKER_SOLARBANK_4_PRO_VS_ECOFLOW_STREAM_5000 } from "./anker-solix-solarbank-4-pro-vs-ecoflow-stream-5000";
import { IPHONE_17_PRO_VS_IPHONE_18_PRO } from "./iphone-17-pro-vs-iphone-18-pro";
import { IPHONE_17_VS_IPHONE_17E } from "./iphone-17-vs-iphone-17e";
import { IPHONE_17_PRO_MAX_VS_IPHONE_18_PRO_MAX } from "./iphone-17-pro-max-vs-iphone-18-pro-max";
import { IPHONE_16_PRO_MAX_VS_IPHONE_17_PRO_MAX } from "./iphone-16-pro-max-vs-iphone-17-pro-max";
import { KNICKS_VS_76ERS } from "./knicks-vs-76ers";
import { SGA_VS_WEMBANYAMA } from "./shai-gilgeous-alexander-vs-victor-wembanyama";
import { OKLAHOMA_CITY_THUNDER_VS_SPURS } from "./oklahoma-city-thunder-vs-spurs";
import { KNICKS_VS_SPURS } from "./knicks-vs-spurs";
import { FLAGG_VS_WEMBANYAMA } from "./flagg-vs-wembanyama";
import { APPLE_WATCH_SERIES_12_VS_FITBIT_AIR } from "./apple-watch-series-12-vs-fitbit-air";
import { APPLE_WATCH_SERIES_12_VS_WHOOP } from "./apple-watch-series-12-vs-whoop";
import { MAZDA_CX_5_VS_TOYOTA_RAV4 } from "./mazda-cx-5-vs-toyota-rav4";
import { GARMIN_VS_WHOOP } from "./garmin-vs-whoop";
import { DIGITALOCEAN_VS_HOSTINGER } from "./digitalocean-vs-hostinger";
import { HETZNER_VS_HOSTINGER } from "./hetzner-vs-hostinger";
import { HOSTINGER_VS_N8N_CLOUD } from "./hostinger-vs-n8n-cloud";
import { GOOGLE_WORKSPACE_VS_HOSTINGER_EMAIL } from "./google-workspace-vs-hostinger-email";
import { HOSTINGER_REACH_VS_MAILCHIMP } from "./hostinger-reach-vs-mailchimp";
import { STANLEY_VS_YETI } from "./stanley-vs-yeti";
import { BLUEHOST_VS_HOSTINGER } from "./bluehost-vs-hostinger";
import { GODADDY_VS_HOSTINGER } from "./godaddy-vs-hostinger";
import { HOSTINGER_VS_SITEGROUND } from "./hostinger-vs-siteground";
import { CLOUDWAYS_VS_HOSTINGER } from "./cloudways-vs-hostinger";
import { HOSTINGER_VS_NAMECHEAP } from "./hostinger-vs-namecheap";
import { CLOUDFLARE_VS_HOSTINGER } from "./cloudflare-vs-hostinger";
import { COLEMAN_VS_YETI } from "./coleman-vs-yeti";
import { DAMIAN_LILLARD_VS_JA_MORANT } from "./damian-lillard-vs-ja-morant";
import { LEBRON_JAMES_VS_STEPHEN_CURRY } from "./lebron-james-vs-stephen-curry";
import { JORDAN_VS_KOBE } from "./jordan-vs-kobe";
import { COOPER_FLAGG_VS_KON_KNUEPPEL } from "./cooper-flagg-vs-kon-knueppel";
import { LAKERS_VS_CELTICS } from "./lakers-vs-celtics";
import { DURANT_VS_LEBRON } from "./durant-vs-lebron";
import { EMBIID_VS_JOKIC } from "./embiid-vs-jokic";
import { KOBE_BRYANT_VS_STEPH_CURRY } from "./kobe-bryant-vs-steph-curry";
import { JAVA_VS_TYPESCRIPT } from "./java-vs-typescript";
import { HONDA_VS_FORD } from "./honda-vs-ford";
import { MICROSOFT_WORD_VS_LIBREOFFICE } from "./microsoft-word-vs-libreoffice";
import { COINBASE_VS_BINANCE } from "./coinbase-vs-binance";
import { VENMO_VS_ZELLE } from "./venmo-vs-zelle";
import { KINDLE_VS_KOBO } from "./kindle-vs-kobo";
import { KINDLE_VS_IPAD } from "./kindle-vs-ipad";
import { APPLE_TV_PLUS_VS_DISNEY_PLUS } from "./apple-tv-plus-vs-disney-plus";
import { AMAZON_VS_HULU } from "./amazon-vs-hulu";
import { HULU_VS_PARAMOUNT_PLUS } from "./hulu-vs-paramount-plus";
import { DISNEY_PLUS_VS_PEACOCK } from "./disney-plus-vs-peacock";
import { HBO_MAX_VS_PEACOCK } from "./hbo-max-vs-peacock";
import { HBO_MAX_VS_NETFLIX } from "./hbo-max-vs-netflix";
import { NETFLIX_VS_APPLE_TV_PLUS } from "./netflix-vs-apple-tv-plus";
import { NETFLIX_VS_YOUTUBE_TV } from "./netflix-vs-youtube-tv";
import { DISNEY_VS_HBO_MAX } from "./disney-vs-hbo-max";
import { NETFLIX_VS_PEACOCK } from "./netflix-vs-peacock";
import { CNN_VS_FOX_NEWS } from "./cnn-vs-fox-news";
import { APPLE_MUSIC_VS_YOUTUBE_MUSIC } from "./apple-music-vs-youtube-music";
import { GOOGLE_FLIGHTS_VS_SKYSCANNER } from "./google-flights-vs-skyscanner";
import { MACBOOK_AIR_VS_IPAD_AIR } from "./macbook-air-vs-ipad-air";
import { GALAXY_Z_FLIP_8_VS_S26_ULTRA } from "./galaxy-z-flip-8-vs-galaxy-s26-ultra";
import { GALAXY_S25_VS_GALAXY_S25_FE } from "./galaxy-s25-vs-galaxy-s25-fe";
import { GALAXY_S25_VS_GALAXY_S25_PLUS } from "./galaxy-s25-vs-galaxy-s25-plus";
import { MAC_MINI_M6_VS_WINDOWS_PC } from "./mac-mini-m6-vs-windows-pc";
import { MACBOOK_AIR_M5_VS_MACBOOK_PRO_M5 } from "./macbook-air-m5-vs-macbook-pro-m5";
import { MACBOOK_NEO_VS_IPAD_A16 } from "./macbook-neo-vs-ipad-a16";
import { CASHIERS_CHECK_VS_MONEY_ORDER } from "./cashiers-check-vs-money-order";
import { CASHIERS_CHECK_VS_CERTIFIED_CHECK } from "./cashiers-check-vs-certified-check";
import { RX_9070_XT_VS_RTX_5080 } from "./rx-9070-xt-vs-rtx-5080";
import { RTX_5070_VS_RX_9070_XT_VS_RTX_5070_TI } from "./rtx-5070-vs-rx-9070-xt-vs-rtx-5070-ti";
import { RTX_5070_VS_RX_9070_XT } from "./rtx-5070-vs-rx-9070-xt";
import { RTX_5070_TI_VS_RX_9070_XT } from "./rtx-5070-ti-vs-rx-9070-xt";
import { RTX_5070_VS_RTX_5070_TI } from "./rtx-5070-vs-rtx-5070-ti";
import { RX_9060_XT_VS_RTX_5060_TI } from "./rx-9060-xt-vs-rtx-5060-ti";
import { RTX_4070_LAPTOP_VS_RTX_5060_LAPTOP } from "./rtx-4070-laptop-vs-rtx-5060-laptop";
import { RX_9060_XT_VS_RX_9070 } from "./rx-9060-xt-vs-rx-9070";
import { RX_9060_XT_VS_RX_9070_XT } from "./rx-9060-xt-vs-rx-9070-xt";
import { GALAXY_S26_VS_GALAXY_S26_ULTRA } from "./galaxy-s26-vs-galaxy-s26-ultra";
import { GALAXY_S25_VS_GALAXY_S25_ULTRA } from "./galaxy-s25-vs-galaxy-s25-ultra";
import { OLED_VS_MINI_LED_GAMING_MONITOR } from "./oled-vs-mini-led-gaming-monitor";
import { QD_OLED_VS_WOLED } from "./qd-oled-vs-woled";
import { VA_VS_IPS } from "./va-vs-ips";
import { RYZEN_7_9700X_VS_RYZEN_7_9800X3D } from "./ryzen-7-9700x-vs-ryzen-7-9800x3d";
import { INTEL_CORE_ULTRA_9_275HX_VS_RYZEN_9_9955HX } from "./intel-core-ultra-9-275hx-vs-amd-ryzen-9-9955hx";
import { DDR5_VS_DDR4 } from "./ddr5-vs-ddr4";
import { RAM_32GB_VS_64GB } from "./32gb-vs-64gb-ram";
import { RX_7900_XT_VS_RTX_4070_TI } from "./rx-7900-xt-vs-rtx-4070-ti";
import { RTX_5070_TI_LAPTOP_VS_RTX_5080_LAPTOP } from "./rtx-5070-ti-laptop-vs-rtx-5080-laptop";
import { LENOVO_LEGION_5_VS_ASUS_ROG_STRIX_G16 } from "./lenovo-legion-5-vs-asus-rog-strix-g16";
import { RTX_5060_VS_RX_9060_XT } from "./rtx-5060-vs-rx-9060-xt";
import { PIXEL_10_PRO_XL_VS_ONEPLUS_15R } from "./pixel-10-pro-xl-vs-oneplus-15r";
import { M5_MAX_VS_M5_PRO } from "./m5-max-vs-m5-pro";
import { GA4_VS_PLAUSIBLE_ANALYTICS } from "./ga4-vs-plausible-analytics";
import { GOOGLE_ANALYTICS_VS_MICROSOFT_CLARITY } from "./google-analytics-vs-microsoft-clarity";
import { ANDROID_VS_LINEAGEOS } from "./android-vs-lineageos";
import { OPEN_SOURCE_VS_PROPRIETARY_SOFTWARE } from "./open-source-vs-proprietary-software";
import { DOCTOR_VS_LAWYER } from "./doctor-vs-lawyer";
import { PRIVATE_SCHOOL_VS_PUBLIC_SCHOOL } from "./private-school-vs-public-school";
import { MEXICO_VS_UNITED_STATES } from "./mexico-vs-united-states";
import { CANADA_VS_UNITED_STATES } from "./canada-vs-united-states";
import { SERENA_VS_VENUS_WILLIAMS } from "./serena-vs-venus-williams";
import { ENLISTED_VS_MILITARY_OFFICER } from "./enlisted-vs-military-officer";
import { EDGE_VS_SAFARI } from "./edge-vs-safari";
import { AMAZON_AURORA_VS_MYSQL } from "./amazon-aurora-vs-mysql";
import { PENN_VS_YALE } from "./penn-vs-yale";
import { NORWAY_VS_SWEDEN } from "./norway-vs-sweden";
import { DUOLINGO_VS_ROSETTA_STONE } from "./duolingo-vs-rosetta-stone";
import { DELTA_SKYMILES_VS_UNITED_MILEAGEPLUS } from "./delta-skymiles-vs-united-mileageplus";
import { PARIS_VS_ROME } from "./paris-vs-rome";
import { AIRPODS_4_VS_AIRPODS_PRO } from "./airpods-4-vs-airpods-pro";
import { ACTIVE_DUTY_VS_NATIONAL_GUARD } from "./active-duty-vs-national-guard";
import { SHOPIFY_VS_WOOCOMMERCE } from "./shopify-vs-woocommerce";
import { GOOGLE_WORKSPACE_VS_MICROSOFT_365 } from "./google-workspace-vs-microsoft-365";
import { ZOHO_MAIL_VS_GOOGLE_WORKSPACE } from "./zoho-mail-vs-google-workspace";
import { OUTLOOK_VS_GMAIL } from "./outlook-vs-gmail";
import { PROTON_MAIL_VS_GMAIL } from "./proton-mail-vs-gmail";
import { FASTMAIL_VS_PROTON_MAIL } from "./fastmail-vs-proton-mail";
import { NEST_VS_RING } from "./nest-vs-ring";
import { RTX_4090_VS_RTX_5080 } from "./rtx-4090-vs-rtx-5080";
import { CARNIVAL_VS_ROYAL_CARIBBEAN } from "./carnival-vs-royal-caribbean";
import { MASTERCARD_VS_VISA } from "./mastercard-vs-visa";
import { COSTCO_VS_WALMART } from "./costco-vs-walmart";
import { GATORADE_VS_POWERADE } from "./gatorade-vs-powerade";
import { MONITOR_1440P_VS_4K } from "./1440p-vs-4k-monitor";
import { MCDONALDS_VS_WENDYS } from "./mcdonalds-vs-wendys";
import { NIKE_VS_UNDER_ARMOUR } from "./nike-vs-under-armour";
import { MEDICAID_VS_MEDICARE } from "./medicaid-vs-medicare";
import { MYSQL_VS_POSTGRESQL } from "./mysql-vs-postgresql";
import { GEICO_VS_STATE_FARM } from "./geico-vs-state-farm";
import { RYZEN_7_5800X3D_VS_AM5 } from "./ryzen-7-5800x3d-vs-am5";
import { RYZEN_5_5500_VS_RYZEN_5_5600 } from "./ryzen-5-5500-vs-ryzen-5-5600";
import { RYZEN_7_7800X3D_VS_RYZEN_7_9800X3D } from "./ryzen-7-7800x3d-vs-ryzen-7-9800x3d";
import { RX_9070_VS_RX_9070_XT } from "./rx-9070-vs-rx-9070-xt";
import { RX_9070_XT_VS_RX_7900_XTX } from "./rx-9070-xt-vs-rx-7900-xtx";
import { B850_VS_X870 } from "./b850-vs-x870";
import { B650_VS_B850 } from "./b650-vs-b850";
import { AM4_VS_AM5 } from "./am4-vs-am5";
import { RTX_5060_VS_RTX_3060_12GB } from "./rtx-5060-vs-rtx-3060-12gb";
import { WINDOWS_11_HOME_VS_WINDOWS_11_PRO } from "./windows-11-home-vs-windows-11-pro";
import { NEXTCLOUD_VS_OPENCLOUD } from "./nextcloud-vs-opencloud";
import { HYSA_VS_CD } from "./hysa-vs-cd";
import { KDENLIVE_VS_SHOTCUT } from "./kdenlive-vs-shotcut";
import { KDENLIVE_VS_DAVINCI_RESOLVE } from "./kdenlive-vs-davinci-resolve";
import { ULTRAWIDE_VS_4K_MONITOR } from "./ultrawide-vs-4k-monitor";
import { RYZEN_7_5700X3D_VS_RYZEN_7_5800X3D } from "./ryzen-7-5700x3d-vs-ryzen-7-5800x3d";
import { RX_9070_VS_RTX_5070 } from "./rx-9070-vs-rtx-5070";
import { DURONAUT_VS_KRYONAUT } from "./duronaut-vs-kryonaut";
import { MONITOR_27_VS_32_INCH_4K_OLED } from "./27-vs-32-inch-4k-oled";
import { MSI_MAG_B850_TOMAHAWK_MAX_WIFI_VS_ASUS_TUF_B850_PLUS_WIFI } from "./msi-mag-b850-tomahawk-max-wifi-vs-asus-tuf-gaming-b850-plus-wifi";
import { PSU_850W_VS_1000W } from "./850w-vs-1000w-psu";
import { CORE_ULTRA_5_250K_PLUS_VS_CORE_ULTRA_7_270K_PLUS } from "./core-ultra-5-250k-plus-vs-core-ultra-7-270k-plus";
import { RTX_5070_VS_RTX_5060_TI } from "./rtx-5070-vs-rtx-5060-ti";
import { RYZEN_7_9800X3D_VS_CORE_ULTRA_7_270K_PLUS } from "./ryzen-7-9800x3d-vs-core-ultra-7-270k-plus";
import { MONITOR_4K_IPS_VS_1440P_OLED } from "./4k-ips-vs-1440p-oled";
import { BRICK_VS_OPAL } from "./brick-vs-opal";
import { PADDLE_VS_STRIPE } from "./paddle-vs-stripe";
import { PIPEDRIVE_VS_SALESFORCE } from "./pipedrive-vs-salesforce";
import { HUBSPOT_VS_ZOHO } from "./hubspot-vs-zoho";
import { ONEPASSWORD_VS_LASTPASS } from "./1password-vs-lastpass";
import { ULTRASONIC_VS_EVAPORATIVE_VS_STEAM_HUMIDIFIER } from "./ultrasonic-vs-evaporative-vs-steam-humidifier";
import { RX_9070_GRE_VS_RX_9060_XT } from "./rx-9070-gre-vs-rx-9060-xt";
import { DAP_VS_PORTABLE_DAC_AMP } from "./dap-vs-portable-dac-amp";
import { REFRESH_RATE_VS_RESOLUTION } from "./refresh-rate-vs-resolution";
import { AHREFS_VS_SEMRUSH } from "./ahrefs-vs-semrush";
import { DELETEME_VS_INCOGNI } from "./deleteme-vs-incogni";
import { AURA_VS_LIFELOCK } from "./aura-vs-lifelock";
import { AURA_VS_INCOGNI } from "./aura-vs-incogni";
import { TEACHABLE_VS_THINKIFIC } from "./teachable-vs-thinkific";
import { KAJABI_VS_TEACHABLE } from "./kajabi-vs-teachable";
import { KAJABI_VS_THINKIFIC } from "./kajabi-vs-thinkific";
import { ASANA_VS_MONDAY } from "./asana-vs-monday";
import { CLICKUP_VS_MONDAY } from "./clickup-vs-monday";
import { JIRA_VS_MONDAY } from "./jira-vs-monday";
import { LINEAR_VS_MONDAY } from "./linear-vs-monday";
import { MONDAY_VS_NOTION } from "./monday-vs-notion";
import { MONDAY_VS_SMARTSHEET } from "./monday-vs-smartsheet";
import { MONDAY_VS_TRELLO } from "./monday-vs-trello";
import { BEEHIIV_VS_SUBSTACK } from "./beehiiv-vs-substack";
import { NORDVPN_VS_SURFSHARK } from "./nordvpn-vs-surfshark";
import { PROTONVPN_VS_SURFSHARK } from "./protonvpn-vs-surfshark";
import { EXPRESSVPN_VS_SURFSHARK } from "./expressvpn-vs-surfshark";
import { GHOST_VS_SUBSTACK } from "./ghost-vs-substack";
import { MAILCHIMP_VS_CONVERTKIT } from "./mailchimp-vs-convertkit";
import { LEGALZOOM_VS_ZENBUSINESS } from "./legalzoom-vs-zenbusiness";
import { NORTHWEST_VS_ZENBUSINESS } from "./northwest-registered-agent-vs-zenbusiness";
import { BIZEE_VS_ZENBUSINESS } from "./bizee-vs-zenbusiness";
import { YNAB_VS_MONARCH_MONEY } from "./ynab-vs-monarch-money";
import { MONARCH_MONEY_VS_ROCKET_MONEY } from "./monarch-money-vs-rocket-money";
import { MONARCH_MONEY_VS_COPILOT_MONEY } from "./monarch-money-vs-copilot-money";
import { DUOLINGO_VS_BABBEL } from "./duolingo-vs-babbel";
import { BABBEL_VS_ROSETTA_STONE } from "./babbel-vs-rosetta-stone";
import { BRAVE_VS_ARC } from "./brave-vs-arc";
import { ARC_VS_FIREFOX } from "./arc-vs-firefox";
import { ARC_VS_VIVALDI } from "./arc-vs-vivaldi";
import { ARC_VS_GOOGLE_CHROME } from "./arc-vs-google-chrome";
import { ARC_VS_DIA } from "./arc-vs-dia";
import { PLAYSTATION_PLUS_VS_XBOX_GAME_PASS } from "./playstation-plus-vs-xbox-game-pass";
import { SQUARESPACE_VS_WIX } from "./squarespace-vs-wix";
import { FLAT_WHITE_VS_LATTE } from "./flat-white-vs-latte";
import { HBO_MAX_VS_PARAMOUNT_PLUS } from "./hbo-max-vs-paramount-plus";
import { CERTIFICATE_VS_DEGREE } from "./certificate-vs-degree";
import { NECTAR_VS_PURPLE } from "./nectar-vs-purple";
import { PS5_VS_PS5_PRO } from "./ps5-vs-ps5-pro";
import { XBOX_SERIES_X_VS_XBOX_SERIES_S } from "./xbox-series-x-vs-xbox-series-s";
import { IPAD_VS_IPAD_AIR } from "./ipad-vs-ipad-air";
import { IPAD_AIR_VS_IPAD_PRO } from "./ipad-air-vs-ipad-pro";
import { HARRY_POTTER_SERIES_VS_MOVIES } from "./harry-potter-series-vs-movies";
import { YNAB_VS_EVERYDOLLAR } from "./ynab-vs-everydollar";
import { YNAB_VS_ROCKET_MONEY } from "./ynab-vs-rocket-money";
import { COPILOT_MONEY_VS_YNAB } from "./copilot-money-vs-ynab";
import { TRUMP_ACCOUNT_VS_529 } from "./trump-account-vs-529";
import { IPHONE_DUO_VS_GALAXY_Z_FOLD_8 } from "./iphone-duo-vs-galaxy-z-fold-8";
import { IPHONE_DUO_VS_IPHONE_18_PRO_MAX } from "./iphone-duo-vs-iphone-18-pro-max";
import { YOUTUBE_TV_VS_HULU_LIVE } from "./youtube-tv-vs-hulu-live";
import { YOUTUBE_TV_VS_DIRECTV } from "./youtube-tv-vs-directv";
import { YOUTUBE_TV_VS_FUBO } from "./youtube-tv-vs-fubo";
import { YOUTUBE_TV_VS_SLING } from "./youtube-tv-vs-sling";
import { TURBOTAX_VS_HR_BLOCK } from "./turbotax-vs-hr-block";
import { GITHUB_ACTIONS_VS_TRAVIS_CI } from "./github-actions-vs-travis-ci";
import { JAPAN_ECONOMY_VS_US } from "./japan-economy-vs-us";
import { CHINA_ECONOMY_VS_JAPAN } from "./china-economy-vs-japan";
import { USA_VS_CHINA_VS_INDIA_GDP } from "./usa-vs-china-vs-india-gdp-2026";
import { CHATGPT_VS_GROK } from "./chatgpt-vs-grok";
import { SUBARU_OUTBACK_VS_TOYOTA_RAV4 } from "./subaru-outback-vs-toyota-rav4";
import { MAGNESIUM_CITRATE_VS_MAGNESIUM_GLYCINATE } from "./magnesium-citrate-vs-magnesium-glycinate";
import { CREATINE_HCL_VS_CREATINE_MONOHYDRATE } from "./creatine-hcl-vs-creatine-monohydrate";
import { VITAMIN_C_VS_VITAMIN_D } from "./vitamin-c-vs-vitamin-d";
import { VITAMIN_D2_VS_VITAMIN_D3 } from "./vitamin-d2-vs-vitamin-d3";
import { TOYOTA_CAMRY_VS_TOYOTA_COROLLA } from "./toyota-camry-vs-toyota-corolla";
import { HONDA_ACCORD_VS_HONDA_CIVIC } from "./honda-accord-vs-honda-civic";
import { HONDA_ODYSSEY_VS_TOYOTA_SIENNA } from "./honda-odyssey-vs-toyota-sienna";
import { HONDA_PILOT_VS_TOYOTA_HIGHLANDER } from "./honda-pilot-vs-toyota-highlander";
import { HERMES_VS_LOUIS_VUITTON } from "./hermes-vs-louis-vuitton";
import { GUCCI_VS_LOUIS_VUITTON } from "./gucci-vs-louis-vuitton";
import { CHANEL_VS_HERMES } from "./chanel-vs-hermes";
import { US_VS_EU_GDP } from "./us-vs-eu-gdp";
import { INDIA_VS_JAPAN_ECONOMY } from "./india-vs-japan-economy";
import { NOMINAL_GDP_VS_REAL_GDP } from "./nominal-gdp-vs-real-gdp";
import { ARMY_RANGERS_VS_GREEN_BERETS } from "./army-rangers-vs-green-berets";
import { PS6_VS_XBOX_SERIES_X } from "./ps6-vs-xbox-series-x";
import { MICROSOFT_TO_DO_VS_TODOIST } from "./microsoft-to-do-vs-todoist";
import { GEICO_VS_USAA } from "./geico-vs-usaa";
import { PETCO_VS_PETSMART } from "./petco-vs-petsmart";
import { DISNEY_PLUS_VS_HULU } from "./disney-plus-vs-hulu";
import { NOTION_VS_OBSIDIAN } from "./notion-vs-obsidian";
import { HULU_VS_PEACOCK } from "./hulu-vs-peacock";
import { T_MOBILE_VS_VERIZON } from "./t-mobile-vs-verizon";
import { NISSAN_FRONTIER_VS_TOYOTA_TACOMA } from "./nissan-frontier-vs-toyota-tacoma";
import { TANK_VS_TANKLESS_WATER_HEATER } from "./tank-vs-tankless-water-heater";
import type { EditorialComparison } from "./types";

export type { EditorialComparison } from "./types";
export { EDITORIAL_COMPARE_PUBLISHED_AT, EDITORIAL_COMPARE_UPDATED_AT } from "./types";

/**
 * ROO-27 / ROO-28 — messaging compares shipped in-repo.
 * Human-reviewed labeling is HUMAN_REVIEWED_SLUGS, not this pack.
 *
 * These are not the bundled mock fixtures. They carry `metadata.status =
 * "published"` so `/compare/[slug]`, FAQ/answer APIs, sitemap, and entity
 * discovery treat them as catalog pages even before a prod-DB publish
 * workflow runs. `saveComparison` via
 * `scripts/publish-messaging-compares-roo27.ts` can still upsert the same
 * payload into Postgres after merge.
 */
const EDITORIAL_COMPARES: Record<string, EditorialComparison> = {
  [SIGNAL_VS_WHATSAPP.slug]: SIGNAL_VS_WHATSAPP,
  [SIGNAL_VS_TELEGRAM.slug]: SIGNAL_VS_TELEGRAM,
  [WHATSAPP_VS_TELEGRAM.slug]: WHATSAPP_VS_TELEGRAM,
  [HOSTINGER_VS_WIX.slug]: HOSTINGER_VS_WIX,
  [HOSTINGER_VS_SQUARESPACE.slug]: HOSTINGER_VS_SQUARESPACE,
  [HOSTINGER_VS_SHOPIFY.slug]: HOSTINGER_VS_SHOPIFY,
  [HOSTINGER_VS_LOVABLE.slug]: HOSTINGER_VS_LOVABLE,
  [BASE44_VS_LOVABLE.slug]: BASE44_VS_LOVABLE,
  [IPHONE_17_VS_17_PRO_VS_16_PRO.slug]: IPHONE_17_VS_17_PRO_VS_16_PRO,
  [CARHARTT_VS_DICKIES.slug]: CARHARTT_VS_DICKIES,
  [SAMSUNG_GALAXY_S24_ULTRA_VS_S25_ULTRA.slug]: SAMSUNG_GALAXY_S24_ULTRA_VS_S25_ULTRA,
  [IPHONE_16E_VS_IPHONE_17E.slug]: IPHONE_16E_VS_IPHONE_17E,
  [PIXEL_9A_VS_PIXEL_9.slug]: PIXEL_9A_VS_PIXEL_9,
  [IPHONE_18_PRO_VS_IPHONE_18_PRO_MAX.slug]: IPHONE_18_PRO_VS_IPHONE_18_PRO_MAX,
  [IPHONE_AIR_VS_IPHONE_18_PRO.slug]: IPHONE_AIR_VS_IPHONE_18_PRO,
  [POLAROID_GO_GEN_2_VS_INSTAX_MINI.slug]: POLAROID_GO_GEN_2_VS_INSTAX_MINI,
  [GALAXY_Z_FOLD_7_VS_S26_ULTRA.slug]: GALAXY_Z_FOLD_7_VS_S26_ULTRA,
  [GOOGLE_MAPS_VS_APPLE_MAPS.slug]: GOOGLE_MAPS_VS_APPLE_MAPS,
  [GOOGLE_MAPS_VS_WAZE.slug]: GOOGLE_MAPS_VS_WAZE,
  [BRAVE_VS_CHROME.slug]: BRAVE_VS_CHROME,
  [IPHONE_17_VS_IPHONE_AIR.slug]: IPHONE_17_VS_IPHONE_AIR,
  [CHROME_VS_SAFARI.slug]: CHROME_VS_SAFARI,
  [CHROME_VS_EDGE.slug]: CHROME_VS_EDGE,
  [EPIC_GAMES_VS_STEAM.slug]: EPIC_GAMES_VS_STEAM,
  [CRONOMETER_VS_MYFITNESSPAL.slug]: CRONOMETER_VS_MYFITNESSPAL,
  [IPHONE_17_PRO_VS_S25_ULTRA_VS_S26_ULTRA.slug]: IPHONE_17_PRO_VS_S25_ULTRA_VS_S26_ULTRA,
  [ONEPLUS_15_VS_S26_ULTRA_VS_S25_ULTRA.slug]: ONEPLUS_15_VS_S26_ULTRA_VS_S25_ULTRA,
  [ONEPLUS_13_VS_ONEPLUS_13R.slug]: ONEPLUS_13_VS_ONEPLUS_13R,
  [ANKER_SOLARBANK_4_PRO_VS_ECOFLOW_STREAM_5000.slug]: ANKER_SOLARBANK_4_PRO_VS_ECOFLOW_STREAM_5000,
  [IPHONE_17_PRO_VS_IPHONE_18_PRO.slug]: IPHONE_17_PRO_VS_IPHONE_18_PRO,
  [IPHONE_17_VS_IPHONE_17E.slug]: IPHONE_17_VS_IPHONE_17E,
  [IPHONE_17_PRO_MAX_VS_IPHONE_18_PRO_MAX.slug]: IPHONE_17_PRO_MAX_VS_IPHONE_18_PRO_MAX,
  [IPHONE_16_PRO_MAX_VS_IPHONE_17_PRO_MAX.slug]: IPHONE_16_PRO_MAX_VS_IPHONE_17_PRO_MAX,
  [KNICKS_VS_76ERS.slug]: KNICKS_VS_76ERS,
  [SGA_VS_WEMBANYAMA.slug]: SGA_VS_WEMBANYAMA,
  [OKLAHOMA_CITY_THUNDER_VS_SPURS.slug]: OKLAHOMA_CITY_THUNDER_VS_SPURS,
  [KNICKS_VS_SPURS.slug]: KNICKS_VS_SPURS,
  [FLAGG_VS_WEMBANYAMA.slug]: FLAGG_VS_WEMBANYAMA,
  [APPLE_WATCH_SERIES_12_VS_FITBIT_AIR.slug]: APPLE_WATCH_SERIES_12_VS_FITBIT_AIR,
  [APPLE_WATCH_SERIES_12_VS_WHOOP.slug]: APPLE_WATCH_SERIES_12_VS_WHOOP,
  [MAZDA_CX_5_VS_TOYOTA_RAV4.slug]: MAZDA_CX_5_VS_TOYOTA_RAV4,
  [GARMIN_VS_WHOOP.slug]: GARMIN_VS_WHOOP,
  [DIGITALOCEAN_VS_HOSTINGER.slug]: DIGITALOCEAN_VS_HOSTINGER,
  [HETZNER_VS_HOSTINGER.slug]: HETZNER_VS_HOSTINGER,
  [HOSTINGER_VS_N8N_CLOUD.slug]: HOSTINGER_VS_N8N_CLOUD,
  [GOOGLE_WORKSPACE_VS_HOSTINGER_EMAIL.slug]: GOOGLE_WORKSPACE_VS_HOSTINGER_EMAIL,
  [HOSTINGER_REACH_VS_MAILCHIMP.slug]: HOSTINGER_REACH_VS_MAILCHIMP,
  [STANLEY_VS_YETI.slug]: STANLEY_VS_YETI,
  [BLUEHOST_VS_HOSTINGER.slug]: BLUEHOST_VS_HOSTINGER,
  [GODADDY_VS_HOSTINGER.slug]: GODADDY_VS_HOSTINGER,
  [HOSTINGER_VS_SITEGROUND.slug]: HOSTINGER_VS_SITEGROUND,
  [CLOUDWAYS_VS_HOSTINGER.slug]: CLOUDWAYS_VS_HOSTINGER,
  [HOSTINGER_VS_NAMECHEAP.slug]: HOSTINGER_VS_NAMECHEAP,
  [CLOUDFLARE_VS_HOSTINGER.slug]: CLOUDFLARE_VS_HOSTINGER,
  [COLEMAN_VS_YETI.slug]: COLEMAN_VS_YETI,
  [DAMIAN_LILLARD_VS_JA_MORANT.slug]: DAMIAN_LILLARD_VS_JA_MORANT,
  [LEBRON_JAMES_VS_STEPHEN_CURRY.slug]: LEBRON_JAMES_VS_STEPHEN_CURRY,
  [JORDAN_VS_KOBE.slug]: JORDAN_VS_KOBE,
  [COOPER_FLAGG_VS_KON_KNUEPPEL.slug]: COOPER_FLAGG_VS_KON_KNUEPPEL,
  [LAKERS_VS_CELTICS.slug]: LAKERS_VS_CELTICS,
  [DURANT_VS_LEBRON.slug]: DURANT_VS_LEBRON,
  [EMBIID_VS_JOKIC.slug]: EMBIID_VS_JOKIC,
  [KOBE_BRYANT_VS_STEPH_CURRY.slug]: KOBE_BRYANT_VS_STEPH_CURRY,
  [JAVA_VS_TYPESCRIPT.slug]: JAVA_VS_TYPESCRIPT,
  [HONDA_VS_FORD.slug]: HONDA_VS_FORD,
  [MICROSOFT_WORD_VS_LIBREOFFICE.slug]: MICROSOFT_WORD_VS_LIBREOFFICE,
  [COINBASE_VS_BINANCE.slug]: COINBASE_VS_BINANCE,
  [VENMO_VS_ZELLE.slug]: VENMO_VS_ZELLE,
  [KINDLE_VS_KOBO.slug]: KINDLE_VS_KOBO,
  [KINDLE_VS_IPAD.slug]: KINDLE_VS_IPAD,
  [APPLE_TV_PLUS_VS_DISNEY_PLUS.slug]: APPLE_TV_PLUS_VS_DISNEY_PLUS,
  [AMAZON_VS_HULU.slug]: AMAZON_VS_HULU,
  [HULU_VS_PARAMOUNT_PLUS.slug]: HULU_VS_PARAMOUNT_PLUS,
  [DISNEY_PLUS_VS_PEACOCK.slug]: DISNEY_PLUS_VS_PEACOCK,
  [HBO_MAX_VS_PEACOCK.slug]: HBO_MAX_VS_PEACOCK,
  [HBO_MAX_VS_NETFLIX.slug]: HBO_MAX_VS_NETFLIX,
  [NETFLIX_VS_APPLE_TV_PLUS.slug]: NETFLIX_VS_APPLE_TV_PLUS,
  [NETFLIX_VS_YOUTUBE_TV.slug]: NETFLIX_VS_YOUTUBE_TV,
  [DISNEY_VS_HBO_MAX.slug]: DISNEY_VS_HBO_MAX,
  [NETFLIX_VS_PEACOCK.slug]: NETFLIX_VS_PEACOCK,
  [CNN_VS_FOX_NEWS.slug]: CNN_VS_FOX_NEWS,
  [APPLE_MUSIC_VS_YOUTUBE_MUSIC.slug]: APPLE_MUSIC_VS_YOUTUBE_MUSIC,
  [GOOGLE_FLIGHTS_VS_SKYSCANNER.slug]: GOOGLE_FLIGHTS_VS_SKYSCANNER,
  [MACBOOK_AIR_VS_IPAD_AIR.slug]: MACBOOK_AIR_VS_IPAD_AIR,
  [GALAXY_Z_FLIP_8_VS_S26_ULTRA.slug]: GALAXY_Z_FLIP_8_VS_S26_ULTRA,
  [GALAXY_S25_VS_GALAXY_S25_FE.slug]: GALAXY_S25_VS_GALAXY_S25_FE,
  [GALAXY_S25_VS_GALAXY_S25_PLUS.slug]: GALAXY_S25_VS_GALAXY_S25_PLUS,
  [MAC_MINI_M6_VS_WINDOWS_PC.slug]: MAC_MINI_M6_VS_WINDOWS_PC,
  [CASHIERS_CHECK_VS_MONEY_ORDER.slug]: CASHIERS_CHECK_VS_MONEY_ORDER,
  [CASHIERS_CHECK_VS_CERTIFIED_CHECK.slug]: CASHIERS_CHECK_VS_CERTIFIED_CHECK,
  [RX_9070_XT_VS_RTX_5080.slug]: RX_9070_XT_VS_RTX_5080,
  [RTX_5070_VS_RX_9070_XT_VS_RTX_5070_TI.slug]: RTX_5070_VS_RX_9070_XT_VS_RTX_5070_TI,
  [RTX_5070_VS_RX_9070_XT.slug]: RTX_5070_VS_RX_9070_XT,
  [RTX_5070_TI_VS_RX_9070_XT.slug]: RTX_5070_TI_VS_RX_9070_XT,
  [RTX_5070_VS_RTX_5070_TI.slug]: RTX_5070_VS_RTX_5070_TI,
  [GALAXY_S26_VS_GALAXY_S26_ULTRA.slug]: GALAXY_S26_VS_GALAXY_S26_ULTRA,
  [GALAXY_S25_VS_GALAXY_S25_ULTRA.slug]: GALAXY_S25_VS_GALAXY_S25_ULTRA,
  [RX_9060_XT_VS_RTX_5060_TI.slug]: RX_9060_XT_VS_RTX_5060_TI,
  [RTX_4070_LAPTOP_VS_RTX_5060_LAPTOP.slug]: RTX_4070_LAPTOP_VS_RTX_5060_LAPTOP,
  [MACBOOK_AIR_M5_VS_MACBOOK_PRO_M5.slug]: MACBOOK_AIR_M5_VS_MACBOOK_PRO_M5,
  [MACBOOK_NEO_VS_IPAD_A16.slug]: MACBOOK_NEO_VS_IPAD_A16,
  [RX_9060_XT_VS_RX_9070.slug]: RX_9060_XT_VS_RX_9070,
  [RX_9060_XT_VS_RX_9070_XT.slug]: RX_9060_XT_VS_RX_9070_XT,
  [OLED_VS_MINI_LED_GAMING_MONITOR.slug]: OLED_VS_MINI_LED_GAMING_MONITOR,
  [QD_OLED_VS_WOLED.slug]: QD_OLED_VS_WOLED,
  [VA_VS_IPS.slug]: VA_VS_IPS,
  [RYZEN_7_9700X_VS_RYZEN_7_9800X3D.slug]: RYZEN_7_9700X_VS_RYZEN_7_9800X3D,
  [INTEL_CORE_ULTRA_9_275HX_VS_RYZEN_9_9955HX.slug]: INTEL_CORE_ULTRA_9_275HX_VS_RYZEN_9_9955HX,
  [DDR5_VS_DDR4.slug]: DDR5_VS_DDR4,
  [RAM_32GB_VS_64GB.slug]: RAM_32GB_VS_64GB,
  [RX_7900_XT_VS_RTX_4070_TI.slug]: RX_7900_XT_VS_RTX_4070_TI,
  [RTX_5070_TI_LAPTOP_VS_RTX_5080_LAPTOP.slug]: RTX_5070_TI_LAPTOP_VS_RTX_5080_LAPTOP,
  [LENOVO_LEGION_5_VS_ASUS_ROG_STRIX_G16.slug]: LENOVO_LEGION_5_VS_ASUS_ROG_STRIX_G16,
  [RTX_5060_VS_RX_9060_XT.slug]: RTX_5060_VS_RX_9060_XT,
  [PIXEL_10_PRO_XL_VS_ONEPLUS_15R.slug]: PIXEL_10_PRO_XL_VS_ONEPLUS_15R,
  [M5_MAX_VS_M5_PRO.slug]: M5_MAX_VS_M5_PRO,
  [GA4_VS_PLAUSIBLE_ANALYTICS.slug]: GA4_VS_PLAUSIBLE_ANALYTICS,
  [GOOGLE_ANALYTICS_VS_MICROSOFT_CLARITY.slug]: GOOGLE_ANALYTICS_VS_MICROSOFT_CLARITY,
  [ANDROID_VS_LINEAGEOS.slug]: ANDROID_VS_LINEAGEOS,
  [OPEN_SOURCE_VS_PROPRIETARY_SOFTWARE.slug]: OPEN_SOURCE_VS_PROPRIETARY_SOFTWARE,
  [DOCTOR_VS_LAWYER.slug]: DOCTOR_VS_LAWYER,
  [PRIVATE_SCHOOL_VS_PUBLIC_SCHOOL.slug]: PRIVATE_SCHOOL_VS_PUBLIC_SCHOOL,
  [MEXICO_VS_UNITED_STATES.slug]: MEXICO_VS_UNITED_STATES,
  [CANADA_VS_UNITED_STATES.slug]: CANADA_VS_UNITED_STATES,
  [SERENA_VS_VENUS_WILLIAMS.slug]: SERENA_VS_VENUS_WILLIAMS,
  [ENLISTED_VS_MILITARY_OFFICER.slug]: ENLISTED_VS_MILITARY_OFFICER,
  [EDGE_VS_SAFARI.slug]: EDGE_VS_SAFARI,
  [AMAZON_AURORA_VS_MYSQL.slug]: AMAZON_AURORA_VS_MYSQL,
  [PENN_VS_YALE.slug]: PENN_VS_YALE,
  [NORWAY_VS_SWEDEN.slug]: NORWAY_VS_SWEDEN,
  [DUOLINGO_VS_ROSETTA_STONE.slug]: DUOLINGO_VS_ROSETTA_STONE,
  [DELTA_SKYMILES_VS_UNITED_MILEAGEPLUS.slug]: DELTA_SKYMILES_VS_UNITED_MILEAGEPLUS,
  [PARIS_VS_ROME.slug]: PARIS_VS_ROME,
  [AIRPODS_4_VS_AIRPODS_PRO.slug]: AIRPODS_4_VS_AIRPODS_PRO,
  [ACTIVE_DUTY_VS_NATIONAL_GUARD.slug]: ACTIVE_DUTY_VS_NATIONAL_GUARD,
  [SHOPIFY_VS_WOOCOMMERCE.slug]: SHOPIFY_VS_WOOCOMMERCE,
  [GOOGLE_WORKSPACE_VS_MICROSOFT_365.slug]: GOOGLE_WORKSPACE_VS_MICROSOFT_365,
  [ZOHO_MAIL_VS_GOOGLE_WORKSPACE.slug]: ZOHO_MAIL_VS_GOOGLE_WORKSPACE,
  [OUTLOOK_VS_GMAIL.slug]: OUTLOOK_VS_GMAIL,
  [PROTON_MAIL_VS_GMAIL.slug]: PROTON_MAIL_VS_GMAIL,
  [FASTMAIL_VS_PROTON_MAIL.slug]: FASTMAIL_VS_PROTON_MAIL,
  [NEST_VS_RING.slug]: NEST_VS_RING,
  [RTX_4090_VS_RTX_5080.slug]: RTX_4090_VS_RTX_5080,
  [CARNIVAL_VS_ROYAL_CARIBBEAN.slug]: CARNIVAL_VS_ROYAL_CARIBBEAN,
  [MASTERCARD_VS_VISA.slug]: MASTERCARD_VS_VISA,
  [COSTCO_VS_WALMART.slug]: COSTCO_VS_WALMART,
  [GATORADE_VS_POWERADE.slug]: GATORADE_VS_POWERADE,
  [MONITOR_1440P_VS_4K.slug]: MONITOR_1440P_VS_4K,
  [MCDONALDS_VS_WENDYS.slug]: MCDONALDS_VS_WENDYS,
  [NIKE_VS_UNDER_ARMOUR.slug]: NIKE_VS_UNDER_ARMOUR,
  [MEDICAID_VS_MEDICARE.slug]: MEDICAID_VS_MEDICARE,
  [MYSQL_VS_POSTGRESQL.slug]: MYSQL_VS_POSTGRESQL,
  [GEICO_VS_STATE_FARM.slug]: GEICO_VS_STATE_FARM,
  [RYZEN_7_5800X3D_VS_AM5.slug]: RYZEN_7_5800X3D_VS_AM5,
  [RYZEN_5_5500_VS_RYZEN_5_5600.slug]: RYZEN_5_5500_VS_RYZEN_5_5600,
  [RYZEN_7_7800X3D_VS_RYZEN_7_9800X3D.slug]: RYZEN_7_7800X3D_VS_RYZEN_7_9800X3D,
  [RX_9070_VS_RX_9070_XT.slug]: RX_9070_VS_RX_9070_XT,
  [RX_9070_XT_VS_RX_7900_XTX.slug]: RX_9070_XT_VS_RX_7900_XTX,
  [B850_VS_X870.slug]: B850_VS_X870,
  [B650_VS_B850.slug]: B650_VS_B850,
  [AM4_VS_AM5.slug]: AM4_VS_AM5,
  [RTX_5060_VS_RTX_3060_12GB.slug]: RTX_5060_VS_RTX_3060_12GB,
  [WINDOWS_11_HOME_VS_WINDOWS_11_PRO.slug]: WINDOWS_11_HOME_VS_WINDOWS_11_PRO,
  [NEXTCLOUD_VS_OPENCLOUD.slug]: NEXTCLOUD_VS_OPENCLOUD,
  [HYSA_VS_CD.slug]: HYSA_VS_CD,
  [KDENLIVE_VS_SHOTCUT.slug]: KDENLIVE_VS_SHOTCUT,
  [KDENLIVE_VS_DAVINCI_RESOLVE.slug]: KDENLIVE_VS_DAVINCI_RESOLVE,
  [ULTRAWIDE_VS_4K_MONITOR.slug]: ULTRAWIDE_VS_4K_MONITOR,
  [RYZEN_7_5700X3D_VS_RYZEN_7_5800X3D.slug]: RYZEN_7_5700X3D_VS_RYZEN_7_5800X3D,
  [RX_9070_VS_RTX_5070.slug]: RX_9070_VS_RTX_5070,
  [DURONAUT_VS_KRYONAUT.slug]: DURONAUT_VS_KRYONAUT,
  [MONITOR_27_VS_32_INCH_4K_OLED.slug]: MONITOR_27_VS_32_INCH_4K_OLED,
  [MSI_MAG_B850_TOMAHAWK_MAX_WIFI_VS_ASUS_TUF_B850_PLUS_WIFI.slug]:
    MSI_MAG_B850_TOMAHAWK_MAX_WIFI_VS_ASUS_TUF_B850_PLUS_WIFI,
  [PSU_850W_VS_1000W.slug]: PSU_850W_VS_1000W,
  [CORE_ULTRA_5_250K_PLUS_VS_CORE_ULTRA_7_270K_PLUS.slug]:
    CORE_ULTRA_5_250K_PLUS_VS_CORE_ULTRA_7_270K_PLUS,
  [RTX_5070_VS_RTX_5060_TI.slug]: RTX_5070_VS_RTX_5060_TI,
  [RYZEN_7_9800X3D_VS_CORE_ULTRA_7_270K_PLUS.slug]:
    RYZEN_7_9800X3D_VS_CORE_ULTRA_7_270K_PLUS,
  [MONITOR_4K_IPS_VS_1440P_OLED.slug]: MONITOR_4K_IPS_VS_1440P_OLED,
  [BRICK_VS_OPAL.slug]: BRICK_VS_OPAL,
  [PADDLE_VS_STRIPE.slug]: PADDLE_VS_STRIPE,
  [PIPEDRIVE_VS_SALESFORCE.slug]: PIPEDRIVE_VS_SALESFORCE,
  [HUBSPOT_VS_ZOHO.slug]: HUBSPOT_VS_ZOHO,
  [ONEPASSWORD_VS_LASTPASS.slug]: ONEPASSWORD_VS_LASTPASS,
  [ULTRASONIC_VS_EVAPORATIVE_VS_STEAM_HUMIDIFIER.slug]: ULTRASONIC_VS_EVAPORATIVE_VS_STEAM_HUMIDIFIER,
  [RX_9070_GRE_VS_RX_9060_XT.slug]: RX_9070_GRE_VS_RX_9060_XT,
  [DAP_VS_PORTABLE_DAC_AMP.slug]: DAP_VS_PORTABLE_DAC_AMP,
  [REFRESH_RATE_VS_RESOLUTION.slug]: REFRESH_RATE_VS_RESOLUTION,
  [AHREFS_VS_SEMRUSH.slug]: AHREFS_VS_SEMRUSH,
  [DELETEME_VS_INCOGNI.slug]: DELETEME_VS_INCOGNI,
  [AURA_VS_LIFELOCK.slug]: AURA_VS_LIFELOCK,
  [AURA_VS_INCOGNI.slug]: AURA_VS_INCOGNI,
  [TEACHABLE_VS_THINKIFIC.slug]: TEACHABLE_VS_THINKIFIC,
  [KAJABI_VS_TEACHABLE.slug]: KAJABI_VS_TEACHABLE,
  [KAJABI_VS_THINKIFIC.slug]: KAJABI_VS_THINKIFIC,
  [ASANA_VS_MONDAY.slug]: ASANA_VS_MONDAY,
  [CLICKUP_VS_MONDAY.slug]: CLICKUP_VS_MONDAY,
  [JIRA_VS_MONDAY.slug]: JIRA_VS_MONDAY,
  [LINEAR_VS_MONDAY.slug]: LINEAR_VS_MONDAY,
  [MONDAY_VS_NOTION.slug]: MONDAY_VS_NOTION,
  [MONDAY_VS_SMARTSHEET.slug]: MONDAY_VS_SMARTSHEET,
  [MONDAY_VS_TRELLO.slug]: MONDAY_VS_TRELLO,
  [BEEHIIV_VS_SUBSTACK.slug]: BEEHIIV_VS_SUBSTACK,
  [GHOST_VS_SUBSTACK.slug]: GHOST_VS_SUBSTACK,
  [MAILCHIMP_VS_CONVERTKIT.slug]: MAILCHIMP_VS_CONVERTKIT,
  [NORDVPN_VS_SURFSHARK.slug]: NORDVPN_VS_SURFSHARK,
  [PROTONVPN_VS_SURFSHARK.slug]: PROTONVPN_VS_SURFSHARK,
  [EXPRESSVPN_VS_SURFSHARK.slug]: EXPRESSVPN_VS_SURFSHARK,
  [LEGALZOOM_VS_ZENBUSINESS.slug]: LEGALZOOM_VS_ZENBUSINESS,
  [NORTHWEST_VS_ZENBUSINESS.slug]: NORTHWEST_VS_ZENBUSINESS,
  [BIZEE_VS_ZENBUSINESS.slug]: BIZEE_VS_ZENBUSINESS,
  [YNAB_VS_MONARCH_MONEY.slug]: YNAB_VS_MONARCH_MONEY,
  [MONARCH_MONEY_VS_ROCKET_MONEY.slug]: MONARCH_MONEY_VS_ROCKET_MONEY,
  [MONARCH_MONEY_VS_COPILOT_MONEY.slug]: MONARCH_MONEY_VS_COPILOT_MONEY,
  [DUOLINGO_VS_BABBEL.slug]: DUOLINGO_VS_BABBEL,
  [BABBEL_VS_ROSETTA_STONE.slug]: BABBEL_VS_ROSETTA_STONE,
  [BRAVE_VS_ARC.slug]: BRAVE_VS_ARC,
  [ARC_VS_FIREFOX.slug]: ARC_VS_FIREFOX,
  [ARC_VS_VIVALDI.slug]: ARC_VS_VIVALDI,
  [ARC_VS_GOOGLE_CHROME.slug]: ARC_VS_GOOGLE_CHROME,
  [ARC_VS_DIA.slug]: ARC_VS_DIA,
  [PLAYSTATION_PLUS_VS_XBOX_GAME_PASS.slug]: PLAYSTATION_PLUS_VS_XBOX_GAME_PASS,
  [SQUARESPACE_VS_WIX.slug]: SQUARESPACE_VS_WIX,
  [FLAT_WHITE_VS_LATTE.slug]: FLAT_WHITE_VS_LATTE,
  [HBO_MAX_VS_PARAMOUNT_PLUS.slug]: HBO_MAX_VS_PARAMOUNT_PLUS,
  [CERTIFICATE_VS_DEGREE.slug]: CERTIFICATE_VS_DEGREE,
  [NECTAR_VS_PURPLE.slug]: NECTAR_VS_PURPLE,
  [PS5_VS_PS5_PRO.slug]: PS5_VS_PS5_PRO,
  [XBOX_SERIES_X_VS_XBOX_SERIES_S.slug]: XBOX_SERIES_X_VS_XBOX_SERIES_S,
  [IPAD_VS_IPAD_AIR.slug]: IPAD_VS_IPAD_AIR,
  [IPAD_AIR_VS_IPAD_PRO.slug]: IPAD_AIR_VS_IPAD_PRO,
  [HARRY_POTTER_SERIES_VS_MOVIES.slug]: HARRY_POTTER_SERIES_VS_MOVIES,
  [YNAB_VS_EVERYDOLLAR.slug]: YNAB_VS_EVERYDOLLAR,
  [YNAB_VS_ROCKET_MONEY.slug]: YNAB_VS_ROCKET_MONEY,
  [COPILOT_MONEY_VS_YNAB.slug]: COPILOT_MONEY_VS_YNAB,
  [TRUMP_ACCOUNT_VS_529.slug]: TRUMP_ACCOUNT_VS_529,
  [IPHONE_DUO_VS_GALAXY_Z_FOLD_8.slug]: IPHONE_DUO_VS_GALAXY_Z_FOLD_8,
  [IPHONE_DUO_VS_IPHONE_18_PRO_MAX.slug]: IPHONE_DUO_VS_IPHONE_18_PRO_MAX,
  [YOUTUBE_TV_VS_HULU_LIVE.slug]: YOUTUBE_TV_VS_HULU_LIVE,
  [YOUTUBE_TV_VS_DIRECTV.slug]: YOUTUBE_TV_VS_DIRECTV,
  [YOUTUBE_TV_VS_FUBO.slug]: YOUTUBE_TV_VS_FUBO,
  [YOUTUBE_TV_VS_SLING.slug]: YOUTUBE_TV_VS_SLING,
  [TURBOTAX_VS_HR_BLOCK.slug]: TURBOTAX_VS_HR_BLOCK,
  [GITHUB_ACTIONS_VS_TRAVIS_CI.slug]: GITHUB_ACTIONS_VS_TRAVIS_CI,
  [JAPAN_ECONOMY_VS_US.slug]: JAPAN_ECONOMY_VS_US,
  [CHINA_ECONOMY_VS_JAPAN.slug]: CHINA_ECONOMY_VS_JAPAN,
  [USA_VS_CHINA_VS_INDIA_GDP.slug]: USA_VS_CHINA_VS_INDIA_GDP,
  [CHATGPT_VS_GROK.slug]: CHATGPT_VS_GROK,
  [SUBARU_OUTBACK_VS_TOYOTA_RAV4.slug]: SUBARU_OUTBACK_VS_TOYOTA_RAV4,
  // Four-field wave, 1 Jan 2027: supplements, cars, luxury brands, country economies
  [MAGNESIUM_CITRATE_VS_MAGNESIUM_GLYCINATE.slug]: MAGNESIUM_CITRATE_VS_MAGNESIUM_GLYCINATE,
  [CREATINE_HCL_VS_CREATINE_MONOHYDRATE.slug]: CREATINE_HCL_VS_CREATINE_MONOHYDRATE,
  [VITAMIN_C_VS_VITAMIN_D.slug]: VITAMIN_C_VS_VITAMIN_D,
  [VITAMIN_D2_VS_VITAMIN_D3.slug]: VITAMIN_D2_VS_VITAMIN_D3,
  [TOYOTA_CAMRY_VS_TOYOTA_COROLLA.slug]: TOYOTA_CAMRY_VS_TOYOTA_COROLLA,
  [HONDA_ACCORD_VS_HONDA_CIVIC.slug]: HONDA_ACCORD_VS_HONDA_CIVIC,
  [HONDA_ODYSSEY_VS_TOYOTA_SIENNA.slug]: HONDA_ODYSSEY_VS_TOYOTA_SIENNA,
  [HONDA_PILOT_VS_TOYOTA_HIGHLANDER.slug]: HONDA_PILOT_VS_TOYOTA_HIGHLANDER,
  [HERMES_VS_LOUIS_VUITTON.slug]: HERMES_VS_LOUIS_VUITTON,
  [GUCCI_VS_LOUIS_VUITTON.slug]: GUCCI_VS_LOUIS_VUITTON,
  [CHANEL_VS_HERMES.slug]: CHANEL_VS_HERMES,
  [US_VS_EU_GDP.slug]: US_VS_EU_GDP,
  [INDIA_VS_JAPAN_ECONOMY.slug]: INDIA_VS_JAPAN_ECONOMY,
  [NOMINAL_GDP_VS_REAL_GDP.slug]: NOMINAL_GDP_VS_REAL_GDP,
  [ARMY_RANGERS_VS_GREEN_BERETS.slug]: ARMY_RANGERS_VS_GREEN_BERETS,
  [PS6_VS_XBOX_SERIES_X.slug]: PS6_VS_XBOX_SERIES_X,
  [MICROSOFT_TO_DO_VS_TODOIST.slug]: MICROSOFT_TO_DO_VS_TODOIST,
  [GEICO_VS_USAA.slug]: GEICO_VS_USAA,
  [PETCO_VS_PETSMART.slug]: PETCO_VS_PETSMART,
  [DISNEY_PLUS_VS_HULU.slug]: DISNEY_PLUS_VS_HULU,
  [NOTION_VS_OBSIDIAN.slug]: NOTION_VS_OBSIDIAN,
  [HULU_VS_PEACOCK.slug]: HULU_VS_PEACOCK,
  [T_MOBILE_VS_VERIZON.slug]: T_MOBILE_VS_VERIZON,
  [NISSAN_FRONTIER_VS_TOYOTA_TACOMA.slug]: NISSAN_FRONTIER_VS_TOYOTA_TACOMA,
  [TANK_VS_TANKLESS_WATER_HEATER.slug]: TANK_VS_TANKLESS_WATER_HEATER,
};

/**
 * Related links a live DB row does not already carry. Applied at read time so
 * /compare/patagonia-vs-rei can point at Carhartt vs Dickies without rewriting
 * that page's FAQs or scorecard.
 */
const EDITORIAL_INBOUND_RELATED: Record<string, ComparisonPageData["relatedComparisons"]> = {
  // Four-field wave, 1 Jan 2027: links in from live database pages
  "honda-accord-vs-toyota-camry": [
    { slug: "honda-accord-vs-honda-civic", title: "Honda Accord vs Honda Civic", category: "automotive" },
    { slug: "toyota-camry-vs-toyota-corolla", title: "Toyota Camry vs Toyota Corolla", category: "automotive" },
  ],
  "honda-vs-toyota": [
    { slug: "honda-odyssey-vs-toyota-sienna", title: "Honda Odyssey vs Toyota Sienna", category: "automotive" },
    { slug: "honda-pilot-vs-toyota-highlander", title: "Honda Pilot vs Toyota Highlander", category: "automotive" },
  ],
  "toyota-rav4-vs-honda-cr-v": [
    { slug: "honda-pilot-vs-toyota-highlander", title: "Honda Pilot vs Toyota Highlander", category: "automotive" },
  ],
  "honda-accord-vs-nissan-altima": [
    { slug: "honda-accord-vs-honda-civic", title: "Honda Accord vs Honda Civic", category: "automotive" },
  ],
  "us-vs-china-gdp": [
    { slug: "us-vs-eu-gdp", title: "US vs EU GDP", category: "countries" },
    { slug: "nominal-gdp-vs-real-gdp", title: "Nominal GDP vs Real GDP", category: "economy" },
  ],
  "usa-vs-china-vs-india-gdp-2026": [
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
    { slug: "us-vs-eu-gdp", title: "US vs EU GDP", category: "countries" },
  ],
  "india-vs-china": [
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
  ],
  "japan-economy-vs-us": [
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
  ],
  "germany-vs-united-states": [
    { slug: "us-vs-eu-gdp", title: "US vs EU GDP", category: "countries" },
  ],
  "magnesium-glycinate-vs-magnesium-l-threonate": [
    { slug: "magnesium-citrate-vs-magnesium-glycinate", title: "Magnesium Citrate vs Magnesium Glycinate", category: "health" },
    { slug: "vitamin-d2-vs-vitamin-d3", title: "Vitamin D2 vs Vitamin D3", category: "health" },
  ],
  "patagonia-vs-rei": [
    {
      slug: "carhartt-vs-dickies",
      title: "Carhartt vs Dickies",
      category: "brands",
    },
  ],
  // Live DB page (entertainment). Not an in-repo editorial file.
  "kindle-vs-physical-books": [
    {
      slug: "kindle-vs-ipad",
      title: "Kindle vs iPad for Reading",
      category: "products",
    },
  ],
  "kindle-vs-kobo": [
    {
      slug: "kindle-vs-ipad",
      title: "Kindle vs iPad for Reading",
      category: "products",
    },
  ],
  "ryzen-7-5800x3d-vs-am5": [
    {
      slug: "am4-vs-am5",
      title: "AM4 vs AM5: Which Desktop PC Socket?",
      category: "technology",
    },
  ],
  "oled-vs-mini-led-gaming-monitor": [
    {
      slug: "qd-oled-vs-woled",
      title: "QD-OLED vs WOLED: Which Gaming Monitor Panel",
      category: "technology",
    },
  ],
  // Live DB pages. Not in-repo editorial files.
  "oled-vs-qled": [
    {
      slug: "qd-oled-vs-woled",
      title: "QD-OLED vs WOLED: Which Gaming Monitor Panel",
      category: "technology",
    },
  ],
  "lg-oled-vs-sony-oled": [
    {
      slug: "qd-oled-vs-woled",
      title: "QD-OLED vs WOLED: Which Gaming Monitor Panel",
      category: "technology",
    },
  ],
};

export function appendEditorialRelatedLinks(page: ComparisonPageData): ComparisonPageData {
  const extra = EDITORIAL_INBOUND_RELATED[page.slug];
  if (!extra?.length) return page;
  const seen = new Set(page.relatedComparisons.map((item) => item.slug));
  const additions = extra.filter((item) => item.slug !== page.slug && !seen.has(item.slug));
  if (additions.length === 0) return page;
  return { ...page, relatedComparisons: [...page.relatedComparisons, ...additions] };
}

export function getEditorialComparison(slug: string): EditorialComparison | null {
  return EDITORIAL_COMPARES[slug] ?? null;
}

export function isEditorialCompareSlug(slug: string): boolean {
  return slug in EDITORIAL_COMPARES;
}

export function listEditorialComparisons(): EditorialComparison[] {
  return Object.values(EDITORIAL_COMPARES);
}

export function listEditorialCompareSlugs(): string[] {
  return Object.keys(EDITORIAL_COMPARES);
}

/** Sitemap / entity-discovery rows for editorial slugs not yet in the DB. */
export function listEditorialCompareSitemapEntries(): {
  slug: string;
  title: string;
  category: string;
  lastModified: string;
  entityA: string;
  entityB: string;
}[] {
  return listEditorialComparisons().map((c) => ({
    slug: c.slug,
    title: c.title,
    category: c.category ?? "technology",
    lastModified: c.metadata.updatedAt,
    entityA: c.entities[0]?.name ?? "",
    entityB: c.entities[1]?.name ?? c.entities[0]?.name ?? "",
  }));
}

/**
 * The in-repo editorial pack is the whole page. A legacy DB row for the same
 * slug must not contribute attributes, scores, ratings, a verdict, a winner,
 * FAQs, or related links. The row's status stays a linkability signal in
 * `filterLiveCompareSlugs` / `getUnlinkableCompareSlugs` and is not copied here.
 *
 * The database id and view count are kept when the caller already loaded them,
 * so likes, comments, and votes stay attached to that row.
 */
export function mergeEditorialEnrichment(
  published: ComparisonPageData,
  editorial: EditorialComparison | null
): ComparisonPageData {
  if (!editorial) return published;
  return {
    ...editorial,
    id: published.id || editorial.id,
    metadata: {
      ...editorial.metadata,
      viewCount: published.metadata?.viewCount ?? editorial.metadata.viewCount,
    },
  };
}
