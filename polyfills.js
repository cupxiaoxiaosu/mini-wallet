// Polyfills for React Native to support @solana/web3.js
import { Buffer } from 'buffer';

// Make Buffer available globally
global.Buffer = Buffer;

// Add process polyfill
if (typeof global.process === 'undefined') {
  global.process = {};
}
if (typeof global.process.env === 'undefined') {
  global.process.env = {};
}
if (typeof global.process.version === 'undefined') {
  global.process.version = 'v16.0.0';
}

// Add crypto.getRandomValues if not available
if (typeof global.crypto === 'undefined') {
  global.crypto = {};
}
if (typeof global.crypto.getRandomValues === 'undefined') {
  global.crypto.getRandomValues = (array) => {
    for (let i = 0; i < array.length; i++) {
      array[i] = Math.floor(Math.random() * 256);
    }
    return array;
  };
}

// Export an empty object to make this a module
export {};

