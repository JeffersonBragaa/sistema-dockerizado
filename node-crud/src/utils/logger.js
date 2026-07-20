// src/utils/logger.js
const logger = {
  info: (message, meta = {}) => {
    console.info(JSON.stringify({ level: 'INFO', message, timestamp: new Date().toISOString(), ...meta }));
  },
  warn: (message, meta = {}) => {
    console.warn(JSON.stringify({ level: 'WARN', message, timestamp: new Date().toISOString(), ...meta }));
  },
  error: (message, error = null) => {
    const errorDetails = error ? { name: error.name, message: error.message, stack: error.stack } : {};
    console.error(JSON.stringify({ level: 'ERROR', message, timestamp: new Date().toISOString(), ...errorDetails }));
  }
};

module.exports = logger;
