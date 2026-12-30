import { defineConfig } from "vite";

export default defineConfig({
  server: {
    fs: {
      // Keep Vite's default exclusions and protect local pharmacy records.
      deny: [
        ".env", ".env.*", "*.{crt,pem,key,p12,pfx,cer,der}", ".npmrc", ".yarnrc.yml",
        "**/.git/**", "**/data/**", "*.sqlite*", "db.json", "db.json.*",
      ],
    },
    watch: { ignored: ["**/data/**"] },
    proxy: {
      "/api": "http://127.0.0.1:3001",
    },
  },
});
