import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { pageDescriptions } from './src/pageDescriptions'
import { pageTitles } from './src/pageTitles'
import { competitionDate, competitionDirections, eventJson, competitionDateLabel, competitionTitle, competitionVenue } from './src/competitionDetails'

function descriptionTag(description: string) {
  const content = description.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  return `<meta name="description" content="${content}" />`
}

function pageDescriptionHtml(): Plugin {
  const homeTag = descriptionTag(pageDescriptions['/'])
  return {
    name: 'page-description-html',
    transformIndexHtml(html) {
      return html.replace('<!-- page-description -->', () => homeTag)
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        if (!process.env.VERCEL) return
        const index = bundle['index.html']
        if (index?.type !== 'asset' || typeof index.source !== 'string' || !index.source.includes(homeTag)) {
          this.error('Could not find the homepage description in the built HTML')
        }
        const origin = 'https://www.nakshatrauw.com'
        const html = index.source
        const withCanonical = (page: string, path: string) =>
          page.replace('</head>', () => '  <link rel="canonical" href="' + origin + path + '" />\n  </head>')
        const homeContent = [
          '<main class="container text-center py-5">',
          '  <h1>' + competitionTitle + '</h1>',
          '  <p><time datetime="' + competitionDate + '">' + competitionDateLabel + '</time><br />' + competitionVenue + '</p>',
          '  <p>' + competitionDirections + '</p>',
          '  <script type="application/ld+json">' + eventJson + '</script>',
          '</main>',
        ].join('\n')
        const appRoot = '<div id="root"></div>'
        if (!html.includes(appRoot)) this.error('Could not find the React root in the built HTML')
        index.source = withCanonical(html, '/').replace(appRoot, () => '<div id="root">' + homeContent + '</div>')
        const paths = Object.keys(pageDescriptions) as (keyof typeof pageDescriptions)[]
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...paths.map(path => '  <url><loc>' + origin + path + '</loc></url>'),
            '</urlset>',
            '',
          ].join('\n'),
        })
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n',
        })
        for (const path of paths) {
          if (path === '/') continue
          this.emitFile({
            type: 'asset',
            fileName: `${path.slice(1)}.html`,
            source: withCanonical(html, path)
              .replace(homeTag, () => descriptionTag(pageDescriptions[path]))
              .replace(/<title>[^<]*<\/title>/, () => '<title>' + pageTitles[path] + '</title>'),
          })
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageDescriptionHtml()],
  base: process.env.VERCEL ? '/' : '/NakshatraWebsite/',
})
