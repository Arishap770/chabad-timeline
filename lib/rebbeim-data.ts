import { TimelineEvent, timelineEvents } from './timeline-data';

export interface RebbeData {
  slug: string;
  name: string;
  description: string;
  timeline: TimelineEvent[];
}

const getSlugFromName = (name: string): string => {
    return name.toLowerCase().replace(/\s/g, '-').replace(/'/g, '').replace(/rebbe-maharash/g, 'maharash').replace(/rebbe-rashab/g, 'rashab').replace(/frierdiker-rebbe/g, 'frierdiker-rebbe').replace(/lubavitcher-rebbe/g, 'rebbe');
};

const getPersonalTimeline = (name: string): TimelineEvent[] => {
    return timelineEvents.filter(event => event.tags.includes(name));
};

export const REBBEIM_DATA: RebbeData[] = [
  {
    slug: 'alter-rebbe',
    name: 'Alter Rebbe',
    description: 'Rabbi Schneur Zalman of Liadi, founder of Chabad Chassidus, was known for his intellectual approach to Jewish mysticism and authored the seminal work, Tanya.',
    timeline: getPersonalTimeline("Alter Rebbe"),
  },
  {
    slug: 'mitteler-rebbe',
    name: 'Mitteler Rebbe',
    description: 'Rabbi DovBer Schneuri, the second Rebbe of Chabad, expanded on his father\'s teachings with deep, detailed analytical discourses, emphasizing intellectual contemplation of G-dliness.',
    timeline: getPersonalTimeline("Mitteler Rebbe"),
  },
  {
    slug: 'tzemach-tzedek',
    name: 'Tzemach Tzedek',
    description: 'Rabbi Menachem Mendel Schneersohn, the third Rebbe, was a prolific scholar, known for his vast Halachic responsa and his efforts to strengthen Jewish communal life under challenging conditions.',
    timeline: getPersonalTimeline("Tzemach Tzedek"),
  },
  {
    slug: 'maharash',
    name: 'Rebbe Maharash',
    description: 'Rabbi Shmuel Schneersohn, the fourth Rebbe, encouraged his followers to be assertive in their religious service with his famous saying, "L’chatchila ariber"—to face obstacles head-on.',
    timeline: getPersonalTimeline("Rebbe Maharash"),
  },
  {
    slug: 'rashab',
    name: 'Rebbe Rashab',
    description: 'Rabbi Sholom DovBer Schneersohn, the fifth Rebbe, founded the Tomchei Temimim Yeshiva system, revolutionizing Jewish education by combining Torah scholarship with Chassidic philosophy.',
    timeline: getPersonalTimeline("Rebbe Rashab"),
  },
  {
    slug: 'frierdiker-rebbe',
    name: 'Frierdiker Rebbe',
    description: 'Rabbi Yosef Yitzchak Schneersohn, the sixth Rebbe, guided the movement through Soviet oppression and successfully transplanted the heart of Chabad to the United States, initiating global outreach.',
    timeline: getPersonalTimeline("Frierdiker Rebbe"),
  },
  {
    slug: 'rebbe',
    name: 'Lubavitcher Rebbe',
    description: 'Rabbi Menachem Mendel Schneerson, the seventh Rebbe, transformed Chabad into a worldwide movement through the Mivtzoim campaigns, outreach, and the establishment of thousands of Chabad Houses.',
    timeline: getPersonalTimeline("Lubavitcher Rebbe"),
  },
  {
    slug: 'rebbetzin-chaya-mushka',
    name: 'Rebbetzin Chaya Mushka',
    description: 'Wife of the Lubavitcher Rebbe. She was renowned for her deep humility, piety, and profound devotion to supporting her husband’s global work. Her life serves as an inspiration of inner strength and dedication.',
    timeline: getPersonalTimeline("Rebbetzin Chaya Mushka"),
  },
  {
    slug: 'rebbetzin-chana',
    name: 'Rebbetzin Chana',
    description: 'Mother of the Lubavitcher Rebbe. She was a woman of extraordinary courage and faith who, even while exiled in Russia, painstakingly saved her husband’s Torah commentaries.',
    timeline: getPersonalTimeline("Rebbetzin Chana"),
  },
];

export const REBBEIM_MAP = REBBEIM_DATA.reduce((acc, rebbe) => {
    acc[rebbe.slug] = rebbe;
    return acc;
}, {} as { [key: string]: RebbeData });
