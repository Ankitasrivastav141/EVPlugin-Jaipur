// Simulated Jaipur EV Charging Stations Data
// Clearly marked as DEMO college project data

export const STATIONS = [
  {
    id: "cscheme-central-park",
    nameEn: "C-Scheme – Central Park Hub",
    nameHi: "सी-स्कीम – सेन्ट्रल पार्क हब",
    areaEn: "C-Scheme, Ashok Nagar",
    areaHi: "सी-स्कीम, अशोक नगर",
    addressEn: "Gate 4, Prithviraj Road, near Stepout Café, C-Scheme, Jaipur",
    addressHi: "गेट 4, पृथ्वीराज रोड, स्टेपआउट कैफ़े के पास, सी-स्कीम, जयपुर",
    coords: { x: 48, y: 44 }, // Map percentage coordinates for Jaipur city SVG
    distanceKm: 1.2,
    
    // Status
    status: "available", // "available" | "moderate" | "high" | "offline"
    rushLevel: "low", // "low" | "moderate" | "high"
    waitingTimeMinutes: 0,
    
    // Charger specs
    totalChargers: 4,
    availableChargers: 3,
    chargingSpeed: "60 kW Fast DC",
    pricePerKwh: 14.0,
    connectors: ["CCS2", "Type 2"],
    
    // PARKING STATUS (Separate from charger!)
    parkingStatus: "empty", // "empty" | "charging" | "occupied" | "blocked" | "unverified"
    parkingNoteEn: "Clear EV parking bay with auto-barrier and ground sensor.",
    parkingNoteHi: "खाली पार्किंग बे, स्वचालित बैरियर और ग्राउंड सेंसर से सुरक्षित।",
    isBlocked: false,
    
    // Amenities
    amenities: ["shadedParking", "waitingLounge", "washroom", "cafeNearby"],
    
    // Charger Pillars
    pillars: [
      { id: "JP-CS-01", shortCode: "101", status: "available", speed: "60 kW DC" },
      { id: "JP-CS-02", shortCode: "102", status: "available", speed: "60 kW DC" },
      { id: "JP-CS-03", shortCode: "103", status: "charging", speed: "60 kW DC" },
      { id: "JP-CS-04", shortCode: "104", status: "available", speed: "30 kW DC" },
    ],
    lastUpdated: "2 mins ago"
  },
  {
    id: "malviya-wtp",
    nameEn: "World Trade Park (WTP) – South Wing",
    nameHi: "वर्ल्ड ट्रेड पार्क (WTP) – साउथ विंग",
    areaEn: "Malviya Nagar, JLN Marg",
    areaHi: "मालवीय नगर, जेएलएन मार्ग",
    addressEn: "Basement 2, South Block, JLN Marg, Malviya Nagar, Jaipur",
    addressHi: "बेसमेंट 2, साउथ ब्लॉक, जेएलएन मार्ग, मालवीय नगर, जयपुर",
    coords: { x: 64, y: 65 },
    distanceKm: 4.8,
    
    // Status
    status: "moderate",
    rushLevel: "high",
    waitingTimeMinutes: 25,
    
    // Charger specs
    totalChargers: 6,
    availableChargers: 2,
    chargingSpeed: "50 kW Fast DC",
    pricePerKwh: 15.0,
    connectors: ["CCS2", "GB/T"],
    
    // PARKING STATUS: BLOCKED SCENARIO!
    parkingStatus: "blocked", // PETROL VEHICLE BLOCKING EV BAY
    parkingNoteEn: "BLOCKED by petrol car (Maruti Dzire RJ 14 TA 8890). EV bay is physically blocked.",
    parkingNoteHi: "अवरुद्ध: पेट्रोल कार (RJ 14 TA 8890) ने चार्जिंग स्लॉट रोक रखा है। गाड़ी नहीं लग सकती।",
    isBlocked: true,
    suggestedAlternativeId: "malviya-gt-central",
    
    amenities: ["shadedParking", "waitingLounge", "washroom", "cafeNearby", "security247"],
    
    pillars: [
      { id: "JP-WTP-01", shortCode: "201", status: "blocked", speed: "50 kW DC" },
      { id: "JP-WTP-02", shortCode: "202", status: "occupied", speed: "50 kW DC" },
      { id: "JP-WTP-03", shortCode: "203", status: "charging", speed: "50 kW DC" },
      { id: "JP-WTP-04", shortCode: "204", status: "available", speed: "50 kW DC" },
    ],
    lastUpdated: "1 min ago"
  },
  {
    id: "malviya-gt-central",
    nameEn: "Gaurav Tower (GT) Central Hub",
    nameHi: "गौरव टॉवर (GT) सेन्ट्रल हब",
    areaEn: "Malviya Nagar",
    areaHi: "मालवीय नगर",
    addressEn: "Surface Parking P3, GT Central, Malviya Nagar, Jaipur",
    addressHi: "सतह पार्किंग P3, जीटी सेन्ट्रल, मालवीय नगर, जयपुर",
    coords: { x: 80, y: 53 },
    distanceKm: 5.2, // Only 0.6 km from WTP!
    
    status: "available",
    rushLevel: "low",
    waitingTimeMinutes: 0,
    
    totalChargers: 4,
    availableChargers: 3,
    chargingSpeed: "60 kW Fast DC",
    pricePerKwh: 14.5,
    connectors: ["CCS2", "Type 2"],
    
    parkingStatus: "empty",
    parkingNoteEn: "Verified empty EV parking. Dedicated security guard present.",
    parkingNoteHi: "सत्यापित खाली पार्किंग। सुरक्षा गार्ड उपस्थित है।",
    isBlocked: false,
    
    amenities: ["shadedParking", "washroom", "cafeNearby", "security247"],
    
    pillars: [
      { id: "JP-GT-01", shortCode: "211", status: "available", speed: "60 kW DC" },
      { id: "JP-GT-02", shortCode: "212", status: "available", speed: "60 kW DC" },
      { id: "JP-GT-03", shortCode: "213", status: "available", speed: "60 kW DC" },
    ],
    lastUpdated: "Just now"
  },
  {
    id: "vaishali-amrapali",
    nameEn: "Vaishali Nagar – Amrapali Circle",
    nameHi: "वैशाली नगर – आम्रपाली सर्किल",
    areaEn: "Vaishali Nagar",
    areaHi: "वैशाली नगर",
    addressEn: "Plot 12, Main Amrapali Marg, near Big Bazaar, Vaishali Nagar, Jaipur",
    addressHi: "प्लॉट 12, आम्रपाली मार्ग, बिग बाज़ार के पास, वैशाली नगर, जयपुर",
    coords: { x: 26, y: 38 },
    distanceKm: 6.1,
    
    status: "moderate",
    rushLevel: "moderate",
    waitingTimeMinutes: 12,
    
    totalChargers: 4,
    availableChargers: 1,
    chargingSpeed: "60 kW Fast DC",
    pricePerKwh: 13.5,
    connectors: ["CCS2"],
    
    parkingStatus: "charging",
    parkingNoteEn: "1 parking slot available, 2 vehicles currently charging.",
    parkingNoteHi: "1 स्लॉट उपलब्ध, 2 वाहन वर्तमान में चार्ज हो रहे हैं।",
    isBlocked: false,
    
    amenities: ["shadedParking", "washroom", "cafeNearby"],
    
    pillars: [
      { id: "JP-VN-01", shortCode: "301", status: "charging", speed: "60 kW DC" },
      { id: "JP-VN-02", shortCode: "302", status: "charging", speed: "60 kW DC" },
      { id: "JP-VN-03", shortCode: "303", status: "available", speed: "60 kW DC" },
    ],
    lastUpdated: "4 mins ago"
  },
  {
    id: "mansarovar-metro",
    nameEn: "Mansarovar – Metro Station Depot",
    nameHi: "मानसरोवर – मेट्रो स्टेशन डिपो",
    areaEn: "Mansarovar",
    areaHi: "मानसरोवर",
    addressEn: "Depot Gate 2, Bhrigu Path, Mansarovar Metro, Jaipur",
    addressHi: "डिपो गेट 2, भृगु पथ, मानसरोवर मेट्रो, जयपुर",
    coords: { x: 34, y: 72 },
    distanceKm: 7.4,
    
    status: "available",
    rushLevel: "low",
    waitingTimeMinutes: 0,
    
    totalChargers: 8,
    availableChargers: 6,
    chargingSpeed: "50 kW DC & 7.4 kW AC",
    pricePerKwh: 12.0,
    connectors: ["CCS2", "Type 2 AC"],
    
    parkingStatus: "empty",
    parkingNoteEn: "Spacious EV bays with wide entry and shade canopy.",
    parkingNoteHi: "विशाल ईवी पार्किंग शेड, चौड़ा प्रवेश द्वार और छायादार छत।",
    isBlocked: false,
    
    amenities: ["shadedParking", "waitingLounge", "washroom", "security247"],
    
    pillars: [
      { id: "JP-MS-01", shortCode: "401", status: "available", speed: "50 kW DC" },
      { id: "JP-MS-02", shortCode: "402", status: "available", speed: "50 kW DC" },
      { id: "JP-MS-03", shortCode: "403", status: "available", speed: "50 kW DC" },
      { id: "JP-MS-04", shortCode: "404", status: "charging", speed: "50 kW DC" },
    ],
    lastUpdated: "3 mins ago"
  },
  {
    id: "sitapura-riico",
    nameEn: "Sitapura – RIICO Green Tech Hub",
    nameHi: "सीतापुरा – रीको ग्रीन टेक हब",
    areaEn: "Sitapura Industrial Area",
    areaHi: "सीतापुरा औद्योगिक क्षेत्र",
    addressEn: "Sector 3, Electronic Complex, RIICO Phase 3, Sitapura, Jaipur",
    addressHi: "सेक्टर 3, इलेक्ट्रॉनिक कॉम्प्लेक्स, रीको फेज 3, सीतापुरा, जयपुर",
    coords: { x: 62, y: 92 },
    distanceKm: 14.5,
    
    status: "available",
    rushLevel: "low",
    waitingTimeMinutes: 0,
    
    totalChargers: 6,
    availableChargers: 5,
    chargingSpeed: "120 kW Ultra-Fast DC",
    pricePerKwh: 16.0,
    connectors: ["CCS2 Dual"],
    
    parkingStatus: "empty",
    parkingNoteEn: "Ultra-fast charging bays. Clear road access with security camera.",
    parkingNoteHi: "अल्ट्रा-फास्ट चार्जिंग बे। सीसीटीवी निगरानी व खुली सड़क।",
    isBlocked: false,
    
    amenities: ["shadedParking", "washroom", "security247"],
    
    pillars: [
      { id: "JP-SP-01", shortCode: "501", status: "available", speed: "120 kW DC" },
      { id: "JP-SP-02", shortCode: "502", status: "available", speed: "120 kW DC" },
      { id: "JP-SP-03", shortCode: "503", status: "available", speed: "120 kW DC" },
    ],
    lastUpdated: "5 mins ago"
  },
  {
    id: "tonk-road",
    nameEn: "Tonk Road – Highway Junction",
    nameHi: "टोंक रोड – हाईवे जंक्शन",
    areaEn: "Tonk Road",
    areaHi: "टोंक रोड",
    addressEn: "Mile 12, Tonk Road, near Chokhi Dhani turn, Sanganer, Jaipur",
    addressHi: "मील 12, टोंक रोड, चोखी ढाणी मोड़ के पास, सांगानेर, जयपुर",
    coords: { x: 52, y: 80 },
    distanceKm: 11.2,
    
    status: "moderate",
    rushLevel: "moderate",
    waitingTimeMinutes: 10,
    
    totalChargers: 4,
    availableChargers: 2,
    chargingSpeed: "60 kW Fast DC",
    pricePerKwh: 14.0,
    connectors: ["CCS2", "Type 2"],
    
    parkingStatus: "occupied",
    parkingNoteEn: "2 bays occupied by charging EVs, 2 open bays.",
    parkingNoteHi: "2 बे चार्जिंग पर हैं, 2 खाली बे उपलब्ध हैं।",
    isBlocked: false,
    
    amenities: ["shadedParking", "waitingLounge", "washroom", "cafeNearby"],
    
    pillars: [
      { id: "JP-TR-01", shortCode: "601", status: "available", speed: "60 kW DC" },
      { id: "JP-TR-02", shortCode: "602", status: "occupied", speed: "60 kW DC" },
    ],
    lastUpdated: "6 mins ago"
  },
  {
    id: "jaipur-airport",
    nameEn: "Jaipur Airport – Terminal 2 Plaza",
    nameHi: "जयपुर एयरपोर्ट – टर्मिनल 2 प्लाजा",
    areaEn: "Airport Road, Sanganer",
    areaHi: "एयरपोर्ट रोड, सांगानेर",
    addressEn: "P1 EV Zone, Departures Plaza, Terminal 2, Sanganer, Jaipur",
    addressHi: "P1 ईवी ज़ोन, प्रस्थान प्लाज़ा, टर्मिनल 2, सांगानेर, जयपुर",
    coords: { x: 74, y: 82 },
    distanceKm: 9.0,
    
    status: "available",
    rushLevel: "low",
    waitingTimeMinutes: 0,
    
    totalChargers: 6,
    availableChargers: 5,
    chargingSpeed: "60 kW Fast DC",
    pricePerKwh: 15.5,
    connectors: ["CCS2", "Type 2"],
    
    parkingStatus: "empty",
    parkingNoteEn: "Dedicated airport EV lane with sensor barrier and staff assistance.",
    parkingNoteHi: "हवाई अड्डे की समर्पित ईवी लेन, सेंसर बैरियर व सहायक कर्मचारी।",
    isBlocked: false,
    
    amenities: ["shadedParking", "waitingLounge", "washroom", "cafeNearby", "security247"],
    
    pillars: [
      { id: "JP-AP-01", shortCode: "701", status: "available", speed: "60 kW DC" },
      { id: "JP-AP-02", shortCode: "702", status: "available", speed: "60 kW DC" },
      { id: "JP-AP-03", shortCode: "703", status: "available", speed: "60 kW DC" },
    ],
    lastUpdated: "Just now"
  }
];
