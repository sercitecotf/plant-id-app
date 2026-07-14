import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.identificaplanta.app",
  appName: "Identifica tu Planta",
  webDir: "www",
  server: {
    url: "https://plant-id-app-rho.vercel.app",
    cleartext: false,
  },
};

export default config;
