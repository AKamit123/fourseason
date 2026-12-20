// Authentic Four Seasons Demo Data for Cloud / Vercel Serverless Fallback

export const DEMO_CATEGORIES = [
  { id: 'cat-mandap', name: 'Mandap', slug: 'mandap', icon: 'HeartHandshake', image: '/reference_assets/hero_mandap_red.jpg' },
  { id: 'cat-stage', name: 'Stage & Backdrop', slug: 'stage-backdrop', icon: 'Sparkles', image: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg' },
  { id: 'cat-floral', name: 'Floral Décor', slug: 'floral-decor', icon: 'Flower2', image: '/reference_assets/hero_floral_majesty.jpg' },
  { id: 'cat-entrance', name: 'Entrance & Walkway', slug: 'entrance-walkway', icon: 'DoorOpen', image: '/reference_assets/hero_bling.jpg' },
  { id: 'cat-bar', name: 'Bar & Beverage Stations', slug: 'bar-beverage-stations', icon: 'Wine', image: '/catalog/fs_catalog_03_bar_artdeco_versace_lotus.jpg' },
  { id: 'cat-photobooth', name: 'Photobooths & Backdrops', slug: 'photobooths-backdrops', icon: 'Camera', image: '/catalog/fs_catalog_01_photobooth_carpet_arabic.jpg' },
  { id: 'cat-welcome', name: 'Welcome Boards & Signage', slug: 'welcome-boards-signage', icon: 'Signpost', image: '/catalog/fs_catalog_06_welcome_board_gold_mirror_pedestal.jpg' },
  { id: 'cat-swing', name: 'Ceremonial Swings (Jhoola)', slug: 'ceremonial-swings-jhoola', icon: 'Palmtree', image: '/catalog/fs_catalog_13_swing_jhoola_floral_magenta_royal.jpg' },
  { id: 'cat-lighting', name: 'Lighting & Ambience', slug: 'lighting-ambience', icon: 'Sun', image: '/reference_assets/slide_neon.jpg' },
  { id: 'cat-sfx', name: 'Special Effects', slug: 'special-effects', icon: 'Flame', image: '/reference_assets/slide_sufi.jpg' },
  { id: 'cat-furniture', name: 'Lounge & Furniture', slug: 'lounge-furniture', icon: 'Armchair', image: '/reference_assets/hero_pastel.jpg' },
];

export const DEMO_ITEMS = [
  {
    "id": "item-01",
    "sku": "FS-ENG-001",
    "name": "Engagement Backdrop",
    "slug": "engagement-backdrop",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Engagement",
    "coverImage": "/inventory_v2/engagement-backdrop.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Engagement Backdrop designed for luxury Engagement celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "engagement",
      "stage-backdrop",
      "engagement-backdrop"
    ]
  },
  {
    "id": "item-02",
    "sku": "FS-ENG-002",
    "name": "Engagement Centerpiece",
    "slug": "engagement-centerpiece",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Engagement",
    "coverImage": "/inventory_v2/engagement-centerpiece.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Engagement Centerpiece designed for luxury Engagement celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "engagement",
      "floral-decor",
      "engagement-centerpiece"
    ]
  },
  {
    "id": "item-03",
    "sku": "FS-ENG-003",
    "name": "Engagement Entrance arch",
    "slug": "engagement-entrance-arch",
    "category": {
      "name": "Entrance & Walkway",
      "slug": "entrance-walkway"
    },
    "categoryId": "cat-entrance",
    "theme": "Engagement",
    "coverImage": "/inventory_v2/engagement-entrance-arch.jpg",
    "price": 14000,
    "tradePrice": 6000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Engagement Entrance arch designed for luxury Engagement celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "engagement",
      "entrance-walkway",
      "engagement-entrance-arch"
    ]
  },
  {
    "id": "item-04",
    "sku": "FS-ENG-004",
    "name": "Engagement Entrance signage",
    "slug": "engagement-entrance-signage",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Engagement",
    "coverImage": "/inventory_v2/engagement-entrance-signage.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Engagement Entrance signage designed for luxury Engagement celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "engagement",
      "welcome-boards-signage",
      "engagement-entrance-signage"
    ]
  },
  {
    "id": "item-05",
    "sku": "FS-HAL-005",
    "name": "Haldi Backdrop",
    "slug": "haldi-backdrop",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Haldi",
    "coverImage": "/inventory_v2/haldi-backdrop.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Haldi Backdrop designed for luxury Haldi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "haldi",
      "stage-backdrop",
      "haldi-backdrop"
    ]
  },
  {
    "id": "item-06",
    "sku": "FS-HAL-006",
    "name": "Haldi Centerpiece",
    "slug": "haldi-centerpiece",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Haldi",
    "coverImage": "/inventory_v2/haldi-centerpiece.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Haldi Centerpiece designed for luxury Haldi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "haldi",
      "floral-decor",
      "haldi-centerpiece"
    ]
  },
  {
    "id": "item-07",
    "sku": "FS-HAL-007",
    "name": "Haldi Guest seating 2",
    "slug": "haldi-guest-seating-2",
    "category": {
      "name": "Lounge & Furniture",
      "slug": "lounge-furniture"
    },
    "categoryId": "cat-furniture",
    "theme": "Haldi",
    "coverImage": "/inventory_v2/haldi-guest-seating-2.jpg",
    "price": 9500,
    "tradePrice": 4000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Haldi Guest seating 2 designed for luxury Haldi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "haldi",
      "lounge-furniture",
      "haldi-guest-seating-2"
    ]
  },
  {
    "id": "item-08",
    "sku": "FS-HAL-008",
    "name": "Haldi Guest seating furniture",
    "slug": "haldi-guest-seating-furniture",
    "category": {
      "name": "Lounge & Furniture",
      "slug": "lounge-furniture"
    },
    "categoryId": "cat-furniture",
    "theme": "Haldi",
    "coverImage": "/inventory_v2/haldi-guest-seating-furniture.jpg",
    "price": 9500,
    "tradePrice": 4000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Haldi Guest seating furniture designed for luxury Haldi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "haldi",
      "lounge-furniture",
      "haldi-guest-seating-furniture"
    ]
  },
  {
    "id": "item-09",
    "sku": "FS-HAL-009",
    "name": "Haldi Props",
    "slug": "haldi-props",
    "category": {
      "name": "Special Effects",
      "slug": "special-effects"
    },
    "categoryId": "cat-sfx",
    "theme": "Haldi",
    "coverImage": "/inventory_v2/haldi-props.jpg",
    "price": 8500,
    "tradePrice": 3500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Haldi Props designed for luxury Haldi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "haldi",
      "special-effects",
      "haldi-props"
    ]
  },
  {
    "id": "item-10",
    "sku": "FS-HAL-010",
    "name": "Haldi Welcome signage",
    "slug": "haldi-welcome-signage",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Haldi",
    "coverImage": "/inventory_v2/haldi-welcome-signage.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Haldi Welcome signage designed for luxury Haldi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "haldi",
      "welcome-boards-signage",
      "haldi-welcome-signage"
    ]
  },
  {
    "id": "item-11",
    "sku": "FS-HIN-011",
    "name": "Hindu Wedding Artist stage",
    "slug": "hindu-wedding-artist-stage",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-artist-stage.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Artist stage designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "stage-backdrop",
      "hindu-wedding-artist-stage"
    ]
  },
  {
    "id": "item-12",
    "sku": "FS-HIN-012",
    "name": "Hindu Wedding Mandap",
    "slug": "hindu-wedding-mandap",
    "category": {
      "name": "Mandap",
      "slug": "mandap"
    },
    "categoryId": "cat-mandap",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-mandap.jpg",
    "price": 35000,
    "tradePrice": 15000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Mandap designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "mandap",
      "hindu-wedding-mandap"
    ]
  },
  {
    "id": "item-13",
    "sku": "FS-HIN-013",
    "name": "Hindu Wedding Photobooth",
    "slug": "hindu-wedding-photobooth",
    "category": {
      "name": "Photobooths & Backdrops",
      "slug": "photobooths-backdrops"
    },
    "categoryId": "cat-photobooth",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-photobooth.jpg",
    "price": 14500,
    "tradePrice": 6500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Photobooth designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "photobooths-backdrops",
      "hindu-wedding-photobooth"
    ]
  },
  {
    "id": "item-14",
    "sku": "FS-HIN-014",
    "name": "Hindu Wedding Seating arrangement",
    "slug": "hindu-wedding-seating-arrangement",
    "category": {
      "name": "Lounge & Furniture",
      "slug": "lounge-furniture"
    },
    "categoryId": "cat-furniture",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-seating-arrangement.jpg",
    "price": 9500,
    "tradePrice": 4000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Seating arrangement designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "lounge-furniture",
      "hindu-wedding-seating-arrangement"
    ]
  },
  {
    "id": "item-15",
    "sku": "FS-HIN-015",
    "name": "Hindu Wedding Table arrangement 1",
    "slug": "hindu-wedding-table-arrangement-1",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-table-arrangement-1.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Table arrangement 1 designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "floral-decor",
      "hindu-wedding-table-arrangement-1"
    ]
  },
  {
    "id": "item-16",
    "sku": "FS-HIN-016",
    "name": "Hindu Wedding Welcome signage",
    "slug": "hindu-wedding-welcome-signage",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-welcome-signage.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Welcome signage designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "welcome-boards-signage",
      "hindu-wedding-welcome-signage"
    ]
  },
  {
    "id": "item-17",
    "sku": "FS-HIN-017",
    "name": "Hindu Wedding Ceremonial Setup",
    "slug": "hindu-wedding-ceremonial-setup",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Hindu Wedding",
    "coverImage": "/inventory_v2/hindu-wedding-ceremonial-setup.jpg",
    "price": 22000,
    "tradePrice": 9500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Hindu Wedding Ceremonial Setup designed for luxury Hindu Wedding celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "hindu-wedding",
      "stage-backdrop",
      "hindu-wedding-ceremonial-setup"
    ]
  },
  {
    "id": "item-18",
    "sku": "FS-MEH-018",
    "name": "Mehendi Activity",
    "slug": "mehendi-activity",
    "category": {
      "name": "Special Effects",
      "slug": "special-effects"
    },
    "categoryId": "cat-sfx",
    "theme": "Mehendi",
    "coverImage": "/inventory_v2/mehendi-activity.jpg",
    "price": 8500,
    "tradePrice": 3500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Mehendi Activity designed for luxury Mehendi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "mehendi",
      "special-effects",
      "mehendi-activity"
    ]
  },
  {
    "id": "item-19",
    "sku": "FS-MEH-019",
    "name": "Mehendi Bar",
    "slug": "mehendi-bar",
    "category": {
      "name": "Bar & Beverage Stations",
      "slug": "bar-beverage-stations"
    },
    "categoryId": "cat-bar",
    "theme": "Mehendi",
    "coverImage": "/inventory_v2/mehendi-bar.jpg",
    "price": 18500,
    "tradePrice": 8000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Mehendi Bar designed for luxury Mehendi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "mehendi",
      "bar-beverage-stations",
      "mehendi-bar"
    ]
  },
  {
    "id": "item-20",
    "sku": "FS-MEH-020",
    "name": "Mehendi Couple backdrop",
    "slug": "mehendi-couple-backdrop",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Mehendi",
    "coverImage": "/inventory_v2/mehendi-couple-backdrop.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Mehendi Couple backdrop designed for luxury Mehendi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "mehendi",
      "stage-backdrop",
      "mehendi-couple-backdrop"
    ]
  },
  {
    "id": "item-21",
    "sku": "FS-MEH-021",
    "name": "Mehendi Entrance arch",
    "slug": "mehendi-entrance-arch",
    "category": {
      "name": "Entrance & Walkway",
      "slug": "entrance-walkway"
    },
    "categoryId": "cat-entrance",
    "theme": "Mehendi",
    "coverImage": "/inventory_v2/mehendi-entrance-arch.jpg",
    "price": 14000,
    "tradePrice": 6000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Mehendi Entrance arch designed for luxury Mehendi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "mehendi",
      "entrance-walkway",
      "mehendi-entrance-arch"
    ]
  },
  {
    "id": "item-22",
    "sku": "FS-MEH-022",
    "name": "Mehendi Entrance signage with props",
    "slug": "mehendi-entrance-signage-with-props",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Mehendi",
    "coverImage": "/inventory_v2/mehendi-entrance-signage-with-props.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Mehendi Entrance signage with props designed for luxury Mehendi celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "mehendi",
      "welcome-boards-signage",
      "mehendi-entrance-signage-with-props"
    ]
  },
  {
    "id": "item-23",
    "sku": "FS-NIK-023",
    "name": "Nikah Aisle and dancefloor",
    "slug": "nikah-aisle-and-dancefloor",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Nikah",
    "coverImage": "/inventory_v2/nikah-aisle-and-dancefloor.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Nikah Aisle and dancefloor designed for luxury Nikah celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "nikah",
      "stage-backdrop",
      "nikah-aisle-and-dancefloor"
    ]
  },
  {
    "id": "item-24",
    "sku": "FS-NIK-024",
    "name": "Nikah Entrance arch",
    "slug": "nikah-entrance-arch",
    "category": {
      "name": "Entrance & Walkway",
      "slug": "entrance-walkway"
    },
    "categoryId": "cat-entrance",
    "theme": "Nikah",
    "coverImage": "/inventory_v2/nikah-entrance-arch.jpg",
    "price": 14000,
    "tradePrice": 6000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Nikah Entrance arch designed for luxury Nikah celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "nikah",
      "entrance-walkway",
      "nikah-entrance-arch"
    ]
  },
  {
    "id": "item-25",
    "sku": "FS-NIK-025",
    "name": "Nikah Nikah Stage",
    "slug": "nikah-nikah-stage",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Nikah",
    "coverImage": "/inventory_v2/nikah-nikah-stage.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Nikah Nikah Stage designed for luxury Nikah celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "nikah",
      "stage-backdrop",
      "nikah-nikah-stage"
    ]
  },
  {
    "id": "item-26",
    "sku": "FS-NIK-026",
    "name": "Nikah Table centerpiece",
    "slug": "nikah-table-centerpiece",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Nikah",
    "coverImage": "/inventory_v2/nikah-table-centerpiece.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Nikah Table centerpiece designed for luxury Nikah celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "nikah",
      "floral-decor",
      "nikah-table-centerpiece"
    ]
  },
  {
    "id": "item-27",
    "sku": "FS-NIK-027",
    "name": "Nikah Welcome signage",
    "slug": "nikah-welcome-signage",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Nikah",
    "coverImage": "/inventory_v2/nikah-welcome-signage.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Nikah Welcome signage designed for luxury Nikah celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "nikah",
      "welcome-boards-signage",
      "nikah-welcome-signage"
    ]
  },
  {
    "id": "item-28",
    "sku": "FS-REC-028",
    "name": "Reception Centerpiece",
    "slug": "reception-centerpiece",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Reception",
    "coverImage": "/inventory_v2/reception-centerpiece.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Reception Centerpiece designed for luxury Reception celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "reception",
      "floral-decor",
      "reception-centerpiece"
    ]
  },
  {
    "id": "item-29",
    "sku": "FS-REC-029",
    "name": "Reception Couple stage closeup",
    "slug": "reception-couple-stage-closeup",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Reception",
    "coverImage": "/inventory_v2/reception-couple-stage-closeup.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Reception Couple stage closeup designed for luxury Reception celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "reception",
      "stage-backdrop",
      "reception-couple-stage-closeup"
    ]
  },
  {
    "id": "item-30",
    "sku": "FS-REC-030",
    "name": "Reception Couple stage",
    "slug": "reception-couple-stage",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Reception",
    "coverImage": "/inventory_v2/reception-couple-stage.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Reception Couple stage designed for luxury Reception celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "reception",
      "stage-backdrop",
      "reception-couple-stage"
    ]
  },
  {
    "id": "item-31",
    "sku": "FS-REC-031",
    "name": "Reception Welcome signage",
    "slug": "reception-welcome-signage",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Reception",
    "coverImage": "/inventory_v2/reception-welcome-signage.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Reception Welcome signage designed for luxury Reception celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "reception",
      "welcome-boards-signage",
      "reception-welcome-signage"
    ]
  },
  {
    "id": "item-32",
    "sku": "FS-SUF-032",
    "name": "Sufi Night Centerpiece closeup",
    "slug": "sufi-night-centerpiece-closeup",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Sufi Night",
    "coverImage": "/inventory_v2/sufi-night-centerpiece-closeup.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Sufi Night Centerpiece closeup designed for luxury Sufi Night celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "sufi-night",
      "floral-decor",
      "sufi-night-centerpiece-closeup"
    ]
  },
  {
    "id": "item-33",
    "sku": "FS-SUF-033",
    "name": "Sufi Night Centerpiece",
    "slug": "sufi-night-centerpiece",
    "category": {
      "name": "Floral Décor",
      "slug": "floral-decor"
    },
    "categoryId": "cat-floral",
    "theme": "Sufi Night",
    "coverImage": "/inventory_v2/sufi-night-centerpiece.jpg",
    "price": 1200,
    "tradePrice": 500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Sufi Night Centerpiece designed for luxury Sufi Night celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "sufi-night",
      "floral-decor",
      "sufi-night-centerpiece"
    ]
  },
  {
    "id": "item-34",
    "sku": "FS-SUF-034",
    "name": "Sufi Night Couple stage closeup",
    "slug": "sufi-night-couple-stage-closeup",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Sufi Night",
    "coverImage": "/inventory_v2/sufi-night-couple-stage-closeup.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Sufi Night Couple stage closeup designed for luxury Sufi Night celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "sufi-night",
      "stage-backdrop",
      "sufi-night-couple-stage-closeup"
    ]
  },
  {
    "id": "item-35",
    "sku": "FS-SUF-035",
    "name": "Sufi Night Couple stage",
    "slug": "sufi-night-couple-stage",
    "category": {
      "name": "Stage & Backdrop",
      "slug": "stage-backdrop"
    },
    "categoryId": "cat-stage",
    "theme": "Sufi Night",
    "coverImage": "/inventory_v2/sufi-night-couple-stage.jpg",
    "price": 28000,
    "tradePrice": 12000,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Sufi Night Couple stage designed for luxury Sufi Night celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "sufi-night",
      "stage-backdrop",
      "sufi-night-couple-stage"
    ]
  },
  {
    "id": "item-36",
    "sku": "FS-SUF-036",
    "name": "Sufi Night Photobooth",
    "slug": "sufi-night-photobooth",
    "category": {
      "name": "Photobooths & Backdrops",
      "slug": "photobooths-backdrops"
    },
    "categoryId": "cat-photobooth",
    "theme": "Sufi Night",
    "coverImage": "/inventory_v2/sufi-night-photobooth.jpg",
    "price": 14500,
    "tradePrice": 6500,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Sufi Night Photobooth designed for luxury Sufi Night celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "sufi-night",
      "photobooths-backdrops",
      "sufi-night-photobooth"
    ]
  },
  {
    "id": "item-37",
    "sku": "FS-SUF-037",
    "name": "Sufi Night Welcome signage",
    "slug": "sufi-night-welcome-signage",
    "category": {
      "name": "Welcome Boards & Signage",
      "slug": "welcome-boards-signage"
    },
    "categoryId": "cat-welcome",
    "theme": "Sufi Night",
    "coverImage": "/inventory_v2/sufi-night-welcome-signage.jpg",
    "price": 4500,
    "tradePrice": 1800,
    "totalQuantity": 3,
    "availableQuantity": 3,
    "description": "Bespoke Sufi Night Welcome signage designed for luxury Sufi Night celebrations in Dubai, crafted with premium in-house florals, architectural framing, and event lighting.",
    "tags": [
      "sufi-night",
      "welcome-boards-signage",
      "sufi-night-welcome-signage"
    ]
  }
];

