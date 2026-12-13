"use client";

// The Sanity Studio that runs at /studio on the site. Sign in there with your
// Sanity account to write and publish Insights.

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes/post";

export default defineConfig({
  basePath: "/studio",
  title: "Vici",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [structureTool()],
});
