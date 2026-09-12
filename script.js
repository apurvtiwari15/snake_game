/**
 * SURAKSHA SATHAN (सुरक्षा स्थान) - SIH EDITION
 * Featuring 'VAJRA' - Interactive AI Humanoid Disaster Defense Assistant
 */

// ============================================================================
// 1. DATA REPOSITORY: MULTI-HAZARD SCENARIOS & SPATIAL GEOMETRIES
// ============================================================================

const HAZARD_SCENARIOS = {
  flash_flood: {
    id: "flash_flood",
    name: "Severe Flash Flood & Torrential Cloudburst Surge",
    sector: "Garhwal Valley & Alaknanda Basin, Uttarakhand",
    center: [30.3165, 78.0322],
    zoom: 12,
    isolationDays: 4,
    disasterType: "Torrential Cloudburst Inundation & Flash Flood Peak",
    description: "Cloudburst in upper catchment triggered rapid 8-meter surge along river corridor. High silt and debris threat.",
    zones: [
      {
        name: "Red Zone (Lowland Inundation Basin)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [30.3350, 78.0100],
          [30.3420, 78.0380],
          [30.3200, 78.0550],
          [30.2980, 78.0320],
          [30.3050, 78.0050]
        ]
      },
      {
        name: "Orange Zone (Active Tributary Buffer)",
        type: "ORANGE",
        probability: 85,
        color: "#f97316",
        coords: [
          [30.3550, 77.9900],
          [30.3650, 78.0650],
          [30.3100, 78.0850],
          [30.2780, 78.0400],
          [30.2850, 77.9850]
        ]
      },
      {
        name: "Yellow Zone (Hillside Runoff & Saturated Slopes)",
        type: "YELLOW",
        probability: 60,
        color: "#eab308",
        coords: [
          [30.3750, 77.9650],
          [30.3880, 78.0950],
          [30.2950, 78.1150],
          [30.2550, 78.0450],
          [30.2650, 77.9600]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_1",
        name: "Garhwal Higher Ridge Relief Sanctuary",
        coords: [30.3650, 78.0750],
        elevation: "1,850m ASL (Reinforced Concrete)",
        totalCapacity: 1200,
        occupiedCapacity: 350,
        waterStockLiters: 18000,
        foodRationDays: 7,
        medicalBeds: 60,
        powerBackup: "Dual 150kVA Gensets + Solar Array",
        contact: "+91 135 274-8891"
      },
      {
        id: "shelter_2",
        name: "Tehri Elevated Community Fortress",
        coords: [30.2750, 78.1020],
        elevation: "1,920m ASL",
        totalCapacity: 2500,
        occupiedCapacity: 1980,
        waterStockLiters: 32000,
        foodRationDays: 10,
        medicalBeds: 120,
        powerBackup: "Grid Substation + 300kVA Genset",
        contact: "+91 135 274-9920"
      },
      {
        id: "shelter_3",
        name: "Chamoli Highland Sports Complex Haven",
        coords: [30.3800, 77.9800],
        elevation: "2,040m ASL",
        totalCapacity: 3000,
        occupiedCapacity: 650,
        waterStockLiters: 45000,
        foodRationDays: 12,
        medicalBeds: 180,
        powerBackup: "Dedicated Hydro-Turbine Feeder",
        contact: "+91 135 274-3311"
      }
    ],
    habitations: [
      {
        id: "hab_1",
        name: "Alaknanda Riverside Settlement",
        coords: [30.3210, 78.0280],
        population: 850,
        elderlyCount: 140,
        childrenCount: 210,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      },
      {
        id: "hab_2",
        name: "Dharasu Lowland Hamlet",
        coords: [30.3110, 78.0410],
        population: 620,
        elderlyCount: 95,
        childrenCount: 160,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      },
      {
        id: "hab_3",
        name: "Devprayag Valley Colony",
        coords: [30.3390, 78.0220],
        population: 1100,
        elderlyCount: 180,
        childrenCount: 290,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      },
      {
        id: "hab_4",
        name: "Rudra Terraced Slopes",
        coords: [30.3510, 78.0520],
        population: 480,
        elderlyCount: 60,
        childrenCount: 110,
        vulnerability: "HIGH",
        zone: "ORANGE",
        status: "Advisory Standby"
      },
      {
        id: "hab_5",
        name: "Koti High Village",
        coords: [30.3680, 78.0820],
        population: 340,
        elderlyCount: 40,
        childrenCount: 75,
        vulnerability: "SAFE",
        zone: "GREEN",
        status: "Relocated / Secure"
      }
    ]
  },

  cyclone: {
    id: "cyclone",
    name: "Category 5 Coastal Super Cyclone & Storm Surge",
    sector: "Puri Coastal Inundation Belt, Odisha",
    center: [19.8135, 85.8312],
    zoom: 12,
    isolationDays: 3,
    disasterType: "240 km/h Gale Wind & 5-Meter Coastal Surge",
    description: "Severe cyclonic vortex making landfall. 5-meter tidal surge breach predicted across coastal habitation strip.",
    zones: [
      {
        name: "Red Zone (0-4 km Coastal Surge Breach)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [19.8300, 85.8050],
          [19.8450, 85.8500],
          [19.7950, 85.8750],
          [19.7800, 85.8200]
        ]
      },
      {
        name: "Orange Zone (4-10 km Gale Destruction Corridor)",
        type: "ORANGE",
        probability: 88,
        color: "#f97316",
        coords: [
          [19.8600, 85.7800],
          [19.8800, 85.8800],
          [19.7750, 85.9100],
          [19.7550, 85.7950]
        ]
      },
      {
        name: "Yellow Zone (Peripheral Inundation Sector)",
        type: "YELLOW",
        probability: 55,
        color: "#eab308",
        coords: [
          [19.8950, 85.7500],
          [19.9150, 85.9150],
          [19.7500, 85.9450],
          [19.7250, 85.7600]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_c1",
        name: "Puri Multi-Purpose Cyclone Sanctuary #1",
        coords: [19.8750, 85.8650],
        elevation: "24m ASL (Reinforced Concrete)",
        totalCapacity: 3500,
        occupiedCapacity: 1200,
        waterStockLiters: 50000,
        foodRationDays: 8,
        medicalBeds: 150,
        powerBackup: "Triple Heavy Genset System",
        contact: "+91 6752 222-100"
      },
      {
        id: "shelter_c2",
        name: "Gop Inland High School Haven",
        coords: [19.8850, 85.7950],
        elevation: "28m ASL (Elevated Plinth)",
        totalCapacity: 2200,
        occupiedCapacity: 800,
        waterStockLiters: 28000,
        foodRationDays: 6,
        medicalBeds: 90,
        powerBackup: "Solar + Diesel Hybrid",
        contact: "+91 6752 223-455"
      }
    ],
    habitations: [
      {
        id: "hab_c1",
        name: "Puri Beach Fishermen Colony",
        coords: [19.8050, 85.8350],
        population: 1450,
        elderlyCount: 230,
        childrenCount: 380,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  delhi_yamuna: {
    id: "delhi_yamuna",
    name: "Delhi Yamuna Basin Overtopping & Urban Inundation",
    sector: "National Capital Region (ITO, Kashmere Gate & Yamuna Floodplain)",
    center: [28.6650, 77.2350],
    zoom: 12,
    isolationDays: 3,
    disasterType: "208.66m Yamuna Peak Overtopping & Drainage Backflow",
    description: "Hathnikund barrage 3.5 lakh cusecs discharge caused unprecedented Yamuna flooding across Ring Road and low-lying wards.",
    zones: [
      {
        name: "Red Zone (Yamuna Floodplain & Ring Road Inundation)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [28.6900, 77.2250],
          [28.6950, 77.2550],
          [28.6400, 77.2650],
          [28.6350, 77.2350]
        ]
      },
      {
        name: "Orange Zone (Lowland Transit & Secondary Buffer)",
        type: "ORANGE",
        probability: 80,
        color: "#f97316",
        coords: [
          [28.7100, 77.2100],
          [28.7150, 77.2750],
          [28.6200, 77.2850],
          [28.6150, 77.2200]
        ]
      },
      {
        name: "Yellow Zone (Advisory Urban Drainage Sector)",
        type: "YELLOW",
        probability: 55,
        color: "#eab308",
        coords: [
          [28.7300, 77.1900],
          [28.7350, 77.2950],
          [28.6000, 77.3050],
          [28.5950, 77.2000]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_d1",
        name: "Indira Gandhi Indoor Stadium Safe Complex",
        coords: [28.6300, 77.2480],
        elevation: "Reinforced Concrete Podium",
        totalCapacity: 5000,
        occupiedCapacity: 1400,
        waterStockLiters: 80000,
        foodRationDays: 8,
        medicalBeds: 250,
        powerBackup: "Grid Feeder + Dual 500kVA Gensets",
        contact: "+91 11 2337-0000"
      },
      {
        id: "shelter_d2",
        name: "Civil Lines High Ridge Relief Center",
        coords: [28.6800, 77.2180],
        elevation: "Natural Ridge High Ground (+25m)",
        totalCapacity: 3500,
        occupiedCapacity: 950,
        waterStockLiters: 45000,
        foodRationDays: 6,
        medicalBeds: 160,
        powerBackup: "Solar + Dedicated Microgrid",
        contact: "+91 11 2395-8811"
      }
    ],
    habitations: [
      {
        id: "hab_d1",
        name: "Monastery Market / Yamuna Bazar Lowlands",
        coords: [28.6670, 77.2340],
        population: 1800,
        elderlyCount: 260,
        childrenCount: 410,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  landslide: {
    id: "landslide",
    name: "Western Ghats Mountain Landslide & Debris Flow",
    sector: "Wayanad Highland Belt, Kerala",
    center: [11.5580, 76.1280],
    zoom: 12,
    isolationDays: 5,
    disasterType: "Steep Escarpment Failure & Massive Debris Avalanche",
    description: "Continuous 380mm rainfall triggered sudden slope shearing and mud debris path down tea estate valley.",
    zones: [
      {
        name: "Red Zone (Direct Debris Trajectory)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [11.5750, 76.1100],
          [11.5850, 76.1450],
          [11.5450, 76.1550],
          [11.5350, 76.1200]
        ]
      },
      {
        name: "Orange Zone (Active Shear & Creep Slopes)",
        type: "ORANGE",
        probability: 80,
        color: "#f97316",
        coords: [
          [11.5950, 76.0950],
          [11.6050, 76.1650],
          [11.5300, 76.1750],
          [11.5180, 76.1050]
        ]
      },
      {
        name: "Yellow Zone (Peripheral Surface Runoff)",
        type: "YELLOW",
        probability: 52,
        color: "#eab308",
        coords: [
          [11.6150, 76.0750],
          [11.6250, 76.1850],
          [11.5100, 76.1950],
          [11.4980, 76.0850]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_l1",
        name: "Meppadi Valley Central Relief Sanctuary",
        coords: [11.5500, 76.1850],
        elevation: "Bedrock Plateau Stable Ground",
        totalCapacity: 2000,
        occupiedCapacity: 750,
        waterStockLiters: 30000,
        foodRationDays: 9,
        medicalBeds: 100,
        powerBackup: "Microgrid + Generator",
        contact: "+91 4936 280-440"
      }
    ],
    habitations: [
      {
        id: "hab_l1",
        name: "Chooralmala Tea Estate Ward",
        coords: [11.5620, 76.1310],
        population: 920,
        elderlyCount: 160,
        childrenCount: 240,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  urban_flood: {
    id: "urban_flood",
    name: "Metropolitan Drainage Collapse & Tidal Surge",
    sector: "Mumbai Coastal Basin & Mithi River Basin",
    center: [19.0600, 72.8650],
    zoom: 12,
    isolationDays: 2,
    disasterType: "4.8m High Tide + 280mm Cloudburst Inundation",
    description: "Simultaneous high tide lock and cloudburst overtopping storm drains and river banks.",
    zones: [
      {
        name: "Red Zone (Lowland Inundation Belt)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [19.0750, 72.8500],
          [19.0850, 72.8800],
          [19.0450, 72.8900],
          [19.0350, 72.8600]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_u1",
        name: "BKC Elevated Civic & Exhibition Haven",
        coords: [19.0650, 72.8380],
        elevation: "Raised Concrete Podium (+15m)",
        totalCapacity: 5000,
        occupiedCapacity: 2200,
        waterStockLiters: 80000,
        foodRationDays: 6,
        medicalBeds: 250,
        powerBackup: "Dedicated Substation + Solar",
        contact: "+91 22 2659-0000"
      }
    ],
    habitations: [
      {
        id: "hab_u1",
        name: "Mithi Riverfront Lowland Ward",
        coords: [19.0620, 72.8680],
        population: 2100,
        elderlyCount: 310,
        childrenCount: 520,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  gas_leak: {
    id: "gas_leak",
    name: "Industrial Chemical Toxic Plume Dispersion",
    sector: "Industrial Corridor & Downwind Habitations",
    center: [23.2599, 77.4126],
    zoom: 12,
    isolationDays: 2,
    disasterType: "Lethal Toxic Vapor Dispersion (Methyl / Chlorine Plume)",
    description: "Catastrophic tank rupture. High-density toxic cloud dispersing south-southeast with 18 km/h wind vector.",
    zones: [
      {
        name: "Red Zone (Lethal Immediate Danger Area)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [23.2800, 77.4000],
          [23.2750, 77.4350],
          [23.2400, 77.4450],
          [23.2350, 77.4100]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_g1",
        name: "Upwind Neutralization & Civic Haven #1",
        coords: [23.2950, 77.3750],
        elevation: "Upwind Cross-Air Barrier Station",
        totalCapacity: 3000,
        occupiedCapacity: 850,
        waterStockLiters: 40000,
        foodRationDays: 5,
        medicalBeds: 200,
        powerBackup: "Pressurized Clean-Air Filtration + Genset",
        contact: "+91 755 254-0011"
      }
    ],
    habitations: [
      {
        id: "hab_g1",
        name: "Plant Perimeter Colony",
        coords: [23.2620, 77.4180],
        population: 1300,
        elderlyCount: 190,
        childrenCount: 320,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  }
};

// ============================================================================
// 2. INDIA HISTORIC HAZARD CHRONICLES DATABASE
// ============================================================================

const INDIA_HAZARD_HISTORY = {
  delhi: {
    city: "Delhi NCR (Yamuna Basin)",
    vulnerability: "High Floodplain Inundation & Seismic Zone IV",
    center: [28.6650, 77.2350],
    scenarioKey: "delhi_yamuna",
    events: [
      {
        year: "July 2023 (Recent Hazard)",
        title: "All-Time Record Yamuna River Overtopping (208.66m)",
        severity: "CRITICAL",
        desc: "Yamuna breached the 45-year-old record of 207.49m, inundating the Ring Road, Red Fort outer moat, Monastery Market, and ITO barrage. Over 27,000 residents evacuated.",
        impact: "Severe infrastructure stoppage, water supply plant shutdowns at Wazirabad & Chandrawal."
      },
      {
        year: "2020 - 2021",
        title: "Delhi-NCR Repeated Low-Magnitude Seismic Swarms",
        severity: "MAJOR",
        desc: "Over 20 shallow earthquakes (M2.0 to M4.5) recorded along the Mahendragarh-Dehradun subsurface fault line, highlighting structural vulnerability.",
        impact: "Triggered municipal structural safety audits across East & North Delhi high-density wards."
      },
      {
        year: "September 1978 (Historic Catastrophe)",
        title: "Historic Yamuna Mega Deluge",
        severity: "CRITICAL",
        desc: "Catastrophic flood discharging 7 lakh cusecs from Tajewala, inundating 43,000 hectares and displacing 10 lakh citizens across Model Town and Jahangirpuri.",
        impact: "Prompted construction of the modern Yamuna protective embankments."
      }
    ]
  },

  uttarakhand: {
    city: "Uttarakhand (Garhwal & Chamoli Valleys)",
    vulnerability: "Extreme Flash Flood, Cloudburst & Seismic Zone V",
    center: [30.3165, 78.0322],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "February 2021 (Recent Disaster)",
        title: "Chamoli Glacier Rock-Ice Avalanche & Flash Flood",
        severity: "CRITICAL",
        desc: "Nanda Devi glacier collapse generated a high-velocity debris surge down the Rishiganga and Dhauliganga rivers, destroying the Tapovan hydel tunnel.",
        impact: "204 casualties, destruction of two hydroelectric power dams."
      },
      {
        year: "June 2013 (Historic Catastrophe)",
        title: "Kedarnath Himalayan Cloudburst Deluge",
        severity: "CRITICAL",
        desc: "Multi-day torrential rainfall caused the Chorabari glacial lake breach, sending an unstoppable torrent of water, boulders, and silt across the Mandakini valley.",
        impact: "Over 5,700 confirmed deceased, extensive destruction of mountain habitation networks."
      }
    ]
  },

  wayanad: {
    city: "Wayanad (Western Ghats Belt, Kerala)",
    vulnerability: "Extreme Mountain Slope Shearing & Debris Flow",
    center: [11.5580, 76.1280],
    scenarioKey: "landslide",
    events: [
      {
        year: "July 2024 (Recent Catastrophe)",
        title: "Chooralmala-Mundakkai Mega Landslides",
        severity: "CRITICAL",
        desc: "380mm cloudburst within 24 hours triggered simultaneous massive slope shearing, burying entire tea estate townships and hamlets under 20-foot mud deposits.",
        impact: "Over 400 fatalities, entire habitations wiped out, prompting urgent Carrying Capacity relocation."
      },
      {
        year: "August 2018 (Statewide Disaster)",
        title: "Great Kerala Mega Inundation",
        severity: "CRITICAL",
        desc: "All major reservoirs reached 100% carrying capacity simultaneously, necessitating gate openings that inundated 14 districts and displaced over 1.4 million people.",
        impact: "Economic loss exceeding ₹31,000 Crores; catalyzed modern AI flood monitoring."
      }
    ]
  },

  odisha: {
    city: "Odisha Coastal Belt (Puri & Paradip)",
    vulnerability: "Extreme Tropical Cyclone & Coastal Storm Surge",
    center: [19.8135, 85.8312],
    scenarioKey: "cyclone",
    events: [
      {
        year: "May 2019 (Recent Disaster)",
        title: "Extremely Severe Cyclonic Storm Fani (215 km/h)",
        severity: "CRITICAL",
        desc: "Category 5 equivalent cyclone made landfall near Puri with 5-meter tidal surge and ferocious gale winds, snapping telecom towers and uprooting trees.",
        impact: "World-record 1.2 million citizens relocated within 24 hours to multi-purpose cyclone shelters."
      },
      {
        year: "October 1999 (Historic Catastrophe)",
        title: "1999 Odisha Super Cyclone (Category 5)",
        severity: "CRITICAL",
        desc: "260 km/h windstorm and 7-meter storm surge submerged coastal plains up to 20 km inland for over 36 hours.",
        impact: "10,000+ casualties; led to the establishment of the National Disaster Management Authority (NDMA)."
      }
    ]
  },

  mumbai: {
    city: "Mumbai Metropolitan Coast (Maharashtra)",
    vulnerability: "Urban Drainage Collapse & Tidal Surge Inundation",
    center: [19.0600, 72.8650],
    scenarioKey: "urban_flood",
    events: [
      {
        year: "July 2023 (Recent Event)",
        title: "Simultaneous High Tide Lock & 280mm Urban Inundation",
        severity: "MAJOR",
        desc: "High tide gates closed while heavy precipitation overtopped the Mithi river basin, halting suburban local trains and submerging Kurla & Sion lowlands.",
        impact: "Thousands stranded in transit; automated shelter redirection initiated."
      },
      {
        year: "July 2005 (Historic Catastrophe)",
        title: "Great Mumbai 944mm 24-Hour Cloudburst",
        severity: "CRITICAL",
        desc: "Unprecedented 944mm rainfall within 24 hours completely overwhelmed storm water drainage, causing widespread urban flash flooding.",
        impact: "Over 1,000 fatalities, total city lockdown for 48 hours."
      }
    ]
  },

  joshimath: {
    city: "Joshimath (Chamoli District, Uttarakhand)",
    vulnerability: "High-Altitude Geological Land Subsidence",
    center: [30.5564, 79.5658],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "January 2023 (Recent Crisis)",
        title: "Rapid Land Subsidence & Structural Fissuring",
        severity: "CRITICAL",
        desc: "Over 860 residential buildings and hotels developed wide tectonic cracks due to underground aquifer seepage and moraine soil destabilization.",
        impact: "Over 4,000 residents declared Red Zone evacuees and relocated to safe highland shelters."
      }
    ]
  },

  assam: {
    city: "Assam (Brahmaputra Basin)",
    vulnerability: "Recurrent Annual Riverine Deluge & Erosion",
    center: [26.2006, 92.9376],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "July 2024 (Recent Flood)",
        title: "Brahmaputra Basin 28-District Inundation",
        severity: "CRITICAL",
        desc: "Brahmaputra and 9 tributaries flowed above danger levels, submerging Kaziranga National Park and displacing over 2.4 million people.",
        impact: "Extensive crop loss, over 600 relief camps activated."
      }
    ]
  },

  himachal: {
    city: "Himachal Pradesh (Beas & Kullu Valleys)",
    vulnerability: "Mountain Flash Floods & Highway Landslides",
    center: [31.9579, 77.1095],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "July - August 2023 (Recent Disaster)",
        title: "Monsoon Cloudbursts & Beas River Torrent",
        severity: "CRITICAL",
        desc: "Record monsoon precipitation washed away national highway bridges, buildings, and market squares in Manali, Mandi, and Kullu.",
        impact: "Over 400 lives lost, loss exceeding ₹12,000 Crores."
      }
    ]
  }
};

// ============================================================================
// 3. SIH JUDGE CODE ARCHIVES
// ============================================================================

const SIH_CODE_ARCHIVES = {
  pip: `// ALGORITHM 1: POINT-IN-POLYGON (PIP) RAY-CASTING HAZARD RISK MATRIX
function isPointInPolygon(point, polygon) {
  const [lat, lng] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect = ((yi > lng) !== (yj > lng)) &&
      (lat < (xj - xi) * (lng - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}`,

  capacity: `// ALGORITHM 2: DYNAMIC CARRYING CAPACITY & OVERFLOW LOAD-BALANCER
function assessCarryingCapacity(shelters, evacueePopulation, originLat, originLng) {
  const rankedShelters = shelters.map(shelter => {
    const dist = calculateHaversineKm(originLat, originLng, shelter.coords[0], shelter.coords[1]);
    const availableBeds = shelter.totalCapacity - shelter.occupiedCapacity;
    const occupancyRatio = (shelter.occupiedCapacity / shelter.totalCapacity);
    return {
      ...shelter,
      distKm: dist,
      availableBeds,
      canAccommodate: (availableBeds >= evacueePopulation) && (occupancyRatio < 0.90)
    };
  }).sort((a, b) => a.distKm - b.distKm);

  const assigned = rankedShelters.find(s => s.canAccommodate) || rankedShelters[0];
  return { assigned, isRerouted: assigned.id !== rankedShelters[0].id };
}`,

  routing: `// ALGORITHM 3: HAVERSINE DISTANCE & CLEAR-CORRIDOR SAFE ROUTING
function calculateHaversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth Radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}`,

  google: `// ALGORITHM 4: GOOGLE MAPS API & SATELLITE TILE INTEGRATION ENGINE
class GoogleMapsTileEngine {
  constructor(apiKey = null) {
    this.apiKey = apiKey;
    this.tileLayers = {
      satellite: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
      hybrid: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
      terrain: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',
      roadmap: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
    };
  }

  getDeepLinkNavigation(originLat, originLng, destLat, destLng, mode = 'walking') {
    return \`https://www.google.com/maps/dir/?api=1&origin=\${originLat},\${originLng}&destination=\${destLat},\${destLng}&travelmode=\${mode}\`;
  }

  injectGoogleMapsScript(key, callback) {
    if (!key) return;
    const script = document.createElement('script');
    script.src = \`https://maps.googleapis.com/maps/api/js?key=\${encodeURIComponent(key)}&libraries=places,geometry\`;
    script.async = true;
    script.defer = true;
    script.onload = () => { if (callback) callback(); };
    document.head.appendChild(script);
  }
}`,

  broadcast: `// ALGORITHM 5: EBS WEB AUDIO SIREN & SYNTHESIZED SPEECH BROADCAST
function playEmergencySiren(ctx) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  const now = ctx.currentTime;
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
  osc.frequency.exponentialRampToValueAtTime(800, now + 0.7);
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 1.5);
}`
};

// ============================================================================
// 4. CORE APPLICATION STATE
// ============================================================================

class AppState {
  constructor() {
    this.activeScenarioKey = "flash_flood";
    this.currentScenario = HAZARD_SCENARIOS[this.activeScenarioKey];
    this.map = null;
    this.currentBaseLayerKey = "google_satellite";
    this.baseLayers = {};
    this.googleApiKey = localStorage.getItem('suraksha_google_api_key') || "";
    this.layers = {
      zones: null,
      shelters: null,
      habitations: null,
      activeRoute: null,
      customPin: null
    };
    this.layerVisibility = {
      zones: true,
      shelters: true,
      habitations: true,
      route: true
    };
    this.selectedLocation = null;
    this.audioEnabled = true;
    this.voiceEnabled = true;
    this.audioContext = null;
    this.currentRouteData = null;
    this.isHumanoidSpeaking = false;
  }
}

const state = new AppState();

// ============================================================================
// 5. VAJRA AI HUMANOID 60 FPS CANVAS RENDERER
// ============================================================================

class HumanoidCanvasRenderer {
  static initAll() {
    this.canvases = [
      { id: 'mainHumanoidFaceCanvas', scale: 1.0 },
      { id: 'hudHumanoidCanvas', scale: 0.28 },
      { id: 'sidebarHumanoidCanvas', scale: 0.2 },
      { id: 'alertHumanoidCanvas', scale: 0.24 }
    ];

    this.tick = 0;
    this.eyeBlink = 0;

    const renderLoop = () => {
      this.tick += 0.03;
      // Periodic eye blink
      if (Math.sin(this.tick * 0.5) > 0.98) {
        this.eyeBlink = Math.min(1, this.eyeBlink + 0.2);
      } else {
        this.eyeBlink = Math.max(0, this.eyeBlink - 0.15);
      }

      this.canvases.forEach(c => {
        const el = document.getElementById(c.id);
        if (el) {
          this.drawCyberFace(el, c.scale);
        }
      });

      requestAnimationFrame(renderLoop);
    };
    renderLoop();
  }

  static drawCyberFace(canvas, scale = 1.0) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    ctx.clearRect(0, 0, w, h);

    // Save state
    ctx.save();

    // 1. Rotating Hologram Outer Rings
    const ringRadius = (w * 0.44);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, ringRadius, this.tick * 0.4, this.tick * 0.4 + Math.PI * 1.5);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(168, 85, 247, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, ringRadius - 6 * scale, -this.tick * 0.6, -this.tick * 0.6 + Math.PI * 1.2);
    ctx.stroke();

    // 2. Robotic Cranial Helmet / Headplate
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2 * scale;

    ctx.beginPath();
    // Humanoid / Android head contour
    ctx.moveTo(cx - 50 * scale, cy - 60 * scale);
    ctx.lineTo(cx + 50 * scale, cy - 60 * scale); // Top headplate
    ctx.lineTo(cx + 65 * scale, cy - 10 * scale); // Temple
    ctx.lineTo(cx + 45 * scale, cy + 55 * scale); // Jawline right
    ctx.lineTo(cx, cy + 75 * scale);             // Chin point
    ctx.lineTo(cx - 45 * scale, cy + 55 * scale); // Jawline left
    ctx.lineTo(cx - 65 * scale, cy - 10 * scale); // Temple left
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. Cyber Forehead Circuit Node
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(cx, cy - 40 * scale, 4 * scale, 0, Math.PI * 2);
    ctx.fill();

    // 4. Glowing Expressive Cyber Ocular Lenses (Eyes)
    const eyeY = cy - 8 * scale;
    const eyeWidth = 22 * scale;
    const eyeHeight = Math.max(2, (10 * scale) * (1 - this.eyeBlink));

    // Left Eye
    ctx.fillStyle = state.isHumanoidSpeaking ? '#ef4444' : '#38bdf8';
    ctx.shadowColor = state.isHumanoidSpeaking ? '#ef4444' : '#06b6d4';
    ctx.shadowBlur = 12 * scale;

    ctx.beginPath();
    ctx.ellipse(cx - 25 * scale, eyeY, eyeWidth / 2, eyeHeight / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Right Eye
    ctx.beginPath();
    ctx.ellipse(cx + 25 * scale, eyeY, eyeWidth / 2, eyeHeight / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0; // Reset shadow

    // 5. Mouth / Audio Waveform Visualizer
    const mouthY = cy + 42 * scale;
    const numBars = 7;
    const barWidth = 3 * scale;
    const barSpacing = 4 * scale;
    const startX = cx - ((numBars * (barWidth + barSpacing)) / 2);

    for (let i = 0; i < numBars; i++) {
      const barX = startX + i * (barWidth + barSpacing);
      let barH = 3 * scale;

      if (state.isHumanoidSpeaking) {
        barH = (Math.sin(this.tick * 6 + i) * 8 + 10) * scale;
      } else {
        barH = (Math.sin(this.tick * 2 + i) * 2 + 3) * scale;
      }

      ctx.fillStyle = state.isHumanoidSpeaking ? '#ef4444' : '#c084fc';
      ctx.fillRect(barX, mouthY - barH / 2, barWidth, barH);
    }

    ctx.restore();
  }
}

// ============================================================================
// 6. VAJRA AI HUMANOID CONVERSATIONAL & VOICE CONTROLLER
// ============================================================================

class HumanoidAIController {
  static init() {
    this.setupChatUI();
    this.setupSpeechRecognition();
  }

  static setupChatUI() {
    const input = document.getElementById('humanoidInputText');
    const btnSend = document.getElementById('btnSendHumanoidMsg');

    if (btnSend && input) {
      const handleSend = () => {
        const text = input.value.trim();
        if (text) {
          this.processUserQuery(text);
          input.value = '';
        }
      };

      btnSend.onclick = handleSend;
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
      });
    }
  }

  static setupSpeechRecognition() {
    const btnMic = document.getElementById('btnVoiceListen');
    const micIcon = document.getElementById('micIcon');
    if (!btnMic) return;

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      const recognition = new SpeechRec();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => {
        micIcon.className = "fa-solid fa-microphone-lines text-red fa-fade";
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        this.processUserQuery(transcript);
      };

      recognition.onend = () => {
        micIcon.className = "fa-solid fa-microphone";
      };

      btnMic.onclick = () => {
        try {
          recognition.start();
        } catch (e) {
          console.warn("Speech recognition already running");
        }
      };
    } else {
      btnMic.onclick = () => {
        alert("Microphone recognition is not supported in this browser. Please type your query in the chat input!");
      };
    }
  }

  static processUserQuery(query) {
    this.addChatMessage(query, 'user');
    const lower = query.toLowerCase();
    const sc = state.currentScenario;

    let response = "";
    let actionTrigger = null;

    if (lower.includes("shelter") || lower.includes("haven") || lower.includes("nearest")) {
      const origin = state.selectedLocation || { lat: sc.center[0], lng: sc.center[1], label: "Target" };
      const havenResult = HazardEngine.findBestSafeHaven(origin.lat, origin.lng);
      const h = havenResult.primaryShelter;
      response = `Your closest designated safe sanctuary is **${h.name}** at a distance of **${h.distKm} km** (${Math.round((h.distKm / 4.2) * 60)} min walk). Available beds: **${(h.totalCapacity - h.occupiedCapacity).toLocaleString()}**. I have plotted the green evacuation corridor on your tactical map!`;
      actionTrigger = () => {
        TacticalMapController.drawEvacuationRoute(origin.lat, origin.lng, origin.label, h);
        UIController.expandRouteDrawer();
      };
    } else if (lower.includes("red zone") || lower.includes("danger") || lower.includes("risk")) {
      response = `Suraksha Sathan active scan indicates you are evaluating **${sc.name}** in the **${sc.sector}**. Red Zones carry a **100% disaster strike probability** requiring immediate relocation for **${sc.isolationDays} days**!`;
      actionTrigger = () => {
        UIController.openRedAlertModal();
      };
    } else if (lower.includes("capacity") || lower.includes("overflow") || lower.includes("load")) {
      response = `Our **Carrying Capacity Assessment Engine** continuously monitors all safe havens. If a sanctuary reaches **&ge; 90% capacity**, my algorithm automatically reroutes incoming convoys to the nearest secondary green haven to avoid stampedes and food shortages.`;
      actionTrigger = () => {
        document.getElementById('tabCapacityBtn').click();
      };
    } else if (lower.includes("delhi") || lower.includes("yamuna")) {
      response = `Loading **Delhi Yamuna Basin Flood Archives**: In July 2023, the Yamuna breached 208.66m (an all-time high), flooding Ring Road, Monastery Market, and Red Fort moats. 27,000+ residents were relocated.`;
      actionTrigger = () => {
        UIController.showCityHistoryModal('delhi');
      };
    } else if (lower.includes("wayanad") || lower.includes("landslide")) {
      response = `Loading **Wayanad Mountain Landslide History**: In July 2024, a 380mm cloudburst triggered massive debris avalanches in Chooralmala and Mundakkai, resulting in over 400 casualties.`;
      actionTrigger = () => {
        UIController.showCityHistoryModal('wayanad');
      };
    } else if (lower.includes("pass") || lower.includes("qr") || lower.includes("offline")) {
      response = `Generating your **Official Offline Evacuation & Relocation Pass** with encrypted QR identification. Present this at the sanctuary checkpoint for priority medical and bed triage.`;
      actionTrigger = () => {
        UIController.openEvacPassModal();
      };
    } else {
      response = `I have analyzed your query. Active scenario: **${sc.name}**. I am monitoring all **Red, Orange, Yellow, and Green Zones** across the sector. You can ask me to navigate to the nearest shelter, inspect city hazard chronicles, or trigger mass alerts.`;
    }

    setTimeout(() => {
      this.addChatMessage(response, 'ai');
      this.speakHumanoid(response);
      if (actionTrigger) actionTrigger();
    }, 400);
  }

  static addChatMessage(text, sender = 'ai') {
    const container = document.getElementById('humanoidChatMessages');
    if (!container) return;

    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender === 'ai' ? 'ai-bubble' : 'user-bubble'}`;

    if (sender === 'ai') {
      bubble.innerHTML = `
        <div class="bubble-sender"><i class="fa-solid fa-robot"></i> VAJRA AI</div>
        <div class="bubble-msg">${text}</div>
      `;
    } else {
      bubble.innerHTML = `
        <div class="bubble-sender" style="color: #38bdf8;"><i class="fa-solid fa-user"></i> You</div>
        <div class="bubble-msg">${text}</div>
      `;
    }

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
  }

  static speakHumanoid(text) {
    if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Strip markdown formatting for speech
    const cleanSpeech = text.replace(/[*_#`]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanSpeech);
    utterance.rate = 1.05;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const alertVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha')));
    if (alertVoice) utterance.voice = alertVoice;

    const eq = document.getElementById('voiceEqualizer');

    utterance.onstart = () => {
      state.isHumanoidSpeaking = true;
      if (eq) eq.classList.add('speaking');
    };

    utterance.onend = () => {
      state.isHumanoidSpeaking = false;
      if (eq) eq.classList.remove('speaking');
    };

    utterance.onerror = () => {
      state.isHumanoidSpeaking = false;
      if (eq) eq.classList.remove('speaking');
    };

    window.speechSynthesis.speak(utterance);
  }
}

