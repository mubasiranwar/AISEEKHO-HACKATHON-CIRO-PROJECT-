# ⚡ CIRO — Crisis Intelligence & Response Orchestrator

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)](https://nodejs.org/)
[![Vite](https://img.shields.io/badge/build-Vite-646CFF.svg)](https://vitejs.dev/)
[![OpenAI](https://img.shields.io/badge/AI-OpenAI%20API-412991.svg)](https://openai.com/)

**CIRO** (Crisis Intelligence & Response Orchestrator) is a futuristic, real-time, multi-agent urban disaster management dashboard. It is designed to ingest multi-source signal intelligence (social media, weather indicators, traffic flows, emergency calls, IoT sensors, and field reports), cluster signals by geographic location, and execute a synchronized 7-agent pipeline to orchestrate city-wide emergency responses.

The platform targets Islamabad's urban planning layout (sectors such as G-10, I-10, F-10, Blue Area, etc.) and features a beautiful dark-themed, glassmorphic responsive dashboard complete with interactive maps, resource utilization telemetry, and an automated AI Incident Commander.

---

## 🏗️ Architecture & Pipeline Flow

CIRO uses a **7-Agent Sequenced Pipeline** that operates either entirely in the browser (standalone fallback mode) or streamed via WebSockets from a Node.js backend. 

```
                             [ Raw Signal Ingestion ]
                                        │
                                        ▼
    ┌───────────────────────────────────────────────────────────────────────┐
    │                       7-AGENT REASONING PIPELINE                      │
    ├───────────────────────────────────────────────────────────────────────┤
    │  1. 🔗 Signal Fusion Agent        Ingests & clusters raw signals      │
    │                                   by sector; computes confidence.     │
    │                                                                       │
    │  2. 🏷️ Crisis Classifier Agent    Analyzes text & sensor inputs to    │
    │                                   identify crisis types.              │
    │                                                                       │
    │  3. 📈 Severity Predictor Agent   Calculates impact radius, duration, │
    │                                   and population-at-risk.             │
    │                                                                       │
    │  4. 📦 Resource Allocator Agent   Optimizes constrained resource pools│
    │                                   based on priority scores.           │
    │                                                                       │
    │  5. 🧪 Impact Simulator Agent     Models before/after response        │
    │                                   metrics and side-effects.           │
    │                                                                       │
    │  6. 📢 Stakeholder Notifier       Generates tailored communications   │
    │                                   for Public, Hospitals, EMS, etc.    │
    │                                                                       │
    │  7. 🔍 Verification Agent         Resolves false alarms and           │
    │                                   contradictory report streams.       │
    └───────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
                        [ Broadcast State to Clients ]
                                        │
                                        ▼
    ┌───────────────────────────────────────────────────────────────────────┐
    │                         AI INCIDENT COMMANDER                         │
    │  Generates strategic executive sitreps, 30-min forecasts, and actions │
    └───────────────────────────────────────────────────────────────────────┘
```

### The 7-Agent Pipeline Breakdown

| Agent | Icon | Functionality | Key Metrics Analyzed |
| :--- | :---: | :--- | :--- |
| **Signal Fusion** | 🔗 | Geo-clusters reports, measures velocity, detects sensor contradictions. | Source diversity, mentioning frequency, contradiction flags |
| **Crisis Classifier** | 🏷️ | Classifies type (e.g., Flood, Heatwave, Gas Leak, Accident) & baseline severity. | Keyword weights, sensor thresholds, alternative hypotheses |
| **Severity Predictor** | 📈 | Forecasts evolution, affected demographics, and cascading risks. | Affected radius (km), population-at-risk, peak impact |
| **Resource Allocator** | 📦 | Distributes units (Ambulances, Rescue, Police, Shelters, Generators, etc.). | Priority scoring, trade-off matrices, reserve tracking |
| **Impact Simulator** | 🧪 | Models expected outcome of response strategies. | Response ETA, bypass congestion load, deferral costs |
| **Stakeholder Notifier**| 📢 | Composes tailored alerts per recipient channel. | Urgency syntax, public warning vs. clinical triage advisory |
| **Verification Agent** | 🔍 | Reclassifies or downgrades crises based on verified field reports. | Field-report validator, alert retraction, false positive filter |

---

## ⚡ Key Features

* **Hybrid Execution Engine:** Works in dual runtime modes. If the backend is running, pipelines are executed server-side with WebSocket streaming. If offline, the client switches seamlessly to local in-browser simulation.
* **OpenAI Integration (AI Commander):** Uses `gpt-4o-mini` to act as an Incident Commander, writing high-level executive Sitreps, directive action recommendations, and infrastructure forecasts. Reverts to heuristic local analysis if API keys are missing.
* **Interactive GIS Map:** Uses Leaflet.js with CartoDB dark tiles to map crisis epicenters, affected radii, and real-time verification statuses.
* **Resource Telemetry:** Real-time data visualization via Chart.js depicting available vs. deployed emergency resources.
* **Live API Polling:** Automatic integration with OpenWeather API and NewsAPI to inject real-world local weather anomalies and breaking disaster news directly into the signal pipeline.
* **Mobile-First Responsive Interface:** Bottom navigation layouts, swipeable panels, and touch-optimized controls designed for emergency management in the field.

---

## 🛠️ Technology Stack

* **Frontend:** Vanilla HTML5, CSS3 Custom Properties (Glassmorphic, Dark theme), ES6 Modules, Leaflet.js, Chart.js.
* **Backend:** Node.js, Express, WebSocket (`ws` library).
* **AI/LLM:** OpenAI Node SDK.
* **Dev/Build Tools:** Vite (development server and build bundler), Concurrently (simultaneous front/backend execution).

---

## 🎯 Pre-Configured Scenarios

To demonstrate the capabilities of the pipeline, CIRO includes 5 scenarios accessible from the dashboard:

1. **Dual Crisis (Flood + Heatwave):** Simulates G-10 torrential rain coupled with a water-main burst, alongside a critical heatwave and power failure in I-10. Tests resource competition and compound crisis coordination.
2. **Conflicting Signal Analysis:** Social media reports a massive explosion in Blue Area, but seismic and air quality sensors indicate normal levels. Tests the system's ability to filter panic, deploy verification teams, and downgrade alerts.
3. **Degraded Mode (API Failures):** Simulates a major flood in F-10 while weather and traffic APIs fail. Tests backup data ingestion, cached resource routing, and automated confidence degradation.
4. **Evacuation Cascade:** A HAZMAT gas leak in the H-9 Industrial Sector forces evacuations, causing traffic gridlocks spreading to G-9 and I-8. Tests cascading traffic modeling and public alert triggers.
5. **Cinematic Demo:** A step-by-step cloudburst warning expanding into a critical flash flood in Sector G-10, demonstrating the full capability of the 7-agent communication log.

---

## 🚀 Quick Start Guide

### Prerequisites
* **Node.js** (v18.0.0 or higher)
* **npm** (v9.0.0 or higher)

### Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/ciro.git
   cd ciro
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Configuration
API Keys for OpenAI, OpenWeather, and NewsAPI are read from `config.js` located at the root of the project. You can edit this file to insert your credentials:

```javascript
export const CONFIG = {
  OPENAI_API_KEY: 'your-openai-api-key',
  OPENWEATHER_API_KEY: 'your-openweather-api-key',
  NEWS_API_KEY: 'your-news-api-key'
};
```
*(If no API keys are provided, the system will use realistic mock fallbacks for weather updates and heuristic logic for the AI Commander.)*

### Running the Application

To run the complete system (Express API server + WebSocket bridge + Vite frontend) concurrently:
```bash
npm run dev:full
```

* **Frontend Dashboard:** Available at [http://localhost:5173](http://localhost:5173)
* **Backend API Server:** Available at [http://localhost:3001](http://localhost:3001)

#### Alternative Single commands:
* Run frontend only (Vite): `npm run dev`
* Run backend server only (Node): `npm run server`

---

## 📁 Repository Structure

```
ciro/
├── config.js               # Global API Configurations & Credentials
├── index.html              # Core application page structure
├── style.css               # Main design tokens and dashboard layout
├── polish.css              # Glassmorphic components and micro-animations
├── mobile.css              # Responsive layout overrides & bottom navbar
├── package.json            # Node project configuration & scripts
├── js/
│   ├── main.js             # UI Controller, Map manager, Event orchestration
│   ├── engine.js           # Bi-directional Execution Router (WS / Local Fallback)
│   ├── agents.js           # 7-Agent Core pipeline implementation (Local fallback)
│   ├── api-client.js       # WebSocket & REST API service client
│   └── data.js             # Static city layout, resource types, and asset configurations
└── server/
    ├── index.js            # Express API, WebSockets, and Server-Side Agent pipeline
    ├── scenarios.js        # Configured testing scenarios
    └── state.json          # Persistent local state storage
```

---

## 📊 Data Schemas

### 1. Ingested Signal
```json
{
  "id": "WEATH-9A7B9F",
  "type": "social | weather | traffic | emergency | sensor | field",
  "source": "Weather IoT Station",
  "text": "IoT Station: Islamabad reports Rain. Temperature: 24°C, Humidity: 55%.",
  "location": "G-10",
  "urgency": "low | medium | high | critical",
  "credibility": 0.96,
  "geolocationConf": 0.98,
  "timestamp": "14:32:05",
  "tags": ["weather", "rain"]
}
```

### 2. Formulated Crisis
```json
{
  "id": "CR-A8B9C0",
  "type": "flood | heatwave | accident | infrastructure | powerOutage | protest | disease | waterMain",
  "severity": "low | medium | high | critical",
  "confidence": 0.92,
  "location": "I-10",
  "coords": { "lat": 33.648, "lng": 73.03 },
  "prediction": {
    "affectedRadius": 2.2,
    "affectedPopulation": 43400,
    "estimatedDuration": "6 hours",
    "spreadRisk": "HIGH",
    "cascadeRisk": ["Traffic disruption", "Power cascade"]
  },
  "status": "active"
}
```

---

## 🛡️ Privacy, Safety & Disclaimers

* **Synthetic Data:** All signals, social media posts, citizen reports, and locations generated inside the scenarios are entirely synthetic.
* **Geographical Scope:** Location data and sector coordinates are mapped onto coordinates of Islamabad, Pakistan, for layout design testing.
* **Operational Scope:** This software is a prototype dashboard built to showcase multi-agent orchestration. It is not approved for real-world emergency dispatching operations.
