# 🛡️ Suraksha Sathan (सुरक्षा स्थान) - Google Maps & Humanoid AI SIH Edition
### *Intelligent Identification of Hazard-Based Red Zones, Carrying Capacity Assessment & Immediate Relocation Needs for Vulnerable Habitations*

**Built for Smart India Hackathon (SIH) | Disaster Response & Public Safety Track**

---

## 🎯 Project Vision & Problem Statement

Natural and human-made hazards (flash floods, cloudbursts, landslides, cyclones, and industrial gas leaks) threaten millions of lives in vulnerable habitations across India. 

**Suraksha Sathan (सुरक्षा स्थान)** provides a unified geospatial AI early-warning and evacuation orchestration system that:
1. **Google Maps High-Resolution Satellite & Topographic Imagery**:
   - Seamlessly toggle between **Google Satellite**, **Google Hybrid (Road Overlays)**, **Google Terrain (Elevation Contours)**, and **Tactical Cyber Dark**.
   - Built-in **Google Maps API Key Manager**: Allows users and SIH evaluators to enter their Google Cloud API key with dynamic script loading and local storage persistence.
   - **Google Maps App Integration**: Direct turn-by-turn walking and vehicular navigation deep-links (`google.com/maps/dir/?api=1...`) directly launch the native Google Maps app on smartphones and desktop browsers.
2. **🤖 VAJRA AI Humanoid Disaster Defense Assistant**:
   - 60 FPS cybernetic canvas face renderer with pupil tracking, eyelid blinks, and particle field dynamics.
   - Autonomous speech synthesis (Web Speech API) & emergency audio siren synthesizer (Web Audio API).
   - Conversational command center for voice triage and queries.
3. **Instantly Scans & Categorizes Risk into 4 Zones**:
   - 🔴 **Red Zone (100% Imminent Disaster)**: Immediate mandatory relocation alert with EBS Audio-Visual popup and synthesized voice guidance.
   - 🟠 **Orange Zone (75%–99% High Risk)**: Standby alert with prioritized evacuation for infants, elderly, and medical patients.
   - 🟡 **Yellow Zone (50%–74% Advisory Alert)**: Watch and prepare advisory; secure homes and emergency supply kits.
   - 🟢 **Green Zone (<20% Safe Sanctuary)**: Certified safe haven with audited carrying capacity (beds, potable water, food, medical).
4. **Autonomous Carrying Capacity & Overflow Load-Balancing**: Prevents catastrophic shelter overcrowding by automatically rerouting evacuee convoys to secondary safe havens when primary shelters exceed 90% capacity.
5. **Interactive India Historic Hazard Chronicles**: Allows judges and users to click on any Indian city/region (e.g. *Delhi Yamuna floods 2023*, *Wayanad landslide 2024*, *Uttarakhand Chamoli flood 2021*, *Odisha Cyclone Fani*, *Mumbai 2005/2023 deluges*) to review past historical hazard timelines and assess future vulnerability.
6. **Instant Startup GPS Location Scanner**: Prompts for location access on startup, evaluates current coordinates in real-time, and triggers emergency popups if detected in a danger zone.
7. **SIH Judge Background Code Inspector & Bundle Exporter**: Built-in interactive code viewer allowing judges to inspect and test the running algorithms behind the app, plus one-click download/export of the entire prototype bundle.

---

## 🗺️ Google Maps API & Satellite Tile Engine

Suraksha Sathan integrates Google Maps services via a hybrid architecture:
- **Base Tile Layer Support**:
  - `Google Satellite` (`lyrs=s`): High-resolution aerial satellite photography.
  - `Google Hybrid` (`lyrs=y`): Satellite photography with clear road and place name vector overlays.
  - `Google Terrain` (`lyrs=p`): Detailed mountain elevations, hill shading, and contour profiles.
  - `CartoDB Dark` (`dark_all`): Tactical dark cartography optimized for nighttime disaster command centers.
- **Google API Key Configuration**:
  - Click the **"Google API"** button in the top navigation bar or the **Google Maps Engine** card in the sidebar.
  - Enter your Google Cloud Maps API key (`AIzaSy...`).
  - The key is saved to `localStorage` and automatically injects the Google Maps JavaScript SDK (`maps.googleapis.com/maps/api/js?key=...&libraries=places,geometry`).
  - The system also functions with default Google Satellite tiles out of the box without requiring an external key.