// ============================================================================
// 7. SOUND SYNTHESIZER & SPEECH BROADCAST ENGINE
// ============================================================================

class SoundEngine {
  static getContext() {
    if (!state.audioContext) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        state.audioContext = new AudioCtx();
      }
    }
    if (state.audioContext && state.audioContext.state === 'suspended') {
      state.audioContext.resume();
    }
    return state.audioContext;
  }

  static playEmergencySiren() {
    if (!state.audioEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sawtooth';
      osc2.type = 'sine';

      const now = ctx.currentTime;
      osc1.frequency.setValueAtTime(800, now);
      osc1.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
      osc1.frequency.exponentialRampToValueAtTime(800, now + 0.7);
      osc1.frequency.exponentialRampToValueAtTime(1200, now + 1.05);
      osc1.frequency.exponentialRampToValueAtTime(800, now + 1.4);

      osc2.frequency.setValueAtTime(400, now);
      osc2.frequency.exponentialRampToValueAtTime(600, now + 0.35);
      osc2.frequency.exponentialRampToValueAtTime(400, now + 0.7);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.1);
      gain.gain.setValueAtTime(0.35, now + 1.2);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 1.5);
      osc2.stop(now + 1.5);
    } catch (e) {
      console.warn("Audio Context playback error:", e);
    }
  }

  static playSuccessTone() {
    if (!state.audioEnabled) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    } catch (e) {
      console.warn(e);
    }
  }

  static speakEmergencyAlert(disasterType, isolationDays, havenName) {
    const msg = `Attention! Suraksha Sathan Emergency Red Alert. Threat: ${disasterType}. You are located in a critical 100 percent danger zone. Mandatory isolation and relocation required for ${isolationDays} days. Please proceed immediately to your designated safest green sanctuary: ${havenName}. Repeat: Evacuate immediately.`;
    HumanoidAIController.speakHumanoid(msg);
  }
}

