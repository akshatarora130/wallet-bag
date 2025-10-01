import { defineManifest } from '@crxjs/vite-plugin';
import pkg from './package.json';

export default defineManifest({
  manifest_version: 3,
  name: pkg.name,
  version: pkg.version,
  icons: {
    48: 'public/wallet-bag.png',
  },
  action: {
    default_icon: {
      48: 'public/wallet-bag.png',
    },
    default_popup: 'src/popup/index.html',
  },
  permissions: ['sidePanel', 'contentSettings', 'tabs', 'storage'],
  content_scripts: [
    {
      js: ['src/content/main.tsx'],
      matches: ['https://*/*'],
    },
  ],
  side_panel: {
    default_path: 'src/sidepanel/index.html',
  },
  web_accessible_resources: [
    {
      resources: ['src/onboarding/index.html'],
      matches: ['<all_urls>'],
    },
  ],
});
