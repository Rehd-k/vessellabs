import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/component/3d/**/*.{ts,tsx}"],
    rules: {
      // Three.js / R3F mutate camera, materials, and Object3D graphs in-place.
      "react-hooks/immutability": "off",
      // Capability / media-query probes hydrate after mount.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  {
    files: [
      "app/configure/page.tsx",
      "app/component/QuantumScene.tsx",
      "app/component/ContactFab.tsx",
    ],
    rules: {
      // localStorage / media-query hydration after mount.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "migrations/**",
    "prisma/contract.d.ts",
  ]),
]);

export default eslintConfig;
