export const mockAlerts = [
    { id: 1, timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(), src_ip: "198.51.100.23", attack_class: "Exploit", technique: { id: "T1190", name: "Exploit Public-Facing App" }, confidence: 92, status: "Mitigated" },
    { id: 2, timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(), src_ip: "203.0.113.15", attack_class: "DDoS", technique: { id: "T1498", name: "Network Denial of Service" }, confidence: 98, status: "Mitigated" },
    { id: 3, timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString(), src_ip: "192.0.2.88", attack_class: "Reconnaissance", technique: { id: "T1595", name: "Active Scanning" }, confidence: 65, status: "In Progress" },
    { id: 4, timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString(), src_ip: "198.51.100.101", attack_class: "Credential Access", technique: { id: "T1110", name: "Brute Force" }, confidence: 88, status: "Mitigated" },
    { id: 5, timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(), src_ip: "203.0.113.42", attack_class: "Exploit", technique: { id: "T1212", name: "Exploitation for Credential Access" }, confidence: 75, status: "Ignored" },
    { id: 6, timestamp: new Date(Date.now() - 18 * 60 * 1000).toISOString(), src_ip: "192.0.2.140", attack_class: "Discovery", technique: { id: "T1057", name: "Process Discovery" }, confidence: 50, status: "In Progress" },
    { id: 7, timestamp: new Date(Date.now() - 22 * 60 * 1000).toISOString(), src_ip: "198.51.100.23", attack_class: "Exploit", technique: { id: "T1190", name: "Exploit Public-Facing App" }, confidence: 94, status: "Mitigated" },
  ];
  
  export const mockMitigations = [
      { id: 1, ip: "198.51.100.23", reason: "T1190 Exploit attempt", confidence: 92, ttl: "10 min", status: "Active" },
      { id: 2, ip: "203.0.113.15", reason: "T1498 DDoS Detected", confidence: 98, ttl: "60 min", status: "Active" },
      { id: 3, ip: "198.51.100.101", reason: "T1110 Brute Force", confidence: 88, ttl: "30 min", status: "Active" },
      { id: 4, ip: "198.51.100.23", reason: "T1190 Exploit attempt", confidence: 94, ttl: "10 min", status: "Expired" },
  ];
  
  export const attAndCkTechniques = {
      "Reconnaissance": ["T1595"],
      "Initial Access": ["T1190"],
      "Execution": [],
      "Persistence": [],
      "Credential Access": ["T1110", "T1212"],
      "Discovery": ["T1057"],
      "C2": [],
      "Impact": ["T1498"]
  };
  
  export const geoIpData = {
      "198.51.100.23": { country: "Russia", coords: { lat: 55.75, lon: 37.61 }, attacks: 2 },
      "203.0.113.15": { country: "China", coords: { lat: 39.90, lon: 116.40 }, attacks: 1 },
      "192.0.2.88": { country: "Brazil", coords: { lat: -15.79, lon: -47.88 }, attacks: 1 },
      "198.51.100.101": { country: "Iran", coords: { lat: 35.68, lon: 51.38 }, attacks: 1 },
      "203.0.113.42": { country: "USA", coords: { lat: 38.90, lon: -77.03 }, attacks: 1 },
      "192.0.2.140": { country: "Nigeria", coords: { lat: 9.07, lon: 7.49 }, attacks: 1 },
  };
  
  export const summaryData = {
      alertsByTechnique: [
          { name: 'Exploits', count: 3 },
          { name: 'DDoS', count: 1 },
          { name: 'Recon', count: 1 },
          { name: 'Brute Force', count: 1 },
          { name: 'Discovery', count: 1 },
      ],
      actionsTaken: [
          { name: 'Blocked IPs', value: 3 },
          { name: 'WAF Rules', value: 1 },
          { name: 'DDoS Profile', value: 1 },
      ],
      topAttackers: [
          { ip: "198.51.100.23", count: 2 },
          { ip: "203.0.113.15", count: 1 },
          { ip: "192.0.2.88", count: 1 },
          { ip: "198.51.100.101", count: 1 },
          { ip: "203.0.113.42", count: 1 },
      ]
  };
  
  export const PIE_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'];
  