// CIRO - Mock Data, Signal Generators, Scenarios & Resources

export const CITY = {
  name: 'Islamabad',
  center: [33.6844, 73.0479],
  zoom: 12,
  sectors: {
    'G-10':  { lat: 33.6731, lng: 73.0137, pop: 45000 },
    'G-11':  { lat: 33.6650, lng: 73.0000, pop: 38000 },
    'G-9':   { lat: 33.6840, lng: 73.0260, pop: 52000 },
    'G-8':   { lat: 33.6930, lng: 73.0380, pop: 41000 },
    'F-10':  { lat: 33.6960, lng: 73.0137, pop: 35000 },
    'F-11':  { lat: 33.6870, lng: 72.9920, pop: 29000 },
    'I-8':   { lat: 33.6680, lng: 73.0600, pop: 55000 },
    'I-9':   { lat: 33.6580, lng: 73.0450, pop: 48000 },
    'I-10':  { lat: 33.6480, lng: 73.0300, pop: 62000 },
    'H-9':   { lat: 33.6750, lng: 73.0500, pop: 37000 },
    'Blue Area': { lat: 33.7100, lng: 73.0550, pop: 25000 },
    'Rawalpindi': { lat: 33.5651, lng: 73.0169, pop: 120000 }
  }
};

export const RESOURCES = {
  ambulances:    { icon: '🚑', total: 24, available: 24, label: 'Ambulances', color: '#ff3d57' },
  police:        { icon: '🚔', total: 40, available: 40, label: 'Police Units', color: '#42a5f5' },
  rescue:        { icon: '🚒', total: 16, available: 16, label: 'Rescue Teams', color: '#ffa726' },
  shelters:      { icon: '🏠', total: 8,  available: 8,  label: 'Shelters', color: '#4caf50' },
  generators:    { icon: '⚡', total: 20, available: 20, label: 'Generators', color: '#ffd54f' },
  waterTankers:  { icon: '💧', total: 12, available: 12, label: 'Water Tankers', color: '#26c6da' },
  fieldTeams:    { icon: '👷', total: 30, available: 30, label: 'Field Teams', color: '#ab47bc' },
  drones:        { icon: '📡', total: 10, available: 10, label: 'Survey Drones', color: '#78909c' }
};

export const CRISIS_TYPES = {
  flood:        { icon: '🌊', label: 'Urban Flooding', color: '#42a5f5' },
  heatwave:     { icon: '🔥', label: 'Heat Emergency', color: '#ff7043' },
  accident:     { icon: '💥', label: 'Major Accident', color: '#ff3d57' },
  infrastructure:{ icon: '🏗️', label: 'Infrastructure Failure', color: '#ffa726' },
  powerOutage:  { icon: '⚡', label: 'Power Outage', color: '#ffd54f' },
  protest:      { icon: '📢', label: 'Public Disorder', color: '#ab47bc' },
  disease:      { icon: '🦠', label: 'Disease Cluster', color: '#4caf50' },
  waterMain:    { icon: '💧', label: 'Water Main Burst', color: '#26c6da' }
};

let signalId = 0;
const ts = () => new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

function extractTags(text) {
  const kw = ['flood','rain','water','heat','hot','accident','crash','fire','power','outage','protest','sick','blocked','stuck','help','emergency','road','broken'];
  return kw.filter(k => text.toLowerCase().includes(k));
}

export function generateSocialSignal(text, location, urgency = 'medium') {
  return { id: ++signalId, type: 'social', icon: '🐦', source: 'Social Media', text, location, urgency, timestamp: ts(), credibility: urgency === 'high' ? 0.6 : 0.45, geolocationConf: 0.5 + Math.random() * 0.3, mentionVelocity: Math.floor(5 + Math.random() * 50), tags: extractTags(text) };
}
export function generateWeatherSignal(condition, location, severity = 'warning') {
  return { id: ++signalId, type: 'weather', icon: '🌧️', source: 'Weather API', text: condition, location, urgency: severity === 'extreme' ? 'critical' : severity, timestamp: ts(), credibility: 0.92, geolocationConf: 0.95, tags: ['weather', severity] };
}
export function generateTrafficSignal(desc, location, congestion = 70) {
  return { id: ++signalId, type: 'traffic', icon: '🚗', source: 'Traffic API', text: desc, location, urgency: congestion > 85 ? 'high' : 'medium', timestamp: ts(), credibility: 0.88, geolocationConf: 0.9, congestionLevel: congestion, tags: ['traffic', 'congestion'] };
}
export function generateEmergencySignal(desc, location, callFreq = 5) {
  return { id: ++signalId, type: 'emergency', icon: '📞', source: 'Emergency Calls', text: desc, location, urgency: callFreq > 10 ? 'critical' : callFreq > 5 ? 'high' : 'medium', timestamp: ts(), credibility: 0.85, callFrequency: callFreq, geolocationConf: 0.7, tags: ['emergency', 'calls'] };
}
export function generateSensorSignal(desc, location, reading, threshold) {
  const exceeded = reading > threshold;
  return { id: ++signalId, type: 'sensor', icon: '📊', source: 'IoT Sensor', text: `${desc} — Reading: ${reading} (Threshold: ${threshold})`, location, urgency: exceeded ? 'high' : 'low', timestamp: ts(), credibility: 0.95, geolocationConf: 0.98, sensorReading: reading, sensorThreshold: threshold, tags: ['sensor', exceeded ? 'exceeded' : 'normal'] };
}
export function generateFieldReport(desc, location, verified = false) {
  return { id: ++signalId, type: 'field', icon: '📋', source: 'Field Report', text: desc, location, urgency: 'high', timestamp: ts(), credibility: verified ? 0.9 : 0.7, geolocationConf: 0.85, verified, tags: ['field', verified ? 'verified' : 'unverified'] };
}