// ============================================================================
// 8. MATHEMATICAL & GEOSPATIAL HAZARD RISK ENGINE
// ============================================================================

class HazardEngine {
  static isPointInPolygon(point, polygon) {
    const [x, y] = point;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];
      const intersect = ((yi > y) !== (yj > y)) &&
        (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  static calculateDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  static evaluateCoordinate(lat, lng, scenario) {
    const point = [lat, lng];

    const redZone = scenario.zones.find(z => z.type === "RED");
    if (redZone && this.isPointInPolygon(point, redZone.coords)) {
      return {
        zone: "RED",
        probability: 100,
        badgeClass: "badge-red",
        title: "RED ZONE (100% Critical Danger)",
        description: "Catastrophic disaster threat imminent. Immediate mandatory evacuation required.",
        severity: "CRITICAL_100"
      };
    }

    const orangeZone = scenario.zones.find(z => z.type === "ORANGE");
    if (orangeZone && this.isPointInPolygon(point, orangeZone.coords)) {
      return {
        zone: "ORANGE",
        probability: 85,
        badgeClass: "badge-orange",
        title: "ORANGE ZONE (75-99% High Risk)",
        description: "Severe hazard threat. Standby for immediate evacuation; prioritize vulnerable populations.",
        severity: "HIGH_85"
      };
    }

    const yellowZone = scenario.zones.find(z => z.type === "YELLOW");
    if (yellowZone && this.isPointInPolygon(point, yellowZone.coords)) {
      return {
        zone: "YELLOW",
        probability: 60,
        badgeClass: "badge-yellow",
        title: "YELLOW ZONE (50-74% Advisory Alert)",
        description: "Moderate hazard risk. Monitor updates, secure essential resources, remain vigilant.",
        severity: "ADVISORY_60"
      };
    }

    return {
      zone: "GREEN",
      probability: 10,
      badgeClass: "badge-green",
      title: "GREEN ZONE (<20% Safe Sanctuary)",
      description: "Designated Safe Haven. Zero/minimal hazard risk. Suitable for long-term sanctuary & isolation.",
      severity: "SAFE_10"
    };
  }

  static findBestSafeHaven(originLat, originLng, populationToEvacuate = 1) {
    const shelters = state.currentScenario.shelters;
    
    const candidateShelters = shelters.map(s => {
      const distKm = this.calculateDistanceKm(originLat, originLng, s.coords[0], s.coords[1]);
      const availableBeds = s.totalCapacity - s.occupiedCapacity;
      const loadPercent = (s.occupiedCapacity / s.totalCapacity) * 100;
      return {
        ...s,
        distKm: parseFloat(distKm.toFixed(2)),
        availableBeds,
        loadPercent: parseFloat(loadPercent.toFixed(1)),
        canAccommodate: (availableBeds >= populationToEvacuate) && (loadPercent < 95)
      };
    }).sort((a, b) => a.distKm - b.distKm);

    const selected = candidateShelters.find(s => s.canAccommodate) || candidateShelters[0];
    const isOverflowRedirected = selected.id !== candidateShelters[0].id;

    return {
      primaryShelter: selected,
      allCandidates: candidateShelters,
      isOverflowRedirected,
      originalClosest: candidateShelters[0]
    };
  }
}

// ============================================================================
// 9. RADAR CANVAS SWEEP BACKGROUND ANIMATION
// ============================================================================

class RadarBackground {
  static init() {
    const canvas = document.getElementById('radarSweepCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let angle = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = Math.max(canvas.width, canvas.height) * 0.75;

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let r = 80; r < radius; r += 120) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      const grad = ctx.createLinearGradient(0, 0, radius, 0);
      grad.addColorStop(0, 'rgba(6, 182, 212, 0.15)');
      grad.addColorStop(1, 'rgba(6, 182, 212, 0)');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, 0, Math.PI / 4);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.restore();

