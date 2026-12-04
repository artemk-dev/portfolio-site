import type { APIRoute } from 'astro';
import { getIcon } from '../data/icons';
import { contacts, infrastructure, person, projects, promotedSite, siteMeta, stack, stats } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.href ?? 'https://artemk.dev/';
  const stackNames = stack.map(slug => getIcon(slug).title);

  const projectLines = projects.map(project => {
    const links = [
      project.url ? `[Live](${project.url})` : null,
      `[Source](${project.repo})`,
    ]
      .filter(Boolean)
      .join(' · ');
    return `- **${project.title}**: ${project.description} (${project.tags.join(', ')}) — ${links}`;
  });

  const infraLayerLines = infrastructure.layers.map(
    (layer, index) => `${index + 1}. **${layer.name}**: ${layer.role}`,
  );

  const infraDetailLines = infrastructure.details.map(
    detail => `- **${detail.title}**: ${detail.text}`,
  );

  const statLines = stats.map(stat => `- ${stat.label}: ${stat.value}`);

  const contactLines = contacts.map(contact => `- [${contact.label}](${contact.href})`);

  const body = [
    `# ${siteMeta.name} — ${person.name} (${person.alternateNames[0]})`,
    '',
    `> ${person.name} (also known as ${person.alternateNames[0]} and ${siteMeta.alternateNames[1]}) is a Ukrainian ${person.jobTitle.toLowerCase()} based in ${person.city}, ${person.country}. [${siteMeta.name}](${siteUrl}) is his personal developer portfolio, showcasing web projects, technical stack, and self-hosted homelab infrastructure. He also operates [${promotedSite.domain}](${promotedSite.url}), providing local PC help, tech support, home server/NAS setup, Wi-Fi setup, and small-business websites in ${person.city}.`,
    '',
    '## Identity & Sites',
    '',
    `- **Name**: ${person.name} (also spelled ${person.alternateNames[0]}; handle: ${siteMeta.alternateNames[1]} / ${person.alternateNames[3]})`,
    `- **Role**: ${person.jobTitle}`,
    `- **Location**: ${person.city}, ${person.country}`,
    `- **Languages**: ${person.languages.join(', ')}`,
    `- **Developer portfolio**: [${siteMeta.name}](${siteUrl})`,
    `- **Oslo tech help & small-business websites (Norwegian)**: [${promotedSite.domain}](${promotedSite.url})`,
    `- **Oslo tech help & small-business websites (English)**: [${promotedSite.domain}/en](${promotedSite.englishUrl})`,
    `- **Relationship**: ${siteMeta.alternateNames[0]} and ${promotedSite.domain} belong to the same individual (${person.name} / ${person.alternateNames[0]}).`,
    '',
    '## Summary Metrics',
    '',
    ...statLines,
    '',
    '## Technical Stack',
    '',
    stackNames.join(', '),
    '',
    '## Featured Projects',
    '',
    ...projectLines,
    '',
    '## Local Services in Oslo (artemk.no)',
    '',
    `${promotedSite.description} Fixed prices upfront, pay when it works.`,
    '',
    ...promotedSite.services.map(service => `- ${service}`),
    '',
    `- [Oslo services in Norwegian](${promotedSite.url}): Main service site for PC help, tech support, and websites in Oslo`,
    `- [Oslo services in English](${promotedSite.englishUrl}): English version with full service list and fixed prices`,
    '',
    '## Self-Hosted Homelab Infrastructure',
    '',
    'All personal projects and this portfolio run on a single self-managed server built and maintained by Artyom.',
    '',
    '### Request Path',
    '',
    ...infraLayerLines,
    '',
    '### Operations & Hardware',
    '',
    ...infraDetailLines,
    '',
    '## Contact & Verified Profiles',
    '',
    ...contactLines,
    `- [${promotedSite.domain} (Norwegian)](${promotedSite.url})`,
    `- [${promotedSite.domain} (English)](${promotedSite.englishUrl})`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