export const DEMO_TEMPLATES = [
  {
    id: 'tpl-01',
    title: 'Royal Red Bloom Wedding',
    slug: 'royal-red-bloom',
    category: 'Wedding',
    description: 'Opulent crimson and antique gold motif for royal Indian, Arab, or destination multi-day weddings.',
    previewImage: '/reference_assets/hero_mandap_red.jpg',
    defaultSettings: {
      fontFamily: 'Playfair Display',
      primaryColor: '#0E1B3A',
      secondaryColor: '#C8A24B',
      accentColor: '#E7C977',
      headingText: 'Together With Their Families',
      coupleNames: 'Priya & Rohan',
      eventName: 'Grand Wedding & Reception',
      eventDate: '2026-11-20',
      eventTime: '6:30 PM Onwards',
      venueName: 'The Grand St. Regis Ballroom',
      venueAddress: 'The Palm, Royal Ballroom',
      rsvpContact: 'concierge@fourseasons.com | +971 4 398 2211',
      customMessage: 'We request the honor of your presence and blessings as we unite in holy matrimony.'
    }
  },
  {
    id: 'tpl-02',
    title: 'Grecian Ivory & Sunlit Haldi',
    slug: 'grecian-ivory-haldi',
    category: 'Haldi & Ceremony',
    description: 'Warm Mediterranean sunburst accents with minimalist Roman architecture and floral borders.',
    previewImage: '/reference_assets/hero_grecian_haldi.jpg',
    defaultSettings: {
      fontFamily: 'Georgia',
      primaryColor: '#7A5E1C',
      secondaryColor: '#E0BC66',
      accentColor: '#0E1B3A',
      headingText: 'Join Us for a Joyous Celebration of Colors',
      coupleNames: 'Zoya & Aamir',
      eventName: 'Grecian Garden Haldi & Sangeet',
      eventDate: '2026-10-15',
      eventTime: '11:00 AM',
      venueName: 'Bulgari Resort Yacht Club',
      venueAddress: 'Jumeirah Bay Island',
      rsvpContact: '+971 50 123 4567',
      customMessage: 'Dress code: Sunlit Yellow & Pastel Silks.'
    }
  },
  {
    id: 'tpl-03',
    title: 'Midnight Velvet & Shimmer Gala',
    slug: 'midnight-velvet-gala',
    category: 'Reception & Nikah',
    description: 'Dramatic navy night sky with kinetic gold shimmer dust, ideal for black-tie receptions and banquets.',
    previewImage: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
    defaultSettings: {
      fontFamily: 'Cinzel',
      primaryColor: '#F7F3EC',
      secondaryColor: '#E7C977',
      accentColor: '#C8A24B',
      headingText: 'The Wedding Reception Of',
      coupleNames: 'Tariq & Noor',
      eventName: 'Grand Reception & Dinner Banquet',
      eventDate: '2026-12-05',
      eventTime: '8:00 PM',
      venueName: 'Armani Hotel Grand Ballroom',
      venueAddress: 'Downtown Ballroom',
      rsvpContact: 'rsvp@tariqnoor.ae',
      customMessage: 'An enchanting evening of music, gourmet dining, and celebrations.'
    }
  },
  {
    id: 'tpl-04',
    title: 'Bohemian Sunset Sand',
    slug: 'bohemian-sunset-sand',
    category: 'Beach Wedding',
    description: 'Natural linen textures, pampas plumes, and sunset terracotta tones for beachfront ceremonies.',
    previewImage: '/reference_assets/slide_boho.jpg',
    defaultSettings: {
      fontFamily: 'Playfair Display',
      primaryColor: '#2B1A09',
      secondaryColor: '#C8A24B',
      accentColor: '#D4A373',
      headingText: 'Two Souls, One Ocean Sunset',
      coupleNames: 'Chloe & Marcus',
      eventName: 'Beachside Vows & Dinner Under Stars',
      eventDate: '2026-10-28',
      eventTime: '4:30 PM',
      venueName: 'Nikki Beach Resort & Spa',
      venueAddress: 'Pearl Jumeira Waterfront',
      rsvpContact: '+971 52 987 6543',
      customMessage: 'Barefoot luxury and sunset cocktails following the vows.'
    }
  }
];

