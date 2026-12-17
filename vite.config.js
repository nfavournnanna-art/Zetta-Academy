import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/Zetta-Academy/", // Must match exact capitalization of your GitHub repo!
});
