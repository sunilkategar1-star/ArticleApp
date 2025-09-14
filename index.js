/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import 'react-native-get-random-values';
import { createHash } from 'react-native-quick-crypto';
import { Buffer } from 'buffer';

if (!global.Buffer) {
  global.Buffer = Buffer;
}


// Add global.crypto if missing
if (!global.crypto) {
  global.crypto = {};
}

// Polyfill subtle if missing
if (!global.crypto.subtle) {
  global.crypto.subtle = {
    digest: async (algorithm, data) => {
      let algo = algorithm.toLowerCase();

      if (algo === 'sha-256') {
        const hash = createHash('sha256');
        hash.update(Buffer.from(data));
        return hash.digest().buffer;
      }

      throw new Error(`Algorithm not supported: ${algorithm}`);
    },
  };
}

AppRegistry.registerComponent(appName, () => App);