export const SCENARIOS = [
  {
    id: 'dual-crisis', name: 'Dual Crisis: Flood + Heatwave', icon: '🌊🔥',
    desc: 'G-10 flooding with conflicting water-main report, simultaneous heat emergency in I-10.',
    tags: ['multi-crisis', 'conflicting signals', 'resource competition'],
    signals: [
      () => generateSocialSignal('OMG streets are flooded in G-10 Markaz! Water everywhere, cars stuck. #IslamabadFlood', 'G-10', 'high'),
      () => generateSocialSignal('Heavy rain causing water logging near G-10/4. Roads impassable!', 'G-10', 'high'),
      () => generateWeatherSignal('EXTREME RAINFALL WARNING: 85mm/hr recorded. Flash flood risk HIGH for G-9, G-10, G-11.', 'G-10', 'extreme'),
      () => generateTrafficSignal('Severe congestion on Khayaban-e-Iqbal near G-10. Speed dropped to 5km/h.', 'G-10', 92),
      () => generateEmergencySignal('Multiple calls: flooding and stranded vehicles in G-10. 3 calls mention elderly trapped.', 'G-10', 14),
      () => generateSensorSignal('Water level sensor G-10 Nullah', 'G-10', 4.2, 2.5),
      () => generateFieldReport('CONFLICTING: Field team reports burst water main at G-10/3, NOT rainfall flooding. Large pipe visible.', 'G-10', false),
      () => generateSocialSignal('So hot in I-10! Neighbor collapsed. No electricity since morning. #HeatWave', 'I-10', 'high'),
      () => generateWeatherSignal('HEAT ADVISORY: Temperature 46°C in I-10, I-9. Heat index dangerously high.', 'I-10', 'extreme'),
      () => generateEmergencySignal('Rising heat-related calls from I-10. 6 heat exhaustion, 2 elderly collapses.', 'I-10', 8),
      () => generateSensorSignal('Temperature sensor I-10 residential', 'I-10', 47.2, 42),
      () => generateSocialSignal('No water, no electricity in I-10/3! People dying in heat! #HeatEmergency', 'I-10', 'critical'),
    ]
  },
  {
    id: 'conflicting-signals', name: 'Conflicting Signal Analysis', icon: '⚠️🔍',
    desc: 'Social media reports explosion in Blue Area but sensors show nothing.',
    tags: ['false positive', 'verification', 'misinformation'],
    signals: [
      () => generateSocialSignal('BREAKING: Huge explosion in Blue Area! Smoke visible! 🚨🚨', 'Blue Area', 'critical'),
      () => generateSocialSignal('Explosion in Blue Area! I heard a loud bang!', 'Blue Area', 'critical'),
      () => generateSocialSignal('RT: Massive blast in Blue Area. Unconfirmed casualties.', 'Blue Area', 'critical'),
      () => generateSensorSignal('Seismic/acoustic sensor Blue Area', 'Blue Area', 0.3, 2.0),
      () => generateSensorSignal('Air quality sensor Blue Area', 'Blue Area', 45, 150),
      () => generateTrafficSignal('Normal traffic flow in Blue Area. No anomalies.', 'Blue Area', 35),
      () => generateEmergencySignal('2 calls about loud noise in Blue Area. Callers uncertain.', 'Blue Area', 2),
      () => generateFieldReport('Field team: VERIFIED transformer explosion at grid station. Small fire contained. No casualties. Social media exaggerated.', 'Blue Area', true),
    ]
  },
  {
    id: 'api-failure', name: 'Degraded Mode: API Failures', icon: '🔌❌',
    desc: 'Weather and traffic APIs go down during an emerging crisis.',
    tags: ['robustness', 'fallback', 'degraded mode'],
    signals: [
      () => generateSocialSignal('Roads flooding near F-10 Markaz. Rain non-stop for 3 hours!', 'F-10', 'high'),
      () => generateSocialSignal('Water entering shops in F-10! Call rescue 1122!', 'F-10', 'critical'),
      () => generateEmergencySignal('Increased calls from F-10. Waterlogging and power failures.', 'F-10', 9),
      () => ({ id: ++signalId, type: 'system', icon: '⚠️', source: 'System Alert', text: 'Weather API TIMEOUT — Using cached forecast from 2hrs ago.', location: 'System', urgency: 'warning', timestamp: ts(), credibility: 0.5, tags: ['api-failure'], isSystemAlert: true }),
      () => ({ id: ++signalId, type: 'system', icon: '⚠️', source: 'System Alert', text: 'Traffic API rate limit exceeded. Using historical patterns.', location: 'System', urgency: 'warning', timestamp: ts(), credibility: 0.4, tags: ['api-failure'], isSystemAlert: true }),
      () => generateSensorSignal('Water level sensor F-10 drain', 'F-10', 3.8, 2.5),
      () => generateFieldReport('Confirmed waterlogging in F-10 Markaz. Depth ~2ft in low areas.', 'F-10', true),
    ]
  },
  {
    id: 'cascade-evacuation', name: 'Evacuation Cascade', icon: '🚨🚗',
    desc: 'Public alert causes evacuation congestion requiring staged response.',
    tags: ['evacuation', 'congestion cascade', 'staged response'],
    signals: [
      () => generateSensorSignal('Gas leak detector H-9 industrial', 'H-9', 850, 200),
      () => generateEmergencySignal('URGENT: Gas smell in H-9 industrial area. Workers evacuating.', 'H-9', 18),
      () => generateSocialSignal('Gas leak in H-9! Factory area evacuating! Strong chemical smell!', 'H-9', 'critical'),
      () => generateFieldReport('HAZMAT confirms gas leak at H-9. Evacuation radius: 1.5km.', 'H-9', true),
      () => generateTrafficSignal('CRITICAL congestion on H-9 exits. Emergency vehicles blocked.', 'H-9', 98),
      () => generateSocialSignal('Stuck in traffic leaving H-9! Nobody moving!', 'H-9', 'high'),
      () => generateTrafficSignal('Congestion spreading to G-9 and I-8. Travel times 4x normal.', 'G-9', 85),
    ]
  },
  {
    id: 'cinematic-hackathon', name: '🏆 Hackathon Cinematic Demo', icon: '🎬👑',
    desc: 'An ultra-immersive smart city crisis simulation. Shows full timeline of heavy storm -> social panic -> AI commander directives -> animated dispatch -> containment.',
    tags: ['cinematic', 'hackathon-winner', 'all-features'],
    signals: [
      () => generateWeatherSignal('URGENT: Torrential cloudburst warning for Islamabad G-10 and G-11. Extreme precipitation expected.', 'G-10', 'extreme'),
      () => generateSocialSignal('Winds are picking up in G-10, sky is pitch black! Extreme rain starting! #IslamabadStorm', 'G-10', 'medium'),
      () => generateSensorSignal('G-10 Nullah Drainage Sensor', 'G-10', 1.8, 2.5),
      () => generateEmergencySignal('Citizen report: G-10 sector streets are starting to accumulate heavy water.', 'G-10', 4),
      () => generateSocialSignal('OMG G-10 Markaz is completely flooded! Cars are submerged! People are trapped!', 'G-10', 'high'),
      () => generateTrafficSignal('Khayaban-e-Iqbal near Sector G-10 is completely gridlocked. Congestion 99%.', 'G-10', 98),
      () => generateSensorSignal('G-10 Nullah Drainage Sensor', 'G-10', 4.8, 2.5),
      () => generateSocialSignal('Flash flooding has hit G-10 houses! Basement apartments are filled with water! We need help!', 'G-10', 'critical'),
      () => generateFieldReport('HAZMAT & First Responder: Rapid boundary expansion of waterlogging observed. Nullah overflowing. Need immediate evacuations.', 'G-10', true)
    ]
  }
];

export const AGENTS = [
  { id: 'fusion', name: 'Signal Fusion', icon: '🔗', status: 'idle' },
  { id: 'classifier', name: 'Crisis Classifier', icon: '🏷️', status: 'idle' },
  { id: 'predictor', name: 'Severity Predictor', icon: '📈', status: 'idle' },
  { id: 'allocator', name: 'Resource Allocator', icon: '📦', status: 'idle' },
  { id: 'simulator', name: 'Impact Simulator', icon: '🧪', status: 'idle' },
  { id: 'notifier', name: 'Stakeholder Notifier', icon: '📢', status: 'idle' },
  { id: 'verifier', name: 'Verification Agent', icon: '🔍', status: 'idle' },
];
