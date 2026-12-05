/* ==========================================================================
   Streamly4K — SITE CONFIG
   --------------------------------------------------------------------------
   👉 THIS IS THE ONLY FILE YOU NEED TO EDIT for prices, contact details
      and links. Change a value here and it updates across the whole site.
   ========================================================================== */

window.S4K = {

  /* ---- Brand ---------------------------------------------------------- */
  brand:   "Streamly4K",
  domain:  "streamly4k.com",
  baseUrl: "https://streamly4k.com",

  /* ---- Contact -------------------------------------------------------- */
  // WhatsApp number in INTERNATIONAL format, digits only (no + and no spaces)
  whatsapp:    "447412820613",            // digits only — used to build wa.me links
  whatsappText: "+44 7412 820613",     // how the number is shown to visitors
  email:       "support@streamly4k.com",
  telegram: "",                      // optional, e.g. "streamly4k" (leave "" to hide)

  /* ---- Checkout -------------------------------------------------------
     The order panel collects an email and a phone number, mails you the
     order, mails the customer a confirmation, then hands them to WhatsApp.

     `api` is the endpoint that sends those two emails. A static site cannot
     send mail on its own, so this points at the serverless function in
     /api/order.js (see the README in that folder for the two environment
     variables it needs). Leave it "" and the emails are skipped — the order
     still goes through to WhatsApp, so nothing is ever lost.
  -------------------------------------------------------------------- */
  order: {
    /* ---- How the emails get sent ---------------------------------------
       Two ways. You only need ONE.

       A) EmailJS — works straight away, no deployment, no server. It sends
          from the browser. Free tier covers 200 emails a month. Fill in the
          four ids below and it takes over. See EMAIL-SETUP.md.

       B) The serverless function in /api/order.js. More robust and the keys
          stay secret, but the site has to be deployed to Vercel with its
          environment variables set first.

       If emailjs.publicKey is filled in, that is used. Otherwise it falls
       back to `api`. If neither is ready, the order still goes through to
       WhatsApp — it just sends no email.
    ------------------------------------------------------------------- */
    emailjs: {
      publicKey:        "",   // EmailJS -> Account -> General -> Public Key
      serviceId:        "",   // EmailJS -> Email Services
      templateOrder:    "",   // template that mails YOU a new order
      templateCustomer: "",   // template that mails the CUSTOMER
      templateAbandoned: ""   // template for an abandoned checkout (optional)
    },
    /* ---- C) FormSubmit — no account, nothing to sign up for -------------
       OFF, because the site now mails through its own server (see `api`
       below). FormSubmit needs a one-time confirmation link clicked in the
       target inbox before it delivers anything, which is one more thing to
       go wrong. Left here as a fallback: put an address back in and it
       takes priority over `api` again.
    ------------------------------------------------------------------- */
    formsubmit: "",
    autoReply:
      "Thanks — we have your order.\n\n" +
      "Nothing has been charged yet. We will send your invoice and payment " +
      "options shortly, and your login details follow within 5-15 minutes of " +
      "payment.\n\n" +
      "The fastest way to reach us is WhatsApp: https://wa.me/447412820613\n\n" +
      "Did not place this order? Ignore this email - nothing happens until " +
      "you pay an invoice.\n\nStreamly4K",

    /* ---- D) the site's own mailer — what is actually in use -------------
       /send.php sits in the site root and sends through the hosting
       account's mail server. No account, no API key, no confirmation link.
       Change the addresses at the top of send.php, not here.
       (On Vercel instead of cPanel, set this to "/api/order".)
    ------------------------------------------------------------------- */
    api: "/send.php",
    dialCodes: [
      { code: "US", dial: "+1",   label: "United States" },
      { code: "CA", dial: "+1",   label: "Canada" },
      { code: "GB", dial: "+44",  label: "United Kingdom" },
      { code: "IE", dial: "+353", label: "Ireland" },
      { code: "AU", dial: "+61",  label: "Australia" },
      { code: "NZ", dial: "+64",  label: "New Zealand" },
      { code: "AF", dial: "+93",  label: "Afghanistan" },
      { code: "AL", dial: "+355", label: "Albania" },
      { code: "DZ", dial: "+213", label: "Algeria" },
      { code: "AS", dial: "+1",   label: "American Samoa" },
      { code: "AD", dial: "+376", label: "Andorra" },
      { code: "AO", dial: "+244", label: "Angola" },
      { code: "AI", dial: "+1",   label: "Anguilla" },
      { code: "AG", dial: "+1",   label: "Antigua and Barbuda" },
      { code: "AR", dial: "+54",  label: "Argentina" },
      { code: "AM", dial: "+374", label: "Armenia" },
      { code: "AW", dial: "+297", label: "Aruba" },
      { code: "AT", dial: "+43",  label: "Austria" },
      { code: "AZ", dial: "+994", label: "Azerbaijan" },
      { code: "BS", dial: "+1",   label: "Bahamas" },
      { code: "BH", dial: "+973", label: "Bahrain" },
      { code: "BD", dial: "+880", label: "Bangladesh" },
      { code: "BB", dial: "+1",   label: "Barbados" },
      { code: "BY", dial: "+375", label: "Belarus" },
      { code: "BE", dial: "+32",  label: "Belgium" },
      { code: "BZ", dial: "+501", label: "Belize" },
      { code: "BJ", dial: "+229", label: "Benin" },
      { code: "BM", dial: "+1",   label: "Bermuda" },
      { code: "BT", dial: "+975", label: "Bhutan" },
      { code: "BO", dial: "+591", label: "Bolivia" },
      { code: "BQ", dial: "+599", label: "Bonaire, Sint Eustatius and Saba" },
      { code: "BA", dial: "+387", label: "Bosnia and Herzegovina" },
      { code: "BW", dial: "+267", label: "Botswana" },
      { code: "BR", dial: "+55",  label: "Brazil" },
      { code: "IO", dial: "+246", label: "British Indian Ocean Territory" },
      { code: "BN", dial: "+673", label: "Brunei Darussalam" },
      { code: "BG", dial: "+359", label: "Bulgaria" },
      { code: "BF", dial: "+226", label: "Burkina Faso" },
      { code: "BI", dial: "+257", label: "Burundi" },
      { code: "CV", dial: "+238", label: "Cabo Verde" },
      { code: "KH", dial: "+855", label: "Cambodia" },
      { code: "CM", dial: "+237", label: "Cameroon" },
      { code: "KY", dial: "+1",   label: "Cayman Islands" },
      { code: "CF", dial: "+236", label: "Central African Republic" },
      { code: "TD", dial: "+235", label: "Chad" },
      { code: "CL", dial: "+56",  label: "Chile" },
      { code: "CN", dial: "+86",  label: "China" },
      { code: "CX", dial: "+61",  label: "Christmas Island" },
      { code: "CC", dial: "+61",  label: "Cocos (Keeling) Islands" },
      { code: "CO", dial: "+57",  label: "Colombia" },
      { code: "KM", dial: "+269", label: "Comoros" },
      { code: "CG", dial: "+242", label: "Congo" },
      { code: "CD", dial: "+243", label: "Congo, The Democratic Republic of the" },
      { code: "CK", dial: "+682", label: "Cook Islands" },
      { code: "CR", dial: "+506", label: "Costa Rica" },
      { code: "HR", dial: "+385", label: "Croatia" },
      { code: "CU", dial: "+53",  label: "Cuba" },
      { code: "CW", dial: "+599", label: "Cura\u00e7ao" },
      { code: "CY", dial: "+357", label: "Cyprus" },
      { code: "CZ", dial: "+420", label: "Czechia" },
      { code: "CI", dial: "+225", label: "C\u00f4te d'Ivoire" },
      { code: "DK", dial: "+45",  label: "Denmark" },
      { code: "DJ", dial: "+253", label: "Djibouti" },
      { code: "DM", dial: "+1",   label: "Dominica" },
      { code: "DO", dial: "+1",   label: "Dominican Republic" },
      { code: "EC", dial: "+593", label: "Ecuador" },
      { code: "EG", dial: "+20",  label: "Egypt" },
      { code: "SV", dial: "+503", label: "El Salvador" },
      { code: "GQ", dial: "+240", label: "Equatorial Guinea" },
      { code: "ER", dial: "+291", label: "Eritrea" },
      { code: "EE", dial: "+372", label: "Estonia" },
      { code: "SZ", dial: "+268", label: "Eswatini" },
      { code: "ET", dial: "+251", label: "Ethiopia" },
      { code: "FK", dial: "+500", label: "Falkland Islands (Malvinas)" },
      { code: "FO", dial: "+298", label: "Faroe Islands" },
      { code: "FJ", dial: "+679", label: "Fiji" },
      { code: "FI", dial: "+358", label: "Finland" },
      { code: "FR", dial: "+33",  label: "France" },
      { code: "GF", dial: "+594", label: "French Guiana" },
      { code: "PF", dial: "+689", label: "French Polynesia" },
      { code: "GA", dial: "+241", label: "Gabon" },
      { code: "GM", dial: "+220", label: "Gambia" },
      { code: "GE", dial: "+995", label: "Georgia" },
      { code: "DE", dial: "+49",  label: "Germany" },
      { code: "GH", dial: "+233", label: "Ghana" },
      { code: "GI", dial: "+350", label: "Gibraltar" },
      { code: "GR", dial: "+30",  label: "Greece" },
      { code: "GL", dial: "+299", label: "Greenland" },
      { code: "GD", dial: "+1",   label: "Grenada" },
      { code: "GP", dial: "+590", label: "Guadeloupe" },
      { code: "GU", dial: "+1",   label: "Guam" },
      { code: "GT", dial: "+502", label: "Guatemala" },
      { code: "GG", dial: "+44",  label: "Guernsey" },
      { code: "GN", dial: "+224", label: "Guinea" },
      { code: "GW", dial: "+245", label: "Guinea-Bissau" },
      { code: "GY", dial: "+592", label: "Guyana" },
      { code: "HT", dial: "+509", label: "Haiti" },
      { code: "VA", dial: "+39",  label: "Holy See (Vatican City State)" },
      { code: "HN", dial: "+504", label: "Honduras" },
      { code: "HK", dial: "+852", label: "Hong Kong" },
      { code: "HU", dial: "+36",  label: "Hungary" },
      { code: "IS", dial: "+354", label: "Iceland" },
      { code: "IN", dial: "+91",  label: "India" },
      { code: "ID", dial: "+62",  label: "Indonesia" },
      { code: "IR", dial: "+98",  label: "Iran" },
      { code: "IQ", dial: "+964", label: "Iraq" },
      { code: "IM", dial: "+44",  label: "Isle of Man" },
      { code: "IL", dial: "+972", label: "Israel" },
      { code: "IT", dial: "+39",  label: "Italy" },
      { code: "JM", dial: "+1",   label: "Jamaica" },
      { code: "JP", dial: "+81",  label: "Japan" },
      { code: "JE", dial: "+44",  label: "Jersey" },
      { code: "JO", dial: "+962", label: "Jordan" },
      { code: "KZ", dial: "+7",   label: "Kazakhstan" },
      { code: "KE", dial: "+254", label: "Kenya" },
      { code: "KI", dial: "+686", label: "Kiribati" },
      { code: "KW", dial: "+965", label: "Kuwait" },
      { code: "KG", dial: "+996", label: "Kyrgyzstan" },
      { code: "LA", dial: "+856", label: "Laos" },
      { code: "LV", dial: "+371", label: "Latvia" },
      { code: "LB", dial: "+961", label: "Lebanon" },
      { code: "LS", dial: "+266", label: "Lesotho" },
      { code: "LR", dial: "+231", label: "Liberia" },
      { code: "LY", dial: "+218", label: "Libya" },
      { code: "LI", dial: "+423", label: "Liechtenstein" },
      { code: "LT", dial: "+370", label: "Lithuania" },
      { code: "LU", dial: "+352", label: "Luxembourg" },
      { code: "MO", dial: "+853", label: "Macao" },
      { code: "MG", dial: "+261", label: "Madagascar" },
      { code: "MW", dial: "+265", label: "Malawi" },
      { code: "MY", dial: "+60",  label: "Malaysia" },
      { code: "MV", dial: "+960", label: "Maldives" },
      { code: "ML", dial: "+223", label: "Mali" },
      { code: "MT", dial: "+356", label: "Malta" },
      { code: "MH", dial: "+692", label: "Marshall Islands" },
      { code: "MQ", dial: "+596", label: "Martinique" },
      { code: "MR", dial: "+222", label: "Mauritania" },
      { code: "MU", dial: "+230", label: "Mauritius" },
      { code: "YT", dial: "+262", label: "Mayotte" },
      { code: "MX", dial: "+52",  label: "Mexico" },
      { code: "FM", dial: "+691", label: "Micronesia, Federated States of" },
      { code: "MD", dial: "+373", label: "Moldova" },
      { code: "MC", dial: "+377", label: "Monaco" },
      { code: "MN", dial: "+976", label: "Mongolia" },
      { code: "ME", dial: "+382", label: "Montenegro" },
      { code: "MS", dial: "+1",   label: "Montserrat" },
      { code: "MA", dial: "+212", label: "Morocco" },
      { code: "MZ", dial: "+258", label: "Mozambique" },
      { code: "MM", dial: "+95",  label: "Myanmar" },
      { code: "NA", dial: "+264", label: "Namibia" },
      { code: "NR", dial: "+674", label: "Nauru" },
      { code: "NP", dial: "+977", label: "Nepal" },
      { code: "NL", dial: "+31",  label: "Netherlands" },
      { code: "NC", dial: "+687", label: "New Caledonia" },
      { code: "NI", dial: "+505", label: "Nicaragua" },
      { code: "NE", dial: "+227", label: "Niger" },
      { code: "NG", dial: "+234", label: "Nigeria" },
      { code: "NU", dial: "+683", label: "Niue" },
      { code: "NF", dial: "+672", label: "Norfolk Island" },
      { code: "KP", dial: "+850", label: "North Korea" },
      { code: "MK", dial: "+389", label: "North Macedonia" },
      { code: "MP", dial: "+1",   label: "Northern Mariana Islands" },
      { code: "NO", dial: "+47",  label: "Norway" },
      { code: "OM", dial: "+968", label: "Oman" },
      { code: "PK", dial: "+92",  label: "Pakistan" },
      { code: "PW", dial: "+680", label: "Palau" },
      { code: "PS", dial: "+970", label: "Palestine, State of" },
      { code: "PA", dial: "+507", label: "Panama" },
      { code: "PG", dial: "+675", label: "Papua New Guinea" },
      { code: "PY", dial: "+595", label: "Paraguay" },
      { code: "PE", dial: "+51",  label: "Peru" },
      { code: "PH", dial: "+63",  label: "Philippines" },
      { code: "PL", dial: "+48",  label: "Poland" },
      { code: "PT", dial: "+351", label: "Portugal" },
      { code: "PR", dial: "+1",   label: "Puerto Rico" },
      { code: "QA", dial: "+974", label: "Qatar" },
      { code: "RO", dial: "+40",  label: "Romania" },
      { code: "RU", dial: "+7",   label: "Russian Federation" },
      { code: "RW", dial: "+250", label: "Rwanda" },
      { code: "RE", dial: "+262", label: "R\u00e9union" },
      { code: "BL", dial: "+590", label: "Saint Barth\u00e9lemy" },
      { code: "SH", dial: "+290", label: "Saint Helena, Ascension and Tristan da Cunha" },
      { code: "KN", dial: "+1",   label: "Saint Kitts and Nevis" },
      { code: "LC", dial: "+1",   label: "Saint Lucia" },
      { code: "MF", dial: "+590", label: "Saint Martin (French part)" },
      { code: "PM", dial: "+508", label: "Saint Pierre and Miquelon" },
      { code: "VC", dial: "+1",   label: "Saint Vincent and the Grenadines" },
      { code: "WS", dial: "+685", label: "Samoa" },
      { code: "SM", dial: "+378", label: "San Marino" },
      { code: "ST", dial: "+239", label: "Sao Tome and Principe" },
      { code: "SA", dial: "+966", label: "Saudi Arabia" },
      { code: "SN", dial: "+221", label: "Senegal" },
      { code: "RS", dial: "+381", label: "Serbia" },
      { code: "SC", dial: "+248", label: "Seychelles" },
      { code: "SL", dial: "+232", label: "Sierra Leone" },
      { code: "SG", dial: "+65",  label: "Singapore" },
      { code: "SX", dial: "+1",   label: "Sint Maarten (Dutch part)" },
      { code: "SK", dial: "+421", label: "Slovakia" },
      { code: "SI", dial: "+386", label: "Slovenia" },
      { code: "SB", dial: "+677", label: "Solomon Islands" },
      { code: "SO", dial: "+252", label: "Somalia" },
      { code: "ZA", dial: "+27",  label: "South Africa" },
      { code: "KR", dial: "+82",  label: "South Korea" },
      { code: "SS", dial: "+211", label: "South Sudan" },
      { code: "ES", dial: "+34",  label: "Spain" },
      { code: "LK", dial: "+94",  label: "Sri Lanka" },
      { code: "SD", dial: "+249", label: "Sudan" },
      { code: "SR", dial: "+597", label: "Suriname" },
      { code: "SJ", dial: "+47",  label: "Svalbard and Jan Mayen" },
      { code: "SE", dial: "+46",  label: "Sweden" },
      { code: "CH", dial: "+41",  label: "Switzerland" },
      { code: "SY", dial: "+963", label: "Syria" },
      { code: "TW", dial: "+886", label: "Taiwan" },
      { code: "TJ", dial: "+992", label: "Tajikistan" },
      { code: "TZ", dial: "+255", label: "Tanzania" },
      { code: "TH", dial: "+66",  label: "Thailand" },
      { code: "TL", dial: "+670", label: "Timor-Leste" },
      { code: "TG", dial: "+228", label: "Togo" },
      { code: "TK", dial: "+690", label: "Tokelau" },
      { code: "TO", dial: "+676", label: "Tonga" },
      { code: "TT", dial: "+1",   label: "Trinidad and Tobago" },
      { code: "TN", dial: "+216", label: "Tunisia" },
      { code: "TM", dial: "+993", label: "Turkmenistan" },
      { code: "TC", dial: "+1",   label: "Turks and Caicos Islands" },
      { code: "TV", dial: "+688", label: "Tuvalu" },
      { code: "TR", dial: "+90",  label: "T\u00fcrkiye" },
      { code: "UG", dial: "+256", label: "Uganda" },
      { code: "UA", dial: "+380", label: "Ukraine" },
      { code: "AE", dial: "+971", label: "United Arab Emirates" },
      { code: "UY", dial: "+598", label: "Uruguay" },
      { code: "UZ", dial: "+998", label: "Uzbekistan" },
      { code: "VU", dial: "+678", label: "Vanuatu" },
      { code: "VE", dial: "+58",  label: "Venezuela" },
      { code: "VN", dial: "+84",  label: "Vietnam" },
      { code: "VG", dial: "+1",   label: "Virgin Islands, British" },
      { code: "VI", dial: "+1",   label: "Virgin Islands, U.S." },
      { code: "WF", dial: "+681", label: "Wallis and Futuna" },
      { code: "EH", dial: "+212", label: "Western Sahara" },
      { code: "YE", dial: "+967", label: "Yemen" },
      { code: "ZM", dial: "+260", label: "Zambia" },
      { code: "ZW", dial: "+263", label: "Zimbabwe" },
      { code: "AX", dial: "+358", label: "\u00c5land Islands" }
    ],
    defaultDial: "US",

    /* ---- Abandoned checkout -------------------------------------------
       If someone types a valid email into the order panel and then leaves
       without pressing Place order, you get one email with what they had
       chosen and a ready-made follow-up you can send them.

       The follow-up goes to YOU, not to the customer. Mailing someone who
       never finished an order is a fast way to get marked as spam, and in
       the UK/EU it needs a lawful basis you may not have — so the decision
       to reach out stays yours.

       delayMs: how long they can sit idle with a valid email before it
       counts as abandoned. It also fires when they close or leave the tab.
       Set enabled:false to turn the whole thing off.
    ------------------------------------------------------------------ */
    abandon: {
      enabled: true,
      delayMs: 60000
    }
  },

  /* ---- Chat launcher --------------------------------------------------
     Tapping the floating button opens these choices instead of jumping
     straight into WhatsApp. "label" is the button the visitor sees;
     "text" is the message that lands in your inbox, so you know what they
     want before you have typed a word. Edit, reorder, add or remove
     freely — 3 to 5 works best; more and nobody reads them.
  -------------------------------------------------------------------- */
  chatIntro: "Hi there. What can we help you with?",
  chatOptions: [
    { label: "I want to subscribe",     text: "Hi Streamly4K! I'd like to subscribe. Which plan do you recommend?" },
    { label: "I'd like the free trial", text: "Hi Streamly4K! I'd like to try the free trial please." },
    { label: "Help setting up",         text: "Hi Streamly4K! I need help setting up on my device." },
    { label: "Something else",          text: "Hi Streamly4K! I have a question." }
  ],

  /* ---- Pricing (USD) --------------------------------------------------
     price      = price for 1 device
     extraRate  = each additional device adds this share of the base price
                  0.5 = +50% per extra device
  -------------------------------------------------------------------- */
  currency: "$",
  extraRate: 0.5,
  maxDevices: 5,
  plans: [
    { id: "3m",  months: 3,  name: "3 Months",  tag: "Basic",    price: 39.99, flag: "" },
    { id: "6m",  months: 6,  name: "6 Months",  tag: "Standard", price: 69.99, flag: "" },
    { id: "12m", months: 12, name: "12 Months", tag: "Premium",  price: 99.99, flag: "Best value" }
  ],
  defaultPlan: "12m",

  /* ---- Free trial ------------------------------------------------------ */
  trialHours: 24,

  /* ---- Visitor analytics -----------------------------------------------
     Our own collector, on your own hosting. One request per page view to
     /hit.php, which stores the day, the path, the referring site and a
     coarse device type — no cookie, no IP kept, no identifier that lasts
     beyond the day.

     Because none of that identifies anybody, it needs no consent banner in
     the EU or the UK. If you ever swap this for Google Analytics, that
     stops being true and you will need one.

     enabled: false turns tracking off site-wide. Do Not Track and Global
     Privacy Control are always honoured regardless of this setting.
  -------------------------------------------------------------------- */
  analytics: {
    enabled: true,
    endpoint: "/hit.php"
  },

  /* ---- Hero poster wall ------------------------------------------------
     The drifting backdrop behind the hero headline. Real film posters,
     served straight from TMDB's image CDN (image.tmdb.org) — nothing is
     hosted on this domain and no API key ships with the site.

     Refresh the line-up with:   export TMDB_API_KEY=...
                                 python3 build/fetch_tmdb.py

     Leave the list empty and main.js falls back to the generated tiles in
     /assets/img/wall/ (made by build/make_wall.py), so the hero still
     renders if you ever want to drop the third-party artwork.

     Note: poster art is owned by the studios, not by TMDB, and TMDB does
     not license it onward. A commercial storefront displaying it is the
     usual starting point for a host or registrar takedown. The wall is
     desaturated, blurred and brand-tinted, which makes it read as texture
     rather than a catalogue, but the images are still theirs.

     Whatever you use is turned black-and-white and tinted to the brand
     orange, so the source images do not need to match the palette.
  -------------------------------------------------------------------- */
  /* --- TMDB WALL START (regenerate with build/fetch_tmdb.py) --- */
  wallImages: [
    "https://image.tmdb.org/t/p/w185/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg", /* Spider-Man: Brand New Day */
    "https://image.tmdb.org/t/p/w185/i7UyjfPio0VFHB9rBUZSFyhOoM8.jpg", /* Resident Evil */
    "https://image.tmdb.org/t/p/w185/fYXqpgPmHMphSF2W30GbTeJVIa5.jpg", /* The End of Oak Street */
    "https://image.tmdb.org/t/p/w185/kYDCl2y0VPvhT5eYWbMRInPoB03.jpg", /* Coyote vs. Acme */
    "https://image.tmdb.org/t/p/w185/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg", /* The Odyssey */
    "https://image.tmdb.org/t/p/w185/tN799oUR0f1gUKDYdMNrDaY7I51.jpg", /* Colony */
    "https://image.tmdb.org/t/p/w185/pu2VxGlpGwffOx292w18b1tv96j.jpg", /* Mutiny */
    "https://image.tmdb.org/t/p/w185/gaet1xQ2nxrG0V1Ep9T20ZMNEIC.jpg", /* Moana */
    "https://image.tmdb.org/t/p/w185/sfQtVlIHljToOwYjhe21KPGzZWK.jpg", /* Toy Story 5 */
    "https://image.tmdb.org/t/p/w185/uxCaBoYXsDC4A0SqTm3SISj0OwK.jpg", /* The Runner */
    "https://image.tmdb.org/t/p/w185/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg", /* Obsession */
    "https://image.tmdb.org/t/p/w185/4LwvU9SZc8QQzW1X1FAPhNbXnEU.jpg", /* Minions & Monsters */
    "https://image.tmdb.org/t/p/w185/oLld47ZT1I3iecM3OWhIphohQUJ.jpg", /* Rage of Stars */
    "https://image.tmdb.org/t/p/w185/hVXjX1jLZ1ljFSNGXpjJfbTUOa7.jpg", /* Mayday */
    "https://image.tmdb.org/t/p/w185/3PWJqDfygN0YNNjWsDUOXclCp3h.jpg", /* The Last Sunrise */
    "https://image.tmdb.org/t/p/w185/alpf5v4UqSFawPmG9RX03Or4BDk.jpg", /* Facing El Chapo */
    "https://image.tmdb.org/t/p/w185/yihdXomYb5kTeSivtFndMy5iDmf.jpg", /* Project Hail Mary */
    "https://image.tmdb.org/t/p/w185/yvirUYrva23IudARHn3mMGVxWqM.jpg", /* War of the Worlds */
    "https://image.tmdb.org/t/p/w185/ZWHxL2ETItcZzeVsVfs6gv3SZ7.jpg",  /* Deep Water */
    "https://image.tmdb.org/t/p/w185/rhGx6E3qRNMgj3i5su2oukNHwIQ.jpg", /* Backrooms */
    "https://image.tmdb.org/t/p/w185/AnJ8IQJI23hNpYXVNaythu061Ru.jpg", /* Disclosure Day */
    "https://image.tmdb.org/t/p/w185/3sgnSfNT27Bx5O5ukr7B26mhEQq.jpg", /* Avatar Aang: The Last Airbender */
    "https://image.tmdb.org/t/p/w185/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg", /* Avengers: Endgame */
    "https://image.tmdb.org/t/p/w185/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg", /* Avengers: Infinity War */
    "https://image.tmdb.org/t/p/w185/uwMKWjcNID0D9jjplsjkQS2OrB4.jpg", /* The Mandalorian and Grogu */
    "https://image.tmdb.org/t/p/w185/cHKo3m8N1fwvEy2ZEr0xGmmMODV.jpg", /* The Shadow's Edge */
    "https://image.tmdb.org/t/p/w185/AwmToSgf2IL3aHv0QRVsR5KvChv.jpg", /* Practical Magic */
    "https://image.tmdb.org/t/p/w185/oJ7g2CifqpStmoYQyaLQgEU32qO.jpg", /* Zootopia 2 */
    "https://image.tmdb.org/t/p/w185/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg", /* The Shawshank Redemption */
    "https://image.tmdb.org/t/p/w185/360qdtu2hLnqMu8SVHMywn420w1.jpg", /* Batman: Knightfall Part 1 */
    "https://image.tmdb.org/t/p/w185/bRBeSHfGHwkEpImlhxPmOcUsaeg.jpg", /* Avatar: Fire and Ash */
    "https://image.tmdb.org/t/p/w185/ndRs5lADYm0PeVjuOxaMcInY0o2.jpg", /* The Whisper Man */
    "https://image.tmdb.org/t/p/w185/uhzRnTW4DM13UQBvZP3eVNzQTuz.jpg", /* Supergirl */
    "https://image.tmdb.org/t/p/w185/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg", /* Interstellar */
    "https://image.tmdb.org/t/p/w185/iKy5460GdsoknM8ppmGlJbKxAKa.jpg", /* The Sheep Detectives */
    "https://image.tmdb.org/t/p/w185/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",  /* The Avengers */
    "https://image.tmdb.org/t/p/w185/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg", /* Spider-Man: No Way Home */
    "https://image.tmdb.org/t/p/w185/znHT8peERZRWG1ME3r0Db0EV8k8.jpg", /* Scary Movie */
    "https://image.tmdb.org/t/p/w185/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg", /* Demon Slayer: Infinity Castle */
    "https://image.tmdb.org/t/p/w185/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", /* The Godfather */
    "https://image.tmdb.org/t/p/w185/wTnV3PCVW5O92JMrFvvrRcV39RU.jpg", /* The Wild Robot */
    "https://image.tmdb.org/t/p/w185/qJ2tW6WMUDux911r6m7haRef0WH.jpg", /* The Dark Knight */
    "https://image.tmdb.org/t/p/w185/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg", /* Mad Max: Fury Road */
    "https://image.tmdb.org/t/p/w185/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg", /* Inception */
    "https://image.tmdb.org/t/p/w185/eJGWx219ZcEMVQJhAgMiqo8tYY.jpg",  /* The Super Mario Galaxy Movie */
    "https://image.tmdb.org/t/p/w185/qvktm0BHcnmDpul4Hz01GIazWPr.jpg", /* The Terminator */
    "https://image.tmdb.org/t/p/w185/gKY6q7SjCkAU6FqvqWybDYgUKIF.jpg", /* Avatar */
    "https://image.tmdb.org/t/p/w185/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg", /* Deadpool & Wolverine */
    "https://image.tmdb.org/t/p/w185/uRxrNXQWkHoENm3nwVOZDYSCx2F.jpg", /* Evil Dead Burn */
    "https://image.tmdb.org/t/p/w185/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg", /* Harry Potter and the Philosopher's Stone */
    "https://image.tmdb.org/t/p/w185/13MmRwmG5NmaMfU8qNrtgGXisiD.jpg", /* The Death of Robin Hood */
    "https://image.tmdb.org/t/p/w185/dueFqKLvjftnELZaGYwY7xinfaI.jpg", /* Michael */
    "https://image.tmdb.org/t/p/w185/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", /* Oppenheimer */
    "https://image.tmdb.org/t/p/w185/1RICxzeoNCAO5NpcRMIgg1XT6fm.jpg", /* Jurassic World Rebirth */
    "https://image.tmdb.org/t/p/w185/ivQ1Z3lI1xWvAeGDHBw3CCYZDGJ.jpg", /* The Furious */
    "https://image.tmdb.org/t/p/w185/pzIddUEMWhWzfvLI3TwxUG2wGoi.jpg", /* Captain America: Brave New World */
    "https://image.tmdb.org/t/p/w185/6izwz7rsy95ARzTR3poZ8H6c5pp.jpg", /* Dune: Part Two */
    "https://image.tmdb.org/t/p/w185/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg", /* Spider-Man: Across the Spider-Verse */
    "https://image.tmdb.org/t/p/w185/bArhvjRHl535XMaSh9VjInF2mSZ.jpg", /* Resident Evil: Welcome to Raccoon City */
    "https://image.tmdb.org/t/p/w185/oRuyGUHdoaQxWP3SDfafGkStxTC.jpg", /* Masters of the Universe */
    "https://image.tmdb.org/t/p/w185/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg", /* LOTR: The Fellowship of the Ring */
    "https://image.tmdb.org/t/p/w185/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg", /* The Matrix */
    "https://image.tmdb.org/t/p/w185/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg", /* LOTR: The Return of the King */
    "https://image.tmdb.org/t/p/w185/xjtWQ2CL1mpmMNwuU5HeS4Iuwuu.jpg", /* Hoppers */
    "https://image.tmdb.org/t/p/w185/74xTEgt7R36Fpooo50r9T25onhq.jpg", /* The Batman */
    "https://image.tmdb.org/t/p/w185/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg", /* Fight Club */
    "https://image.tmdb.org/t/p/w185/4rbcp3ng8n1MKHjpeqW0L7Fnpzz.jpg", /* Toy Story 2 */
    "https://image.tmdb.org/t/p/w185/xTI42pmsP5EDnvsNJPEDubwWBQO.jpg", /* The Devil Wears Prada 2 */
    "https://image.tmdb.org/t/p/w185/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg", /* Inside Out */
    "https://image.tmdb.org/t/p/w185/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg", /* Blade Runner 2049 */
    "https://image.tmdb.org/t/p/w185/b1BT309QWjtFUlJPLmXmrcHOWEL.jpg", /* Despicable Me */
    "https://image.tmdb.org/t/p/w185/4tTrW9dXCByS5wt2pXVWb58zNjz.jpg", /* Insidious: Out of the Further */
    "https://image.tmdb.org/t/p/w185/oLxWocqheC8XbXbxqJ3x422j9PW.jpg", /* Snow White */
    "https://image.tmdb.org/t/p/w185/ldyfo0BKmz5rWtJJKCvwaNS4cJT.jpg", /* Superman */
    "https://image.tmdb.org/t/p/w185/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg", /* The Dark Knight Rises */
    "https://image.tmdb.org/t/p/w185/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg", /* Spider-Man: Into the Spider-Verse */
    "https://image.tmdb.org/t/p/w185/cWsBscZzwu5brg9YjNkGewRUvJX.jpg", /* The Housemaid */
    "https://image.tmdb.org/t/p/w185/v1tRXZ4JtD2Iv6fjkPvT4GiwslV.jpg", /* Dune */
    "https://image.tmdb.org/t/p/w185/qQclTgLMDvGBuUBFGHRipxkEwWR.jpg", /* The Punisher: One Last Kill */
    "https://image.tmdb.org/t/p/w185/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg", /* Spider-Man: Homecoming */
    "https://image.tmdb.org/t/p/w185/cv7DeQQ7TOozPoTCBdNJIvWKhU1.jpg", /* Shelter */
    "https://image.tmdb.org/t/p/w185/tHhxWxge06goXU6ZQH1hj7vK8Hd.jpg", /* Swapped */
    "https://image.tmdb.org/t/p/w185/vQWk5YBFWF4bZaofAbv0tShwBvQ.jpg", /* Pulp Fiction */
    "https://image.tmdb.org/t/p/w185/or6XJBVpcEbIkma0V9zshnbEtx4.jpg", /* Spider-Man */
    "https://image.tmdb.org/t/p/w185/xdZ8k5s8DTwWyPBMIcflrYLgcAK.jpg", /* Kraken */
    "https://image.tmdb.org/t/p/w185/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg",  /* Forrest Gump */
    "https://image.tmdb.org/t/p/w185/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg", /* Iron Man 2 */
    "https://image.tmdb.org/t/p/w185/9PXZIUsSDh4alB80jheWX4fhZmy.jpg", /* F1 */
    "https://image.tmdb.org/t/p/w185/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg", /* Avatar: The Way of Water */
    "https://image.tmdb.org/t/p/w185/A7i16oDi03qrKep5pBfuTWNUTb.jpg",  /* The Dog Stars */
    "https://image.tmdb.org/t/p/w185/zSqJ1qFq8NXFfi7JeIYMlzyR0dx.jpg", /* The Imitation Game */
    "https://image.tmdb.org/t/p/w185/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg", /* Harry Potter and the Prisoner of Azkaban */
    "https://image.tmdb.org/t/p/w185/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg", /* The Lion King */
    "https://image.tmdb.org/t/p/w185/ode14q7WtDugFDp78fo9lCsmay9.jpg", /* The Maze Runner */
    "https://image.tmdb.org/t/p/w185/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg", /* Guardians of the Galaxy Vol. 3 */
    "https://image.tmdb.org/t/p/w185/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg", /* Harry Potter and the Chamber of Secrets */
    "https://image.tmdb.org/t/p/w185/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg", /* Top Gun: Maverick */
    "https://image.tmdb.org/t/p/w185/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", /* Titanic */
    "https://image.tmdb.org/t/p/w185/1q308iixueCU4pFtSYugNOevtNx.jpg", /* Lee Cronin's The Mummy */
    "https://image.tmdb.org/t/p/w185/uXEqmloGyP7UXAiphJUu2v2pcuE.jpg", /* Pirates of the Caribbean: Dead Man's Chest */
  ],
  /* --- TMDB WALL END --- */

  /* Fallback tiles used if a poster fails to load or wallImages is empty. */
  wallFallback: [
    "/assets/img/wall/01.jpg",
    "/assets/img/wall/02.jpg",
    "/assets/img/wall/03.jpg",
    "/assets/img/wall/04.jpg",
    "/assets/img/wall/05.jpg",
    "/assets/img/wall/06.jpg",
    "/assets/img/wall/07.jpg",
    "/assets/img/wall/08.jpg",
    "/assets/img/wall/09.jpg",
    "/assets/img/wall/10.jpg",
    "/assets/img/wall/11.jpg",
    "/assets/img/wall/12.jpg",
    "/assets/img/wall/13.jpg",
    "/assets/img/wall/14.jpg",
    "/assets/img/wall/15.jpg",
    "/assets/img/wall/16.jpg",
    "/assets/img/wall/17.jpg",
    "/assets/img/wall/18.jpg",
    "/assets/img/wall/19.jpg",
    "/assets/img/wall/20.jpg",
    "/assets/img/wall/21.jpg",
    "/assets/img/wall/22.jpg",
    "/assets/img/wall/23.jpg",
    "/assets/img/wall/24.jpg",
    "/assets/img/wall/25.jpg",
    "/assets/img/wall/26.jpg"
  ],

  /* ---- Social proof ----------------------------------------------------
     Set `show: false` until you have REAL, verifiable reviews. Never publish
     a rating or review count you cannot back up — it is illegal advertising
     in the US (FTC) and the UK/EU, and platforms delist sites for it.

     While show is false the hero still shows a Trustpilot slot, but only as
     an invitation ("Review us on Trustpilot") — an ask is not a claim, so it
     is safe to ship before the profile has any reviews at all.

     `url` is preset to Trustpilot's /evaluate/ link for this domain. That
     link works BEFORE you have claimed anything — anyone can leave a review
     for a domain — so the invitation is live from day one and reviews start
     collecting while you get round to registering.

     Once your Trustpilot profile is live:
       1. swap `url` for your own profile / review-collection link;
       2. leave `show: false` until real reviews land;
       3. then set score/count to the figures Trustpilot actually shows and
          flip `show: true`. Update them whenever the profile moves.

     Better still, once you have the account, replace the .tp block in the
     hero with Trustpilot's own TrustBox widget: it pulls the live score
     itself (so it can never drift out of date) and it is the only licensed
     way to display their logo.
  -------------------------------------------------------------------- */
  rating: {
    show: false,          // true only when score/count are real and current
    score: "",            // e.g. "4.7"
    count: "",            // e.g. "1,284"
    platform: "Trustpilot",
    // Works un-claimed; replace with your own profile link once registered.
    url: "https://www.trustpilot.com/evaluate/streamly4k.com",

    /* THE OFFICIAL LOGO ---------------------------------------------------
       Leave empty and the button reads "Review us on Trustpilot" in plain
       type, which is their name used as a name — always allowed.

       To show their actual mark, download it from Trustpilot's own brand
       assets page (trustpilot.com/brand-assets, or Brand assets inside your
       Trustpilot Business account), put the SVG in
       assets/img/logos/ and point this at it:

           logo: "/assets/img/logos/trustpilot.svg"

       Use their file, not a copy of it: the mark is a trademark and their
       guidelines only permit the asset they publish. The button swaps to it
       automatically once the file loads, and falls back to the text version
       if the path is wrong. */
    logo: ""
  }
};
