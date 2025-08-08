const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

module.exports = {
  ...config,
  server: {
    port: 8081,
    host: '0.0.0.0', // Bind to all network interfaces
  },
}; 