      angle += 0.008;
      requestAnimationFrame(animate);
    };
    animate();
  }
}

// ============================================================================
// 9.5 GOOGLE MAPS API & SATELLITE TILE CONTROLLER
// ============================================================================

class GoogleMapsController {
  static init() {
    // 1. Define Leaflet tile layers for Google Maps & CartoDB Dark
    state.baseLayers = {
      google_satellite: L.tileLayer('https://mt{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 21,
        attribution: '&copy; <a href="https://maps.google.com" target="_blank">Google Maps Satellite</a> | Suraksha Sathan'
      }),
      google_hybrid: L.tileLayer('https://mt{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 21,
        attribution: '&copy; <a href="https://maps.google.com" target="_blank">Google Maps Hybrid</a> | Suraksha Sathan'
      }),
      google_terrain: L.tileLayer('https://mt{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 21,
        attribution: '&copy; <a href="https://maps.google.com" target="_blank">Google Maps Terrain</a> | Suraksha Sathan'
      }),
      carto_dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 19,
        attribution: '&copy; <a href="https://carto.com/" target="_blank">CARTO Dark</a> | Suraksha Sathan SIH Engine'
      })
    };

    // 2. Add initial active base layer (Default: Google Satellite)
    state.currentBaseLayerKey = state.currentBaseLayerKey || 'google_satellite';
    state.baseLayers[state.currentBaseLayerKey].addTo(state.map);

    // 3. Check for saved Google API Key
    this.loadSavedApiKey();

    // 4. Setup Layer switcher button clicks
    this.bindLayerSwitcher();

    // 5. Setup Modal handlers
    this.bindModalHandlers();
  }

  static switchBaseLayer(layerKey) {
    if (!state.baseLayers[layerKey]) return;

    if (state.baseLayers[state.currentBaseLayerKey]) {
      state.map.removeLayer(state.baseLayers[state.currentBaseLayerKey]);
    }

    state.currentBaseLayerKey = layerKey;
    state.baseLayers[layerKey].addTo(state.map);

    // Ensure overlays remain above the base tile layer
    if (state.layers.zones) state.layers.zones.bringToFront();
    if (state.layers.shelters) state.layers.shelters.bringToFront();
    if (state.layers.habitations) state.layers.habitations.bringToFront();
    if (state.layers.activeRoute) state.layers.activeRoute.bringToFront();

    // Update UI chip active state
    document.querySelectorAll('#googleLayerBtnGroup .btn-toggle-chip').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-map-layer') === layerKey);
    });

    // Update active layer label in sidebar
    const names = {
      google_satellite: "Google Satellite",
      google_hybrid: "Google Hybrid",
      google_terrain: "Google Terrain",
      carto_dark: "Tactical Dark"
    };
    const labelElem = document.getElementById('activeMapLayerName');
    if (labelElem) {
      labelElem.textContent = names[layerKey] || layerKey;
    }

    SoundEngine.playSuccessTone();
  }

  static bindLayerSwitcher() {
    const chips = document.querySelectorAll('#googleLayerBtnGroup .btn-toggle-chip');
    chips.forEach(chip => {
      chip.onclick = () => {
        const layerKey = chip.getAttribute('data-map-layer');
        if (layerKey) {
          this.switchBaseLayer(layerKey);
        }
      };
    });
  }

  static loadSavedApiKey() {
    const savedKey = localStorage.getItem('suraksha_google_api_key');
    const input = document.getElementById('inputGoogleApiKey');
    const badge = document.getElementById('googleApiKeyBadge');

    if (savedKey) {
      state.googleApiKey = savedKey;
      if (input) input.value = savedKey;
      if (badge) {
        badge.className = "badge badge-green";
        badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> API Key Active';
      }
      this.injectGoogleMapsSdk(savedKey);
    } else {
      if (badge) {
        badge.className = "badge badge-green";
        badge.innerHTML = '<i class="fa-solid fa-satellite"></i> Satellite Online';
      }
    }
  }

  static injectGoogleMapsSdk(key) {
    if (!key || document.getElementById('googleMapsSdkScript')) return;
    const script = document.createElement('script');
    script.id = 'googleMapsSdkScript';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places,geometry`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      console.log("Google Maps JS API loaded successfully with custom API key.");
    };
    document.head.appendChild(script);
  }

  static bindModalHandlers() {
    const btnOpenTop = document.getElementById('btnGoogleApiKeyTop');
    const btnClose = document.getElementById('btnCloseGoogleApiModal');
    const btnSave = document.getElementById('btnSaveGoogleApiKey');
    const btnReset = document.getElementById('btnResetDefaultKey');
    const btnToggleVis = document.getElementById('btnToggleApiKeyVisibility');
    const keyInput = document.getElementById('inputGoogleApiKey');
    const keyVisIcon = document.getElementById('keyVisIcon');

    if (btnOpenTop) {
      btnOpenTop.onclick = () => this.openModal();
    }

    if (btnClose) {
      btnClose.onclick = () => this.closeModal();
    }

    if (btnToggleVis && keyInput && keyVisIcon) {
      btnToggleVis.onclick = () => {
        if (keyInput.type === 'password') {
          keyInput.type = 'text';
          keyVisIcon.className = 'fa-solid fa-eye-slash';
        } else {
          keyInput.type = 'password';
          keyVisIcon.className = 'fa-solid fa-eye';
        }
      };
    }

    if (btnSave && keyInput) {
      btnSave.onclick = () => {
        const key = keyInput.value.trim();
        if (key) {
          localStorage.setItem('suraksha_google_api_key', key);
          state.googleApiKey = key;
          const badge = document.getElementById('googleApiKeyBadge');
          if (badge) {
            badge.className = "badge badge-green";
            badge.innerHTML = '<i class="fa-solid fa-circle-check"></i> API Key Active';
          }
          this.injectGoogleMapsSdk(key);
          SoundEngine.playSuccessTone();
          alert("✅ Google Maps API Key saved & applied successfully! Google Satellite and Cloud Map services are active.");
          this.closeModal();
        } else {
          alert("Please enter a valid Google Maps API Key or click 'Reset to Default Satellite'.");
        }
      };
    }

    if (btnReset) {
      btnReset.onclick = () => {
        localStorage.removeItem('suraksha_google_api_key');
        state.googleApiKey = "";
        if (keyInput) keyInput.value = "";
        const badge = document.getElementById('googleApiKeyBadge');
        if (badge) {
          badge.className = "badge badge-green";
          badge.innerHTML = '<i class="fa-solid fa-satellite"></i> Satellite Online';
        }
        SoundEngine.playSuccessTone();
        alert("Reset to default high-resolution Google Satellite imagery.");
        this.closeModal();
      };
    }
  }

  static openModal() {
    const modal = document.getElementById('googleApiKeyModal');
    if (modal) modal.classList.add('active');
  }

  static closeModal() {
    const modal = document.getElementById('googleApiKeyModal');
    if (modal) modal.classList.remove('active');
  }

  static getGoogleMapsDirectionsUrl(originLat, originLng, destLat, destLng, mode = 'walking') {
    return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}&travelmode=${mode}`;
  }

  static openGoogleMapsNavigation(originLat, originLng, destLat, destLng) {
    const url = this.getGoogleMapsDirectionsUrl(originLat, originLng, destLat, destLng, 'walking');
    window.open(url, '_blank');
  }
}

