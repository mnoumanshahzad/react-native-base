#!/usr/bin/env node

const os = require('os');

function getLocalIPAddress() {
  const interfaces = os.networkInterfaces();
  
  // Priority order for network interfaces
  const priorityInterfaces = ['eth0', 'en0', 'wlan0', 'Wi-Fi', 'Ethernet'];
  
  // First try priority interfaces
  for (const priorityName of priorityInterfaces) {
    if (interfaces[priorityName]) {
      for (const interface of interfaces[priorityName]) {
        if (interface.family === 'IPv4' && !interface.internal) {
          return interface.address;
        }
      }
    }
  }
  
  // Fallback to any non-internal IPv4 interface
  for (const name of Object.keys(interfaces)) {
    // Skip Docker interfaces
    if (name.includes('docker') || name.includes('veth')) {
      continue;
    }
    
    for (const interface of interfaces[name]) {
      if (interface.family === 'IPv4' && !interface.internal) {
        return interface.address;
      }
    }
  }
  
  return null;
}

const localIP = getLocalIPAddress();

if (localIP) {
  console.log('\n📱 To connect from your phone:');
  console.log(`   Use this IP address: ${localIP}`);
  console.log(`   Expo Go URL: exp://${localIP}:8081`);
  console.log('\n🔗 Alternative connection methods:');
  console.log('   - Scan the QR code in Expo Go app');
  console.log('   - Use tunnel mode: npm run start:tunnel');
  console.log('   - Use LAN mode: npm run start:lan');
} else {
  console.log('❌ Could not determine local IP address');
  console.log('   Try using tunnel mode: npm run start:tunnel');
} 