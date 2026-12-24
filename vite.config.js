import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Zetta-Academy/", // Must match exact capitalization of your GitHub repo!
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "react-vendor",
              test: /node_modules[\\/](react|react-dom|react-router-dom)/,
              priority: 20,
            },
            {
              name: "vendor",
              test: /node_modules/,
              minSize: 100000, // 100 kB
              maxSize: 250000, // 250 kB cap per chunk
              priority: 10,
            },
          ],
        },
      },
    },
  },
});

groups: [
  {
    name: "react-vendor",
    test: /node_modules[\\/](react|react-dom|react-router-dom)/,
    priority: 20,
  },
  {
    name: "icons-vendor",
    test: /node_modules[\\/](lucide-react|react-icons)/,
    priority: 15,
  },
  {
    name: "vendor",
    test: /node_modules/,
    minSize: 100000,
    maxSize: 250000,
    priority: 10,
  },
];