- **Turn-by-Turn Google Navigation**:
  - In the Red Alert Emergency popup, click **"Open in Google Maps App"** to launch native Google Maps with the exact start and destination coordinates pre-loaded in walking evacuation mode.

---

## 🚨 Emergency Pop-Up Red Alert Specification

When a user or habitation is detected in an active **Red Alert Zone**, the system generates an immediate high-priority Emergency Broadcast System (EBS) modal containing:
- **Disaster Type**: Specific hazard description (e.g., *Torrential Cloudburst Inundation & Flash Flood Peak*).
- **Full Detection Timestamp**: Complete **Day, Date, Month, Year & Time** (e.g., `Saturday, 12 September 2026 - 10:45:00 AM IST`).
- **GPS Coordinates**: High-precision latitude & longitude (e.g., `30.3165° N, 78.0322° E`).
- **Identified Location / Sector**: Village/Ward name and regional sector.
- **Mandatory Isolation & Sanctuary Duration**: Required isolation period (e.g., *4 Days Mandatory Sanctuary*).
- **Nearest Safe Sanctuary**: Name, elevation, distance (km), walking ETA, and available beds.
- **`VIEW MAPS & SAFE DIRECTIONS` Action**: Instantly plots the safe evacuation corridor on the map and opens turn-by-turn guidance.
- **`OPEN IN GOOGLE MAPS APP` Action**: Launches Google Maps navigation directly.
- **Audio Siren & Voice Broadcast**: Real-time Web Audio API siren synthesis & Web Speech API spoken evacuation announcements.

---

## 🗺️ India Historic Hazard Chronicles Explorer

Users can explore historical disaster timelines for key Indian regions:
- 📍 **Delhi NCR**: July 2023 all-time record Yamuna flood (208.66m), 2020-21 seismic swarms, 1978 historic deluge.
- 📍 **Uttarakhand**: 2021 Chamoli glacier avalanche, 2013 Kedarnath cloudburst disaster, 2023 Joshimath land subsidence.
- 📍 **Wayanad (Kerala)**: 2024 Chooralmala-Mundakkai mega landslide, 2018 statewide mega-flood.
- 📍 **Odisha Coast**: 2019 Super Cyclone Fani (215 km/h), 1999 Super Cyclone (10,000+ lives, Category 5).
- 📍 **Mumbai**: 2023 Mithi river high-tide deluge, 2005 944mm cloudburst catastrophe.
- 📍 **Assam (Brahmaputra)**: 2024 annual monsoon deluge across 28 districts, 1950 Great Assam Earthquake.
- 📍 **Himachal Pradesh**: 2023 Beas river torrents and Kullu-Manali highway washouts.

---

## 📁 Project Architecture & Files

```
snake_game/
├── index.html                           # Main UI, Google Maps Viewport, HUD, Modals & Dashboards
├── style.css                            # High-graphics cyber-tactical design, radar sweep, glassmorphism
├── script.js                            # Google Maps controller, spatial hazard engine, capacity balancer, VAJRA Humanoid AI
├── Disaster_Management_System_Code.js   # Standalone clean algorithm code for SIH judge inspection
└── README.md                            # Comprehensive documentation and SIH presentation guide
```

---

## 🚀 How to Run Locally

Because Suraksha Sathan is built in **Pure Vanilla HTML5, CSS3, and JavaScript**, no installation or build tools are required.

### Method 1: Local HTTP Server (Python)
```bash
python3 -m http.server 8088
```
Then navigate to:
```
http://localhost:8088
```

### Method 2: Direct in Browser
Simply double-click [index.html](file:///Users/apurv/Desktop/snake_game/index.html) to open it in Google Chrome, Safari, Firefox, or Edge.

---

## 💻 Standalone Background Code for SIH Judges

If the judges ask to inspect the running code behind the app:
1. Open the app and click **"Inspect Code"** in the sidebar.
2. View snippets for Point-in-Polygon, Dynamic Capacity Balancer, Haversine Corridor Routing, Google Maps Tile Engine, and EBS Audio Siren.
3. Alternatively, show the standalone file: [Disaster_Management_System_Code.js](file:///Users/apurv/Desktop/snake_game/Disaster_Management_System_Code.js).
4. Click **"Export Bundle"** in the app to download the full project data file (`.json`).
