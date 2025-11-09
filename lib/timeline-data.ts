export interface TimelineEvent {
  year: string
  hebrewDate: string
  title: string
  description: string
  image: string
  location: string
  tags: string[]
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: "1745",
    hebrewDate: "18 Elul 5505",
    title: "Birth of the Alter Rebbe",
    description:
      "Rabbi Schneur Zalman of Liadi, founder of Chabad Chassidus, was born in Liozna, Belarus. His revolutionary approach would transform Jewish mysticism into an accessible intellectual system.",
    image: "/alter-rebbe.jpg",
    location: "Liozna, Belarus",
    tags: ["Alter Rebbe"],
  },
  {
    year: "1773",
    hebrewDate: "9 Kislev 5534",
    title: "Birth of the Mitteler Rebbe",
    description:
      "Birth of Rabbi DovBer Schneuri, the Mitteler Rebbe, second Rebbe of Chabad and son of Rabbi Shneur Zalman of Liadi, the Alter Rebbe. He was known for his deep, detailed Chassidic teachings that expanded on his father's works and emphasized understanding G-dliness with clarity and depth.",
    image: "/historic-jewish-scholar-portrait-1700s.jpg",
    location: "Liozna, Russia",
    tags: ["Mitteler Rebbe"],
  },
  {
    year: "1789",
    hebrewDate: "18 Elul 5549",
    title: "Tzemach Tzedek Born",
    description: "Birth of Rabbi Menachem Mendel Schneersohn, the Tzemach Tzedek, the third Lubavitcher Rebbe and grandson of Rabbi Shneur Zalman of Liadi, the Alter Rebbe. The Tzemach Tzedek is known for his vast Torah scholarship, responsa, and leadership that greatly strengthened and expanded the Chabad movement.",
   image: "/Tzemach-Tzedek.jpg",
    location: "Liozna, Russia",
    tags: ["Tzemach Tzedek"],
  },
  {
    year: "1796",
    hebrewDate: "Kislev 5557",
    title: "Tanya Published",
    description:
      "The first edition of the Tanya, the foundational text of Chabad philosophy, was printed in Slavuta. This seminal work bridges Kabbalah and daily life, offering profound insights into the human soul.",
    image: "/ancient-hebrew-book-printing-press-golden-light.jpg",
    location: "Slavuta, Ukraine",
    tags: ["Alter Rebbe"],
  },
  {
    year: "1798",
    hebrewDate: "19 Kislev 5559",
    title: "Liberation of the Alter Rebbe",
    description:
      'Release of Rabbi Shneur Zalman of Liadi, the Alter Rebbe, from imprisonment in S. Petersburg. He had been falsely accused by the Russian authorities of supporting Napoleon. His release is celebrated in Chabad as the "Rosh Hashanah of Chassidus," marking the triumph of Torah and Chassidic teachings over adversity.',
    image: "/prison-gates-opening-rays-of-light-freedom-histori.jpg",
    location: "S. Petersburg, Russia",
    tags: ["Alter Rebbe"],
  },
  {
    year: "1812",
    hebrewDate: "24 Teves 5573",
    title: "Yom Hilula of the Alter Rebbe",
    description:
      "Passing of Rabbi Schneur Zalman of Liadi, the Alter Rebbe, founder of Chabad-Lubavitch. He had been in ill health after fleeing Napoleon's invasion of Russia and passed away in Liadi. The Alter Rebbe was renowned for founding Chabad philosophy, authoring the Tanya, and establishing the framework for Chabad Chassidus. 24 Teves is observed by Chassidim as his yahrzeit, a day of Torah study, reflection, and inspiration drawn from his teachings.",
    image: "/memorial-candles-historical-jewish-1800s.jpg",
    location: "Piyena, Russia",
    tags: ["Alter Rebbe"],
  },
  {
    year: "1812",
    hebrewDate: "12 Tevet 5573",
    title: "Mitteler Rebbe's Nesiut Begins",
    description: "Description to be added later.",
    image: "/jewish-leadership-ceremony-1800s-historical.jpg",
    location: "Lubavitch, Russia",
    tags: ["Mitteler Rebbe"],
  },
  {
    year: "1826",
    hebrewDate: "10 Kislev 5587",
    title: "Chag Hageulah of the Mitteler Rebbe",
    description:
      "Release of Rabbi DovBer Schneuri, the Mitteler Rebbe, from imprisonment in Vitebsk. He had been falsely accused of anti-government activity due to his communal work. His liberation was seen as a heavenly vindication of his teachings and leadership, and the day is celebrated in Chabad as a day of redemption (Yom HaGeulah).",
    image: "/prison-gates-opening-rays-of-light-freedom-histori.jpg",
    location: "Vitebsk, Russia",
    tags: ["Mitteler Rebbe"],
  },
  {
    year: "1827",
    hebrewDate: "9 Kislev 5588",
    title: "Yom Hilula of Mitteler Rebbe",
    description:
      "Passing of Rabbi DovBer Schneuri, the Mitteler Rebbe, second Rebbe of Chabad and son of Rabbi Shneur Zalman of Liadi. He was renowned for his deep, analytical Chassidic teachings that greatly expanded Chabad philosophy. Remarkably, he passed away on his birthday, making 9 Kislev both his birthday and yahrzeit — a day of reflection and connection for Chassidim.",
    image: "/memorial-gathering-jewish-community-1800s.jpg",
    location: "Niezhin, Russia",
    tags: ["Mitteler Rebbe"],
  },
  {
    year: "1831",
    hebrewDate: "22 Iyar 5591",
    title: "Nesiut of Tzemach Tzedek Begins",
    description: "Description to be added later.",
    image: "/jewish-leadership-ceremony-1800s.jpg",
    location: "Lubavitch, Russia",
    tags: ["Tzemach Tzedek"],
  },
  {
    year: "1834",
    hebrewDate: "20 Nisan 5594",
    title: "Rebbe Maharash is Born",
    description: "Description to be added later.",
    image: "/jewish-baby-celebration-1800s.jpg",
    location: "Lubavitch, Russia",
    tags: ["Rebbe Maharash"],
  },
  {
    year: "1860",
    hebrewDate: "20 Cheshvan 5621",
    title: "Birthday of the Rebbe Rashab",
    description:
      "Birth of Rabbi Sholom DovBer Schneersohn, known as the Rebbe Rashab, the fifth Lubavitcher Rebbe. Renowned for his profound Chassidic teachings, he founded the Tomchei Temimim Yeshiva in 1897, shaping generations of Chabad students with both Torah scholarship and Chassidic spirit. His leadership strengthened Jewish life during turbulent times in Russia and left a lasting impact on Chabad philosophy and education.",
    image: "/jewish-birth-celebration-1800s.jpg",
    location: "Lubavitch, Russia",
    tags: ["Rebbe Rashab"],
  },
  {
    year: "1866",
    hebrewDate: "1 Nisan 5626",
    title: "Passing of the Tzemach Tzedek",
    description:
      "Rabbi Menachem Mendel Schneersohn, the third Chabad Rebbe, passed away after expanding Chabad's influence and authoring thousands of responsa and Chassidic discourses.",
    image: "/historic-jewish-community-gathering-sunset-reveren.jpg",
    location: "Lubavitch, Russia",
    tags: ["Tzemach Tzedek"],
  },
  {
    year: "1866",
    hebrewDate: "1 Nisan 5626",
    title: "Rebbe Maharash's Nesiut Begins",
    description: "Description to be added later.",
    image: "/jewish-leadership-ceremony-1866.jpg",
    location: "Lubavitch, Russia",
    tags: ["Rebbe Maharash"],
  },
  {
    year: "1880",
    hebrewDate: "12 Tamuz 5640",
    title: "Fridiker Rebbe Born",
    description: "Description to be added later.",
    image: "/jewish-birth-celebration-1880s.jpg",
    location: "Lubavitch, Russia",
    tags: ["Frierdiker Rebbe"],
  },
  {
    year: "1882",
    hebrewDate: "13 Tishrei 5643",
    title: "Yom Hilula of the Rebbe Maharash",
    description:
      "Passing of Rabbi Shmuel Schneersohn, the Rebbe Maharash, fourth Lubavitcher Rebbe. Known for his teaching 'L'chatchila ariber' — to face challenges head-on. He strengthened Jewish life under Czarist Russia and promoted Torah education and community welfare. He passed away in Lubavitch and was succeeded by his son, Rabbi Sholom DovBer Schneersohn (the Rebbe Rashab).",
    image: "/memorial-candles-jewish-1880s.jpg",
    location: "Lubavitch, Russia",
    tags: ["Rebbe Maharash"],
  },
  {
    year: "1897",
    hebrewDate: "15 Elul 5657",
    title: "Founding of Tomchei Temimim",
    description:
      "The Rebbe Rashab established the first Chabad yeshiva in Lubavitch, creating a revolutionary educational institution that combined Talmudic study with Chassidic philosophy.",
    image: "/historic-jewish-yeshiva-students-studying-together.jpg",
    location: "Lubavitch, Russia",
    tags: ["Rebbe Rashab"],
  },
  {
    year: "1901",
    hebrewDate: "25 Adar 5661",
    title: "Birthday of Rebbetzin Chaya Mushka",
    description:
      "Birth of Rebbetzin Chaya Mushka Schneerson, daughter of Rabbi Yosef Yitzchak Schneersohn, the Sixth Lubavitcher Rebbe. She later married Rabbi Menachem Mendel Schneerson, the Seventh Lubavitcher Rebbe, and was deeply revered for her humility, devotion, and support of Chabad's global activities. Her life remains an inspiration to Chassidim worldwide.",
    image: "/historic-jewish-home-birth-celebration-candles-joy.jpg",
    location: "Babinovitch, Russia",
    tags: ["Rebbetzin Chaya Mushka"],
  },
  {
    year: "1902",
    hebrewDate: "11 Nisan 5662",
    title: "Birthday of the Rebbe",
    description:
      "Birth of Rabbi Menachem Mendel Schneerson, the Seventh Lubavitcher Rebbe, in Nikolaev, Russia. He would later become the leader of Chabad-Lubavitch, transforming it into a global movement through outreach, education, and the Mivtzoim campaigns.",
    image: "/historic-jewish-home-birth-celebration-candles-joy.jpg",
    location: "Nikolayev, Russia",
    tags: ["Lubavitcher Rebbe"],
  },
  {
    year: "1920",
    hebrewDate: "2 Nisan 5680",
    title: "Yom Hilula of the Rebbe Rashab",
    description:
      "Passing of Rabbi Sholom DovBer Schneersohn (the Rebbe Rashab), the fifth Lubavitcher Rebbe. He was renowned for founding the Tomchei Temimim Yeshiva, developing Chabad Chassidic philosophy, and guiding the movement through challenging times in Russia. His passing marked a pivotal moment in Chabad history, later leading to the leadership of his son-in-law, Rabbi Yosef Yitzchak Schneersohn, the Frierdiker Rebbe.",
    image: "/memorial-candles-jewish-1920s.jpg",
    location: "Rostov, Russia",
    tags: ["Rebbe Rashab"],
  },
  {
    year: "1920",
    hebrewDate: "2 Nisan 5680",
    title: "Fridiker Rebbe's Nesiut Begins",
    description: "Description to be added later.",
    image: "/jewish-leadership-ceremony-1920s.jpg",
    location: "Rostov, Russia",
    tags: ["Frierdiker Rebbe"],
  },
  {
    year: "1927",
    hebrewDate: "14 Sivan 5687",
    title: "Fridiker Rebbe is Arrested",
    description: "Description to be added later.",
    image: "/prison-arrest-1920s-soviet.jpg",
    location: "Leningrad, Soviet Union",
    tags: ["Frierdiker Rebbe"],
  },
  {
    year: "1928",
    hebrewDate: "14 Kislev 5689",
    title: "Wedding Anniversary of the Rebbe and Rebbetzin",
    description:
      "Marriage of Rabbi Menachem Mendel Schneerson to Chaya Mushka Schneerson, daughter of Rabbi Yosef Yitzchak Schneersohn, the sixth Lubavitcher Rebbe. This union strengthened the continuity of the Chabad leadership and laid the foundation for Rabbi Menachem Mendel's future role as the seventh Lubavitcher Rebbe.",
    image: "/jewish-wedding-celebration-1920s.jpg",
    location: "Warsaw, Poland",
    tags: ["Lubavitcher Rebbe", "Rebbetzin Chaya Mushka"],
  },
  {
    year: "1940",
    hebrewDate: "9 Adar 5700",
    title: "Frierdiker Rebbe's Arrival In the United States",
    description:
      "Arrival of Rabbi Yosef Yitzchak Schneersohn, the Frierdiker Rebbe, in the United States. After escaping persecution in Europe, he came to Brooklyn, New York, establishing the Chabad-Lubavitch center in America. His arrival marked the beginning of a new era for Chabad, allowing the movement to grow, strengthen Jewish life, and continue its outreach and educational activities in freedom.",
    image: "/ship-arriving-new-york-1940s.jpg",
    location: "New York, USA",
    tags: ["Frierdiker Rebbe"],
  },
  {
    year: "1950",
    hebrewDate: "10 Shevat 5710",
    title: "Yom Hilula of the Frierdiker Rebbe",
    description:
      "Passing of Rabbi Yosef Yitzchak Schneersohn, the Sixth Lubavitcher Rebbe. He was a tireless leader who guided Chabad through the challenges of Soviet persecution and World War II, ultimately relocating the movement's center to Brooklyn, New York. His passing marked the transition to his son-in-law, Rabbi Menachem Mendel Schneerson, as the seventh Lubavitcher Rebbe.",
    image: "/memorial-candles-jewish-1950s.jpg",
    location: "Brooklyn, New York",
    tags: ["Frierdiker Rebbe"],
  },
  {
    year: "1951",
    hebrewDate: "10 Shevat 5711",
    title: "Kabbalas Hanesius of the Rebbe",
    description:
      "Rabbi Menachem Mendel Schneerson assumes leadership as the Seventh Lubavitcher Rebbe following the passing of his father-in-law, Rabbi Yosef Yitzchak Schneersohn. This day marks the official beginning of his Rebbe-ship, a leadership that would profoundly transform Chabad worldwide through outreach, education, and the global Mivtzoim campaigns.",
    image: "/large-gathering-jewish-community-leader-speaking-i.jpg",
    location: "Brooklyn, New York",
    tags: ["Lubavitcher Rebbe"],
  },
  {
    year: "1964",
    hebrewDate: "6 Tishrei 5725",
    title: "Yom Hilula of the Rebbe's Mother, Rebbetzin Chana",
    description:
      "Rebbetzin Chana Schneerson passed away at 84 years old on Shabbos Parshas Vayelech 5725. Rebbetzin Chana was a remarkable woman of deep faith, courage, and quiet heroism. Born in 1880 in Nikolayev, Ukraine, she was married to Rabbi Levi Yitzchak Schneerson, a renowned kabbalist and the chief rabbi of Yekaterinoslav (today Dnipro, Ukraine).",
    image: "/memorial-candles-jewish-1950s.jpg",
    location: "Brooklyn, New York",
    tags: ["Rebbetzin Chana"],
  },
  {
    year: "1967",
    hebrewDate: "28 Iyar 5727",
    title: "The Rebbe Starts Mivtza Tefillin",
    description: "Description to be added later.",
    image: "/tefillin-jewish-men-1960s.jpg",
    location: "Brooklyn, New York",
    tags: ["Lubavitcher Rebbe"],
  },
  {
    year: "1977",
    hebrewDate: "Rosh Chodesh Kislev 5738",
    title: "The Rebbe Recovers from his Heart Attack",
    description:
      "On this day, the Lubavitcher Rebbe, Rabbi Menachem Mendel Schneerson, returned home from the hospital after suffering a severe heart attack on Shemini Atzeres that year. His recovery was seen by Chassidim as a great miracle and a sign of renewed strength and blessing. Rosh Chodesh Kislev has since been celebrated in Chabad as a day of joy and thanksgiving (Yom Simchah) marking the Rebbe's return to public life.",
    image: "/large-gathering-jewish-community-leader-speaking-i.jpg",
    location: "Brooklyn, New York",
    tags: ["Lubavitcher Rebbe"],
  },
  {
    year: "1987",
    hebrewDate: "5 Teves 5747",
    title: "Didan Notzach of the Seforim",
    description:
      "On this day, the court ruled in favor of the Chabad movement in the lawsuit concerning the ownership of the Rebbeim's manuscripts and rare books, including works of the Alter Rebbe, Mitteler Rebbe, and Tzemach Tzedek. The decision ensured that these sacred texts remained the property of Chabad, allowing continued study, publication, and dissemination. Hei Teves is commemorated as a victory for Torah and Chassidus, often marked by Torah study, farbrengens, and outreach.",
    image: "/historic-jewish-yeshiva-students-studying-together.jpg",
    location: "Brooklyn, New York",
    tags: ["Lubavitcher Rebbe"],
  },
  {
    year: "1988",
    hebrewDate: "22 Shevat 5748",
    title: "Yom Hilula of Rebbetzin Chaya Mushka",
    description:
      "Passing of Rebbetzin Chaya Mushka Schneerson, wife of Rabbi Menachem Mendel Schneerson, the Seventh Lubavitcher Rebbe. She was deeply revered for her humility, dedication, and support of the Rebbe's work. Her passing was a profound moment for the Chabad community, and her memory is honored through Torah study, acts of kindness, and dedication to Chabad institutions.",
    image: "/memorial-candles-jewish-1950s.jpg",
    location: "Brooklyn, New York",
    tags: ["Rebbetzin Chaya Mushka"],
  },
  {
    year: "1994",
    hebrewDate: "3 Tamuz 5754",
    title: "Lubavitcher Rebbe Passes Away",
    description:
      "The Lubavitcher Rebbe passed away, leaving behind a legacy of thousands of Chabad centers worldwide and millions of lives touched by his teachings and vision.",
    image: "/memorial-candles-thousands-people-gathering-solemn.jpg",
    location: "Brooklyn, New York",
    tags: ["Lubavitcher Rebbe"],
  },
  {
    year: "2025",
    hebrewDate: "Today",
    title: "Chabad in 100+ Countries",
    description:
      "Chabad-Lubavitch operates over 5,000 institutions worldwide, serving Jewish communities in over 100 countries. The Rebbe's vision of spreading light and goodness continues to flourish globally.",
    image: "/world-map-glowing-lights-connections-global-networ.jpg",
    location: "Worldwide",
    tags: [],
  },
]

export const quotes = [
  "One good deed can tip the scale of the world toward good.",
  "A little bit of light dispels a lot of darkness.",
  "The purpose of creation is to make a dwelling place for G-d in the lower worlds.",
  "Every person has the ability to change the world.",
  "Think good, and it will be good.",
  "We are all one body, one soul.",
]

export const rebbeNames = [
  "Alter Rebbe",
  "Mitteler Rebbe",
  "Tzemach Tzedek",
  "Rebbe Maharash",
  "Rebbe Rashab",
  "Frierdiker Rebbe",
  "Lubavitcher Rebbe",
  "Rebbetzin Chana",
  "Rebbetzin Chaya Mushka",
]
