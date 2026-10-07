// Newest first. `tags` should match topic slugs in src/consts.ts.
export const EXPERIENCE: {
  role: string;
  org: string;
  when: string;
  where?: string;
  summary: string;
  tags?: string[];
}[] = [
  // TODO: fill in your current/most recent role(s) here.
  {
    role: 'management consultant',
    org: 'TODO: firm name',
    when: '2022 — present',
    where: 'new york, ny',
    summary: 'TODO: a sentence or two about what you work on.',
    tags: ['career'],
  },
  {
    role: 'computer science', // TODO: degree (a.b. or b.s.e.?)
    org: 'princeton university',
    when: '2018 — 2022',
    where: 'princeton, nj',
    summary:
      'senior thesis on category semantic networks in bilinguals, advised by adele goldberg, christiane fellbaum, and tom griffiths. independent work on cross-lingual question answering with danqi chen.',
    tags: ['tech', 'languages'],
  },
  {
    role: 'intern', // TODO: exact title
    org: 'nlmatics',
    when: 'summer 2020',
    summary:
      'built keyphrase extraction and text visualization tooling for an nlp startup that makes long technical documents easier to read.',
    tags: ['tech'],
  },
];
