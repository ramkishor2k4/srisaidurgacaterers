/* ============================================================
   SRI SAI DURGA CATERING & EVENTS — INTERACTIVE CONTROLLER
   - Editable Sample Menu Data (swap any dish anytime!)
   - EN / తెలుగు Instant Bilingual Switch
   - Interactive "Build Your Feast Plate" → WhatsApp Quote Builder
   - 3D Poster Deck Carousel + Lightbox Viewer
   - Cursor-Reactive 3D Card Tilt & Glare
   - Scroll-Driven Reveal, Counters & Chapter Rail
   - Subtle Web Audio API Ambient Chime Toggle
   ============================================================ */

(function () {
  const WHATSAPP_NUMBER = '919963428299';

  /* ------------------------------------------------------------
     1. SAMPLE MENU ITEMS (Easily replace with final menu later!)
     ------------------------------------------------------------ */
  const MENU_ITEMS = [
    {
      id: 'andhra-dum-biryani',
      cat: 'mains',
      veg: false,
      tag: 'Bestseller',
      img: 'assets/food-biryani.jpg',
      name_en: 'Royal Andhra Chicken Dum Biryani',
      name_te: 'రాయల్ ఆంధ్రా చికెన్ దమ్ బిర్యానీ',
      desc_en: 'Fragrant long-grain basmati slow-cooked in hammered brass handis with saffron, caramelized onions, cashews & mint.',
      desc_te: 'కుంకుమపువ్వు, జీడిపప్పు, పుదీనా, ప్రత్యేక మసాలాలతో దమ్ చేసిన అద్భుతమైన చికెన్ బిర్యానీ.',
      spice: 3,
    },
    {
      id: 'banana-leaf-bhojanam',
      cat: 'mains',
      veg: true,
      tag: 'Traditional',
      img: 'assets/food-sadhya.jpg',
      name_en: 'Grand Banana Leaf Bhojanam',
      name_te: 'సంప్రదాయ అరటాకు భోజనం',
      desc_en: 'Steaming white rice with golden ghee, pappu, sambar, pulihora, crispy fries, pachadi, appadam & mango pickle.',
      desc_te: 'నెయ్యి, పప్పు, సాంబార్, పులిహోర, వేపుళ్లు, పచ్చళ్లు, అప్పడాలతో సంపూర్ణ వివాహ భోజనం.',
      spice: 2,
    },
    {
      id: 'royal-buffet-spread',
      cat: 'mains',
      veg: false,
      tag: 'Grand Feast',
      img: 'assets/food-buffet.jpg',
      name_en: 'Mutton Gongura & Pulao Royale',
      name_te: 'గోంగూర మటన్ & వెజ్ పులావ్',
      desc_en: 'Signature coastal Andhra tangy gongura mutton paired seamlessly with aromatic ghee pulao and rich gravy curries.',
      desc_te: 'అచ్చమైన ఆంధ్రా రుచితో గోంగూర మటన్, ఘుమఘుమలాడే వెజ్ పులావ్ & మసాలా కర్రీలు.',
      spice: 3,
    },
    {
      id: 'paneer-tikka-platter',
      cat: 'starters',
      veg: true,
      tag: 'Smoky Hit',
      img: 'assets/food-starters.jpg',
      name_en: 'Charred Paneer Tikka Skewers',
      name_te: 'పన్నీర్ టిక్కా స్క్యూవర్స్',
      desc_en: 'Soft cottage cheese marinated in hung curd & spices, fire-roasted and served with vibrant mint chutney.',
      desc_te: 'మసాలాలో నానబెట్టి కాల్చిన మృదువైన పన్నీర్ టిక్కా & పుదీనా చట్నీ.',
      spice: 2,
    },
    {
      id: 'chicken-65-royal',
      cat: 'starters',
      veg: false,
      tag: 'Crowd Fav',
      img: 'assets/food-starters.jpg',
      name_en: 'Crispy Andhra Chicken 65',
      name_te: 'క్రిస్పీ ఆంధ్రా చికెన్ 65',
      desc_en: 'Golden bite-sized chicken tossed with sizzling curry leaves, green chilies & fragrant coastal spices.',
      desc_te: 'కరివేపాకు, పచ్చిమిర్చి తాలింపుతో కరకరలాడే చికెన్ 65.',
      spice: 3,
    },
    {
      id: 'golden-samosa-basket',
      cat: 'starters',
      veg: true,
      tag: 'Evening Hit',
      img: 'assets/food-buffet.jpg',
      name_en: 'Cocktail Samosa & Mirchi Bajji',
      name_te: 'మినీ సమోసా & మిర్చి బజ్జీ',
      desc_en: 'Crisp golden pastry pockets and stuffed Andhra bajjis served piping hot with tangy tamarind dip.',
      desc_te: 'వేడివేడి సమోసాలు, మిర్చి బజ్జీలు & తీపి-పులుపు చట్నీలతో.',
      spice: 2,
    },
    {
      id: 'badam-payasam',
      cat: 'sweets',
      veg: true,
      tag: 'Signature',
      img: 'assets/food-sweets.jpg',
      name_en: 'Saffron Badam Payasam (Kheer)',
      name_te: 'బాదం పాయసం (కుంకుమపువ్వు)',
      desc_en: 'Velvety slow-reduced milk infused with almonds, saffron strands, crushed cardamom, rose petals & pistachios.',
      desc_te: 'బాదం, కుంకుమపువ్వు, పిస్తా, గులాబీ రేకులతో తయారుచేసిన మధురమైన పాయసం.',
      spice: 0,
    },
    {
      id: 'gulab-jamun-royale',
      cat: 'sweets',
      veg: true,
      tag: 'Classic',
      img: 'assets/food-sweets.jpg',
      name_en: 'Warm Cardamom Gulab Jamun',
      name_te: 'వేడి గులాబ్ జామూన్',
      desc_en: 'Melt-in-mouth khoya pearls gently steeped in shimmering saffron-cardamom rose syrup, garnished with almonds.',
      desc_te: 'ఏలకుల సిరప్‌లో నానిన మృదువైన, నోట్లో కరిగిపోయే గులాబ్ జామూన్.',
      spice: 0,
    },
    {
      id: 'mysore-pak-jalebi',
      cat: 'sweets',
      veg: true,
      tag: 'Festive',
      img: 'assets/food-sweets.jpg',
      name_en: 'Ghee Mysore Pak & Live Jalebi',
      name_te: 'నెయ్యి మైసూర్ పాక్ & జిలేబీ',
      desc_en: 'Pure desi-ghee crumbly Mysore pak paired with crisp, swirling golden jalebis dipped fresh in sugar syrup.',
      desc_te: 'స్వచ్ఛమైన నెయ్యి మైసూర్ పాక్ & వేడివేడి కరకరలాడే జిలేబీ.',
      spice: 0,
    },
    {
      id: 'filter-coffee-station',
      cat: 'live',
      veg: true,
      tag: 'Live Counter',
      img: 'assets/food-live.jpg',
      name_en: 'Brass Davara Filter Coffee Bar',
      name_te: 'బ్రాస్ దావరా ఫిల్టర్ కాఫీ బార్',
      desc_en: 'Freshly brewed decoction poured sky-high in authentic hammered brass tumblers for an unforgettable aroma.',
      desc_te: 'ఇత్తడి గ్లాసులలో నురుగుతో అందించే స్వచ్ఛమైన సౌత్ ఇండియన్ ఫిల్టర్ కాఫీ.',
      spice: 0,
    },
    {
      id: 'mocktail-elixir-bar',
      cat: 'live',
      veg: true,
      tag: 'Party Hit',
      img: 'assets/food-live.jpg',
      name_en: 'Royal Spiced Mocktail Lounge',
      name_te: 'రాయల్ మాక్‌టెయిల్ కౌంటర్',
      desc_en: 'Chilled mango, kokum-berry & citrus-mint welcome mocktails garnished with fresh herbs & edible gold dust.',
      desc_te: 'అతిథులను ఆకట్టుకునే చల్లని మామిడి, పుదీనా, బెర్రీ మాక్‌టెయిల్స్.',
      spice: 0,
    },
    {
      id: 'veg-pulao-station',
      cat: 'mains',
      veg: true,
      tag: 'Veg Special',
      img: 'assets/food-sadhya.jpg',
      name_en: 'Cashew Veg Dum Pulao & Kurma',
      name_te: 'కాజు వెజ్ దమ్ పులావ్ & కుర్మా',
      desc_en: 'Colorful garden vegetables, roasted golden cashews & fragrant whole spices served alongside creamy navratan kurma.',
      desc_te: 'జీడిపప్పు, సుగంధ ద్రవ్యాలతో వెజ్ పులావ్ & రిచ్ నవరత్న కుర్మా.',
      spice: 1,
    },
  ];

  /* ------------------------------------------------------------
     2. OFFICIAL POSTERS & BANNERS (FROM USER'S UPLOADED FOLDER)
     ------------------------------------------------------------ */
  const POSTERS = [
    { src: 'assets/poster-black-gold.jpeg', title: 'SSD Royal Black & Gold Card' },
    { src: 'assets/poster-grand.jpeg', title: 'Grand Services & Team Poster' },
    { src: 'assets/poster-square.jpeg', title: 'Good Food • Good Moments' },
    { src: 'assets/poster-classic.jpeg', title: 'Classic Family Heritage Banner' },
    { src: 'assets/poster-badge.jpeg', title: 'Official Round Brand Emblem' },
    { src: 'assets/banner-wide.jpeg', title: 'Sri Sai Durga Wide Banner' },
  ];

  /* ------------------------------------------------------------
     3. BILINGUAL DICTIONARY (EN / తెలుగు)
     ------------------------------------------------------------ */
  const I18N = {
    en: {
      nav_promise: 'Promise',
      nav_founder: 'Owner',
      nav_menu: 'Menu',
      nav_events: 'Events',
      nav_gallery: 'Posters',
      nav_contact: 'Book Now',
      sound_off: 'Chime',
      sound_on: 'On',
      hero_kicker: 'Accepting 2026 – 2027 Grand Bookings',
      hero_title: 'Sri Sai Durga <span>Catering &amp; Events</span>',
      hero_tagline: '“Good Food • Happy Moments”',
      hero_desc: 'మీ అన్ని రకాల శుభకార్యములకు, మీకు కావలసిన వంటకాలతో అద్భుతమైన రుచితో కూడిన రాయల్ భోజనం. Crafting unforgettable Andhra wedding feasts, birthday banquets & grand celebrations with pure love and royal hospitality.',
      hero_cta_menu: '✦ Explore Royal Menu',
      hero_cta_book: 'Book Your Event',
      hero_location: '<strong>Vajragada, Makavarapalem</strong> • Anakapalli Dist – 531113',
      owner_badge: 'Proprietor',
      sat_dish_title: 'Royal Dum Biryani',
      sat_dish_sub: 'Signature Wedding Special',
      scroll_hint: 'Scroll to Explore',
      pqr_eyebrow: 'The SSD Guarantee',
      pqr_title: 'We Promise PQR',
      pqr_desc: 'Every celebration deserves food that guests remember for years. Our three golden pillars ensure perfection on every single plate.',
      p_title: 'Honest Price',
      p_desc: 'Transparent, family-friendly packages tailored for intimate gatherings of 50 guests all the way to grand weddings of 3,000+.',
      q_title: 'Royal Quality',
      q_desc: 'Hand-picked fresh vegetables, authentic Andhra spice blends, spotless hygiene, and slow-cooked perfection straight from our master kitchens.',
      r_title: 'Massive Range',
      r_desc: 'Traditional banana-leaf bhojanam, fiery biryanis, live dosa & mocktail counters, sizzling starters, and melt-in-mouth royal sweets.',
      stat_events: 'Events Served',
      stat_hygiene: 'Pure Hygiene',
      stat_dishes: 'Custom Dishes',
      stat_guests: 'Max Guest Capacity',
      founder_eyebrow: 'The Heart Behind The Feast',
      founder_title: 'Meet Our Founder',
      founder_role: 'Proprietor & Event Director',
      founder_quote: '“When your guests leave smiling with full hearts and happy plates, that is our true award.”',
      founder_bio: 'Born from a passion for authentic coastal Andhra hospitality in Vajragada, Anakapalli District, N. Sathish personally oversees every wedding and celebration — from selecting the freshest morning produce to tasting every handi before it reaches your guests.',
      chip_1: 'Personal Event Supervision',
      chip_2: 'Authentic Andhra Flavours',
      chip_3: 'On-Time Grand Service',
      chip_4: 'Custom Family Menus',
      founder_cta: 'Chat Directly With Sathish',
      pillar_title: 'Family Legacy & Guiding Pillar',
      pillar_desc: 'Rooted in decades of traditional cooking wisdom, kitchen discipline, and warm village hospitality — guiding every grand feast served under the Sri Sai Durga banner.',
      pillar_badge: 'Master Culinary Guide',
      menu_eyebrow: 'Taste The Royalty',
      menu_title: 'Signature Feast Menu',
      menu_desc: 'Explore dishes, tap “Add to Plate” to build your dream wedding or party menu, and send your custom list directly to Sathish on WhatsApp.',
      menu_notice: '✨ Sample Preview Menu — Fully customizable to your family’s exact choices',
      cat_all: 'All Dishes',
      cat_mains: 'Royal Mains',
      cat_starters: 'Starters',
      cat_sweets: 'Sweets & Payasam',
      cat_live: 'Live Counters',
      events_eyebrow: 'Every Auspicious Occasion',
      events_title: 'Events We Turn Royal',
      ev1_title: 'Grand Wedding Feasts',
      ev1_desc: 'Complete multi-course bridal feasts, traditional banana leaf bhojanam, glittering chafing buffets, and live welcome counters for up to 3,000+ guests.',
      ev2_title: 'Birthday Parties',
      ev2_desc: 'Crowd-pleasing starters, kids’ favourites, rich desserts, and lively buffet styling.',
      ev3_title: 'Theme & Kitty Parties',
      ev3_desc: 'Stylish mocktail bars, sizzling live counters, and curated menus tailored to your party theme.',
      ev4_title: 'Housewarming & Pooja',
      ev4_desc: 'Pure sattvic vegetarian feasts served with authentic ghee, podi, pulihora, and payasam.',
      ev5_title: 'Corporate & Gala Events',
      ev5_desc: 'Punctual, impeccably presented catering for inaugurations, anniversaries, and community galas.',
      arch_eyebrow: 'Official Brand Showcase',
      arch_title: 'SSD Identity Gallery',
      contact_eyebrow: 'Reserve Your Date',
      contact_title: 'Book Sri Sai Durga',
      direct_title: 'Talk To Us Anytime',
      direct_desc: 'Call or WhatsApp our team directly for instant availability checks, menu customization, and best package pricing.',
      addr_label: '📍 Kitchen & Office Location',
      form_title: 'Quick Feast Quote',
      form_desc: 'Fill your event details and send your custom inquiry — including any dishes you added to your plate — directly on WhatsApp!',
      lbl_name: 'Your Name',
      lbl_phone: 'Phone Number',
      lbl_event: 'Event Type',
      lbl_date: 'Event Date',
      lbl_guests: 'Approx. Guests',
      lbl_loc: 'Venue / Village',
      lbl_notes: 'Special Requests',
      summary_label: 'Dishes added to your Feast Plate:',
      btn_send_wa: '💬 Send Feast Plan on WhatsApp',
      drawer_title: 'Your Feast Plate',
      drawer_empty: 'Your plate is empty. Add dishes from the Royal Menu to send your custom selection to Sathish!',
      drawer_send: '💬 Send Selected Menu',
      drawer_clear: 'Clear Plate',
    },
    te: {
      nav_promise: 'మా హామీ',
      nav_founder: 'యజమాని',
      nav_menu: 'మెనూ',
      nav_events: 'వేడుకలు',
      nav_gallery: 'పోస్టర్లు',
      nav_contact: 'బుక్ చేయండి',
      sound_off: 'సంగీతం',
      sound_on: 'ఆన్',
      hero_kicker: '2026 – 2027 శుభకార్యాల బుకింగ్స్ ప్రారంభం',
      hero_title: 'శ్రీ సాయి దుర్గ <span>కేటరింగ్ &amp; ఈవెంట్స్</span>',
      hero_tagline: '“మంచి భోజనం • సంతోషకరమైన క్షణాలు”',
      hero_desc: 'మీ అన్ని రకాల శుభకార్యములకు, మీకు కావలసిన వంటకాలతో అద్భుతమైన రుచితో కూడిన రాయల్ భోజనం. వివాహ విందులు, పుట్టినరోజు వేడుకలు & అన్ని ప్రత్యేక సందర్భాలకు అత్యుత్తమ కేటరింగ్ సేవలు.',
      hero_cta_menu: '✦ రాయల్ మెనూ చూడండి',
      hero_cta_book: 'బుకింగ్ చేయండి',
      hero_location: '<strong>వజ్రగడ, మాకవరపాలెం</strong> • అనకాపల్లి జిల్లా – 531113',
      owner_badge: 'ప్రొప్రైటర్',
      sat_dish_title: 'రాయల్ దమ్ బిర్యానీ',
      sat_dish_sub: 'పెళ్ళిళ్ళ స్పెషల్',
      scroll_hint: 'క్రిందికి స్క్రోల్ చేయండి',
      pqr_eyebrow: 'SSD నమ్మకం',
      pqr_title: 'మా PQR హామీ',
      pqr_desc: 'ప్రతి వేడుకలో అతిథులు ఎప్పటికీ గుర్తుంచుకునే రుచిని అందించడం మా లక్ష్యం.',
      p_title: 'సరసమైన ధర (Price)',
      p_desc: '50 మంది చిన్న ఫంక్షన్ల నుండి 3,000+ మంది భారీ వివాహాల వరకు అందరికీ అందుబాటులో ఉండే ప్యాకేజీలు.',
      q_title: 'అత్యుత్తమ నాణ్యత (Quality)',
      q_desc: 'తాజా కూరగాయలు, అసలైన ఆంధ్రా మసాలాలు, శుభ్రమైన వంటశాల & రుచికరమైన తయారీ.',
      r_title: 'విస్తృత రకాల మెనూ (Range)',
      r_desc: 'అరటాకు భోజనాలు, దమ్ బిర్యానీలు, లైవ్ కౌంటర్లు, స్టార్టర్స్ & నోట్లో కరిగే స్వీట్లు.',
      stat_events: 'పూర్తి చేసిన వేడుకలు',
      stat_hygiene: 'శుభ్రత & నాణ్యత',
      stat_dishes: 'వంటకాల రకాలు',
      stat_guests: 'అతిథుల సామర్థ్యం',
      founder_eyebrow: 'వంటల వెనుక నమ్మకం',
      founder_title: 'మా యజమానిని కలవండి',
      founder_role: 'ప్రొప్రైటర్ & ఈవెంట్ డైరెక్టర్',
      founder_quote: '“అతిథులు సంతోషంగా, కడుపునిండా భోజనం చేసి చిరునవ్వుతో వెళ్ళడమే మాకు అసలైన బహుమతి.”',
      founder_bio: 'వజ్రగడ, అనకాపల్లి జిల్లాలో ఆంధ్రా ఆతిథ్యం పట్ల అమితమైన ప్రేమతో, ఎన్. సతీష్ గారు ప్రతి వేడుకను స్వయంగా పర్యవేక్షిస్తూ అత్యుత్తమ రుచి మరియు సేవను అందిస్తారు.',
      chip_1: 'స్వయంగా పర్యవేక్షణ',
      chip_2: 'అచ్చమైన ఆంధ్రా రుచి',
      chip_3: 'సమయానికి సేవ',
      chip_4: 'మీ ఇష్టమైన మెనూ',
      founder_cta: 'సతీష్ గారితో నేరుగా మాట్లాడండి',
      pillar_title: 'కుటుంబ వారసత్వం & మార్గదర్శకులు',
      pillar_desc: 'దశాబ్దాల సంప్రదాయ వంట నైపుణ్యం మరియు ఆప్యాయమైన ఆతిథ్యంతో శ్రీ సాయి దుర్గ కేటరింగ్‌కు అండగా నిలుస్తున్న పెద్దలు.',
      pillar_badge: 'మాస్టర్ వంట మార్గదర్శకులు',
      menu_eyebrow: 'రాజభోజన రుచి',
      menu_title: 'ప్రత్యేక విందు మెనూ',
      menu_desc: 'మీకు నచ్చిన వంటకాలను ఎంచుకుని, మీ ప్లేట్‌లో చేర్చి నేరుగా WhatsApp ద్వారా సతీష్ గారికి పంపండి.',
      menu_notice: '✨ ఇది నమూనా మెనూ మాత్రమే — మీ అభిరుచికి తగినట్లు ఏ వంటకాలైనా మార్చుకోవచ్చు',
      cat_all: 'అన్నీ',
      cat_mains: 'ప్రధాన వంటకాలు',
      cat_starters: 'స్టార్టర్స్',
      cat_sweets: 'స్వీట్లు & పాయసం',
      cat_live: 'లైవ్ కౌంటర్లు',
      events_eyebrow: 'ప్రతి శుభకార్యానికి',
      events_title: 'మేము నిర్వహించే వేడుకలు',
      ev1_title: 'భారీ వివాహ విందులు',
      ev1_desc: 'అరటాకు భోజనాలు, బంగారు బఫె సెటప్, లైవ్ కౌంటర్లతో 3,000+ మందికి అద్భుతమైన విందులు.',
      ev2_title: 'పుట్టినరోజు విందులు',
      ev2_desc: 'పిల్లలు & పెద్దలకు నచ్చే స్టార్టర్స్, రుచికరమైన వంటకాలు మరియు స్వీట్లు.',
      ev3_title: 'థీమ్ & కిట్టి పార్టీలు',
      ev3_desc: 'స్టైలిష్ మాక్‌టెయిల్ బార్, లైవ్ కౌంటర్లు & ప్రత్యేక పార్టీ మెనూలు.',
      ev4_title: 'గృహప్రవేశం & వ్రతాలు',
      ev4_desc: 'నెయ్యి, పొడి, పులిహోర, పాయసంతో సంప్రదాయ శాకాహార భోజనం.',
      ev5_title: 'ఇతర ప్రత్యేక విందులు',
      ev5_desc: 'ప్రారంభోత్సవాలు, వార్షికోత్సవాలు మరియు సామూహిక వేడుకలకు సమయానికి సేవ.',
      arch_eyebrow: 'అధికారిక బ్రాండ్ గ్యాలరీ',
      arch_title: 'SSD పోస్టర్లు & బ్యానర్లు',
      contact_eyebrow: 'మీ తేదీని రిజర్వ్ చేసుకోండి',
      contact_title: 'శ్రీ సాయి దుర్గ బుకింగ్',
      direct_title: 'ఎప్పుడైనా సంప్రదించండి',
      direct_desc: 'ధరలు, మెనూ మార్పులు & బుకింగ్ వివరాల కోసం నేరుగా కాల్ లేదా WhatsApp చేయండి.',
      addr_label: '📍 మా చిరునామా',
      form_title: 'త్వరిత కొటేషన్',
      form_desc: 'మీ వేడుక వివరాలు నమోదు చేసి, ఎంచుకున్న మెనూతో సహా నేరుగా WhatsAppలో పంపండి!',
      lbl_name: 'మీ పేరు',
      lbl_phone: 'ఫోన్ నంబర్',
      lbl_event: 'వేడుక రకం',
      lbl_date: 'వేడుక తేదీ',
      lbl_guests: 'అంచనా అతిథులు',
      lbl_loc: 'స్థలం / గ్రామం',
      lbl_notes: 'ప్రత్యేక అభ్యర్థనలు',
      summary_label: 'మీరు ఎంచుకున్న వంటకాలు:',
      btn_send_wa: '💬 WhatsApp లో పంపండి',
      drawer_title: 'మీ విందు ప్లేట్',
      drawer_empty: 'మీ ప్లేట్ ఖాళీగా ఉంది. మెనూ నుండి మీకు నచ్చిన వంటకాలను చేర్చండి!',
      drawer_send: '💬 ఎంచుకున్న మెనూ పంపండి',
      drawer_clear: 'అన్నీ తొలగించండి',
    }
  };

  let lang = 'en';
  let activeFilter = 'all';
  let plate = [];
  let posterIdx = 0;

  /* ------------------------------------------------------------
     4. PRELOADER DISMISS
     ------------------------------------------------------------ */
  window.addEventListener('load', () => {
    setTimeout(() => {
      const pre = document.getElementById('preloader');
      if (pre) pre.classList.add('hidden');
    }, 1150);
  });

  /* ------------------------------------------------------------
     5. TOAST HELPER
     ------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  /* ------------------------------------------------------------
     6. SUBTLE WEB AUDIO CHIME (MUTED BY DEFAULT)
     ------------------------------------------------------------ */
  let soundEnabled = false;
  let audioCtx = null;
  function playChime(freq = 660, dur = 0.22) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.18, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(0.045, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  const soundToggle = document.getElementById('soundToggle');
  const soundIcon = document.getElementById('soundIcon');
  soundToggle?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.classList.toggle('active', soundEnabled);
    soundIcon.textContent = soundEnabled ? '🔔' : '🔇';
    const lbl = soundToggle.querySelector('.sound-label');
    if (lbl) lbl.textContent = soundEnabled ? I18N[lang].sound_on : I18N[lang].sound_off;
    if (soundEnabled) playChime(587.33, 0.35);
    showToast(soundEnabled ? 'Royal Chime Enabled' : 'Royal Chime Muted');
  });

  /* ------------------------------------------------------------
     7. BILINGUAL SWITCH
     ------------------------------------------------------------ */
  const langToggle = document.getElementById('langToggle');
  function applyLanguage(newLang) {
    lang = newLang;
    document.body.classList.toggle('lang-te', lang === 'te');
    langToggle.innerHTML = lang === 'en' ? '<span>తెలుగు</span>' : '<span>English</span>';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
    });
    renderMenu();
    renderPlateDrawer();
    playChime(784, 0.2);
  }
  langToggle?.addEventListener('click', () => applyLanguage(lang === 'en' ? 'te' : 'en'));

  /* ------------------------------------------------------------
     8. RENDER MENU & PLATE DRAWER
     ------------------------------------------------------------ */
  const menuGrid = document.getElementById('menuGrid');
  function renderMenu() {
    if (!menuGrid) return;
    const filtered = activeFilter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.cat === activeFilter);
    menuGrid.innerHTML = filtered.map((item) => {
      const inPlate = plate.includes(item.id);
      const spice = item.spice > 0 ? '🌶'.repeat(item.spice) : '✨ Mild';
      const title = lang === 'te' ? item.name_te : item.name_en;
      const sub = lang === 'te' ? item.name_en : item.name_te;
      const desc = lang === 'te' ? item.desc_te : item.desc_en;
      const btnText = inPlate ? (lang === 'te' ? '✓ చేర్చబడింది' : '✓ Added') : (lang === 'te' ? '+ ప్లేట్‌లో చేర్చు' : '+ Add to Plate');

      return `
        <article class="menu-card tilt-card">
          <div class="card-glare"></div>
          <div class="menu-img-wrap">
            <img src="${item.img}" alt="${item.name_en}" loading="lazy" />
            <span class="diet-badge ${item.veg ? 'veg' : 'nonveg'}">
              <span class="diet-dot"></span>${item.veg ? 'VEG' : 'NON-VEG'}
            </span>
            <span class="tag-badge">${item.tag}</span>
          </div>
          <div class="menu-body">
            <h3>${title}</h3>
            <div class="te-dish">${sub}</div>
            <p>${desc}</p>
            <div class="menu-foot">
              <span class="spice-level">${spice}</span>
              <button class="add-plate-btn ${inPlate ? 'added' : ''}" data-id="${item.id}" type="button">${btnText}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    menuGrid.querySelectorAll('.add-plate-btn').forEach((btn) => {
      btn.addEventListener('click', () => togglePlateItem(btn.dataset.id));
    });
    attachTiltHandlers(menuGrid.querySelectorAll('.tilt-card'));
  }

  function togglePlateItem(id) {
    const idx = plate.indexOf(id);
    const dish = MENU_ITEMS.find((m) => m.id === id);
    if (idx === -1) {
      plate.push(id);
      playChime(740, 0.2);
      showToast(`Added: ${dish ? dish.name_en : 'Dish'}`);
    } else {
      plate.splice(idx, 1);
      playChime(440, 0.14);
      showToast(`Removed from plate`);
    }
    updatePlateCount();
    renderMenu();
    renderPlateDrawer();
  }

  function updatePlateCount() {
    const countEl = document.getElementById('plateCount');
    const formCountEl = document.getElementById('formPlateCount');
    if (countEl) countEl.textContent = plate.length;
    if (formCountEl) formCountEl.textContent = `${plate.length} ${plate.length === 1 ? 'dish' : 'dishes'}`;
  }

  const drawerItems = document.getElementById('drawerItems');
  function renderPlateDrawer() {
    if (!drawerItems) return;
    if (plate.length === 0) {
      drawerItems.innerHTML = `<div class="drawer-empty">${I18N[lang].drawer_empty}</div>`;
      return;
    }
    drawerItems.innerHTML = plate.map((id) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) return '';
      return `
        <div class="drawer-item">
          <img src="${item.img}" alt="${item.name_en}" />
          <div class="info">
            <strong>${lang === 'te' ? item.name_te : item.name_en}</strong>
            <span>${item.veg ? '● Veg' : '● Non-Veg'} • ${item.tag}</span>
          </div>
          <button type="button" data-remove="${item.id}" aria-label="Remove">✕</button>
        </div>
      `;
    }).join('');
    drawerItems.querySelectorAll('[data-remove]').forEach((b) => {
      b.addEventListener('click', () => togglePlateItem(b.dataset.remove));
    });
  }

  // Filter tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      playChime(620, 0.16);
      renderMenu();
    });
  });

  // Drawer open/close
  const plateDrawer = document.getElementById('plateDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  function openDrawer() {
    plateDrawer?.classList.add('open');
    drawerBackdrop?.classList.add('open');
    playChime(520, 0.18);
  }
  function closeDrawer() {
    plateDrawer?.classList.remove('open');
    drawerBackdrop?.classList.remove('open');
  }
  document.getElementById('openPlateBtn')?.addEventListener('click', openDrawer);
  document.getElementById('closePlateBtn')?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  document.getElementById('drawerClear')?.addEventListener('click', () => {
    plate = [];
    updatePlateCount();
    renderMenu();
    renderPlateDrawer();
    showToast('Feast Plate cleared');
  });
  document.getElementById('drawerSendWa')?.addEventListener('click', () => {
    if (plate.length === 0) {
      showToast('Please add at least 1 dish first!');
      return;
    }
    const list = plate.map((id, i) => {
      const m = MENU_ITEMS.find((x) => x.id === id);
      return `${i + 1}. ${m.name_en} (${m.name_te})`;
    }).join('\n');
    const msg = `Namaste Sathish Garu (Sri Sai Durga Catering)!\n\nI created my custom Feast Plate on your website:\n${list}\n\nPlease share availability & pricing!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });

  /* ------------------------------------------------------------
     9. BOOKING FORM → WHATSAPP
     ------------------------------------------------------------ */
  document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const phone = document.getElementById('fPhone').value.trim();
    const evt = document.getElementById('fEvent').value;
    const date = document.getElementById('fDate').value || 'To be decided';
    const guests = document.getElementById('fGuests').value || '250';
    const loc = document.getElementById('fLoc').value.trim() || 'Not specified';
    const notes = document.getElementById('fNotes').value.trim() || 'None';

    let dishesBlock = '';
    if (plate.length > 0) {
      dishesBlock = '\n\nSelected Feast Plate:\n' + plate.map((id, i) => {
        const m = MENU_ITEMS.find((x) => x.id === id);
        return `${i + 1}. ${m.name_en}`;
      }).join('\n');
    }

    const message =
      `🙏 Namaste Sri Sai Durga Catering (N. Sathish Garu)!\n\n` +
      `New Event Inquiry from Website:\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Event: ${evt}\n` +
      `• Date: ${date}\n` +
      `• Guests: ~${guests}\n` +
      `• Venue: ${loc}\n` +
      `• Requests: ${notes}` +
      dishesBlock;

    playChime(880, 0.35);
    showToast('Opening WhatsApp with your Feast Plan...');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });

  /* ------------------------------------------------------------
     10. 3D POSTER CAROUSEL & LIGHTBOX
     ------------------------------------------------------------ */
  const posterStage = document.getElementById('posterStage');
  const posterDots = document.getElementById('posterDots');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');

  function renderPosters() {
    if (!posterStage || !posterDots) return;
    posterStage.innerHTML = POSTERS.map((p, i) => `
      <div class="poster-slide" data-idx="${i}">
        <img src="${p.src}" alt="${p.title}" loading="lazy" />
        <div class="poster-cap">
          <span>${p.title}</span>
          <span>🔍</span>
        </div>
      </div>
    `).join('');

    posterDots.innerHTML = POSTERS.map((_, i) => `<button type="button" data-dot="${i}" aria-label="Show poster ${i + 1}"></button>`).join('');

    posterStage.querySelectorAll('.poster-slide').forEach((slide) => {
      slide.addEventListener('click', () => {
        const idx = Number(slide.dataset.idx);
        if (idx === posterIdx) {
          lightboxImg.src = POSTERS[idx].src;
          lightbox.classList.add('open');
        } else {
          posterIdx = idx;
          updatePosterTransforms();
        }
      });
    });

    posterDots.querySelectorAll('button').forEach((dot) => {
      dot.addEventListener('click', () => {
        posterIdx = Number(dot.dataset.dot);
        updatePosterTransforms();
      });
    });
    updatePosterTransforms();
  }

  function updatePosterTransforms() {
    const slides = document.querySelectorAll('.poster-slide');
    const dots = document.querySelectorAll('#posterDots button');
    const total = POSTERS.length;

    slides.forEach((s, i) => {
      let diff = i - posterIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      if (diff === 0) {
        s.style.transform = 'translateX(0) translateZ(140px) rotateY(0deg) scale(1)';
        s.style.opacity = '1';
        s.style.zIndex = '5';
        s.style.filter = 'brightness(1)';
      } else if (diff === -1 || diff === 1) {
        s.style.transform = `translateX(${diff * 62}%) translateZ(-60px) rotateY(${diff * -26}deg) scale(0.82)`;
        s.style.opacity = '0.72';
        s.style.zIndex = '3';
        s.style.filter = 'brightness(0.7)';
      } else if (diff === -2 || diff === 2) {
        s.style.transform = `translateX(${diff * 54}%) translateZ(-220px) rotateY(${diff * -20}deg) scale(0.65)`;
        s.style.opacity = '0.32';
        s.style.zIndex = '1';
        s.style.filter = 'brightness(0.45)';
      } else {
        s.style.transform = 'translateX(0) translateZ(-350px) scale(0.5)';
        s.style.opacity = '0';
        s.style.zIndex = '0';
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === posterIdx));
  }

  document.getElementById('prevPoster')?.addEventListener('click', () => {
    posterIdx = (posterIdx - 1 + POSTERS.length) % POSTERS.length;
    playChime(520, 0.14);
    updatePosterTransforms();
  });
  document.getElementById('nextPoster')?.addEventListener('click', () => {
    posterIdx = (posterIdx + 1) % POSTERS.length;
    playChime(640, 0.14);
    updatePosterTransforms();
  });

  document.getElementById('lightboxClose')?.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox?.classList.remove('open');
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------
     11. INTERACTIVE 3D TILT + HERO RIG PARALLAX
     ------------------------------------------------------------ */
  function attachTiltHandlers(elements) {
    elements.forEach((el) => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - y) * 11;
        const ry = (x - 0.5) * 13;
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`;
        el.style.setProperty('--gx', `${x * 100}%`);
        el.style.setProperty('--gy', `${y * 100}%`);
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  const heroRig = document.getElementById('heroRig');
  if (heroRig) {
    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 900) return;
      const nx = (e.clientX / window.innerWidth) - 0.5;
      const ny = (e.clientY / window.innerHeight) - 0.5;
      heroRig.style.transform = `rotateY(${nx * 18}deg) rotateX(${-ny * 15}deg)`;
    }, { passive: true });
  }

  /* ------------------------------------------------------------
     12. SCROLL PROGRESS, NAVBAR, REVEAL & COUNTERS
     ------------------------------------------------------------ */
  const scrollBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const chapterDots = document.querySelectorAll('.chapter-dot');
  const sections = ['hero', 'promise', 'founder', 'menu', 'events', 'archive', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const sy = window.scrollY || 0;
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollBar) scrollBar.style.width = `${(sy / maxS) * 100}%`;
    navbar?.classList.toggle('scrolled', sy > 50);

    let activeId = 'hero';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
        activeId = sec.id;
      }
    }
    chapterDots.forEach((d) => d.classList.toggle('active', d.dataset.chapter === activeId));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal observer
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Trigger counters if inside stats strip
        entry.target.querySelectorAll('[data-counter]').forEach((el) => {
          if (el.dataset.counted) return;
          el.dataset.counted = '1';
          const target = Number(el.dataset.counter);
          const suffix = el.dataset.suffix || '';
          let start = null;
          const dur = 1500;
          function step(ts) {
            if (!start) start = ts;
            const prog = Math.min(1, (ts - start) / dur);
            const eased = 1 - Math.pow(1 - prog, 3);
            el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + suffix;
            if (prog < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal-3d').forEach((el) => revealObs.observe(el));

  /* ------------------------------------------------------------
     13. MOBILE MENU TOGGLE
     ------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileMenuBtn?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ------------------------------------------------------------
     14. CUSTOM GLOWING CURSOR (DESKTOP)
     ------------------------------------------------------------ */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (dot && ring && window.matchMedia('(hover: hover)').matches) {
    let rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    }, { passive: true });
    function loopCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(loopCursor);
    }
    loopCursor();
    document.addEventListener('mouseover', (e) => {
      const hit = e.target.closest('a, button, .poster-slide, .tilt-card');
      ring.classList.toggle('active', Boolean(hit));
    });
  }

  /* ------------------------------------------------------------
     15. INITIALIZE
     ------------------------------------------------------------ */
  renderMenu();
  renderPosters();
  updatePlateCount();
  attachTiltHandlers(document.querySelectorAll('.tilt-card'));
})();
