/**
 * Kalm Suites — Centralized Brand, Suites, Media & Location Configuration
 * ---------------------------------------------------------------------
 * Edit values here to update suite details, booking URLs, contact info,
 * or swap in your own local brand logo and photography without modifying
 * index.html or app.js.
 */

window.KALM_CONFIG = {
  brand: {
    name: "Kalm Suites",
    tagline: "Luxury Apartments",
    shortDescriptor: "Private 2 BHK Residences · DHA Phase 8, Lahore",
    /**
     * Optional custom logo image path.
     * Leave as null to display the minimalist gold inline SVG KS monogram/wordmark.
     * Set to "assets/brand-logo-uploaded.png" (included from your upload) or any local asset path
     * to swap in a raster logo. When `tintUploadedLogoGold` is true, dark/white uploads are rendered in brushed gold.
     */
    customLogoSrc: null,
    tintUploadedLogoGold: false,
    yearFounded: 2026
  },

  contact: {
    phoneDisplay: "+92 314 4389189",
    phoneRaw: "+923144389189",
    telUrl: "tel:+923144389189",
    whatsappUrl: "https://wa.me/923144389189",
    whatsappDefaultMessage: "Hello Kalm Suites, I would like to inquire about availability for a 2 BHK Luxury Residence in DHA Phase 8, Lahore.",
    googleMapsUrl: "https://maps.app.goo.gl/S2v6xpvGxc5ayg7GA?g_st=ac",
    addressLine1: "DHA Phase 8, Ex Air Avenue, N Block",
    addressLine2: "Lahore, Punjab, Pakistan",
    fullAddress: "DHA Phase 8, Ex Air Avenue, N Block, Lahore, Pakistan"
  },

  /**
   * Clean Media Asset Array
   * -----------------------
   * Every photograph rendered across the site references a slot ID below.
   * Replace any `src` path with your own local file (e.g., "assets/my-photo.jpg")
   * or preview replacements live via the "Media Slots" drawer in the footer.
   */
  media: [
    {
      id: "hero-lounge",
      label: "Hero Lounge Showcase",
      src: "assets/hero-lounge.jpg",
      alt: "Evening view of a calm luxury Kalm Suites lounge with warm brass lighting and plush linen seating",
      caption: "Evening calm inside the private living lounge at Kalm Suites."
    },
    {
      id: "suite1-living",
      label: "Suite 01 · Living & Dining",
      src: "assets/suite1-living.jpg",
      alt: "Suite 01 open lounge and dark stone dining table with cream sofa and brushed gold pendant lighting",
      caption: "Suite 01 — Spacious lounge & dining area tailored for families and business stays."
    },
    {
      id: "suite-bedroom-queen",
      label: "Master Bedroom (Queen Bed)",
      src: "assets/suite-bedroom-queen.jpg",
      alt: "Master bedroom featuring a queen bed with ivory linens, fluted charcoal headboard, and brass sconces",
      caption: "Primary bedroom with a queen bed, hotel-grade linens, and warm bedside lighting."
    },
    {
      id: "suite-bedroom-twins",
      label: "Second Bedroom (Two Single Beds)",
      src: "assets/suite-bedroom-twins.jpg",
      alt: "Second bedroom with two crisp single beds against a dark slate paneled accent wall",
      caption: "Second bedroom configured with two tailored single beds and quiet blackout drapes."
    },
    {
      id: "suite-kitchen",
      label: "Functional Kitchen",
      src: "assets/suite-kitchen.jpg",
      alt: "Contemporary matte charcoal apartment kitchen with dark stone countertops, brushed brass faucet, and refrigerator",
      caption: "Fully functional kitchen equipped with refrigerator, cooktop, and essential ware."
    },
    {
      id: "neighborhood-exterior",
      label: "Residence Exterior & Avenue",
      src: "assets/neighborhood-exterior.jpg",
      alt: "Contemporary boutique apartment residence at twilight surrounded by leafy trees along a quiet avenue",
      caption: "Quiet residential address in DHA Phase 8, Ex Air Avenue, N Block — minutes from Lahore Airport."
    }
  ],

  /**
   * Gallery showcase order (references IDs from `media`)
   */
  galleryIds: [
    "suite-bedroom-queen",
    "suite-bedroom-twins",
    "suite-kitchen",
    "neighborhood-exterior"
  ],

  /**
   * Suite Listings (Config-Driven)
   */
  suites: [
    {
      id: "suite-01",
      code: "Suite 01",
      tag: "Listing A",
      title: "Luxury 2 BHK Residence",
      shortLabel: "Suite 01 — Listing A",
      summary: "Generously proportioned two-bedroom residence crafted for families and executive travelers seeking calm privacy, a dedicated lounge, and an easy home-away-from-home rhythm near the airport.",
      capacityLabel: "4 guests",
      bedroomsLabel: "2 bedrooms",
      bedsLabel: "3 beds",
      bathsLabel: "1 bath*",
      bathsNote: "*Note: 2 washrooms referenced in listing description.",
      bedConfig: "1 Queen Bed + 2 Single Beds",
      livingSpace: "Lounge & functional kitchen",
      idealFor: "Families & business stays",
      bookingUrl: "https://www.airbnb.com/rooms/1784792298545457981?unique_share_id=0d920b2f-e201-4f0e-9498-ad9e4e9720fc&viralityEntryPoint=1&s=76",
      highlights: [
        "Queen master bedroom & twin-bed second room",
        "Dedicated lounge with smart TV & seating",
        "Functional kitchen with full-size refrigerator",
        "Complimentary premises parking & Wi-Fi"
      ],
      gallery: ["suite1-living", "suite-bedroom-queen", "suite-bedroom-twins", "suite-kitchen"]
    },
    {
      id: "suite-02",
      code: "Suite 02",
      tag: "Listing B",
      title: "Luxury 2 BHK Residence",
      shortLabel: "Suite 02 — Listing B",
      summary: "An intimate, serene two-bedroom residence featuring a cozy evening lounge, restful bedding for four guests, and a fully functional kitchen just minutes from Allama Iqbal International Airport.",
      capacityLabel: "4 guests",
      bedroomsLabel: "2 bedrooms",
      bedsLabel: "3 beds",
      bathsLabel: "1 bath",
      bathsNote: "Fresh towels & essential bath amenities provided.",
      bedConfig: "1 Queen Bed + 2 Single Beds",
      livingSpace: "Cozy lounge & fully functional kitchen",
      idealFor: "Families & extended stopovers",
      bookingUrl: "https://www.airbnb.com/rooms/1809675473992644328?unique_share_id=c8f68afd-78c4-4ffb-a8c5-b34a114dbe43&viralityEntryPoint=1&s=76",
      highlights: [
        "Queen master bedroom & twin-bed second room",
        "Cozy lounge designed for quiet evenings",
        "Fully functional kitchen & refrigerator",
        "Elevator access, AC & monitored exterior"
      ],
      gallery: ["hero-lounge", "suite-bedroom-twins", "suite-bedroom-queen", "suite-kitchen"]
    }
  ],

  /**
   * Amenities Grid
   */
  amenities: [
    {
      id: "kitchen",
      title: "Kitchen",
      detail: "Functional private kitchen prepared for light meals, tea, and extended stays."
    },
    {
      id: "wifi",
      title: "Wi-Fi",
      detail: "Reliable wireless internet suited for remote work, calls, and streaming."
    },
    {
      id: "parking",
      title: "Free parking on premises",
      detail: "Complimentary on-site parking directly at the residence for effortless arrivals."
    },
    {
      id: "tv",
      title: "TV",
      detail: "In-lounge television for relaxed family evenings after travel or meetings."
    },
    {
      id: "elevator",
      title: "Elevator",
      detail: "Step-free building elevator access ideal for luggage, seniors, and families."
    },
    {
      id: "ac",
      title: "Air conditioning",
      detail: "Dependable climate control tailored for Lahore’s warm seasons."
    },
    {
      id: "refrigerator",
      title: "Refrigerator",
      detail: "Full-size chilled storage for beverages, groceries, and family essentials."
    },
    {
      id: "laundry",
      title: "In-building paid washer & dryer",
      detail: "Convenient paid laundry facilities available right inside the building."
    },
    {
      id: "security",
      title: "Exterior security cameras",
      detail: "Exterior security cameras on property monitoring entryways and perimeter."
    }
  ],

  /**
   * Neighborhood & Nearby Landmarks
   */
  landmarks: [
    {
      index: "01",
      title: "Allama Iqbal International Airport",
      proximity: "Short drive",
      description: "Ideal positioning for late-night arrivals, early departures, and corporate travelers flying through Lahore."
    },
    {
      index: "02",
      title: "Sector P Park",
      proximity: "~5-min walk",
      description: "Leafy neighborhood park just a relaxed five-minute stroll away for morning walks and fresh air."
    },
    {
      index: "03",
      title: "Street 10 Park",
      proximity: "Steps away",
      description: "Quiet residential green space tucked within the immediate Ex Air Avenue neighborhood."
    },
    {
      index: "04",
      title: "Neon Square",
      proximity: "Nearby hub",
      description: "Convenient access to cafés, dining, pharmacies, and everyday urban essentials in DHA Phase 8."
    }
  ]
};