// ============================================================================
// 10. TACTICAL LEAFLET MAP CONTROLLER
// ============================================================================

class TacticalMapController {
  static init() {
    const initialScenario = state.currentScenario;
    state.map = L.map('tacticalMap', {
      center: initialScenario.center,
      zoom: initialScenario.zoom,
      zoomControl: false
    });

    L.control.zoom({ position: 'topleft' }).addTo(state.map);

    // Initialize Google Maps Controller & Base Tile Layers
    GoogleMapsController.init();

    state.layers.zones = L.layerGroup().addTo(state.map);
    state.layers.shelters = L.layerGroup().addTo(state.map);
    state.layers.habitations = L.layerGroup().addTo(state.map);
    state.layers.activeRoute = L.layerGroup().addTo(state.map);

    state.map.on('click', (e) => {
      this.handleMapPinDrop(e.latlng.lat, e.latlng.lng, "Inspected Map Coordinate");
    });

    this.renderScenarioLayers();
  }

  static renderScenarioLayers() {
    const sc = state.currentScenario;
    state.map.flyTo(sc.center, sc.zoom, { duration: 1.2 });

    state.layers.zones.clearLayers();
    state.layers.shelters.clearLayers();
    state.layers.habitations.clearLayers();
    state.layers.activeRoute.clearLayers();
    if (state.layers.customPin) {
      state.map.removeLayer(state.layers.customPin);
      state.layers.customPin = null;
    }

    const orderedZones = [...sc.zones].reverse();
    orderedZones.forEach(zone => {
      const fillOpacity = zone.type === 'RED' ? 0.38 : (zone.type === 'ORANGE' ? 0.26 : 0.18);
      const weight = zone.type === 'RED' ? 3.5 : 2;
      const dashArray = zone.type === 'RED' ? null : '6, 6';

      const poly = L.polygon(zone.coords, {
        color: zone.color,
        fillColor: zone.color,
        fillOpacity: fillOpacity,
        weight: weight,
        dashArray: dashArray
      }).addTo(state.layers.zones);

      poly.bindPopup(`
        <div style="padding: 6px; font-family: var(--font-body);">
          <strong style="color: ${zone.color}; font-size: 13px;">${zone.name}</strong>
          <p style="font-size: 11px; margin: 4px 0 6px 0; color: #cbd5e1;">Hazard Probability: <strong>${zone.probability}%</strong></p>
          <span style="font-size: 10px; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px;">Suraksha Sathan Zone Layer</span>
        </div>
      `);
    });

    sc.shelters.forEach(shelter => {
      const availableBeds = shelter.totalCapacity - shelter.occupiedCapacity;
      const loadPercent = Math.round((shelter.occupiedCapacity / shelter.totalCapacity) * 100);

      const shelterIcon = L.divIcon({
        className: 'custom-leaflet-icon',
        html: `
          <div class="custom-map-pin pin-safe" style="width: 36px; height: 36px;">
            <i class="fa-solid fa-shield-heart"></i>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      const marker = L.marker(shelter.coords, { icon: shelterIcon }).addTo(state.layers.shelters);
      marker.bindPopup(`
        <div style="padding: 8px; width: 220px; font-family: var(--font-body);">
          <div style="font-size: 11px; font-weight: 700; color: #34d399; text-transform: uppercase;">
            <i class="fa-solid fa-shield-check"></i> Designated Safe Sanctuary
          </div>
          <strong style="font-size: 14px; color: #fff; display: block; margin: 2px 0 4px 0;">${shelter.name}</strong>
          <div style="font-size: 11px; color: #94a3b8; margin-bottom: 6px;">Elevation: ${shelter.elevation}</div>
          <div style="background: rgba(0,0,0,0.3); padding: 6px; border-radius: 6px; font-size: 11px; margin-bottom: 8px;">
            <div>Capacity Load: <strong>${loadPercent}%</strong></div>
            <div style="color: #6ee7b7;">Available Beds: <strong>${availableBeds.toLocaleString()}</strong></div>
          </div>
          <button onclick="window.app.triggerRouteToShelter('${shelter.id}')" style="width: 100%; padding: 6px; background: #059669; color: #fff; border: none; border-radius: 4px; font-weight: 600; cursor: pointer; font-size: 11px;">
            <i class="fa-solid fa-route"></i> Route From Target Pin
          </button>
        </div>
      `);
    });

    sc.habitations.forEach(hab => {
      const isRed = hab.zone === "RED";
      const pinClass = isRed ? "pin-danger" : (hab.zone === "ORANGE" ? "pin-orange" : "pin-village");
      const iconFa = isRed ? "fa-house-fire" : "fa-house-chimney-crack";

      const habIcon = L.divIcon({
        className: 'custom-leaflet-icon',
        html: `
          <div class="custom-map-pin ${pinClass}" style="width: 32px; height: 32px;">
            <i class="fa-solid ${iconFa}"></i>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker(hab.coords, { icon: habIcon }).addTo(state.layers.habitations);
      marker.bindPopup(`
        <div style="padding: 8px; width: 230px; font-family: var(--font-body);">
          <div style="font-size: 10px; font-weight: 800; color: ${isRed ? '#f87171' : '#fb923c'}; text-transform: uppercase;">
            <i class="fa-solid fa-triangle-exclamation"></i> ${hab.zone} ZONE HABITATION
          </div>
          <strong style="font-size: 14px; color: #fff; display: block; margin: 2px 0 4px 0;">${hab.name}</strong>
          <div style="font-size: 11px; color: #cbd5e1; margin-bottom: 6px;">
            Population: <strong>${hab.population.toLocaleString()}</strong> (${hab.elderlyCount} elderly, ${hab.childrenCount} kids)
          </div>
          <button onclick="window.app.inspectHabitation('${hab.id}')" style="width: 100%; padding: 6px; background: ${isRed ? '#dc2626' : '#2563eb'}; color: #fff; border: none; border-radius: 4px; font-weight: 600; cursor: pointer; font-size: 11px;">
            <i class="fa-solid fa-triangle-exclamation"></i> Assess &amp; Evacuate
          </button>
        </div>
      `);
    });

    const firstRedHab = sc.habitations.find(h => h.zone === "RED") || sc.habitations[0];
    if (firstRedHab) {
      this.handleMapPinDrop(firstRedHab.coords[0], firstRedHab.coords[1], firstRedHab.name, firstRedHab);
    }
  }

  static handleMapPinDrop(lat, lng, label = "Inspected Coordinate", habitationData = null) {
    const sc = state.currentScenario;
    const assessment = HazardEngine.evaluateCoordinate(lat, lng, sc);
    const havenResult = HazardEngine.findBestSafeHaven(lat, lng, habitationData ? habitationData.population : 1);
    const nearestHaven = havenResult.primaryShelter;

    state.selectedLocation = {
      lat,
      lng,
      label,
      assessment,
      havenResult,
      habitationData
    };

    if (state.layers.customPin) {
      state.map.removeLayer(state.layers.customPin);
    }

    const pinHtml = `
      <div class="custom-map-pin ${assessment.zone === 'RED' ? 'pin-danger' : 'pin-safe'}" style="width: 38px; height: 38px; border: 3px solid #fff;">
        <i class="fa-solid fa-location-crosshairs"></i>
      </div>
    `;

    state.layers.customPin = L.marker([lat, lng], {
      icon: L.divIcon({
        className: 'custom-leaflet-icon',
        html: pinHtml,
        iconSize: [38, 38],
        iconAnchor: [19, 19]
      })
    }).addTo(state.map);

    this.updateHUDCard(label, lat, lng, assessment, nearestHaven);
    this.drawEvacuationRoute(lat, lng, label, nearestHaven, havenResult.isOverflowRedirected);
  }

  static updateHUDCard(name, lat, lng, assessment, nearestHaven) {
    const hudLocName = document.getElementById('hudLocName');
    const hudLocCoords = document.getElementById('hudLocCoords');
    const hudLocProb = document.getElementById('hudLocProb');
    const hudNearestSafeHaven = document.getElementById('hudNearestSafeHaven');
    const hudZoneBadge = document.getElementById('hudZoneBadge');
    const btnTriggerAlert = document.getElementById('btnTriggerAlertFromHud');
    const btnNavigate = document.getElementById('btnNavigateFromHud');
    const btnViewHistory = document.getElementById('btnViewHistoryFromHud');

    hudLocName.textContent = name;
    hudLocCoords.textContent = `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
    hudLocProb.textContent = `${assessment.probability}% (${assessment.zone} Zone)`;
    hudNearestSafeHaven.textContent = `${nearestHaven.name} (${nearestHaven.distKm} km)`;

    hudZoneBadge.className = `hud-badge ${assessment.badgeClass}`;
    hudZoneBadge.textContent = `${assessment.zone} ZONE (${assessment.probability}%)`;

    btnNavigate.style.display = 'inline-flex';
    btnViewHistory.style.display = 'inline-flex';

    btnViewHistory.onclick = () => {
      document.getElementById('tabHistoryBtn').click();
    };

    if (assessment.zone === "RED") {
      btnTriggerAlert.style.display = 'inline-flex';
      btnTriggerAlert.onclick = () => {
        UIController.openRedAlertModal();
      };
    } else {
      btnTriggerAlert.style.display = 'none';
    }

    btnNavigate.onclick = () => {
      this.drawEvacuationRoute(lat, lng, name, nearestHaven);
      UIController.expandRouteDrawer();
    };
  }

  static drawEvacuationRoute(originLat, originLng, originName, haven, isOverflow = false) {
    state.layers.activeRoute.clearLayers();

    const destLat = haven.coords[0];
    const destLng = haven.coords[1];

    const midLat = (originLat + destLat) / 2 + 0.006;
    const midLng = (originLng + destLng) / 2 - 0.005;

    const routeWaypoints = [
      [originLat, originLng],
      [midLat, midLng],
      [destLat, destLng]
    ];

    const routeLine = L.polyline(routeWaypoints, {
      color: isOverflow ? '#f59e0b' : '#10b981',
      weight: 5,
      opacity: 0.9,
      dashArray: '8, 8',
      lineCap: 'round'
    }).addTo(state.layers.activeRoute);

    state.map.fitBounds(routeLine.getBounds(), { padding: [80, 80] });

    const distanceKm = HazardEngine.calculateDistanceKm(originLat, originLng, destLat, destLng);
    const walkMinutes = Math.round((distanceKm / 4.2) * 60);
    const driveMinutes = Math.max(4, Math.round((distanceKm / 28) * 60));

    state.currentRouteData = {
      originName,
      havenName: haven.name,
      distanceKm: distanceKm.toFixed(2),
      walkMinutes,
      driveMinutes,
      haven,
      isOverflow
    };

    this.updateRouteDrawerUI(state.currentRouteData);
  }

  static updateRouteDrawerUI(route) {
    const routeOriginName = document.getElementById('routeOriginName');
    const routeDestName = document.getElementById('routeDestName');
    const routeDistanceVal = document.getElementById('routeDistanceVal');
    const routeWalkEta = document.getElementById('routeWalkEta');
    const routeDriveEta = document.getElementById('routeDriveEta');
    const routeStepsList = document.getElementById('routeStepsList');
    const drawerShelterSummary = document.getElementById('drawerShelterSummary');

    routeOriginName.textContent = route.originName;
    routeDestName.textContent = route.havenName;
    routeDistanceVal.textContent = `${route.distanceKm} km`;
    routeWalkEta.textContent = `${route.walkMinutes} min`;
    routeDriveEta.textContent = `${route.driveMinutes} min`;

    routeStepsList.innerHTML = `
      <div class="route-step-item">
        <span class="step-num"><i class="fa-solid fa-circle-dot"></i> STEP 1:</span>
        <span class="step-text">Depart immediately from <strong>${route.originName}</strong>. Avoid low-elevation inundation runoff channels.</span>
      </div>
      <div class="route-step-item">
        <span class="step-num"><i class="fa-solid fa-arrow-turn-up"></i> STEP 2:</span>
        <span class="step-text">Ascend along designated fortified Ridge Highway (Corridor Alpha-3). Keep emergency kits and whistles ready.</span>
      </div>
      <div class="route-step-item">
        <span class="step-num"><i class="fa-solid fa-shield-check"></i> STEP 3:</span>
        <span class="step-text">Arrive at <strong>${route.havenName}</strong> check-in gate. Present offline QR pass for instant bed allocation.</span>
      </div>
    `;

    const availableBeds = route.haven.totalCapacity - route.haven.occupiedCapacity;
    drawerShelterSummary.innerHTML = `
      <div class="arrival-title">
        <i class="fa-solid fa-hospital-user"></i> Destination: ${route.haven.name}
      </div>
      <div style="font-size: 11px; color: #cbd5e1; display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
        <div>Available Beds: <strong class="text-green">${availableBeds.toLocaleString()}</strong></div>
        <div>Drinking Water: <strong>${route.haven.waterStockLiters.toLocaleString()} L</strong></div>
        <div>Food Supplies: <strong>${route.haven.foodRationDays} Days</strong></div>
        <div>Medical Station: <strong>Active (${route.haven.medicalBeds} beds)</strong></div>
      </div>
      ${route.isOverflow ? `
        <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid rgba(245, 158, 11, 0.4); padding: 6px 10px; border-radius: 6px; font-size: 11px; color: #fbbf24; margin-top: 4px;">
          <i class="fa-solid fa-arrows-split-up-and-left"></i> Dynamic Load-Balancing Active: Primary shelter near capacity; route adjusted to optimal high-capacity sanctuary.
        </div>
      ` : ''}
    `;
  }
}

// ============================================================================
// 11. UI & NOTIFICATION CONTROLLER
// ============================================================================

class UIController {
  static init() {
    this.setupClock();
    this.setupScenarioSelector();
    this.setupHabitationSelector();
    this.setupEventListeners();
    this.renderCarryingCapacityDashboard();
    this.renderRelocationDashboard();
    this.renderIndiaHistoryCards();
    this.setupCodeInspector();

    setTimeout(() => {
      this.promptLocationAccess();
    }, 600);
  }

  static setupClock() {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-IN', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      const clockElem = document.getElementById('liveClock');
      if (clockElem) clockElem.textContent = `${timeStr} IST`;
    };
    updateTime();
    setInterval(updateTime, 1000);
  }

  static promptLocationAccess() {
    const modal = document.getElementById('locationPromptModal');
    if (modal) modal.classList.add('active');

    document.getElementById('btnAllowLocation').onclick = () => {
      modal.classList.remove('active');
      this.requestUserLocation(true);
    };

    document.getElementById('btnSimulateLocation').onclick = () => {
      modal.classList.remove('active');
      const hab = state.currentScenario.habitations[0];
      TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
      setTimeout(() => this.openRedAlertModal(), 400);
    };
  }

  static requestUserLocation(autoTriggerAlert = false) {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          TacticalMapController.handleMapPinDrop(lat, lng, "User GPS Live Position");
          SoundEngine.playSuccessTone();

          if (autoTriggerAlert && state.selectedLocation && state.selectedLocation.assessment.zone === "RED") {
            this.openRedAlertModal();
          }
        },
        (err) => {
          const hab = state.currentScenario.habitations[0];
          TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
          if (autoTriggerAlert) {
            setTimeout(() => this.openRedAlertModal(), 400);
          }
        }
      );
    } else {
      const hab = state.currentScenario.habitations[0];
      TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
      if (autoTriggerAlert) {
        setTimeout(() => this.openRedAlertModal(), 400);
      }
    }
  }

  static setupScenarioSelector() {
    const select = document.getElementById('scenarioSelect');
    const badge = document.getElementById('activeScenarioBadge');
    const topHazardName = document.getElementById('topHazardName');
    const topHazardRegion = document.getElementById('topHazardRegion');
    const tickerText = document.getElementById('tickerText');

    select.addEventListener('change', (e) => {
      const key = e.target.value;
      state.activeScenarioKey = key;
      state.currentScenario = HAZARD_SCENARIOS[key];

      badge.textContent = `Active: ${state.currentScenario.name.split(' ')[0]}`;
      topHazardName.textContent = state.currentScenario.name;
      topHazardRegion.textContent = `Sector: ${state.currentScenario.sector}`;
      tickerText.textContent = `HAZARD ALERT [${state.currentScenario.name.toUpperCase()}]: Active surveillance in ${state.currentScenario.sector}. Safe Relocation Sanctuaries online.`;

      this.populateHabitationDropdown();
      TacticalMapController.renderScenarioLayers();
      this.renderCarryingCapacityDashboard();
      this.renderRelocationDashboard();

      SoundEngine.playSuccessTone();
    });

    this.populateHabitationDropdown();
  }

  static populateHabitationDropdown() {
    const habSelect = document.getElementById('habitationSelect');
    habSelect.innerHTML = '<option value="">-- Choose Habitation to Test --</option>';

    state.currentScenario.habitations.forEach(hab => {
      const opt = document.createElement('option');
      opt.value = hab.id;
      opt.textContent = `${hab.zone === 'RED' ? '🔴' : (hab.zone === 'ORANGE' ? '🟠' : '🟢')} ${hab.name} (${hab.population} residents)`;
      habSelect.appendChild(opt);
    });

    habSelect.onchange = (e) => {
      const habId = e.target.value;
      if (habId) {
        window.app.inspectHabitation(habId);
      }
    };
  }

  static setupHabitationSelector() {
    document.getElementById('btnAssessPin').onclick = () => {
      if (state.selectedLocation) {
        if (state.selectedLocation.assessment.zone === "RED") {
          this.openRedAlertModal();
        } else {
          TacticalMapController.drawEvacuationRoute(
            state.selectedLocation.lat,
            state.selectedLocation.lng,
            state.selectedLocation.label,
            state.selectedLocation.havenResult.primaryShelter
          );
          this.expandRouteDrawer();
        }
      } else {
        alert("Please click anywhere on the tactical map or select a habitation first.");
      }
    };

    document.getElementById('btnLiveGps').onclick = () => {
      this.requestUserLocation(true);
    };

    document.getElementById('btnQuickPromptGps').onclick = () => {
      this.requestUserLocation(true);
    };

    document.getElementById('btnOpenHumanoidTop').onclick = () => {
      window.app.openHumanoidModal();
    };
  }

  static setupEventListeners() {
    document.querySelectorAll('.view-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const targetId = tab.getAttribute('data-tab');
        const pane = document.getElementById(targetId);
        if (pane) pane.classList.add('active');

        if (targetId === 'map-tab' && state.map) {
          setTimeout(() => state.map.invalidateSize(), 150);
        }
      });
    });

    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebar = document.getElementById('sidebar');
    if (sidebarToggleBtn && sidebar) {
      sidebarToggleBtn.onclick = () => sidebar.classList.toggle('open');
    }

    const btnAudio = document.getElementById('btnAudioToggle');
    const btnVoice = document.getElementById('btnVoiceToggle');
    const audioIcon = document.getElementById('audioIcon');
    const voiceIcon = document.getElementById('voiceIcon');
    const audioStatusText = document.getElementById('audioStatusText');

    btnAudio.onclick = () => {
      state.audioEnabled = !state.audioEnabled;
      audioIcon.className = state.audioEnabled ? "fa-solid fa-volume-high" : "fa-solid fa-volume-xmark";
      audioStatusText.textContent = `Siren: ${state.audioEnabled ? 'ON' : 'OFF'} | Voice: ${state.voiceEnabled ? 'ON' : 'OFF'}`;
      if (state.audioEnabled) SoundEngine.playSuccessTone();
    };

    btnVoice.onclick = () => {
      state.voiceEnabled = !state.voiceEnabled;
      voiceIcon.className = state.voiceEnabled ? "fa-solid fa-comment-dots" : "fa-solid fa-comment-slash";
      audioStatusText.textContent = `Siren: ${state.audioEnabled ? 'ON' : 'OFF'} | Voice: ${state.voiceEnabled ? 'ON' : 'OFF'}`;
    };

    document.getElementById('btnMassAlert').onclick = () => this.openRedAlertModal();
    document.getElementById('btnSosDirect').onclick = () => this.openRedAlertModal();

    document.getElementById('btnResetView').onclick = () => TacticalMapController.renderScenarioLayers();
    document.getElementById('btnSimulateStep').onclick = () => this.simulateDisasterStep();

    this.setupLayerToggles();

    const drawerHandle = document.getElementById('drawerHandle');
    const routeDrawer = document.getElementById('routeDrawer');
    const btnCloseRouteDrawer = document.getElementById('btnCloseRouteDrawer');

    drawerHandle.onclick = (e) => {
      if (e.target.closest('#btnCloseRouteDrawer')) return;
      routeDrawer.classList.toggle('expanded');
    };

    btnCloseRouteDrawer.onclick = () => routeDrawer.classList.remove('expanded');

    document.getElementById('btnCloseRedAlert').onclick = () => this.closeRedAlertModal();
    document.getElementById('btnModalViewMaps').onclick = () => {
      this.closeRedAlertModal();
      document.getElementById('tabMapBtn').click();
      this.expandRouteDrawer();
    };

    const btnGoogleMapsNav = document.getElementById('btnModalOpenGoogleMaps');
    if (btnGoogleMapsNav) {
      btnGoogleMapsNav.onclick = () => {
        const sc = state.currentScenario;
        const target = state.selectedLocation || {
          lat: sc.center[0],
          lng: sc.center[1],
          havenResult: HazardEngine.findBestSafeHaven(sc.center[0], sc.center[1])
        };
        const haven = target.havenResult.primaryShelter;
        GoogleMapsController.openGoogleMapsNavigation(target.lat, target.lng, haven.coords[0], haven.coords[1]);
      };
    }

    document.getElementById('btnModalDownloadPass').onclick = () => this.openEvacPassModal();
    document.getElementById('btnModalReplayVoice').onclick = () => {
      const sc = state.currentScenario;
      const targetLoc = state.selectedLocation || {};
      const haven = (targetLoc.havenResult && targetLoc.havenResult.primaryShelter) || sc.shelters[0];
      SoundEngine.speakEmergencyAlert(sc.disasterType, sc.isolationDays, haven.name);
    };

    document.getElementById('btnClosePassModal').onclick = () => {
      document.getElementById('evacPassModal').classList.remove('active');
    };

    document.getElementById('btnCloseCityHistory').onclick = () => {
      document.getElementById('cityHistoryModal').classList.remove('active');
    };

    document.getElementById('btnInspectCode').onclick = () => {
      document.getElementById('codeInspectorModal').classList.add('active');
    };
    document.getElementById('btnCloseCodeInspector').onclick = () => {
      document.getElementById('codeInspectorModal').classList.remove('active');
    };

    document.getElementById('btnCloseHumanoidModal').onclick = () => {
      document.getElementById('humanoidModal').classList.remove('active');
    };

    document.getElementById('btnExportProject').onclick = () => {
      this.exportProjectBundle();
    };

    const citySearch = document.getElementById('citySearchInput');
    if (citySearch) {
      citySearch.addEventListener('input', (e) => {
        this.filterCityHistoryCards(e.target.value.toLowerCase());
      });
    }

    document.getElementById('btnDispatchAll').onclick = () => this.dispatchAllEvacuations();
  }

  static setupLayerToggles() {
    const toggleBtn = (btnId, layerKey) => {
      const btn = document.getElementById(btnId);
      if (!btn) return;
      btn.onclick = () => {
        state.layerVisibility[layerKey] = !state.layerVisibility[layerKey];
        btn.classList.toggle('active', state.layerVisibility[layerKey]);
        if (state.layers[layerKey]) {
          if (state.layerVisibility[layerKey]) {
            state.map.addLayer(state.layers[layerKey]);
          } else {
            state.map.removeLayer(state.layers[layerKey]);
          }
        }
      };
    };

    toggleBtn('btnToggleZones', 'zones');
    toggleBtn('btnToggleShelters', 'shelters');
    toggleBtn('btnToggleVillages', 'habitations');
    toggleBtn('btnToggleRoute', 'activeRoute');
  }

  static expandRouteDrawer() {
    const routeDrawer = document.getElementById('routeDrawer');
    if (routeDrawer) {
      routeDrawer.classList.add('expanded');
    }
  }

  // ==========================================================================
  // RED ALERT EMERGENCY POP-UP NOTIFICATION MODAL
  // ==========================================================================
  static openRedAlertModal() {
    const modal = document.getElementById('redAlertModal');
    const sc = state.currentScenario;
    const target = state.selectedLocation || {
      lat: sc.center[0],
      lng: sc.center[1],
      label: sc.habitations[0].name,
      assessment: { zone: "RED", probability: 100 },
      havenResult: HazardEngine.findBestSafeHaven(sc.center[0], sc.center[1])
    };

    const haven = target.havenResult.primaryShelter;

    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const dayName = days[now.getDay()];
    const dateNum = now.getDate();
    const monthName = months[now.getMonth()];
    const yearNum = now.getFullYear();
    const fullDateString = `${dayName}, ${dateNum} ${monthName} ${yearNum}`;
    const fullTimeString = now.toLocaleTimeString('en-IN', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' IST';

    const endDate = new Date(now.getTime() + (sc.isolationDays * 24 * 60 * 60 * 1000));
    const endStr = `${endDate.getDate()} ${months[endDate.getMonth()]} ${endDate.getFullYear()}`;

    document.getElementById('modalHazardProb').textContent = `${target.assessment.probability}%`;
    document.getElementById('modalDisasterType').textContent = sc.disasterType;
    document.getElementById('modalFullDate').textContent = fullDateString;
    document.getElementById('modalFullTime').textContent = fullTimeString;
    document.getElementById('modalCoordinates').textContent = `${target.lat.toFixed(4)}° N, ${target.lng.toFixed(4)}° E`;
    document.getElementById('modalLocationSector').textContent = `${target.label} (${sc.sector})`;
    
    document.getElementById('modalIsolationDuration').innerHTML = `
      <strong>${sc.isolationDays} Days Mandatory Sanctuary</strong> (From ${dateNum} ${monthName} to ${endStr} until Green Zone Clearance)
    `;

    document.getElementById('modalHavenName').textContent = haven.name;
    document.getElementById('modalHavenAddress').textContent = `${haven.elevation} • Water, Food & Medical First-Aid Equipped`;
    document.getElementById('modalHavenCapacityStatus').textContent = `Beds Available: ${(haven.totalCapacity - haven.occupiedCapacity).toLocaleString()} / ${haven.totalCapacity.toLocaleString()}`;
    document.getElementById('modalHavenDistance').textContent = `${haven.distKm} km`;
    document.getElementById('modalHavenEta').textContent = `${Math.round((haven.distKm / 4.2) * 60)} min`;

    modal.classList.add('active');

    SoundEngine.playEmergencySiren();
    setTimeout(() => {
      SoundEngine.speakEmergencyAlert(sc.disasterType, sc.isolationDays, haven.name);
    }, 500);
  }

  static closeRedAlertModal() {
    const modal = document.getElementById('redAlertModal');
    modal.classList.remove('active');
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  static openEvacPassModal() {
    const passModal = document.getElementById('evacPassModal');
    const sc = state.currentScenario;
    const target = state.selectedLocation || {
      label: sc.habitations[0].name,
      havenResult: HazardEngine.findBestSafeHaven(sc.center[0], sc.center[1])
    };

    document.getElementById('passLocVal').textContent = target.label;
    document.getElementById('passHavenVal').textContent = target.havenResult.primaryShelter.name;
    document.getElementById('passPeriodVal').textContent = `${sc.isolationDays} Days (Active Emergency Period)`;

    passModal.classList.add('active');
  }

  static renderIndiaHistoryCards() {
    const grid = document.getElementById('historyCardsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    Object.keys(INDIA_HAZARD_HISTORY).forEach(key => {
      const data = INDIA_HAZARD_HISTORY[key];
      const card = document.createElement('div');
      card.className = 'history-city-card';
      card.setAttribute('data-city-key', key);

      const eventsHtml = data.events.map(ev => `
        <div class="timeline-mini-box">
          <div class="timeline-year"><i class="fa-solid fa-calendar-day"></i> ${ev.year}</div>
          <div class="timeline-event-title">${ev.title}</div>
          <div class="timeline-event-desc">${ev.desc}</div>
        </div>
      `).join('');

      card.innerHTML = `
        <div class="history-card-header">
          <div>
            <h3 class="history-city-name">${data.city}</h3>
            <span class="history-city-tag"><i class="fa-solid fa-shield-virus"></i> ${data.vulnerability}</span>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="window.app.showCityHistory('${key}')">
            <i class="fa-solid fa-clock-rotate-left"></i> Full Timeline
          </button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${eventsHtml}
        </div>
        <button class="btn btn-primary btn-sm btn-block" onclick="window.app.loadScenarioFromHistory('${data.scenarioKey || 'flash_flood'}')">
          <i class="fa-solid fa-map-location-dot"></i> Inspect on Tactical Map
        </button>
      `;

      grid.appendChild(card);
    });
  }

  static filterCityHistoryCards(query) {
    document.querySelectorAll('.history-city-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'flex' : 'none';
    });
  }

  static showCityHistoryModal(cityKey) {
    const data = INDIA_HAZARD_HISTORY[cityKey];
    if (!data) return;

    const modal = document.getElementById('cityHistoryModal');
    const title = document.getElementById('histCityTitle');
    const vuln = document.getElementById('histCityVulnerability');
    const body = document.getElementById('cityHistoryBody');
    const btnLoad = document.getElementById('btnLoadCityOnMap');

    title.textContent = `📍 ${data.city} - Hazard Chronicle`;
    vuln.textContent = data.vulnerability;

    body.innerHTML = data.events.map(ev => `
      <div class="history-timeline-event ${ev.severity === 'CRITICAL' ? 'event-critical' : 'event-major'}">
        <div class="event-header">
          <span class="event-badge">${ev.severity} HAZARD EVENT</span>
          <span class="event-date">${ev.year}</span>
        </div>
        <h3 class="event-title">${ev.title}</h3>
        <p class="event-description">${ev.desc}</p>
        <div class="event-impact"><strong>Key Impact:</strong> ${ev.impact}</div>
      </div>
    `).join('');

    btnLoad.onclick = () => {
      modal.classList.remove('active');
      this.loadScenarioFromHistory(data.scenarioKey || 'flash_flood');
    };

    modal.classList.add('active');
    SoundEngine.playSuccessTone();
  }

  static loadScenarioFromHistory(scenarioKey) {
    const select = document.getElementById('scenarioSelect');
    if (select) {
      select.value = scenarioKey;
      select.dispatchEvent(new Event('change'));
    }
    document.getElementById('tabMapBtn').click();
  }

  static setupCodeInspector() {
    const codeSnippetElem = document.getElementById('codeSnippetContent');
    const tabs = document.querySelectorAll('.code-tab');

    const loadSnippet = (key) => {
      if (SIH_CODE_ARCHIVES[key]) {
        codeSnippetElem.textContent = SIH_CODE_ARCHIVES[key];
      }
    };

    tabs.forEach(tab => {
      tab.onclick = () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        loadSnippet(tab.getAttribute('data-snippet'));
      };
    });

    loadSnippet('pip');

    document.getElementById('btnCopyCode').onclick = () => {
      navigator.clipboard.writeText(codeSnippetElem.textContent).then(() => {
        alert("Algorithm code copied to clipboard!");
      });
    };
  }

  static exportProjectBundle() {
    const exportData = {
      project: "Suraksha Sathan (सुरक्षा स्थान)",
      edition: "Smart India Hackathon (SIH) Innovation Prototype",
      assistant: "VAJRA AI Humanoid",
      version: "3.0.0",
      timestamp: new Date().toISOString(),
      activeScenario: state.currentScenario,
      allScenarios: HAZARD_SCENARIOS,
      indiaHazardHistory: INDIA_HAZARD_HISTORY,
      algorithms: SIH_CODE_ARCHIVES
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Suraksha_Sathan_SIH_Project_Data_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    SoundEngine.playSuccessTone();
    alert("Suraksha Sathan SIH Project Data Package exported successfully!");
  }

  static renderCarryingCapacityDashboard() {
    const shelters = state.currentScenario.shelters;
    const grid = document.getElementById('sheltersGrid');
    if (!grid) return;

    let totalCap = 0;
    let totalOcc = 0;

    grid.innerHTML = '';

    shelters.forEach(s => {
      totalCap += s.totalCapacity;
      totalOcc += s.occupiedCapacity;

      const avail = s.totalCapacity - s.occupiedCapacity;
      const loadPercent = Math.round((s.occupiedCapacity / s.totalCapacity) * 100);

      let statusPillClass = "badge-green";
      let statusText = "Optimal Capacity";
      let cardClass = "";
      let fillClass = "fill-green";

      if (loadPercent >= 90) {
        statusPillClass = "badge-red";
        statusText = "CRITICAL / OVERFLOW";
        cardClass = "overflow";
        fillClass = "fill-red";
      } else if (loadPercent >= 70) {
        statusPillClass = "badge-orange";
        statusText = "NEAR CAPACITY";
        cardClass = "near-full";
        fillClass = "fill-orange";
      }

      const card = document.createElement('div');
      card.className = `shelter-card ${cardClass}`;
      card.innerHTML = `
        <div class="shelter-card-header">
          <div>
            <h3 class="shelter-name">${s.name}</h3>
            <span class="shelter-location"><i class="fa-solid fa-mountain"></i> ${s.elevation}</span>
          </div>
          <span class="shelter-status-pill ${statusPillClass}">${statusText}</span>
        </div>

        <div class="occupancy-section">
          <div class="occupancy-labels">
            <span>Occupancy Load: <strong>${loadPercent}%</strong></span>
            <span><strong>${s.occupiedCapacity.toLocaleString()}</strong> / ${s.totalCapacity.toLocaleString()} Beds</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${fillClass}" style="width: ${loadPercent}%;"></div>
          </div>
          <div style="font-size: 11px; color: #6ee7b7; text-align: right; margin-top: 2px;">
            Available Vacancy: <strong>${avail.toLocaleString()} Beds</strong>
          </div>
        </div>

        <div class="resources-mini-grid">
          <div class="resource-item">
            <span class="resource-label"><i class="fa-solid fa-faucet-drip text-cyan"></i> Potable Water</span>
            <span class="resource-val">${s.waterStockLiters.toLocaleString()} L</span>
          </div>
          <div class="resource-item">
            <span class="resource-label"><i class="fa-solid fa-bowl-food text-amber"></i> Food Rations</span>
            <span class="resource-val">${s.foodRationDays} Days</span>
          </div>
          <div class="resource-item">
            <span class="resource-label"><i class="fa-solid fa-bed-pulse text-green"></i> Medical Triage</span>
            <span class="resource-val">${s.medicalBeds} Beds</span>
          </div>
        </div>

        <div style="font-size: 11px; color: #94a3b8;">
          <i class="fa-solid fa-bolt text-yellow"></i> <strong>Power:</strong> ${s.powerBackup}
        </div>

        <div class="shelter-footer-actions">
          <button class="btn btn-primary btn-sm btn-block" onclick="window.app.triggerRouteToShelter('${s.id}')">
            <i class="fa-solid fa-route"></i> Map Safe Route
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    const totalCapElem = document.getElementById('totalCapacityKPI');
    const occCapElem = document.getElementById('occupiedCapacityKPI');
    const availCapElem = document.getElementById('availableCapacityKPI');
    const utilElem = document.getElementById('utilizationRateKPI');
    const shelterBadge = document.getElementById('shelterCountBadge');

    if (totalCapElem) totalCapElem.textContent = totalCap.toLocaleString();
    if (occCapElem) occCapElem.textContent = totalOcc.toLocaleString();
    if (availCapElem) availCapElem.textContent = (totalCap - totalOcc).toLocaleString();
    if (utilElem) utilElem.textContent = `${((totalOcc / totalCap) * 100).toFixed(1)}%`;
    if (shelterBadge) shelterBadge.textContent = shelters.length;
  }

  static renderRelocationDashboard() {
    const habitations = state.currentScenario.habitations;
    const tbody = document.getElementById('habitationsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    let totalEvacuees = 0;

    habitations.forEach(h => {
      totalEvacuees += h.population;
      const havenResult = HazardEngine.findBestSafeHaven(h.coords[0], h.coords[1], h.population);
      const haven = havenResult.primaryShelter;
      const dist = haven.distKm;
      const etaWalk = Math.round((dist / 4.2) * 60);

      const isRed = h.zone === "RED";
      const isOrange = h.zone === "ORANGE";
      const badgeClass = isRed ? "badge-red" : (isOrange ? "badge-orange" : "badge-green");

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <strong style="color: #fff;">${h.name}</strong>
          <div style="font-size: 11px; color: #94a3b8;">Coords: ${h.coords[0].toFixed(4)}°N, ${h.coords[1].toFixed(4)}°E</div>
        </td>
        <td><span class="badge ${badgeClass}">${h.zone} ZONE</span></td>
        <td><strong>${isRed ? '100%' : (isOrange ? '85%' : '10%')}</strong></td>
        <td>
          <strong>${h.population.toLocaleString()}</strong>
          <div style="font-size: 10px; color: #94a3b8;">${h.elderlyCount} elderly • ${h.childrenCount} kids</div>
        </td>
        <td><span style="font-weight: 700; color: ${isRed ? '#f87171' : '#cbd5e1'};">${h.vulnerability}</span></td>
        <td>
          <strong class="text-green">${haven.name}</strong>
          ${havenResult.isOverflowRedirected ? '<div style="font-size: 10px; color: #f59e0b;">(Rerouted: Capacity Overflow)</div>' : ''}
        </td>
        <td>${dist} km (${etaWalk} min walk)</td>
        <td>
          <span class="badge ${h.status === 'Relocated / Secure' ? 'badge-green' : (h.status === 'Evacuation in Progress' ? 'badge-orange' : 'badge-red')}">
            ${h.status}
          </span>
        </td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="window.app.inspectHabitation('${h.id}')">
            <i class="fa-solid fa-crosshairs"></i> View &amp; Alert
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    const evacCountBadge = document.getElementById('evacueeCountBadge');
    if (evacCountBadge) evacCountBadge.textContent = totalEvacuees.toLocaleString();
  }

  static simulateDisasterStep() {
    const pending = state.currentScenario.habitations.find(h => h.status === "Pending Evacuation");
    if (pending) {
      pending.status = "Evacuation in Progress";
      const havenResult = HazardEngine.findBestSafeHaven(pending.coords[0], pending.coords[1], pending.population);
      havenResult.primaryShelter.occupiedCapacity += pending.population;
      
      this.renderCarryingCapacityDashboard();
      this.renderRelocationDashboard();
      SoundEngine.playSuccessTone();

      const ticker = document.getElementById('tickerText');
      if (ticker) {
        ticker.textContent = `SIMULATION DISPATCH: Convoy active for ${pending.name} (${pending.population} evacuees) -> Transferred to ${havenResult.primaryShelter.name}.`;
      }
    } else {
      alert("All vulnerable habitations are already mobilized or secured!");
    }
  }

  static dispatchAllEvacuations() {
    state.currentScenario.habitations.forEach(h => {
      if (h.zone === "RED" || h.zone === "ORANGE") {
        h.status = "Relocated / Secure";
        const havenResult = HazardEngine.findBestSafeHaven(h.coords[0], h.coords[1], h.population);
        havenResult.primaryShelter.occupiedCapacity += Math.round(h.population * 0.85);
      }
    });

    this.renderCarryingCapacityDashboard();
    this.renderRelocationDashboard();
    SoundEngine.playSuccessTone();
    alert("Emergency Evacuation Fleet fully deployed! Habitations marked Relocated / Secure. Shelter capacities updated.");
  }
}

// ============================================================================
// 12. GLOBAL APPLICATION INTERFACE (BRIDGING UI & WINDOW SCOPE)
// ============================================================================

window.app = {
  openGoogleApiKeyModal() {
    GoogleMapsController.openModal();
  },

  switchMapLayer(layerKey) {
    GoogleMapsController.switchBaseLayer(layerKey);
  },

  openHumanoidModal() {
    const modal = document.getElementById('humanoidModal');
    if (modal) modal.classList.add('active');
    HumanoidAIController.speakHumanoid("VAJRA AI Disaster Assistant online. How can I assist your evacuation plan?");
  },

  askHumanoid(prompt) {
    HumanoidAIController.processUserQuery(prompt);
  },

  inspectHabitation(habId) {
    const hab = state.currentScenario.habitations.find(h => h.id === habId);
    if (!hab) return;

    document.getElementById('tabMapBtn').click();
    TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);

    if (hab.zone === "RED") {
      UIController.openRedAlertModal();
    }
  },

  triggerRouteToShelter(shelterId) {
    const shelter = state.currentScenario.shelters.find(s => s.id === shelterId);
    if (!shelter) return;

    document.getElementById('tabMapBtn').click();

    const origin = state.selectedLocation || {
      lat: state.currentScenario.center[0],
      lng: state.currentScenario.center[1],
      label: "Selected Origin"
    };

    TacticalMapController.drawEvacuationRoute(origin.lat, origin.lng, origin.label, shelter);
    UIController.expandRouteDrawer();
  },

  showCityHistory(cityKey) {
    UIController.showCityHistoryModal(cityKey);
  },

  loadScenarioFromHistory(scenarioKey) {
    UIController.loadScenarioFromHistory(scenarioKey);
  },

  filterZoneView(zoneType) {
    document.getElementById('tabMapBtn').click();
    const hab = state.currentScenario.habitations.find(h => h.zone === zoneType) || state.currentScenario.habitations[0];
    TacticalMapController.handleMapPinDrop(hab.coords[0], hab.coords[1], hab.name, hab);
    if (zoneType === "RED") {
      UIController.openRedAlertModal();
    }
  }
};

// ============================================================================
// 13. BOOTSTRAP APPLICATION ON DOM CONTENT LOADED
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  RadarBackground.init();
  TacticalMapController.init();
  UIController.init();
  HumanoidCanvasRenderer.initAll();
  HumanoidAIController.init();
  console.log("Suraksha Sathan SIH Engine & VAJRA Humanoid AI initialized successfully.");
});
