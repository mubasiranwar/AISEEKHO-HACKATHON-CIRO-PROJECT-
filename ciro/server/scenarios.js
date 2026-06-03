// Server-side scenarios - generates signal objects for each scenario
let signalId = 1000;
const ts = () => new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

function social(text, location, urgency = 'medium') {
  return { id: ++signalId, type: 'social', icon: '🐦', source: 'Social Media', text, location, urgency, timestamp: ts(), credibility: urgency === 'high' ? 0.6 : 0.45, geolocationConf: 0.5 + Math.random() * 0.3, mentionVelocity: Math.floor(5 + Math.random() * 50), tags: [] };
}
function weather(text, location, severity = 'warning') {
  return { id: ++signalId, type: 'weather', icon: '🌧️', source: 'Weather API', text, location, urgency: severity === 'extreme' ? 'critical' : severity, timestamp: ts(), credibility: 0.92, geolocationConf: 0.95, tags: ['weather'] };
}
function traffic(text, location, congestion = 70) {
  return { id: ++signalId, type: 'traffic', icon: '🚗', source: 'Traffic API', text, location, urgency: congestion > 85 ? 'high' : 'medium', timestamp: ts(), credibility: 0.88, geolocationConf: 0.9, tags: ['traffic'] };
}
function emergency(text, location, freq = 5) {
  return { id: ++signalId, type: 'emergency', icon: '📞', source: 'Emergency Calls', text, location, urgency: freq > 10 ? 'critical' : freq > 5 ? 'high' : 'medium', timestamp: ts(), credibility: 0.85, geolocationConf: 0.7, tags: ['emergency'] };
}
function sensor(text, location, reading, threshold) {
  return { id: ++signalId, type: 'sensor', icon: '📊', source: 'IoT Sensor', text: `${text} — Reading: ${reading} (Threshold: ${threshold})`, location, urgency: reading > threshold ? 'high' : 'low', timestamp: ts(), credibility: 0.95, geolocationConf: 0.98, sensorReading: reading, sensorThreshold: threshold, tags: ['sensor'] };
}
function field(text, location, verified = false) {
  return { id: ++signalId, type: 'field', icon: '📋', source: 'Field Report', text, location, urgency: 'high', timestamp: ts(), credibility: verified ? 0.9 : 0.7, geolocationConf: 0.85, verified, tags: ['field'] };
}

const scenarios = {
  'dual-crisis': {
    name: 'Dual Crisis: Flood + Heatwave',
    signals: [
      () => social('Streets flooded in G-10 Markaz! Water everywhere!', 'G-10', 'high'),
      () => social('Heavy rain causing water logging near G-10/4.', 'G-10', 'high'),
      () => weather('EXTREME RAINFALL: 85mm/hr. Flash flood risk HIGH for G-10.', 'G-10', 'extreme'),
      () => traffic('Severe congestion near G-10. Speed 5km/h.', 'G-10', 92),
      () => emergency('Multiple flood calls from G-10. Elderly trapped.', 'G-10', 14),
      () => sensor('Water level sensor G-10 Nullah', 'G-10', 4.2, 2.5),
      () => field('CONFLICTING: Burst water main at G-10/3, NOT flood. Pipe visible.', 'G-10', false),
      () => social('So hot in I-10! Neighbor collapsed. No electricity!', 'I-10', 'high'),
      () => weather('HEAT ADVISORY: 46°C in I-10. Dangerously high.', 'I-10', 'extreme'),
      () => emergency('Heat-related calls from I-10. 6 heat exhaustion cases.', 'I-10', 8),
      () => sensor('Temperature sensor I-10', 'I-10', 47.2, 42),
      () => social('No water, no electricity in I-10! People dying!', 'I-10', 'critical'),
    ]
  },
  'conflicting-signals': {
    name: 'Conflicting Signal Analysis',
    signals: [
      () => social('BREAKING: Explosion in Blue Area! Smoke visible!', 'Blue Area', 'critical'),
      () => social('Explosion in Blue Area! Loud bang!', 'Blue Area', 'critical'),
      () => social('Massive blast in Blue Area. Unconfirmed casualties.', 'Blue Area', 'critical'),
      () => sensor('Seismic sensor Blue Area', 'Blue Area', 0.3, 2.0),
      () => sensor('Air quality Blue Area', 'Blue Area', 45, 150),
      () => traffic('Normal traffic in Blue Area.', 'Blue Area', 35),
      () => emergency('2 calls about loud noise. Callers uncertain.', 'Blue Area', 2),
      () => field('VERIFIED: Transformer explosion. Small fire contained. No casualties.', 'Blue Area', true),
    ]
  },
  'api-failure': {
    name: 'Degraded Mode: API Failures',
    signals: [
      () => social('Roads flooding near F-10!', 'F-10', 'high'),
      () => social('Water entering shops in F-10!', 'F-10', 'critical'),
      () => emergency('Increased calls from F-10. Waterlogging.', 'F-10', 9),
      () => ({ id: ++signalId, type: 'system', icon: '⚠️', source: 'System', text: 'Weather API TIMEOUT.', location: 'System', urgency: 'warning', timestamp: ts(), credibility: 0.5, isSystemAlert: true, tags: [] }),
      () => ({ id: ++signalId, type: 'system', icon: '⚠️', source: 'System', text: 'Traffic API rate limited.', location: 'System', urgency: 'warning', timestamp: ts(), credibility: 0.4, isSystemAlert: true, tags: [] }),
      () => sensor('Water level F-10', 'F-10', 3.8, 2.5),
      () => field('Confirmed waterlogging F-10 Markaz. Depth ~2ft.', 'F-10', true),
    ]
  },
  'cascade-evacuation': {
    name: 'Evacuation Cascade',
    signals: [
      () => sensor('Gas leak H-9 industrial', 'H-9', 850, 200),
      () => emergency('Gas smell H-9. Workers evacuating.', 'H-9', 18),
      () => social('Gas leak H-9! Evacuating!', 'H-9', 'critical'),
      () => field('HAZMAT confirms gas leak. Evacuation 1.5km.', 'H-9', true),
      () => traffic('CRITICAL congestion H-9 exits.', 'H-9', 98),
      () => social('Stuck in H-9 traffic!', 'H-9', 'high'),
      () => traffic('Congestion spreading to G-9, I-8.', 'G-9', 85),
    ]
  },
  'cinematic-hackathon': {
    name: '🏆 Hackathon Cinematic Demo',
    signals: [
      () => weather('URGENT: Torrential cloudburst warning for Islamabad G-10 and G-11. Extreme precipitation expected.', 'G-10', 'extreme'),
      () => social('Winds are picking up in G-10, sky is pitch black! Extreme rain starting! #IslamabadStorm', 'G-10', 'medium'),
      () => sensor('G-10 Nullah Drainage Sensor', 'G-10', 1.8, 2.5),
      () => emergency('Citizen report: G-10 sector streets are starting to accumulate heavy water.', 'G-10', 4),
      () => social('OMG G-10 Markaz is completely flooded! Cars are submerged! People are trapped!', 'G-10', 'high'),
      () => traffic('Khayaban-e-Iqbal near Sector G-10 is completely gridlocked. Congestion 99%.', 'G-10', 98),
      () => sensor('G-10 Nullah Drainage Sensor', 'G-10', 4.8, 2.5),
      () => social('Flash flooding has hit G-10 houses! Basement apartments are filled with water! We need help!', 'G-10', 'critical'),
      () => field('HAZMAT & First Responder: Rapid boundary expansion of waterlogging observed. Nullah overflowing. Need immediate evacuations.', 'G-10', true)
    ]
  }
};

export default scenarios;
