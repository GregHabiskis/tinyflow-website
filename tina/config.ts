import { defineConfig, type TinaField } from "tinacms";

const branch =
  process.env.TINA_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  process.env.CF_PAGES_BRANCH ||
  "main";

const text = (name: string, label: string): TinaField => ({
  name, label, type: "string", required: true,
});

const prose = (name: string, label: string): TinaField => ({
  name, label, type: "string", required: true, ui: { component: "textarea" },
});

const image = (name: string, label: string): TinaField => ({
  name, label, type: "image", required: true,
});

const list = (name: string, label: string, fields: TinaField[]): TinaField => ({
  name, label, type: "object", list: true, fields,
});

const links = () => [text("label", "Label"), text("href", "URL")];

export default defineConfig({
  branch,
  clientId: process.env.TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { publicFolder: "public", outputFolder: "admin" },
  media: { tina: { publicFolder: "public", mediaRoot: "media" } },
  schema: {
    collections: [
      {
        name: "site",
        label: "Site",
        path: "content",
        format: "json",
        match: { include: "site" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          text("brand", "Brand"),
          image("logo", "Logo"),
          text("title", "Page title"),
          prose("description", "Page description"),
          text("headline", "Headline"),
          prose("intro", "Introduction"),
          text("cta", "Call to action"),
          text("ctaHref", "Call to action URL"),
          text("menuLabel", "Menu label"),
          list("nav", "Navigation links", links()),
          list("footer", "Footer links", links()),
          image("heroImage", "Hero poster"),
          { name: "heroVideo", label: "Hero video URL (optional)", type: "string" },
          text("heroAlt", "Hero description"),
          text("playLabel", "Play button label"),
          text("pauseLabel", "Pause button label"),
          text("featuresTitle", "Features title"),
          list("features", "Features", [
            text("title", "Title"), prose("body", "Body"), image("image", "Image"),
            text("alt", "Image alt text"),
          ]),
          text("statsTitle", "Stats title"),
          prose("statsNote", "Stats note"),
          list("stats", "Stats", [text("value", "Value"), text("label", "Label")]),
          text("downloadsTitle", "Downloads title"),
          prose("downloadsIntro", "Downloads introduction"),
          list("downloads", "Downloads", [
            text("label", "Label"), text("platform", "Platform"),
            text("detail", "Detail"), text("href", "URL"),
          ]),
          text("faqTitle", "FAQ title"),
          list("faqs", "FAQs", [text("question", "Question"), prose("answer", "Answer")]),
          text("closingTitle", "Closing title"),
          prose("closingText", "Closing text"),
        ],
      },
      {
        name: "page",
        label: "Pages",
        path: "content/pages",
        format: "json",
        match: { include: "{about,terms,privacy}" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { ...text("title", "Title"), type: "string", isTitle: true },
          prose("description", "Description"),
          list("sections", "Sections", [text("heading", "Heading"), prose("body", "Body")]),
        ],
      },
    ],
  },
});
