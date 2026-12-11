/**
 * Blog posts. English-only, like station pages: /blog and /blog/<slug>.
 *
 * Body text supports inline links written as [label](/path) for internal pages
 * (rendered as router links) or [label](https://...) for external sources.
 * scripts/routes.mjs reads the `slug: '...'` lines for the sitemap, so keep that format.
 */

export type BlogCategory = 'guides' | 'tips' | 'reviews' | 'fun-facts';

export const BLOG_CATEGORIES: { id: BlogCategory; name: string; blurb: string }[] = [
  { id: 'guides', name: 'Guides', blurb: 'Step-by-step help for finding and enjoying radio from every country.' },
  { id: 'tips', name: 'Tips', blurb: 'Small changes that make online radio sound better and work better.' },
  { id: 'reviews', name: 'Reviews', blurb: 'Our honest take on genres, formats and radio scenes worth your time.' },
  { id: 'fun-facts', name: 'Fun facts', blurb: 'Surprising stories from more than a century of radio.' },
];

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description: about 150 characters. */
  description: string;
  category: BlogCategory;
  /** ISO date (YYYY-MM-DD). */
  datePublished: string;
  dateModified?: string;
  keywords: string[];
  /** Slugs of hand-picked related posts, shown at the end of the post. */
  related: string[];
  body: BlogBlock[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-find-radio-stations-worldwide',
    title: 'How to Find Live Radio Stations Anywhere in the World',
    description:
      'A complete guide to discovering live radio from any country, city or genre for free: spin the globe, browse by country, filter by genre and save favourites.',
    category: 'guides',
    datePublished: '2026-12-11',
    keywords: ['world radio', 'find radio stations', 'live radio online', 'internet radio by country', 'free radio'],
    related: ['discover-new-music-with-world-radio', 'learn-a-language-with-live-radio', 'online-radio-streaming-tips'],
    body: [
      { type: 'p', text: 'There are tens of thousands of radio stations streaming live online right now, from big national broadcasters to tiny community stations run by volunteers. The hard part is not access, it is discovery. This guide shows you the fastest ways to find a station you will love, whether you know exactly what you want or just feel like exploring.' },
      { type: 'h2', text: '1. Spin the globe and listen to where you land' },
      { type: 'p', text: 'The most fun way to start is the [interactive 3D globe](/). Every glowing dot is a live station placed at its real location. Drag to rotate, scroll or pinch to zoom, and click a dot to start listening instantly. Because stations cluster around cities, zooming in on a region quickly reveals dozens of local options you would never find in a search box.' },
      { type: 'tip', text: 'Not sure where to go? Pick a city you have always wanted to visit, zoom in, and tune into its morning show. It is the cheapest plane ticket you will ever buy.' },
      { type: 'h2', text: '2. Browse radio by country' },
      { type: 'p', text: 'If you already know the country, open the [list of countries](/countries) and choose one. Each country page shows its most-listened stations first, along with a short overview of the local radio landscape. Popular starting points include [radio from the United States](/countries/US), [UK radio](/countries/GB), [Brazilian radio](/countries/BR), [Kenyan radio](/countries/KE) and [Japanese radio](/countries/JP).' },
      { type: 'h2', text: '3. Filter by genre or format' },
      { type: 'p', text: 'Sometimes the mood matters more than the place. The [genre directory](/genres) groups stations by style, so you can jump straight to [jazz](/genres/jazz), [classical](/genres/classical), [afrobeats](/genres/afrobeats), [K-pop](/genres/k-pop) or spoken formats like [news](/genres/news) and [talk radio](/genres/talk). Genre pages mix stations from every country, which makes them a great way to hear how the same style sounds in different places.' },
      { type: 'h2', text: '4. Save your favourites' },
      { type: 'p', text: 'When you find a station you like, tap the heart icon. Favourites are stored in your browser, so they are there the next time you visit without needing an account. Open the menu at any time to jump straight back to them.' },
      { type: 'h2', text: '5. Share a station' },
      { type: 'p', text: 'Every popular station has its own page with a clean, shareable link, its country, language, genres and stream quality. Send it to a friend and they can press play straight away.' },
      { type: 'h2', text: 'What to do if a station will not play' },
      { type: 'ul', items: [
        'Try again after a few seconds. Small stations sometimes restart their streams.',
        'Check whether you are on a strict office or school network that blocks audio streaming.',
        'Pick another station from the same country: most cities have several alternatives.',
        'Read our [online radio streaming tips](/blog/online-radio-streaming-tips) for more fixes.',
      ] },
      { type: 'h2', text: 'Start exploring' },
      { type: 'p', text: 'The best station for you is probably one you have never heard of. [Open the globe](/), pick a direction and press play. If you want inspiration, our guide to [discovering new music with world radio](/blog/discover-new-music-with-world-radio) has plenty of ideas.' },
    ],
  },
  {
    slug: 'learn-a-language-with-live-radio',
    title: 'Learn a Language with Live Radio: A Practical Guide',
    description:
      'Use free live radio from France, Spain, Germany, Japan and more to train your ear, build vocabulary and practise listening every day. Here is how.',
    category: 'guides',
    datePublished: '2026-12-11',
    keywords: ['learn a language with radio', 'language learning listening practice', 'foreign radio', 'french radio', 'spanish radio'],
    related: ['how-to-find-radio-stations-worldwide', 'listen-to-sports-and-news-radio-abroad', 'radio-formats-explained'],
    body: [
      { type: 'p', text: 'Textbooks teach you a language. Radio teaches you how people actually speak it: the speed, the slang, the accents and the jokes. The best part is that it is free, live and available in almost every language on Earth. Here is a simple plan to turn radio into your daily language coach.' },
      { type: 'h2', text: 'Why radio works so well for learners' },
      { type: 'ul', items: [
        'It is real speech at natural speed, which is exactly what you need to understand conversations.',
        'Presenters repeat the time, weather, traffic and station name often, so you get easy wins early on.',
        'Music stations give you song lyrics to look up, which are memorable and full of everyday words.',
        'You can listen while commuting, cooking or exercising, so practice fits into your day.',
      ] },
      { type: 'h2', text: 'Pick the right kind of station for your level' },
      { type: 'h3', text: 'Beginners: music radio' },
      { type: 'p', text: 'Start with music stations. The talk segments are short and predictable, and the songs give you something to look up afterwards. Try [French radio](/countries/FR), [Spanish radio](/countries/ES) or [Brazilian radio](/countries/BR) for Portuguese.' },
      { type: 'h3', text: 'Intermediate: news radio' },
      { type: 'p', text: 'News presenters speak clearly and use standard pronunciation. Because you often already know the global headlines, you can follow along using context. Browse [news stations](/genres/news) and filter by the country whose language you are learning.' },
      { type: 'h3', text: 'Advanced: talk and phone-in shows' },
      { type: 'p', text: 'Call-in shows are the real test: fast, overlapping, informal speech with regional accents. [Talk radio](/genres/talk) and [sports radio](/genres/sports) are perfect once you are comfortable with the news.' },
      { type: 'h2', text: 'A 20-minute daily routine' },
      { type: 'ol', items: [
        'Listen for 10 minutes without pausing. Just aim to catch the topic.',
        'Write down 3 to 5 words you heard more than once.',
        'Look them up and say them out loud.',
        'Listen for another 10 minutes and notice how much more you catch.',
      ] },
      { type: 'tip', text: 'Learning a language spoken in many countries? Rotate between them. Spanish from [Mexico](/countries/MX), [Spain](/countries/ES), [Argentina](/countries/AR) and [Colombia](/countries/CO) sounds very different, and hearing all of them makes you a far stronger listener.' },
      { type: 'h2', text: 'Good starting points by language' },
      { type: 'ul', items: [
        'German: [stations from Germany](/countries/DE).',
        'Japanese: [stations from Japan](/countries/JP), and [J-pop](/genres/j-pop) for lyrics.',
        'Korean: [K-pop radio](/genres/k-pop) is a fun way in.',
        'Hindi: [radio from India](/countries/IN) and [Bollywood stations](/genres/bollywood).',
        'Swahili: [Kenyan radio](/countries/KE), where many stations broadcast in Swahili.',
        'Italian: [radio from Italy](/countries/IT).',
      ] },
      { type: 'p', text: 'Ready to try? Head to the [globe](/), spin to a country that speaks your target language and start listening. Our guide on [finding stations anywhere](/blog/how-to-find-radio-stations-worldwide) has more ways to search.' },
    ],
  },
  {
    slug: 'online-radio-streaming-tips',
    title: '10 Tips for Better Online Radio Streaming',
    description:
      'Fewer dropouts, better sound and less data: ten practical tips for streaming live internet radio on your phone, laptop or smart speaker.',
    category: 'tips',
    datePublished: '2026-12-11',
    keywords: ['online radio tips', 'internet radio buffering', 'radio streaming data usage', 'radio bitrate', 'stream radio on phone'],
    related: ['radio-formats-explained', 'how-to-find-radio-stations-worldwide', 'best-radio-genres-for-work-and-study'],
    body: [
      { type: 'p', text: 'Online radio is usually as simple as pressing play. But when a stream stutters, sounds thin or eats your mobile data, a few small changes can make a big difference. Here are ten tips we use ourselves.' },
      { type: 'h2', text: '1. Understand bitrate' },
      { type: 'p', text: 'Bitrate is how much data a stream uses per second, shown in kbps. Higher bitrates sound better but need a steadier connection. Every station page on CartoFM shows the stream quality, so you can choose before you press play.' },
      { type: 'h2', text: '2. Know how much data radio uses' },
      { type: 'p', text: 'A 128 kbps stream uses roughly 58 MB per hour, and a 64 kbps stream about half that. On a limited mobile plan, choose lower-bitrate stations or save long listening sessions for Wi-Fi.' },
      { type: 'h2', text: '3. AAC sounds better at low bitrates' },
      { type: 'p', text: 'Streams labelled AAC or AAC+ generally sound fuller than MP3 at the same bitrate. A 64 kbps AAC stream can sound close to a 128 kbps MP3, which is ideal on mobile. Learn more in [radio formats explained](/blog/radio-formats-explained).' },
      { type: 'h2', text: '4. Give the stream a moment' },
      { type: 'p', text: 'Most streams buffer a few seconds of audio before playing. If you hear silence, wait five seconds before trying another station.' },
      { type: 'h2', text: '5. Move closer to your router' },
      { type: 'p', text: 'Most dropouts are Wi-Fi problems, not station problems. Walls, microwaves and crowded networks all reduce signal. If a stream keeps cutting out, try it next to your router to rule out the connection.' },
      { type: 'h2', text: '6. Keep a backup station' },
      { type: 'p', text: 'Smaller stations occasionally go offline. Save two or three favourites in the same style so you can switch instantly. The [genre pages](/genres) are the quickest way to find alternatives.' },
      { type: 'h2', text: '7. Use the equaliser' },
      { type: 'p', text: 'Talk radio benefits from a little boost in the mid-range for clearer voices, while electronic music likes extra bass. Small adjustments go a long way, especially on laptop speakers.' },
      { type: 'h2', text: '8. Use headphones for talk radio in noisy places' },
      { type: 'p', text: 'Speech is harder to follow than music when there is background noise. Headphones make [news](/genres/news) and [talk](/genres/talk) far easier to understand on the move.' },
      { type: 'h2', text: '9. Mind the time zone' },
      { type: 'p', text: 'Radio follows local time. If a station sounds quiet or is playing overnight programmes, it might be 3 a.m. there. For breakfast shows from Asia, try listening in the European evening; for American drive-time radio, tune in during the European night.' },
      { type: 'h2', text: '10. Explore beyond your comfort zone' },
      { type: 'p', text: 'The biggest upgrade to your listening is variety. Spin the [globe](/) to a country you know nothing about, or read our guide to [discovering new music through world radio](/blog/discover-new-music-with-world-radio).' },
    ],
  },
  {
    slug: 'discover-new-music-with-world-radio',
    title: 'How to Discover New Music Through World Radio',
    description:
      'Stuck in a playlist rut? Use live radio from around the world to discover afrobeats, K-pop, Latin, reggae, Bollywood and more. Our listening ideas inside.',
    category: 'tips',
    datePublished: '2026-12-11',
    keywords: ['discover new music', 'world music radio', 'afrobeats radio', 'k-pop radio', 'latin radio', 'music discovery'],
    related: ['best-radio-genres-for-work-and-study', 'best-countries-for-radio-lovers', 'how-to-find-radio-stations-worldwide'],
    body: [
      { type: 'p', text: 'Recommendation algorithms are great at giving you more of what you already like. Radio is great at surprising you. A local DJ in Lagos, Seoul or Bogotá will play songs that no algorithm would ever suggest to you, and that is exactly the point.' },
      { type: 'h2', text: 'Five listening journeys to try' },
      { type: 'h3', text: 'West African grooves' },
      { type: 'p', text: 'Start with [afrobeats radio](/genres/afrobeats), then go to the source with [stations from Nigeria](/countries/NG) and [Ghana](/countries/GH). You will hear the hits before they reach the global charts.' },
      { type: 'h3', text: 'Latin rhythms' },
      { type: 'p', text: 'Move from [Latin](/genres/latin) to [reggaeton](/genres/reggaeton) and [salsa](/genres/salsa), then visit [Colombia](/countries/CO), [Cuba](/countries/CU) and the [Dominican Republic](/countries/DO) for local flavour.' },
      { type: 'h3', text: 'Asian pop' },
      { type: 'p', text: 'Compare [K-pop](/genres/k-pop) with [J-pop](/genres/j-pop), then try [Bollywood stations](/genres/bollywood) for soundtracks from Indian cinema.' },
      { type: 'h3', text: 'Island sounds' },
      { type: 'p', text: 'Tune into [reggae](/genres/reggae) and then head to [Jamaica](/countries/JM) and [Trinidad and Tobago](/countries/TT) for dancehall and soca.' },
      { type: 'h3', text: 'Throwback decades' },
      { type: 'p', text: 'Every country has its own [80s](/genres/80s) and [90s](/genres/90s) hits. Listening to the same decade in different countries is a fascinating way to hear how pop music travelled.' },
      { type: 'h2', text: 'Make discoveries stick' },
      { type: 'ul', items: [
        'Keep a note on your phone of songs you love. Many stations show the current track in their stream.',
        'Favourite the stations that surprise you most, so you can come back to them.',
        'Listen to the same station at different times of day: the morning show and the late-night mix are often worlds apart.',
      ] },
      { type: 'tip', text: 'Try the "one country a week" challenge: pick a new country every Monday on the [globe](/) and make it your default station for seven days.' },
      { type: 'p', text: 'Want to know which countries have the most exciting radio? Read our [review of the best countries for radio lovers](/blog/best-countries-for-radio-lovers).' },
    ],
  },
  {
    slug: 'best-radio-genres-for-work-and-study',
    title: 'Reviewed: The Best Radio Genres for Work and Study',
    description:
      'We compared classical, jazz, chillout, electronic, news and more to find the best live radio for focus, studying and working from home.',
    category: 'reviews',
    datePublished: '2026-12-11',
    keywords: ['radio for studying', 'focus music radio', 'work from home radio', 'classical radio', 'chillout radio'],
    related: ['online-radio-streaming-tips', 'discover-new-music-with-world-radio', 'best-countries-for-radio-lovers'],
    body: [
      { type: 'p', text: 'Background radio can make a long working day feel shorter, or it can wreck your concentration. We spent weeks working with different genres playing to see which ones help and which ones get in the way. Here is our verdict.' },
      { type: 'h2', text: 'Classical: best for deep focus' },
      { type: 'p', text: '**Rating: 5/5.** Instrumental, long-form and rarely interrupted by fast talk. [Classical radio](/genres/classical) is our top pick for writing, reading and studying. Public broadcasters in Europe are especially strong here: try [Germany](/countries/DE), [Austria](/countries/AT) and the [Netherlands](/countries/NL).' },
      { type: 'h2', text: 'Chillout and ambient: best for creative work' },
      { type: 'p', text: '**Rating: 4.5/5.** Soft beats and few vocals keep energy up without demanding attention. [Chillout stations](/genres/chillout) are ideal for design, coding and brainstorming.' },
      { type: 'h2', text: 'Jazz: best for a relaxed afternoon' },
      { type: 'p', text: '**Rating: 4/5.** Smooth and instrumental jazz is excellent background music. Vocal jazz and busy improvisation can be distracting during detailed work. Explore [jazz radio](/genres/jazz) and [blues](/genres/blues).' },
      { type: 'h2', text: 'Electronic: best for repetitive tasks' },
      { type: 'p', text: '**Rating: 3.5/5.** Steady tempos are great for admin, spreadsheets and cleaning out your inbox. [Electronic](/genres/electronic), [house](/genres/house) and [techno](/genres/techno) can feel intense for reading, though.' },
      { type: 'h2', text: 'Pop and top 40: best for energy, worst for focus' },
      { type: 'p', text: '**Rating: 2.5/5.** Familiar lyrics pull your attention away from words on the page. Save [pop](/genres/pop) and [top 40](/genres/top-40) for workouts and commutes.' },
      { type: 'h2', text: 'News and talk: avoid while concentrating' },
      { type: 'p', text: '**Rating: 1/5 for focus.** Your brain cannot ignore speech, so [news](/genres/news) and [talk radio](/genres/talk) compete directly with reading and writing. They are excellent during breaks, though.' },
      { type: 'tip', text: 'Studying in a foreign language? Do the opposite: put on talk radio in that language during easy tasks. See [learn a language with live radio](/blog/learn-a-language-with-live-radio).' },
      { type: 'h2', text: 'Our verdict' },
      { type: 'p', text: 'For focus, choose classical or chillout. For energy on routine tasks, go electronic. Keep talk radio for breaks. And if a stream keeps cutting out while you work, our [streaming tips](/blog/online-radio-streaming-tips) will help.' },
    ],
  },
  {
    slug: 'best-countries-for-radio-lovers',
    title: 'The Best Countries for Radio Lovers: Our Listening Review',
    description:
      'From the BBC to Kenyan FM and Brazilian football commentary, we review the radio scenes worth exploring in the UK, US, Brazil, Kenya, Nigeria, Japan and more.',
    category: 'reviews',
    datePublished: '2026-12-11',
    keywords: ['best radio countries', 'world radio review', 'uk radio', 'brazil radio', 'kenya radio', 'nigeria radio'],
    related: ['discover-new-music-with-world-radio', 'listen-to-sports-and-news-radio-abroad', 'how-to-find-radio-stations-worldwide'],
    body: [
      { type: 'p', text: 'Every country has its own radio personality. Some are defined by powerful public broadcasters, others by hundreds of fiercely local commercial stations. We spent time listening across the globe, and these are the radio scenes we keep coming back to.' },
      { type: 'h2', text: 'United Kingdom: the public service benchmark' },
      { type: 'p', text: 'The BBC began broadcasting in 1922 and still sets the standard for speech radio, alongside a lively commercial sector. Expect excellent news, comedy, documentaries and specialist music shows. [Listen to UK radio](/countries/GB).' },
      { type: 'h2', text: 'United States: the biggest choice' },
      { type: 'p', text: 'The US has more than 15,000 licensed AM and FM stations, plus a huge public radio network and thousands of college stations. Country, hip-hop, sports talk and classic rock all have dedicated stations in almost every city. [Explore US radio](/countries/US).' },
      { type: 'h2', text: 'Brazil: passion on air' },
      { type: 'p', text: 'Brazilian radio is warm, energetic and full of music, from sertanejo and samba to funk carioca. If you have never heard a Brazilian football commentator celebrate a goal, you are in for a treat. [Tune into Brazil](/countries/BR).' },
      { type: 'h2', text: 'Kenya: local languages, big personalities' },
      { type: 'p', text: 'Kenyan FM is famous for its lively breakfast shows and stations that broadcast in Swahili, English and many local languages. It is a brilliant mix of gengetone, bongo flava, gospel and talk. [Listen to Kenyan radio](/countries/KE).' },
      { type: 'h2', text: 'Nigeria: the home of afrobeats' },
      { type: 'p', text: 'Lagos radio is where many global afrobeats hits are broken first. Stations mix English and Nigerian Pidgin with Yoruba, Igbo and Hausa programming. [Hear Nigerian radio](/countries/NG).' },
      { type: 'h2', text: 'Japan: precise and eclectic' },
      { type: 'p', text: 'Japanese radio blends J-pop, city pop, anime soundtracks and thoughtful talk shows. Fun fact: Japan\'s FM band starts at 76 MHz, much lower than most of the world. [Listen to Japanese radio](/countries/JP).' },
      { type: 'h2', text: 'Honourable mentions' },
      { type: 'ul', items: [
        '[France](/countries/FR): French music quotas mean you will hear far more chanson and French rap than elsewhere.',
        '[Mexico](/countries/MX): regional Mexican music, banda and norteño are everywhere.',
        '[South Africa](/countries/ZA): amapiano, kwaito and gqom alongside stations in many official languages.',
        '[Colombia](/countries/CO): vallenato, cumbia and reggaeton from coast to mountains.',
      ] },
      { type: 'p', text: 'Want to compare them yourself? Open the [globe](/) and hop between continents, or browse the full [country list](/countries).' },
    ],
  },
  {
    slug: 'fun-facts-about-radio',
    title: '20 Fun Facts About Radio You Probably Didn’t Know',
    description:
      'Mayday, Morse code, Martians and Motorola: 20 surprising fun facts from more than a century of radio history, from Marconi to internet radio.',
    category: 'fun-facts',
    datePublished: '2026-12-11',
    keywords: ['fun facts about radio', 'radio history', 'radio trivia', 'world radio day', 'history of broadcasting'],
    related: ['radio-formats-explained', 'best-countries-for-radio-lovers', 'how-to-find-radio-stations-worldwide'],
    body: [
      { type: 'p', text: 'Radio is more than a century old and still reaches billions of people every week. Here are twenty of our favourite stories and facts from its history.' },
      { type: 'h2', text: 'The early days' },
      { type: 'ol', items: [
        'In December 1901, Guglielmo Marconi received the first transatlantic radio signal: the Morse code letter "S", sent from Cornwall in England to Newfoundland.',
        'On Christmas Eve 1906, Reginald Fessenden is said to have made the first broadcast of voice and music, playing the violin to ships off the US coast.',
        'KDKA in Pittsburgh broadcast the results of the 1920 US presidential election, often called the start of commercial broadcasting.',
        'The BBC started in 1922 as the British Broadcasting Company, before becoming a public corporation in 1927. You can still [listen to UK radio](/countries/GB) today.',
        '[Vatican Radio](/countries/VA) was set up in 1931 with the help of Marconi himself.',
      ] },
      { type: 'h2', text: 'Words radio gave us' },
      { type: 'ol', items: [
        'The distress call "Mayday" comes from the French "venez m’aider", meaning "come and help me".',
        'The brand name Motorola combines "motor" and "Victrola": the company’s early hit was a car radio in 1930.',
        'The term "disc jockey" is usually credited to the American gossip columnist Walter Winchell in the 1930s.',
        '"Broadcast" was originally a farming word for scattering seeds widely by hand.',
      ] },
      { type: 'h2', text: 'Science and technology' },
      { type: 'ol', items: [
        'AM stands for amplitude modulation and FM for frequency modulation. Edwin Howard Armstrong patented wideband FM in 1933.',
        'Radio waves travel at the speed of light, so a broadcast reaches the other side of the world in about a fifteenth of a second.',
        'Shortwave radio can travel around the planet by bouncing between the ionosphere and the Earth’s surface.',
        '[Japan’s](/countries/JP) FM band starts at 76 MHz, while most of the world uses 87.5 to 108 MHz.',
        'In 2017, [Norway](/countries/NO) became the first country to begin switching off its national FM networks in favour of digital radio (DAB).',
        'Our earliest broadcasts have been travelling into space for over a century, so in theory they have already passed many nearby stars.',
      ] },
      { type: 'h2', text: 'Radio culture' },
      { type: 'ol', items: [
        'Orson Welles’ 1938 "War of the Worlds" broadcast is famous for causing panic, though historians now think the panic was greatly exaggerated by newspapers.',
        'World Radio Day is celebrated every 13 February. The date marks the launch of United Nations Radio in 1946.',
        'Mysterious "numbers stations" on shortwave read out strings of numbers, widely believed to be coded messages for spies.',
        'One of the first internet radio shows, Internet Talk Radio, launched in 1993.',
        'Today you can hear tens of thousands of live stations online, from every country, on the [CartoFM globe](/).',
      ] },
      { type: 'p', text: 'Want to understand the technology behind these facts? Read [AM, FM, DAB, shortwave and internet radio explained](/blog/radio-formats-explained), or celebrate radio the best way: by [finding a new station](/blog/how-to-find-radio-stations-worldwide).' },
    ],
  },
  {
    slug: 'radio-formats-explained',
    title: 'AM, FM, DAB, Shortwave and Internet Radio Explained',
    description:
      'What is the difference between AM, FM, DAB, shortwave and internet radio? A simple guide to how each one works, how it sounds and when to use it.',
    category: 'guides',
    datePublished: '2026-12-11',
    keywords: ['am vs fm', 'what is dab radio', 'shortwave radio', 'internet radio explained', 'radio technology'],
    related: ['online-radio-streaming-tips', 'fun-facts-about-radio', 'how-to-find-radio-stations-worldwide'],
    body: [
      { type: 'p', text: 'Radio comes in many flavours. Knowing how each one works helps you choose the best way to listen, and explains why the same station can sound so different on a car radio and a phone.' },
      { type: 'h2', text: 'AM radio' },
      { type: 'p', text: 'AM (amplitude modulation) changes the strength of the signal to carry sound. AM signals can travel very far, especially at night, but they pick up interference and sound narrower than FM. AM is still popular for [news](/genres/news), [talk](/genres/talk) and [sports](/genres/sports).' },
      { type: 'h2', text: 'FM radio' },
      { type: 'p', text: 'FM (frequency modulation) changes the frequency of the signal instead. It is far less affected by interference and supports stereo, which is why most music stations moved to FM. The trade-off is range: FM usually reaches tens of kilometres, not hundreds.' },
      { type: 'h2', text: 'Shortwave' },
      { type: 'p', text: 'Shortwave signals bounce off the ionosphere and can cross oceans. International broadcasters have used it for decades to reach listeners in other countries. Sound quality varies, but the ability to hear a station thousands of kilometres away with a simple receiver is still magical. See our [fun facts about radio](/blog/fun-facts-about-radio) for some shortwave mysteries.' },
      { type: 'h2', text: 'DAB and digital radio' },
      { type: 'p', text: 'DAB (Digital Audio Broadcasting) sends radio as digital data over the air. It offers more stations in the same space, station names and track information on screen, and no hiss. Coverage depends on the country: it is widespread in parts of Europe and Australia.' },
      { type: 'h2', text: 'Internet radio' },
      { type: 'p', text: 'Internet radio streams audio over the web, so distance does not matter at all. You can hear a [station in Kenya](/countries/KE) from [Canada](/countries/CA) as easily as a local one. Quality depends on the stream bitrate and codec (MP3, AAC or HLS) and your connection. This is how CartoFM works: every dot on the [globe](/) is a live internet stream.' },
      { type: 'h2', text: 'Which should you use?' },
      { type: 'ul', items: [
        'In the car, locally: FM or DAB.',
        'For stations from other countries: internet radio.',
        'During a power or internet outage: a battery-powered AM/FM radio.',
        'For a hobby with a sense of adventure: shortwave.',
      ] },
      { type: 'p', text: 'If you mostly listen online, our [online radio streaming tips](/blog/online-radio-streaming-tips) explain how to get the best sound with the least data.' },
    ],
  },
  {
    slug: 'listen-to-sports-and-news-radio-abroad',
    title: 'How to Listen to Live Sports and News Radio from Home While Abroad',
    description:
      'Living or travelling abroad? Here is how to follow live football commentary, local news and talk radio from home, wherever you are in the world.',
    category: 'tips',
    datePublished: '2026-12-11',
    keywords: ['listen to home radio abroad', 'live sports radio online', 'football commentary radio', 'news radio online', 'expat radio'],
    related: ['learn-a-language-with-live-radio', 'online-radio-streaming-tips', 'best-countries-for-radio-lovers'],
    body: [
      { type: 'p', text: 'Nothing cures homesickness like a familiar voice. Whether you are an expat, a student abroad or on a long trip, live radio lets you keep up with the local news, the football and the jokes from back home.' },
      { type: 'h2', text: 'Find your home stations' },
      { type: 'p', text: 'Open the [country list](/countries), choose your home country and save the stations you grew up with as favourites. They will be one tap away from then on. Popular choices include [UK radio](/countries/GB), [Irish radio](/countries/IE), [Australian radio](/countries/AU), [Indian radio](/countries/IN) and [Nigerian radio](/countries/NG).' },
      { type: 'h2', text: 'Live sports commentary' },
      { type: 'p', text: 'Radio commentary is often more vivid than TV because the commentator has to paint the whole picture. Browse [sports radio](/genres/sports) for dedicated stations, and check national broadcasters on match days. Football commentary from [Brazil](/countries/BR), [Argentina](/countries/AR) and [Spain](/countries/ES) is legendary.' },
      { type: 'tip', text: 'Some sporting events have broadcast rights that limit streaming outside the home country. If a match is not available, the pre-game and post-game shows usually are.' },
      { type: 'h2', text: 'News and talk' },
      { type: 'p', text: 'For headlines, [news radio](/genres/news) is the fastest way to stay informed in your own language. [Talk radio](/genres/talk) and phone-in shows tell you what people back home are actually discussing.' },
      { type: 'h2', text: 'Handle the time difference' },
      { type: 'ul', items: [
        'Morning shows from home might air in your afternoon or evening. Make them your commute companion.',
        'Late-night match commentary might be breakfast listening where you live.',
        'Note the kick-off time in your local time zone before the match.',
      ] },
      { type: 'h2', text: 'Keep the stream steady' },
      { type: 'p', text: 'Hotel and café Wi-Fi can be unpredictable. Pick lower-bitrate streams on weak connections, and keep a backup station ready. Our [streaming tips](/blog/online-radio-streaming-tips) cover this in more detail.' },
      { type: 'p', text: 'And while you are abroad, try the local radio too: it is one of the fastest ways to [pick up the language](/blog/learn-a-language-with-live-radio).' },
    ],
  },
];

export const getBlogPost = (slug: string | undefined) => BLOG_POSTS.find((p) => p.slug === slug);

export const blogCategory = (id: BlogCategory) => BLOG_CATEGORIES.find((c) => c.id === id)!;

/** Plain text of a post, for word counts and reading time. */
export const blogPlainText = (post: BlogPost) =>
  post.body
    .flatMap((b) => ('items' in b ? b.items : [b.text]))
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '');

export const blogWordCount = (post: BlogPost) => blogPlainText(post).split(/\s+/).filter(Boolean).length;

export const blogReadMinutes = (post: BlogPost) => Math.max(1, Math.round(blogWordCount(post) / 220));
