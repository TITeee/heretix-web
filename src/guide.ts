export interface GuidePageLink {
  slug: string;
  title: string;
}

// The guide's pages, in reading order. The side menu and the links at the end of a page use it.
export const guide: GuidePageLink[] = [
  { slug: 'collect', title: 'Collect from a server' },
  { slug: 'import', title: 'Import and scan' },
  { slug: 'alerts', title: 'Read the alerts' },
  { slug: 'triage', title: 'Decide what to do' },
  { slug: 'fix', title: 'Fix and confirm' },
];

// Pages that stand alone, after the guide: in any order, for whoever has that need.
export const useCases: GuidePageLink[] = [
  { slug: 'cve-in-the-news', title: 'Check a CVE in the news' },
  { slug: 'firewall', title: 'Watch a firewall' },
  { slug: 'ai-agent', title: 'Ask an AI agent' },
];
