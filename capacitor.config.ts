import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'cm.kikevent.app',
  appName: 'KikEvent',
  webDir: 'www',
  android: {
    allowMixedContent: true,
  },
};

export default config;