export const DEMO_KPIS = {
  totalRevenue: 485000,
  activeBookings: 14,
  pendingInquiries: 8,
  totalInventoryItems: 26,
  inventoryUtilizationRate: 78.4,
  aiGenerationsTotal: 142,
  zohoSyncStatus: 'Healthy',
  whatsAppStatus: 'Connected',
};

export const DEMO_INQUIRIES = [
  {
    id: 'inq-01',
    referenceNo: 'FS-REQ-2026-001',
    customer: { name: 'Priya Nair', phone: '+971 50 491 8292', email: 'priya.nair@example.ae' },
    eventType: 'Indian Royal Wedding',
    eventDate: '2026-09-12',
    eventLocation: 'Grand Ballroom',
    guestsCount: 400,
    budgetRange: 'AED 250,000+',
    status: 'NEW',
    priority: 'HIGH',
    createdAt: '2026-11-20T10:30:00Z',
    notes: 'Requires Mandap, Mirror Stage, Red Rose Table decor, and Cold Sparks.'
  },
  {
    id: 'inq-02',
    referenceNo: 'FS-REQ-2026-002',
    customer: { name: 'Fatima Al Hashimi', phone: '+971 55 901 2345', email: 'fatima.hashimi@example.ae' },
    eventType: 'Arabic Nikah & Banquet',
    eventDate: '2026-10-04',
    eventLocation: 'Jumeirah Waterfront',
    guestsCount: 250,
    budgetRange: 'AED 150,000',
    status: 'PROPOSAL_SENT',
    priority: 'HIGH',
    createdAt: '2026-11-21T14:15:00Z',
    notes: 'Floral Majesty theme requested with hanging floral canopy.'
  }
];

