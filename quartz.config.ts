import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Alex Davis — tech projects blog
 *
 * Content lives in `content/` as Obsidian-flavored Markdown.
 * Only notes with `publish: true` in frontmatter are published.
 *
 * Custom domain later: change `baseUrl` to the bare domain (no https://, no trailing slash)
 * and add Plugin.CNAME() to the emitters list. See README.md.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Alex Davis",
    pageTitleSuffix: " · tech projects",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "alexdavis9433.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "published",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: false,
      typography: {
        header: "Schibsted Grotesk",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#f7f6f3",
          lightgray: "#e4e1da",
          gray: "#b0aaa0",
          darkgray: "#3f3c38",
          dark: "#1f1d1a",
          secondary: "#2c5f6e",
          tertiary: "#3d7a6a",
          highlight: "rgba(44, 95, 110, 0.12)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#16181c",
          lightgray: "#2c3138",
          gray: "#6b7280",
          darkgray: "#d5d8de",
          dark: "#eef0f3",
          secondary: "#7eb0c0",
          tertiary: "#7dbaa8",
          highlight: "rgba(126, 176, 192, 0.15)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts(), Plugin.ExplicitPublish()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
        rssLimit: 50,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
