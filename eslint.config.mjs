import boundaries from "eslint-plugin-boundaries";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * app → features → components → lib → config.
 * Tiap domain features adalah elemen terpisah: boleh impor internal domainnya
 * sendiri, tidak boleh saling mengimpor antar domain.
 */
const featureTypes = [
  "features-profile",
  "features-work",
  "features-experience",
  "features-journal",
  "features-contact",
];

const boundaryPolicies = [
  {
    from: { element: { type: "app" } },
    allow: [
      {
        to: {
          element: { type: `{${[...featureTypes, "components", "lib", "config"].join(",")}}` },
        },
      },
    ],
  },
  ...featureTypes.map((type) => ({
    from: { element: { type } },
    allow: [{ to: { element: { type: `{${type},components,lib,config}` } } }],
  })),
  {
    from: { element: { type: "components" } },
    allow: [{ to: { element: { type: "{lib,config}" } } }],
  },
  {
    from: { element: { type: "lib" } },
    allow: [{ to: { element: { type: "{config,content}" } } }],
  },
  {
    from: { element: { type: "content" } },
    allow: [{ to: { element: { type: "lib" } } }],
  },
];

const config = [
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "public/**", "playwright-report/**"],
  },
  ...nextVitals,
  ...nextTs,
  {
    plugins: { boundaries },
    settings: {
      "boundaries/elements": [
        { type: "app", pattern: "src/app/**" },
        ...featureTypes.map((type) => ({
          type,
          pattern: `src/features/${type.replace("features-", "")}/**`,
        })),
        { type: "components", pattern: "src/components/**" },
        { type: "lib", pattern: "src/lib/**" },
        { type: "config", pattern: "src/config/**" },
        { type: "content", pattern: "src/content/**" },
      ],
      "boundaries/ignore": ["**/*.test.ts", "**/*.test.tsx"],
    },
    rules: {
      "boundaries/dependencies": ["error", { default: "disallow", policies: boundaryPolicies }],
      "boundaries/no-unknown-dependencies": "error",
      "no-console": ["error", { allow: ["error"] }],
      "no-restricted-imports": [
        "error",
        {
          paths: [
            { name: "axios", message: "Gunakan fetch bawaan platform." },
            { name: "moment", message: "Gunakan Intl lewat lib/utils/format-date." },
          ],
        },
      ],
    },
  },
];

export default config;
