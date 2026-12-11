import {
  EthiopianLocation,
  FuelType,
  Language,
  ListingStatus,
  TransmissionType,
  VehicleCategory,
  VehicleCondition,
} from '../types/vehicle';

export const CATEGORY_LABELS: Record<VehicleCategory, { en: string; am: string }> = {
  Sedans: { en: 'Sedans', am: 'ሴዳን መኪኖች' },
  SUVs: { en: 'SUVs', am: 'ኤስ.ዩ.ቪ (SUV)' },
  'Pickup Trucks': { en: 'Pickup Trucks', am: 'ፒካፕ መኪኖች' },
  'Luxury Vehicles': { en: 'Luxury Vehicles', am: 'የቅንጦት መኪኖች' },
  'Electric Vehicles': { en: 'Electric Vehicles', am: 'የኤሌክትሪክ መኪኖች' },
  'Hybrid Vehicles': { en: 'Hybrid Vehicles', am: 'ሃይብሪድ መኪኖች' },
  'Family Vehicles': { en: 'Family Vehicles', am: 'የቤተሰብ መኪኖች' },
  'Commercial Vehicles': { en: 'Commercial Vehicles', am: 'የንግድ መኪኖች' },
};

export const FUEL_LABELS: Record<FuelType, { en: string; am: string }> = {
  Petrol: { en: 'Petrol', am: 'ቤንዚን' },
  Diesel: { en: 'Diesel', am: 'ናፍታ' },
  Electric: { en: 'Electric', am: 'ኤሌክትሪክ' },
  Hybrid: { en: 'Hybrid', am: 'ሃይብሪድ' },
};

export const TRANSMISSION_LABELS: Record<TransmissionType, { en: string; am: string }> = {
  Automatic: { en: 'Automatic', am: 'አውቶማቲክ' },
  Manual: { en: 'Manual', am: 'ማንዋል' },
};

export const CONDITION_LABELS: Record<VehicleCondition, { en: string; am: string }> = {
  'Brand New': { en: 'Brand New', am: 'አዲስ' },
  'Showroom Certified': { en: 'Showroom Certified', am: 'በማሳያ ክፍል የተረጋገጠ' },
  'Low Mileage': { en: 'Low Mileage', am: 'አነስተኛ ኪሎሜትር' },
};

export const STATUS_LABELS: Record<ListingStatus, { en: string; am: string }> = {
  Available: { en: 'Available', am: 'ይገኛል' },
  Reserved: { en: 'Reserved', am: 'ተይዟል' },
  Sold: { en: 'Sold', am: 'ተሽጧል' },
};

export const LOCATION_LABELS: Record<EthiopianLocation, { en: string; am: string }> = {
  'Addis Ababa': { en: 'Addis Ababa', am: 'አዲስ አበባ' },
  Bole: { en: 'Bole', am: 'ቦሌ' },
  CMC: { en: 'CMC', am: 'ሲ.ኤም.ሲ' },
  Kazanchis: { en: 'Kazanchis', am: 'ካዛንቺስ' },
  Megenagna: { en: 'Megenagna', am: 'መገናኛ' },
  'Sar Bet': { en: 'Sar Bet', am: 'ሳር ቤት' },
  'Dire Dawa': { en: 'Dire Dawa', am: 'ድሬዳዋ' },
  Hawassa: { en: 'Hawassa', am: 'ሀዋሳ' },
  'Bahir Dar': { en: 'Bahir Dar', am: 'ባህር ዳር' },
  Adama: { en: 'Adama', am: 'አዳማ' },
  Gondar: { en: 'Gondar', am: 'ጎንደር' },
  Jimma: { en: 'Jimma', am: 'ጅማ' },
};

