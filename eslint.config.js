export default [
  { ignores: ["dist/**", ".preview-dist/**", ".skills/**"] },
  {
    files: ["**/*.js"],
    languageOptions: { globals: { document: "readonly", process: "readonly" } },
    rules: {
      "no-undef": "error",
      "no-unused-vars": "error",
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      eqeqeq: "error",
    },
  },
];
