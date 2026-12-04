import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.href ?? 'https://artemk.dev/';
  const sitemapUrl = new URL('sitemap.xml', siteUrl).href;
  const llmsUrl = new URL('llms.txt', siteUrl).href;

  const body = [
    '# Allow all search engines and AI assistants',
    'User-agent: *',
    'Allow: /',
    '',
    '# Explicitly welcome major AI search and retrieval crawlers',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Claude-SearchBot',
    'Allow: /',
    '',
    'User-agent: Claude-User',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${sitemapUrl}`,
    `# LLM-friendly summary: ${llmsUrl}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
