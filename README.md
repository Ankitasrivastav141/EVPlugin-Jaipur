# EVPlugin Jaipur – Mobile UI/UX Redesign Prototype

A complete, high-fidelity, interactive mobile application prototype designed for **EVPlugin Jaipur**, developed as a UI/UX college project following **Dieter Rams' principle: "Less, but better" (Weniger, aber besser)**.

---

## 📱 Live Demo & Access

- **Development Server:** `http://localhost:5173/`
- **Primary Form Factor:** Smartphone screen (390 × 844 px)
- **Responsive Modes:** Interactive iPhone/Android frame or full-width mobile view

---

## 🎨 Design Philosophy & Dieter Rams Principles

| Dieter Rams Principle | Implementation in EVPlugin Jaipur |
| :--- | :--- |
| **Good design is innovative** | Clear separation between **Charger Availability** and **Parking Availability** (addressing the critical real-world problem of ICE-ing). |
| **Good design makes a product useful** | Single-column smartphone flow prioritizing quick charging without cognitive overload. |
| **Good design is aesthetic** | Forest Green (`#145C43`), Emerald Green (`#20A477`), and Off-white (`#F8FAF7`) with balanced white space. |
| **Good design makes a product understandable** | Self-explanatory icons and plain language instead of technical jargon ("Charger Available" instead of "CCS2 60kW DC Protocol"). |
| **Good design is unobtrusive** | No desktop dashboards, no intrusive popups, no clutter. |
| **Good design is honest** | **100% transparent payment:** No forced ₹1,000 wallet top-up and no preselected ₹499 monthly subscriptions. |
| **Good design is as little design as possible** | Only essential data points needed to make a charging decision are displayed. |

---

## 👵 Accessibility for Senior Citizens (55+) & First-Time EV Users

1. **Large, High-Contrast Typography:** 18px body font sizing with high contrast against the `#F8FAF7` background.
2. **Dual-Status Indicators:** Status is never communicated through color alone. Every pin and badge features an explicit text label (e.g., Green circle + "Available", Red circle + "Blocked").
3. **Generous Touch Targets:** All buttons, cards, and input fields exceed the recommended 48px touch boundary (primary buttons are 56px–60px tall).
4. **Bilingual English & Hindi (हिंदी):** Complete one-tap toggle for all screens, warnings, receipts, and instructions.
5. **No Complicated Menus:** 3-tab bottom navigation (`Home`, `Bookings`, `Profile`) with clear icons and active states.
6. **24×7 Jaipur Helpline:** Toll-free assistance (`1800-EV-JAIPUR`) accessible directly from the profile screen.

---

## 🗺️ Key Screens & User Journey

### 1. Welcome & Login
- Minimalist brand emblem with tagline: *"Find. Park. Charge. Relax."*
- 10-digit mobile login with pre-filled demo number (`98290 12345`).
- Simulated 4-digit OTP verification (`1234`).
- Optional biometric authentication (Fingerprint / Face ID) that never forces user consent.

### 2. Home & Jaipur Interactive Map
- Stylized, vector map of Jaipur featuring key hubs:
  - **C-Scheme** (Central Park Hub – Gate 4)
  - **World Trade Park (WTP)** (South Wing – JLN Marg)
  - **Gaurav Tower (GT)** (Central Hub – Malviya Nagar)
  - **Vaishali Nagar** (Amrapali Circle Hub)
  - **Mansarovar** (Metro Station Depot – Gate 2)
  - **Sitapura** (RIICO Green Tech Hub – Phase 3)
  - **Tonk Road** (Highway Junction – near Chokhi Dhani)
  - **Jaipur International Airport** (Terminal 2 Plaza)
- Map/List view switcher and quick filters (`All`, `Available Now`, `Fast 50kW+`).
- Live location marker and interactive station preview cards.

### 3. Station Details & Parking Status (Crucial Separation)
- **Charger Status vs Parking Status:**
  - `Empty`: Dedicated EV parking open.
  - `Charging`: EV currently connected.
  - `Occupied`: EV parked.
  - `Blocked`: Petrol/diesel vehicle occupying EV space (ICE-ing).
  - `Unverified`: Status not confirmed.
- **ICE-ing Alert & Auto-Recommendation:** When a bay is blocked (e.g., at WTP), the app warns the user and automatically suggests a nearby verified alternative (Gaurav Tower Hub, 0.6 km away).
- Amenities: Shaded parking, AC waiting lounge, clean restrooms, nearby café.
- Actions: "Reserve Charger", "Get Directions", and "Report an Issue".

### 4. Charger Identification & Transparent Payment
- **Multiple Identification Methods:**
  - **Option 1:** Camera QR code scanner with flashlight toggle, targeting reticle, and simulated failure/retry.
  - **Option 2:** Manual charger code input (e.g., `JP-04` or `104`) with short fallback.
  - **Option 3:** One-tap select from nearby pillars at the station.
- **Transparent Payment Breakdown:**
  - Energy rate (₹14/kWh) × Estimated units (22 kWh) = ₹308.00.
  - GST (5%) = ₹15.00.
  - Total Payable = ₹323.00.
  - **No forced ₹1,000 wallet recharge. No hidden fees.**
  - Methods: UPI (GPay/PhonePe/Paytm), Debit/Credit Card, Fleet / Company Account.

### 5. Live Charging & Digital Receipt
- Minimalist animated circular battery gauge.
- Real-time metrics: Live battery %, energy consumed (kWh), charging speed (kW), time remaining, station ambient temperature.
- **Jaipur Heat Slowdown Advisory:** High ambient temperature (43°C) advisory explaining safe charging speed adjustments.
- High-visibility "Stop Charging" button with confirmation sheet.
- Clean digital receipt with download/print option.

### 6. Bookings & History
- Active live session banner with one-tap return to charging screen.
- Tabbed view for upcoming reservations and past charging records in Jaipur.

### 7. Profile & Helpline
- Registered EV details (Tata Nexon EV Empowered Plus, `RJ 14 EC 2024`).
- Biometric toggle and safety reminder preferences.
- Emergency 24/7 Jaipur EV Helpline card with one-click call simulation.

---

## 🧪 Evaluation Test Scenarios (Top Toolbar)

The prototype includes an evaluation toolbar at the top of the mobile frame for college grading:

1. **Blocked Parking (ICE-ing):** Tests petrol car blocking EV bay scenario at WTP with alternative recommendation.
2. **High Rush:** Tests station crowd indicator and wait time.
3. **QR Fail & Fallback:** Tests blurred QR camera failure and automatic fallback to charger number entry.
4. **Battery Safety Alert:** Tests 35% ("Notice") and 30% ("Critical") battery reminders with one-tap navigation to the nearest station.
5. **43°C Jaipur Heat:** Tests heat-adjusted charging time and speed throttling.
6. **Poor Network:** Tests cached offline mode banner.
7. **Language Switcher:** Tests instant transition between English and हिंदी.
8. **Frame Toggle:** Switches between iPhone chassis (390 × 844 px) and full mobile viewport.

---

## 🛠️ Technology Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (Mobile-First responsive classes)
- **Icons:** Lucide React
- **Architecture:** Zero external dependencies or paid APIs; 100% self-contained local state and simulated Jaipur data.
