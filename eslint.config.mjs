import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default [
  ...nextCoreWebVitals,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      // Added by eslint-config-next 16.4. Those two rules flag patterns this
      // codebase already had (setState in effects, closures reading stale
      // bindings). Kept as warnings so the debt stays visible; fixing them is
      // its own refactor and not a lint-config change.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
    },
  },
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "public/workbox-*.js",
    ],
  },
];