export const DEMO_BOOKINGS = [
  {
    id: 'bkg-01',
    bookingNumber: 'FS-BKG-2026-089',
    customer: { name: 'Zoya & Aamir', phone: '+971 50 123 4567' },
    startDate: '2026-10-15',
    endDate: '2026-10-16',
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    totalPrice: 125000,
    venueLocation: 'Bulgari Resort Yacht Club',
    items: [
      { quantity: 1, inventoryItem: { name: 'Haldi Vibrant Pink Arched Panel Stage (4.88m)' } },
      { quantity: 1, inventoryItem: { name: 'Mediterranean Blue Azulejo Tile Bar Counter (4.2m)' } }
    ]
  }
];

export const DEMO_SERVICES = [
  {
    id: 'srv-01',
    name: 'Bespoke Wedding Architecture & Production',
    slug: 'bespoke-wedding-production',
    shortDesc: 'Turnkey luxury wedding production from concept to execution.',
    priceStarting: 75000,
    features: ['Dedicated Lead Creative Director', 'Full 3D Photorealistic Pre-visualization', 'VIP Protocol & Hospitality Coordination', 'Civil Defense & Venue Permits'],
    images: ['/reference_assets/hero_mandap_red.jpg', '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg']
  },
  {
    id: 'srv-02',
    name: 'AI Concept Generation & Visual Atelier',
    slug: 'ai-concept-generation',
    shortDesc: 'See your exact inventory combination brought to life with AI.',
    priceStarting: 5000,
    features: ['Unlimited Combinations Builder', 'High-Res Downloadable AI Concept Renders', 'Cinematic Drone & Steadicam Simulation', 'Exportable Moodboards with Budget Tracking'],
    images: ['/catalog/fs_catalog_15_stage_marina_arch_casino_french_window.jpg', '/catalog/fs_catalog_03_bar_artdeco_versace_lotus.jpg']
  }
];