export interface TranslationDictionary {
  brandName: string;
  brandAmharic: string;
  tagline: string;
  phoneDisplay: string;
  nav: {
    home: string;
    explore: string;
    brands: string;
    categories: string;
    about: string;
    contact: string;
    favorites: string;
    compare: string;
    inventoryAdmin: string;
    meetDeveloper: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtext: string;
    searchPlaceholder: string;
    searchBtn: string;
    exploreBtn: string;
    featuredHighlightLabel: string;
    viewVehicle: string;
    priceLabel: string;
  };
  home: {
    featuredTitle: string;
    featuredSubtitle: string;
    viewAll: string;
    brandsTitle: string;
    brandsSubtitle: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    recentTitle: string;
    recentSubtitle: string;
    whyTitle: string;
    whySubtitle: string;
    whyPillars: { num: string; title: string; desc: string }[];
    showroomIntroTitle: string;
    showroomIntroBody: string;
    showroomSpecs: { label: string; value: string }[];
    insightsTitle: string;
    insightsSubtitle: string;
    insightsChartCategories: string;
    insightsChartFuel: string;
    experienceTitle: string;
    experienceSubtitle: string;
    experienceSteps: { num: string; title: string; desc: string }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    brandLabel: string;
    allBrands: string;
    categoryLabel: string;
    allCategories: string;
    minPrice: string;
    maxPrice: string;
    yearLabel: string;
    allYears: string;
    fuelLabel: string;
    allFuels: string;
    transmissionLabel: string;
    allTransmissions: string;
    conditionLabel: string;
    allConditions: string;
    locationLabel: string;
    allLocations: string;
    sortLabel: string;
    sortNewest: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortPopularity: string;
    gridView: string;
    listView: string;
    clearFilters: string;
    resultsCount: string;
    noResultsTitle: string;
    noResultsBody: string;
    activeFilters: string;
    filtersToggle: string;
  };
  card: {
    km: string;
    priceLabel: string;
    viewDetails: string;
    addFavorite: string;
    removeFavorite: string;
    addCompare: string;
    inCompare: string;
    featured: string;
  };
  detail: {
    backToCatalog: string;
    openGallery: string;
    view3dTab: string;
    viewPhotosTab: string;
    specifications: string;
    description: string;
    features: string;
    relatedTitle: string;
    relatedSubtitle: string;
    requestViewing: string;
    requestTestDrive: string;
    callUs: string;
    whatsappUs: string;
    notFoundTitle: string;
    notFoundBody: string;
    specLabels: {
      brand: string;
      model: string;
      year: string;
      category: string;
      transmission: string;
      fuelType: string;
      mileage: string;
      engine: string;
      color: string;
      location: string;
      condition: string;
      status: string;
    };
  };
  compare: {
    title: string;
    subtitle: string;
    selectSlot: string;
    chooseVehicle: string;
    removeSlot: string;
    clearAll: string;
    emptyTitle: string;
    emptyBody: string;
    browseCars: string;
    chartTitle: string;
    metricLabel: string;
    maxReachedToast: string;
    barTitle: string;
    compareNow: string;
  };
  favorites: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    exploreNow: string;
    clearAll: string;
  };
  inquiry: {
    pageTitle: string;
    pageSubtitle: string;
    modeViewing: string;
    modeTestDrive: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    preferredVehicle: string;
    selectVehicle: string;
    preferredDate: string;
    preferredLocation: string;
    contactMethod: string;
    message: string;
    messagePlaceholder: string;
    submitBtn: string;
    whatsappBtn: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      dateRequired: string;
      messageRequired: string;
    };
  };
  about: {
    title: string;
    subtitle: string;
    conceptTitle: string;
    conceptBody1: string;
    conceptBody2: string;
    contactCardTitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    locationsCoveredTitle: string;
    locationsCoveredBody: string;
  };
  inventoryAdmin: {
    title: string;
    subtitle: string;
    addVehicleBtn: string;
    resetCatalogBtn: string;
    editBtn: string;
    deleteBtn: string;
    saveBtn: string;
    cancelBtn: string;
    formTitleAdd: string;
    formTitleEdit: string;
    imagePresetLabel: string;
    customImageUrlLabel: string;
    featuredToggle: string;
    statusLabel: string;
    tableHeaders: {
      vehicle: string;
      category: string;
      price: string;
      location: string;
      status: string;
      featured: string;
      actions: string;
    };
  };
  developer: {
    kicker: string;
    name: string;
    brand: string;
    role: string;
    intro: string;
    skillsTitle: string;
    linksTitle: string;
    portfolioBtn: string;
    githubBtn: string;
    emailBtn: string;
    footerCredit: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    showroomTitle: string;
    contactTitle: string;
    rights: string;
  };
  toasts: {
    addedFavorite: string;
    removedFavorite: string;
    addedCompare: string;
    removedCompare: string;
    compareFull: string;
    emailSentSuccess: string;
    emailSendError: string;
    vehicleAdded: string;
    vehicleUpdated: string;
    vehicleDeleted: string;
    catalogReset: string;
    languageChanged: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brandName: 'MOTORA ETHIOPIA',
    brandAmharic: 'ሞቶራ ኢትዮጵያ',
    tagline: 'Drive Your Next Journey.',
    phoneDisplay: '+251 99 325 3633',
    nav: {
      home: 'Home',
      explore: 'Showroom',
      brands: 'Brands',
      categories: 'Categories',
      about: 'About',
      contact: 'Contact Us',
      favorites: 'Saved',
      compare: 'Compare',
      inventoryAdmin: 'Inventory Admin',
      meetDeveloper: 'Developer',
    },
    hero: {
      kicker: 'Addis Ababa Showroom & Nationwide Fleet',
      headline: 'Find the Car That Moves You.',
      subtext:
        'Explore exceptional luxury SUVs, electric crossovers, and executive sedans with professional guidance in Ethiopia.',
      searchPlaceholder: 'Search by brand, model, or category (e.g. Land Cruiser, BYD, S-Class)...',
      searchBtn: 'Search Vehicles',
      exploreBtn: 'Explore Showroom',
      featuredHighlightLabel: 'Flagship Showroom Selection',
      viewVehicle: 'View Vehicle',
      priceLabel: 'Price in ETB',
    },
    home: {
      featuredTitle: 'Featured Showroom Collection',
      featuredSubtitle:
        'Handpicked flagship SUVs, electric crossovers, and executive sedans presented in our Addis Ababa showroom.',
      viewAll: 'View Full Showroom',
      brandsTitle: 'Authorized Marques',
      brandsSubtitle: 'Browse our curated catalog by premier global manufacturer.',
      categoriesTitle: 'Explore by Body & Powertrain',
      categoriesSubtitle: 'Tailored selections for city boulevards, highland expeditions, and electric mobility.',
      recentTitle: 'New Showroom Arrivals',
      recentSubtitle: 'Latest additions to our local inventory.',
      whyTitle: 'Why Motora Ethiopia',
      whySubtitle: 'A professional automotive showcase built for discerning Ethiopian drivers and fleet buyers.',
      whyPillars: [
        {
          num: '01.',
          title: 'Transparent Ethiopian Pricing',
          desc: 'Clear ETB pricing and comprehensive specification sheets for every vehicle in our inventory.',
        },
        {
          num: '02.',
          title: 'Electric & Hybrid Leadership',
          desc: 'Dedicated showroom availability for zero-emission EVs and fuel-efficient hybrids suited to modern roads.',
        },
        {
          num: '03.',
          title: 'Side-by-Side Precision',
          desc: 'Compare up to three vehicles simultaneously across drivetrain, ground clearance, mileage, and pricing.',
        },
        {
          num: '04.',
          title: 'Bilingual Professional Support',
          desc: 'Seamless English and Amharic (አማርኛ) interface across every search filter, specification, and viewing request.',
        },
      ],
      showroomIntroTitle: 'A Premier Automotive Showroom Experience',
      showroomIntroBody:
        'Motora Ethiopia delivers an uncompromising standard of automotive excellence. From our Addis Ababa headquarters to regional delivery coordination, our team ensures a seamless acquisition journey.',
      showroomSpecs: [
        { label: 'Available Models', value: '32+' },
        { label: 'Global Brands', value: '12' },
        { label: 'Ethiopian Hubs', value: '12' },
        { label: 'Direct Support', value: '24/7' },
      ],
      insightsTitle: 'Inventory Distribution',
      insightsSubtitle: 'Overview of our current showroom catalog distribution by category and powertrain.',
      insightsChartCategories: 'Vehicles by Category',
      insightsChartFuel: 'Powertrain Mix',
      experienceTitle: 'Your Acquisition Journey',
      experienceSubtitle: 'From digital exploration to scheduling a personal viewing or test drive.',
      experienceSteps: [
        {
          num: '01.',
          title: 'Explore & Filter',
          desc: 'Filter our collection by ETB budget, Ethiopian location, fuel type, manufacturing year, and body style.',
        },
        {
          num: '02.',
          title: 'Inspect & Compare',
          desc: 'Examine high-resolution photography, interactive 3D views, and side-by-side technical specifications.',
        },
        {
          num: '03.',
          title: 'Schedule Viewing',
          desc: 'Submit your viewing or test-drive request directly to our team with prompt confirmation.',
        },
      ],
      ctaTitle: 'Ready to Experience Motora Ethiopia?',
      ctaSubtitle:
        'Browse our complete showroom collection or connect directly via phone or WhatsApp.',
      ctaPrimary: 'Browse Showroom',
      ctaSecondary: 'Request Viewing',
    },
    catalog: {
      title: 'Showroom Catalog',
      subtitle: 'Discover our complete collection available in Ethiopia.',
      searchLabel: 'Keyword Search',
      searchPlaceholder: 'Brand or model...',
      brandLabel: 'Brand',
      allBrands: 'All Brands',
      categoryLabel: 'Category',
      allCategories: 'All Categories',
      minPrice: 'Min Price (ETB)',
      maxPrice: 'Max Price (ETB)',
      yearLabel: 'Year',
      allYears: 'All Years',
      fuelLabel: 'Fuel Type',
      allFuels: 'All Fuel Types',
      transmissionLabel: 'Transmission',
      allTransmissions: 'All Transmissions',
      conditionLabel: 'Condition',
      allConditions: 'All Conditions',
      locationLabel: 'Location',
      allLocations: 'All Locations',
      sortLabel: 'Sort By',
      sortNewest: 'Newest Year',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortPopularity: 'Most Popular',
      gridView: 'Grid',
      listView: 'List',
      clearFilters: 'Clear All Filters',
      resultsCount: 'vehicles available',
      noResultsTitle: 'No vehicles match your criteria',
      noResultsBody: 'Adjust your ETB budget, location, or category filters to view matching vehicles.',
      activeFilters: 'Active Filters',
      filtersToggle: 'Filters',
    },
    card: {
      km: 'km',
      priceLabel: 'Price',
      viewDetails: 'View Details',
      addFavorite: 'Save to favorites',
      removeFavorite: 'Remove from favorites',
      addCompare: 'Compare',
      inCompare: 'Added',
      featured: 'Featured',
    },
    detail: {
      backToCatalog: 'Back to Showroom',
      openGallery: 'Expand Gallery',
      view3dTab: 'Interactive 3D View',
      viewPhotosTab: 'Photo Gallery',
      specifications: 'Technical Specifications',
      description: 'Overview & Highlights',
      features: 'Equipment & Features',
      relatedTitle: 'Related Vehicles',
      relatedSubtitle: 'Other premium models you may wish to consider.',
      requestViewing: 'Request a Vehicle Viewing',
      requestTestDrive: 'Request a Test Drive',
      callUs: 'Call +251 99 325 3633',
      whatsappUs: 'WhatsApp Support',
      notFoundTitle: 'Vehicle Not Found',
      notFoundBody: 'This vehicle record could not be located in our inventory.',
      specLabels: {
        brand: 'Brand',
        model: 'Model',
        year: 'Manufacturing Year',
        category: 'Category',
        transmission: 'Transmission',
        fuelType: 'Fuel Type',
        mileage: 'Mileage',
        engine: 'Engine / Powertrain',
        color: 'Exterior Color',
        location: 'Showroom Location',
        condition: 'Condition',
        status: 'Availability Status',
      },
    },
    compare: {
      title: 'Vehicle Comparison',
      subtitle: 'Compare up to three vehicles side by side across specifications, pricing, and powertrain.',
      selectSlot: 'Select Vehicle',
      chooseVehicle: 'Choose a vehicle...',
      removeSlot: 'Remove',
      clearAll: 'Clear Comparison',
      emptyTitle: 'No Vehicles Selected for Comparison',
      emptyBody: 'Add up to 3 vehicles from the showroom catalog to compare them here.',
      browseCars: 'Explore Showroom',
      chartTitle: 'ETB Price Comparison',
      metricLabel: 'Specification',
      maxReachedToast: 'You can compare up to 3 vehicles at once.',
      barTitle: 'Compare Queue',
      compareNow: 'Compare Now',
    },
    favorites: {
      title: 'Saved Vehicles',
      subtitle: 'Your saved vehicles are stored locally in your browser session.',
      emptyTitle: 'No Saved Vehicles Yet',
      emptyBody: 'Save vehicles while browsing the showroom catalog to revisit or compare them here.',
      exploreNow: 'Explore Showroom',
      clearAll: 'Clear Saved',
    },
    inquiry: {
      pageTitle: 'Vehicle Viewing & Test Drive Request',
      pageSubtitle: 'Submit your request for a personal vehicle viewing or test drive at Motora Ethiopia.',
      modeViewing: 'Vehicle Viewing',
      modeTestDrive: 'Test Drive',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Abebe Bikila',
      phone: 'Phone Number',
      phonePlaceholder: '+251 9... or 09...',
      email: 'Email Address',
      emailPlaceholder: 'you@example.com',
      preferredVehicle: 'Selected Vehicle',
      selectVehicle: 'Select a vehicle',
      preferredDate: 'Preferred Date',
      preferredLocation: 'Preferred Showroom Location',
      contactMethod: 'Preferred Contact Method',
      message: 'Additional Message / Requirements',
      messagePlaceholder: 'Share any questions regarding financing, inspection, or timing...',
      submitBtn: 'Submit Request',
      whatsappBtn: 'Contact via WhatsApp',
      successTitle: 'Inquiry Sent Successfully',
      successBody:
        'Your request has been successfully dispatched to nahomdebebe2026@gmail.com. Our team will contact you shortly.',
      sendAnother: 'Submit Another Request',
      errors: {
        nameRequired: 'Please enter your full name (at least 2 characters).',
        phoneInvalid: 'Please enter a valid phone number.',
        emailInvalid: 'Please enter a valid email address.',
        dateRequired: 'Please select a preferred date.',
        messageRequired: 'Please enter a short message (at least 10 characters).',
      },
    },
    about: {
      title: 'About Motora Ethiopia',
      subtitle: 'An international-grade automotive showroom delivering excellence across Ethiopia.',
      conceptTitle: 'Our Commitment to Excellence',
      conceptBody1:
        'Motora Ethiopia (ሞቶራ ኢትዮጵያ) is a premier automotive dealership and showroom dedicated to providing exceptional vehicles, transparent pricing, and unparalleled customer service across Ethiopia.',
      conceptBody2:
        'From executive sedans and luxury SUVs to cutting-edge electric vehicles, our portfolio is curated to meet the highest standards of performance, safety, and reliability.',
      contactCardTitle: 'Headquarters & Contact',
      emailLabel: 'Email',
      phoneLabel: 'Direct Phone',
      locationLabel: 'Location',
      locationValue: 'Addis Ababa, Ethiopia',
      locationsCoveredTitle: 'Service Hubs Across Ethiopia',
      locationsCoveredBody:
        'We support clients in Addis Ababa (Bole, CMC, Kazanchis, Megenagna, Sar Bet) as well as Dire Dawa, Hawassa, Bahir Dar, Adama, Gondar, and Jimma.',
    },
    inventoryAdmin: {
      title: 'Inventory Administration',
      subtitle: 'Manage local showroom vehicle listings, pricing, and availability.',
      addVehicleBtn: 'Add Vehicle',
      resetCatalogBtn: 'Reset Catalog',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      saveBtn: 'Save Vehicle',
      cancelBtn: 'Cancel',
      formTitleAdd: 'Add New Vehicle Listing',
      formTitleEdit: 'Edit Vehicle Listing',
      imagePresetLabel: 'Studio Image Preset',
      customImageUrlLabel: 'Custom Image URL (optional)',
      featuredToggle: 'Featured Showroom Vehicle',
      statusLabel: 'Availability Status',
      tableHeaders: {
        vehicle: 'Vehicle',
        category: 'Category',
        price: 'Price (ETB)',
        location: 'Location',
        status: 'Status',
        featured: 'Featured',
        actions: 'Actions',
      },
    },
    developer: {
      kicker: 'Engineering & Architecture',
      name: 'Nahom Debebe',
      brand: 'RAMODA TECHNOLOGIES',
      role: 'Full-Stack Web Developer',
      intro:
        'Designed and developed by Nahom Debebe, a full-stack web developer specializing in modern web applications, interactive user experiences and premium digital solutions.',
      skillsTitle: 'Core Technologies',
      linksTitle: 'Developer Contact & Portfolio',
      portfolioBtn: 'View Portfolio',
      githubBtn: 'GitHub',
      emailBtn: 'Email Developer',
      footerCredit: 'Developed by Nahom Debebe | RAMODA TECHNOLOGIES',
    },
    footer: {
      description:
        'Premier Ethiopian automotive showroom featuring curated luxury SUVs, electric vehicles, and executive sedans.',
      navigationTitle: 'Showroom Navigation',
      showroomTitle: 'Interactive Tools',
      contactTitle: 'Official Contact',
      rights: 'Motora Ethiopia. All rights reserved.',
    },
    toasts: {
      addedFavorite: 'Saved to favorites.',
      removedFavorite: 'Removed from favorites.',
      addedCompare: 'Added to vehicle comparison.',
      removedCompare: 'Removed from comparison.',
      compareFull: 'Maximum of 3 vehicles can be compared at once.',
      emailSentSuccess: 'Inquiry successfully sent to nahomdebebe2026@gmail.com.',
      emailSendError: 'Failed to send email. Please check server configuration or use WhatsApp.',
      vehicleAdded: 'Vehicle successfully added to inventory.',
      vehicleUpdated: 'Vehicle details updated.',
      vehicleDeleted: 'Vehicle removed from inventory.',
      catalogReset: 'Default showroom catalog restored.',
      languageChanged: 'Language switched to English.',
    },
  },
  am: {
    brandName: 'ሞቶራ ኢትዮጵያ',
    brandAmharic: 'MOTORA ETHIOPIA',
    tagline: 'ቀጣዩን ጉዞዎን ይንዱ።',
    phoneDisplay: '+251 99 325 3633',
    nav: {
      home: 'መነሻ',
      explore: 'ማሳያ ክፍል',
      brands: 'ብራንዶች',
      categories: 'ምድቦች',
      about: 'ስለ እኛ',
      contact: 'ያግኙን',
      favorites: 'የተመረጡ',
      compare: 'ማነጻጸሪያ',
      inventoryAdmin: 'የክምችት አስተዳደር',
      meetDeveloper: 'ገንቢ',
    },
    hero: {
      kicker: 'አዲስ አበባ ማሳያ ክፍል እና አገር አቀፍ አገልግሎት',
      headline: 'እርስዎን የሚያንቀሳቅስዎትን መኪና ያግኙ።',
      subtext:
        'ልዩ የቅንጦት ኤስ.ዩ.ቪዎችን፣ የኤሌክትሪክ መኪኖችን እና የአመራር ሴዳኖችን በባለሙያ እርዳታ ይመልከቱ።',
      searchPlaceholder: 'በብራንድ፣ ሞዴል ወይም ምድብ ይፈልጉ (ለምሳሌ Land Cruiser, BYD)...',
      searchBtn: 'መኪና ይፈልጉ',
      exploreBtn: 'ማሳያ ክፍሉን ያስሱ',
      featuredHighlightLabel: 'ተመራጭ የማሳያ መኪና',
      viewVehicle: 'ዝርዝር ይመልከቱ',
      priceLabel: 'ዋጋ (ብር)',
    },
    home: {
      featuredTitle: 'ተመራጭ የማሳያ ስብስቦች',
      featuredSubtitle:
        'በአዲስ አበባ ማሳያ ክፍላችን የቀረቡ ምርጥ ኤስ.ዩ.ቪዎች፣ የኤሌክትሪክ መኪኖች እና የቅንጦት ሴዳኖች።',
      viewAll: 'ሁሉንም ማሳያ ይመልከቱ',
      brandsTitle: 'ታዋቂ ብራንዶች',
      brandsSubtitle: 'የክምችታችንን ምርጥ ዓለም አቀፍ አምራቾች ያስሱ።',
      categoriesTitle: 'በመኪና ዓይነት ይመልከቱ',
      categoriesSubtitle: 'ለከተማ፣ ለረጅም ጉዞ እና ለኤሌክትሪክ እንቅስቃሴ የተዘጋጁ ምርጫዎች።',
      recentTitle: 'አዲስ የገቡ ተሽከርካሪዎች',
      recentSubtitle: 'ወደ ክምችታችን በቅርቡ የተጨመሩ መኪኖች።',
      whyTitle: 'ለምን ሞቶራ ኢትዮጵያን ይመርጣሉ',
      whySubtitle: 'ለኢትዮጵያውያን አሽከርካሪዎች እና ድርጅቶች የተዘጋጀ የላቀ አውቶሞቲቭ አገልግሎት።',
      whyPillars: [
        {
          num: '01.',
          title: 'ግልጽ የኢትዮጵያ ብር ዋጋ',
          desc: 'ለእያንዳንዱ ተሽከርካሪ ግልጽ የብር (ETB) ዋጋ እና ሙሉ ቴክኒካዊ መግለጫ።',
        },
        {
          num: '02.',
          title: 'የኤሌክትሪክ እና ሃይብሪድ ዝግጁነት',
          desc: 'ለዘመናዊ መንገዶች ተስማሚ የሆኑ የኤሌክትሪክ እና የነዳጅ ቆጣቢ ሃይብሪድ መኪኖች።',
        },
        {
          num: '03.',
          title: 'ትክክለኛ ጎን ለጎን ንጽጽር',
          desc: 'እስከ ሶስት መኪኖችን በሞተር፣ በጉዞ ርቀት እና በዋጋ በቀላሉ ያነጻጽሩ።',
        },
        {
          num: '04.',
          title: 'ሙያዊ የሁለት ቋንቋ ድጋፍ',
          desc: 'በእያንዳንዱ ማጣሪያ እና የመመልከቻ ጥያቄ ላይ ሙሉ የአማርኛ እና የእንግሊዝኛ አገልግሎት።',
        },
      ],
      showroomIntroTitle: 'ልዩ የአውቶሞቲቭ ማሳያ ክፍል ልምድ',
      showroomIntroBody:
        'ሞቶራ ኢትዮጵያ ከፍተኛ ጥራት ያላቸውን ተሽከርካሪዎች እና ግልጽ አገልግሎት ይሰጣል። ከአዲስ አበባ ዋና መሥሪያ ቤታችን እስከ ክልል ማድረሻ አገልግሎት ድረስ የጉዞዎን ምቾት እናረጋግጣለን።',
      showroomSpecs: [
        { label: 'የሚገኙ መኪኖች', value: '32+' },
        { label: 'ዓለም አቀፍ ብራንዶች', value: '12' },
        { label: 'የአገልግሎት ማዕከላት', value: '12' },
        { label: 'ቀጥተኛ ድጋፍ', value: '24/7' },
      ],
      insightsTitle: 'የክምችት ስብጥር',
      insightsSubtitle: 'በምድብ እና በኃይል ዓይነት የተከፋፈለ የክምችት መረጃ።',
      insightsChartCategories: 'መኪኖች በምድብ',
      insightsChartFuel: 'የኃይል እና ነዳጅ ስብጥር',
      experienceTitle: 'የግዢ ጉዞዎ',
      experienceSubtitle: 'ከዲጂታል ፍለጋ እስከ የግል ማሳያ ወይም የሙከራ መንዳት ቀጠሮ ድረስ።',
      experienceSteps: [
        {
          num: '01.',
          title: 'ያስሱ እና ያጣሩ',
          desc: 'ክምችታችንን በብር በጀት፣ በአካባቢ፣ በነዳጅ ዓይነት እና በዓመት ያጣሩ።',
        },
        {
          num: '02.',
          title: 'ይመርምሩ እና ያነጻጽሩ',
          desc: 'ከፍተኛ ጥራት ያላቸውን ፎቶዎች፣ የ3D ማሳያ እና የቴክኒካዊ ዝርዝር መግለጫዎችን ይመልከቱ።',
        },
        {
          num: '03.',
          title: 'ቀጠሮ ይያዙ',
          desc: 'የመመልከቻ ወይም የሙከራ መንዳት ጥያቄዎን በቀጥታ ለቡድናችን ይላኩ።',
        },
      ],
      ctaTitle: 'ሞቶራ ኢትዮጵያን ለማግኘት ዝግጁ ነዎት?',
      ctaSubtitle: 'ሙሉውን የማሳያ ክፍል ያስሱ ወይም በስልክ እና በዋትስአፕ በቀጥታ ያግኙን።',
      ctaPrimary: 'ማሳያ ክፍሉን ያስሱ',
      ctaSecondary: 'መኪና ለማየት ይጠይቁ',
    },
    catalog: {
      title: 'የማሳያ ካታሎግ',
      subtitle: 'በኢትዮጵያ የሚገኙትን ሙሉ ተሽከርካሪዎቻችንን ያስሱ።',
      searchLabel: 'ቁልፍ ቃል ፍለጋ',
      searchPlaceholder: 'ብራንድ ወይም ሞዴል...',
      brandLabel: 'ብራንድ',
      allBrands: 'ሁሉም ብራንዶች',
      categoryLabel: 'ምድብ',
      allCategories: 'ሁሉም ምድቦች',
      minPrice: 'ዝቅተኛ ዋጋ (ብር)',
      maxPrice: 'ከፍተኛ ዋጋ (ብር)',
      yearLabel: 'ዓመት',
      allYears: 'ሁሉም ዓመታት',
      fuelLabel: 'የነዳጅ ዓይነት',
      allFuels: 'ሁሉም',
      transmissionLabel: 'ትራንስሚሽን',
      allTransmissions: 'ሁሉም',
      conditionLabel: 'ሁኔታ',
      allConditions: 'ሁሉም ሁኔታዎች',
      locationLabel: 'አካባቢ',
      allLocations: 'ሁሉም አካባቢዎች',
      sortLabel: 'ቅደም ተከተል',
      sortNewest: 'አዲስ ዓመት',
      sortPriceAsc: 'ዋጋ፡ ከዝቅተኛ ወደ ከፍተኛ',
      sortPriceDesc: 'ዋጋ፡ ከከፍተኛ ወደ ዝቅተኛ',
      sortPopularity: 'በብዛት የታዩ',
      gridView: 'ፍርግርግ',
      listView: 'ዝርዝር',
      clearFilters: 'ማጣሪያዎችን አጽዳ',
      resultsCount: 'ተሽከርካሪዎች ተገኝተዋል',
      noResultsTitle: 'ከፍለጋዎ ጋር የሚመሳሰል መኪና የለም',
      noResultsBody: 'የዋጋ ገደብዎን ወይም የማጣሪያ መስፈርቶችዎን ይቀይሩ።',
      activeFilters: 'ንቁ ማጣሪያዎች',
      filtersToggle: 'ማጣሪያዎች',
    },
    card: {
      km: 'ኪ.ሜ',
      priceLabel: 'ዋጋ',
      viewDetails: 'ዝርዝር ይመልከቱ',
      addFavorite: 'ወደ ተወዳጆች ጨምር',
      removeFavorite: 'ከተወዳጆች አስወግድ',
      addCompare: 'አነጻጽር',
      inCompare: 'ተጨምሯል',
      featured: 'ተመራጭ',
    },
    detail: {
      backToCatalog: 'ወደ ማሳያ ክፍል ተመለስ',
      openGallery: 'ፎቶዎችን አስፋ',
      view3dTab: 'በይነተገናኝ 3D ማሳያ',
      viewPhotosTab: 'የፎቶ ማዕከለ-ስዕላት',
      specifications: 'ቴክኒካዊ መግለጫዎች',
      description: 'አጠቃላይ መግለጫ',
      features: 'መሳሪያዎች እና ባህሪያት',
      relatedTitle: 'ተመሳሳይ መኪኖች',
      relatedSubtitle: 'ሊመለከቷቸው የሚችሏቸው ሌሎች የቅንጦት ሞዴሎች።',
      requestViewing: 'መኪና ለማየት ይጠይቁ',
      requestTestDrive: 'የሙከራ መንዳት ይጠይቁ',
      callUs: 'በስልክ ይደውሉ: +251 99 325 3633',
      whatsappUs: 'የዋትስአፕ ድጋፍ',
      notFoundTitle: 'መኪናው አልተገኘም',
      notFoundBody: 'ይህ ተሽከርካሪ በክምችታችን ውስጥ ሊገኝ አልቻለም።',
      specLabels: {
        brand: 'ብራንድ',
        model: 'ሞዴል',
        year: 'ዓመት',
        category: 'ምድብ',
        transmission: 'ትራንስሚሽን',
        fuelType: 'የነዳጅ ዓይነት',
        mileage: 'ርቀት',
        engine: 'ሞተር',
        color: 'ቀለም',
        location: 'አካባቢ',
        condition: 'ሁኔታ',
        status: 'ሁኔታ',
      },
    },
    compare: {
      title: 'የተሽከርካሪ ንጽጽር',
      subtitle: 'እስከ ሶስት መኪኖችን በዋጋ፣ በሞተር እና በዝርዝር መግለጫ ጎን ለጎን ያነጻጽሩ።',
      selectSlot: 'መኪና ይምረጡ',
      chooseVehicle: 'መኪና ይምረጡ...',
      removeSlot: 'አስወግድ',
      clearAll: 'ንጽጽር አጽዳ',
      emptyTitle: 'ለንጽጽር የተመረጠ መኪና የለም',
      emptyBody: 'ከማሳያ ክፍሉ እስከ 3 መኪኖችን ይጨምሩ።',
      browseCars: 'ማሳያ ክፍሉን ያስሱ',
      chartTitle: 'የዋጋ ንጽጽር (ብር)',
      metricLabel: 'ዝርዝር',
      maxReachedToast: 'በአንድ ጊዜ እስከ 3 መኪኖች ብቻ ማነጻጸር ይቻላል።',
      barTitle: 'የንጽጽር ዝርዝር',
      compareNow: 'አሁን አነጻጽር',
    },
    favorites: {
      title: 'የተመረጡ መኪኖች',
      subtitle: 'ያስቀመጧቸው መኪኖች በአሳሽዎ ውስጥ ይቀመጣሉ።',
      emptyTitle: 'ምንም የተመረጠ መኪና የለም',
      emptyBody: 'መኪኖችን ሲመለከቱ በማስቀመጥ እዚህ በቀላሉ መመልከት ይችላሉ።',
      exploreNow: 'ማሳያ ክፍሉን ያስሱ',
      clearAll: 'ሁሉንም አጽዳ',
    },
    inquiry: {
      pageTitle: 'የመኪና ማሳያ እና የሙከራ መንዳት ጥያቄ',
      pageSubtitle: 'በሞቶራ ኢትዮጵያ ማሳያ ክፍል የግል መኪና ማሳያ ወይም የሙከራ መንዳት ጥያቄዎን ያስገቡ።',
      modeViewing: 'መኪና ማሳያ',
      modeTestDrive: 'የሙከራ መንዳት',
      fullName: 'ሙሉ ስም',
      fullNamePlaceholder: 'ለምሳሌ አበበ ቢቂላ',
      phone: 'ስልክ ቁጥር',
      phonePlaceholder: '+251 9... ወይም 09...',
      email: 'ኢሜይል አድራሻ',
      emailPlaceholder: 'you@example.com',
      preferredVehicle: 'የተመረጠ መኪና',
      selectVehicle: 'መኪና ይምረጡ',
      preferredDate: 'የሚፈልጉት ቀን',
      preferredLocation: 'የሚፈልጉት አካባቢ',
      contactMethod: 'የመገኛ መንገድ',
      message: 'ተጨማሪ መልእክት',
      messagePlaceholder: 'ስለ ክፍያ፣ ምርመራ ወይም ሰዓት ጥያቄዎን ይጻፉ...',
      submitBtn: 'ጥያቄ ላክ',
      whatsappBtn: 'በዋትስአፕ ያግኙን',
      successTitle: 'ጥያቄዎ በተሳካ ሁኔታ ተልኳል',
      successBody:
        'ጥያቄዎ ወደ nahomdebebe2026@gmail.com ተልኳል። ቡድናችን በቅርቡ ያነጋግርዎታል።',
      sendAnother: 'ሌላ ጥያቄ ላክ',
      errors: {
        nameRequired: 'እባክዎ ሙሉ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።',
        phoneInvalid: 'እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።',
        emailInvalid: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።',
        dateRequired: 'እባክዎ የሚፈልጉትን ቀን ይምረጡ።',
        messageRequired: 'እባክዎ አጭር መልእክት ያስገቡ (ቢያንስ 10 ፊደላት)።',
      },
    },
    about: {
      title: 'ስለ ሞቶራ ኢትዮጵያ',
      subtitle: 'በኢትዮጵያ የላቀ አውቶሞቲቭ አገልግሎት የሚሰጥ ድርጅት።',
      conceptTitle: 'ለጥራት ያለን ቁርጠኝነት',
      conceptBody1:
        'ሞቶራ ኢትዮጵያ (ሞቶራ ኢትዮጵያ) ልዩ ተሽከርካሪዎችን፣ ግልጽ ዋጋዎችን እና ድንቅ የደንበኛ አገልግሎት ለመስጠት የተቋቋመ ድርጅት ነው።',
      conceptBody2:
        'ከቅንጦት ሴዳኖች እና ኤስ.ዩ.ቪዎች እስከ ዘመናዊ የኤሌክትሪክ መኪኖች ድረስ የእኛ ክምችት ከፍተኛውን የደህንነት እና የጥራት ደረጃ ያሟላ ነው።',
      contactCardTitle: 'ዋና መሥሪያ ቤት እና ግንኙነት',
      emailLabel: 'ኢሜይል',
      phoneLabel: 'ቀጥተኛ ስልክ',
      locationLabel: 'አካባቢ',
      locationValue: 'አዲስ አበባ፣ ኢትዮጵያ',
      locationsCoveredTitle: 'በኢትዮጵያ ያሉ የአገልግሎት ማዕከላት',
      locationsCoveredBody:
        'አዲስ አበባ (ቦሌ፣ ሲ.ኤም.ሲ፣ ካዛንቺስ፣ መገናኛ፣ ሳር ቤት) እንዲሁም ድሬዳዋ፣ ሀዋሳ፣ ባህር ዳር፣ አዳማ፣ ጎንደር እና ጅማ እንገኛለን።',
    },
    inventoryAdmin: {
      title: 'የክምችት አስተዳደር',
      subtitle: 'የማሳያ መኪናዎችን ዋጋ እና ሁኔታ ያስተዳድሩ።',
      addVehicleBtn: 'መኪና ጨምር',
      resetCatalogBtn: 'ክምችት መልስ',
      editBtn: 'አስተካክል',
      deleteBtn: 'አጥፋ',
      saveBtn: 'አስቀምጥ',
      cancelBtn: 'ሰርዝ',
      formTitleAdd: 'አዲስ መኪና መጨመሪያ',
      formTitleEdit: 'መኪና ማስተካከያ',
      imagePresetLabel: 'የስቱዲዮ ምስል',
      customImageUrlLabel: 'የምስል URL (አማራጭ)',
      featuredToggle: 'በመነሻ ገጽ ላይ ተመራጭ',
      statusLabel: 'የክምችት ሁኔታ',
      tableHeaders: {
        vehicle: 'ተሽከርካሪ',
        category: 'ምድብ',
        price: 'ዋጋ (ብር)',
        location: 'አካባቢ',
        status: 'ሁኔታ',
        featured: 'ተመራጭ',
        actions: 'ተግባራት',
      },
    },
    developer: {
      kicker: 'ምህንድስና እና ዲዛይን',
      name: 'ናሆም ደበበ',
      brand: 'ራሞዳ ቴክኖሎጂስ (RAMODA TECHNOLOGIES)',
      role: 'ፉል-ስታክ ዌብ ገንቢ',
      intro:
        'በናሆም ደበበ የተነደፈ እና የተገነባ — በጥልቅ ዲዛይን እና ተግባራዊ ምህንድስና ዘመናዊ፣ ፈጣን እና አሳታፊ ዲጂታል ልምዶችን በመፍጠር ላይ ያተኮረ የሶፍትዌር ገንቢ።',
      skillsTitle: 'ዋና ቴክኖሎጂዎች',
      linksTitle: 'የገንቢ ግንኙነት እና ፖርትፎሊዮ',
      portfolioBtn: 'ፖርትፎሊዮ ይመልከቱ',
      githubBtn: 'GitHub',
      emailBtn: 'ኢሜይል ላክ',
      footerCredit: 'Developed by Nahom Debebe | RAMODA TECHNOLOGIES',
    },
    footer: {
      description:
        'የቅንጦት ኤስ.ዩ.ቪዎችን፣ የኤሌክትሪክ መኪኖችን እና የአመራር ሴዳኖችን የሚያቀርብ የኢትዮጵያ አውቶሞቲቭ ማሳያ ክፍልል።',
      navigationTitle: 'ማሳያ ክፍል አሰሳ',
      showroomTitle: 'በይነተገናኝ መሳሪያዎች',
      contactTitle: 'ይፋዊ ግንኙነት',
      rights: 'ሞቶራ ኢትዮጵያ። መብቱ በህግ የተጠበቀ ነው።',
    },
    toasts: {
      addedFavorite: 'ወደ ተወዳጆች ተቀምጧል።',
      removedFavorite: 'ከተወዳጆች ተወግዷል።',
      addedCompare: 'ወደ ንጽጽር ተጨምሯል።',
      removedCompare: 'ከንጽጽር ተወግዷል።',
      compareFull: 'በአንድ ጊዜ እስከ 3 መኪኖች ብቻ ማነጻጸር ይቻላል።',
      emailSentSuccess: 'ጥያቄዎ ወደ nahomdebebe2026@gmail.com በተሳካ ሁኔታ ተልኳል።',
      emailSendError: 'ኢሜይል መላክ አልተቻለም። እባክዎ በዋትስአፕ ያግኙን።',
      vehicleAdded: 'መኪናው ተጨምሯል።',
      vehicleUpdated: 'መኪናው ተዘምኗል።',
      vehicleDeleted: 'መኪናው ተሰርዟል።',
      catalogReset: 'ነባሪው ክምችት ተመልሷል።',
      languageChanged: 'ቋንቋው ወደ አማርኛ ተቀይሯል።',
    },
  },
};

export function formatEtb(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  return lang === 'am' ? `${formatted} ብር` : `ETB ${formatted}`;
}