export const DEMO_PORTFOLIO = [
  {
    id: 'port-01',
    title: 'The Royal Red Bloom Wedding at Atlantis The Royal',
    slug: 'royal-red-bloom-atlantis',
    clientName: 'Priya & Rohan',
    category: 'Wedding',
    location: 'Palm Jumeirah',
    coverImage: '/reference_assets/hero_mandap_red.jpg',
    description: 'A 500-guest regal celebration featuring a 6-metre Red Naomi rose mandap, gold mirror reflection stage, and synchronised cold spark fountains overlooking the waterfront skyline.'
  },
  {
    id: 'port-02',
    title: 'Grecian Haldi Ceremony at Bulgari Yacht Club',
    slug: 'grecian-haldi-bulgari',
    clientName: 'Zoya & Aamir',
    category: 'Haldi',
    location: 'Jumeirah Bay',
    coverImage: '/reference_assets/hero_grecian_haldi.jpg',
    description: 'Mediterranean-inspired open-air courtyard celebration with sculpted Roman pillars, fresh citrus centerpieces, and traditional marigold water cascades.'
  }
];

export const DEMO_PACKAGES = [
  {
    id: 'essential',
    name: 'Essential Elegance',
    slug: 'essential-elegance',
    tag: 'Intimate Celebrations',
    priceAed: 49000,
    savingsText: 'Save AED 12,000',
    coverImage: '/reference_assets/hero_grecian_haldi.jpg',
    blurb: 'A graceful single-function celebration, thoughtfully styled with bespoke florals and architectural uplighting.',
    isPopular: false,
    isActive: true,
    includedItems: [
      'Pastel Blossom Ceremonial Mandap / Arch',
      'Grecian Roman Column Backdrop or Flower Wall',
      'Pastel Aisle Floral Runners (20m continuous)',
      'Full Room Wireless Astera AX5 Uplighting',
      'Gold Chiavari Dining Chairs (up to 150)',
      'Brushed Brass Minimalist Welcome Board',
    ],
    addOnServices: [
      { id: 'addon-dj', name: 'Live DJ & Pro Sound System', priceAed: 8500 },
      { id: 'addon-sfx', name: 'Special Effects (Cold Sparks x4 & Low Fog)', priceAed: 4500 },
      { id: 'addon-photo', name: 'Luxury Photography & Drone Coverage', priceAed: 12000 },
      { id: 'addon-floral', name: 'Signature Fresh Rose Aisle Upgrade', priceAed: 6000 },
    ],
  },
  {
    id: 'signature',
    name: 'Signature Grand Atelier',
    slug: 'signature-grand-atelier',
    tag: 'Most Popular Choice',
    priceAed: 99000,
    savingsText: 'Save AED 24,000',
    coverImage: '/reference_assets/hero_mandap_red.jpg',
    blurb: 'Our signature multi-day wedding experience, fully produced with monumental florals, mirror stages, and cold pyrotechnics.',
    isPopular: true,
    isActive: true,
    includedItems: [
      'Royal Red Dutch Rose Mandap (6m x 4.5m)',
      'Bling Gold Mirror Reflection Stage (12m x 6m)',
      'Red Rose Spherical Table Centrepieces (x25)',
      'Mediterranean Blue Azulejo Bar Counter (4.2m)',
      'Arabic Heritage Persian Carpet Photobooth',
      'Grand Welcome Ornate Baroque Mirror Sign',
      'Astera Intelligent Hall Lighting & Pin-Spotting',
    ],
    addOnServices: [
      { id: 'addon-dj', name: 'Live DJ, Truss & L-Acoustics Sound', priceAed: 11500 },
      { id: 'addon-sfx', name: 'Special Effects (Sparkulars x6, CO2 & Confetti)', priceAed: 6500 },
      { id: 'addon-photo', name: 'Editorial Cinema & Drone Team (2 Days)', priceAed: 18000 },
      { id: 'addon-bar', name: 'Bespoke Mixology & Barista Service', priceAed: 7500 },
    ],
  },
  {
    id: 'luxe',
    name: 'The Royal Four Seasons Luxe',
    slug: 'royal-four-seasons-luxe',
    tag: 'Ultra-Luxury Multi-Day Grandeur',
    priceAed: 185000,
    savingsText: 'Save AED 38,000',
    coverImage: '/catalog/fs_catalog_08_stage_curve_wave_screen_triple_arch.jpg',
    blurb: 'Turnkey palatial celebrations designed for Atlantis The Royal, Bulgari, or Emirates Palace with 4K LED kinetic staging.',
    isPopular: false,
    isActive: true,
    includedItems: [
      'Royal Red Naomi Rose Grand Mandap (6m x 4.5m)',
      'Stepped Organic Curved Wave Screen Stage (7.3m)',
      'Art Deco Gold Geometric Bar Counter (6m)',
      'Royal Floral Mehendi Swing (Jhoola) in Silk',
      'Triple Arched French Window Floral Backdrop (7.0m)',
      'Concert L-Acoustics Sound System & DJ Truss',
      'Dedicated On-Site Production Director',
    ],
    addOnServices: [
      { id: 'addon-dj', name: 'Celebrity DJ & Concert Lighting Rig', priceAed: 18000 },
      { id: 'addon-sfx', name: 'Special Effects (Pyro x8, Low-Fog & Laser Show)', priceAed: 9500 },
      { id: 'addon-photo', name: 'Royal Documentary Photo + Film Crew', priceAed: 26000 },
      { id: 'addon-invite', name: 'Custom Gold-Foil Boxed & Digital Invites', priceAed: 8000 },
    ],
  },
];

