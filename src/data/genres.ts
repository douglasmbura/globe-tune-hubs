/**
 * Genre landing pages at /genres/{slug}. `tags` are Radio Browser tags matched
 * exactly; a station matching any of them belongs to the genre.
 */
export interface Genre {
  slug: string;
  name: string;
  tags: string[];
  /** Two or three sentences shown at the top of the page and used for the meta description. */
  intro: string;
}

export const GENRES: Genre[] = [
  { slug: 'pop', name: 'Pop', tags: ['pop'], intro: 'Pop radio plays the songs everyone is talking about, from global chart hits to local stars singing in their own language. Tune in to pop stations from every continent and hear what is topping the charts right now in Seoul, Lagos, São Paulo or Stockholm.' },
  { slug: 'top-40', name: 'Top 40 & Hits', tags: ['top 40', 'hits', 'top40', 'charts'], intro: 'Hit radio stations rotate the most popular songs of the moment, refreshed every week as the charts move. Compare what is hot in different countries and discover chart toppers before they cross borders.' },
  { slug: 'rock', name: 'Rock', tags: ['rock', 'classic rock', 'hard rock'], intro: 'Rock radio covers everything from 1960s classics to modern guitar bands. Listen to stations that live on riffs and big choruses, from American classic rock formats to European and Latin American rock scenes.' },
  { slug: 'alternative', name: 'Alternative & Indie', tags: ['alternative', 'indie', 'indie rock'], intro: 'Alternative and indie stations champion new artists, college radio favourites and music outside the mainstream. They are where many future headliners get their first airplay.' },
  { slug: 'metal', name: 'Metal', tags: ['metal', 'heavy metal'], intro: 'Metal radio brings heavy riffs, fast drums and every subgenre from thrash and power metal to doom and metalcore. Many of these stations are run by dedicated fans and stream around the clock.' },
  { slug: 'jazz', name: 'Jazz', tags: ['jazz', 'smooth jazz'], intro: 'Jazz radio spans swing, bebop, cool jazz, fusion and today\'s new wave of players. Listen to curated jazz stations from New Orleans to Paris to Tokyo, many with hosts who know the music deeply.' },
  { slug: 'blues', name: 'Blues', tags: ['blues'], intro: 'Blues stations play the music that shaped rock, soul and R&B, from Delta and Chicago blues to modern electric players. Expect deep catalogues and plenty of live recordings.' },
  { slug: 'classical', name: 'Classical', tags: ['classical', 'classical music', 'opera'], intro: 'Classical radio offers symphonies, chamber music, opera and piano works, often with expert presenters and live concert broadcasts. Public broadcasters across Europe and beyond run some of the best classical channels in the world.' },
  { slug: 'electronic', name: 'Electronic', tags: ['electronic', 'electronica', 'edm'], intro: 'Electronic music radio streams synth-driven sounds of every tempo, from ambient textures to festival-sized EDM. Many stations broadcast DJ sets and club nights live.' },
  { slug: 'dance', name: 'Dance', tags: ['dance', 'eurodance'], intro: 'Dance stations keep the energy up with club hits, remixes and floor fillers. Tune in for nonstop beats from radio stations that soundtrack nights out around the world.' },
  { slug: 'house', name: 'House', tags: ['house', 'deep house'], intro: 'House radio plays four-to-the-floor grooves, from Chicago and deep house to the latest club releases. Many stations carry live DJ mixes from top clubs and festivals.' },
  { slug: 'techno', name: 'Techno', tags: ['techno', 'trance'], intro: 'Techno and trance stations stream hypnotic, driving electronic music, much of it rooted in Detroit, Berlin and Amsterdam. Expect long mixes and live sets.' },
  { slug: 'hip-hop', name: 'Hip-Hop & Rap', tags: ['hip hop', 'hiphop', 'rap'], intro: 'Hip-hop radio covers rap from every scene, from US classics and new releases to French, German, African and Latin rap. Listen to stations that break new artists and play the biggest tracks.' },
  { slug: 'rnb', name: 'R&B & Soul', tags: ['rnb', 'r&b', 'soul'], intro: 'R&B and soul stations play smooth vocals and grooves, from Motown classics and neo-soul to contemporary R&B. A great choice for relaxed listening at any hour.' },
  { slug: 'reggae', name: 'Reggae & Dancehall', tags: ['reggae', 'dancehall', 'roots reggae'], intro: 'Reggae radio brings roots, dub and dancehall from Jamaica and the global scenes it inspired. Tune in to stations from Kingston to London to Africa.' },
  { slug: 'latin', name: 'Latin', tags: ['latin', 'latino', 'latin music'], intro: 'Latin radio stations play music from across Latin America and Spain, from pop latino to tropical styles. Listen live to the sounds of Mexico, Colombia, Puerto Rico, Argentina and more.' },
  { slug: 'reggaeton', name: 'Reggaeton', tags: ['reggaeton', 'urbano'], intro: 'Reggaeton and música urbana stations play the dembow beats and Latin trap that dominate global charts. Hear the newest releases from Puerto Rico, Colombia and beyond.' },
  { slug: 'salsa', name: 'Salsa & Tropical', tags: ['salsa', 'bachata', 'merengue', 'cumbia', 'tropical'], intro: 'Tropical radio covers salsa, bachata, merengue and cumbia, the dance music of the Caribbean and Latin America. Perfect for dancing or simply soaking up the rhythm.' },
  { slug: 'afrobeats', name: 'Afrobeats & African', tags: ['afrobeats', 'afrobeat', 'african', 'afropop', 'amapiano'], intro: 'African music radio streams Afrobeats, amapiano, highlife, bongo flava and more from Nigeria, Ghana, South Africa, Kenya and across the continent. Discover the sounds that are reshaping global pop.' },
  { slug: 'country', name: 'Country', tags: ['country', 'country music'], intro: 'Country radio plays Nashville hits, classic country and Americana. Listen to stations from across the United States, Canada and Australia that keep the genre\'s storytelling tradition alive.' },
  { slug: 'folk', name: 'Folk & Traditional', tags: ['folk', 'traditional', 'folklore'], intro: 'Folk and traditional stations preserve and celebrate regional music, from Celtic and Nordic folk to Latin American folklore and Balkan sounds. Many are run by communities passionate about their heritage.' },
  { slug: 'world', name: 'World Music', tags: ['world music', 'world', 'ethnic'], intro: 'World music radio crosses borders with sounds from every region, often mixing languages and traditions in a single hour. A great way to discover artists you would never find on your local dial.' },
  { slug: 'bollywood', name: 'Bollywood & Indian', tags: ['bollywood', 'indian', 'hindi', 'desi'], intro: 'Bollywood and Indian music stations play film songs, classical ragas, devotional music and regional hits. Many stream for the Indian diaspora around the world.' },
  { slug: 'k-pop', name: 'K-Pop', tags: ['kpop', 'k-pop', 'korean'], intro: 'K-pop radio streams the latest releases from Korean idol groups and solo stars, along with Korean ballads and hip-hop. Tune in to stations in Seoul and fan-run streams worldwide.' },
  { slug: 'j-pop', name: 'J-Pop & Anime', tags: ['jpop', 'j-pop', 'anime', 'japanese'], intro: 'J-pop and anime stations play Japanese pop, city pop, anime soundtracks and game music. A favourite with fans of Japanese culture everywhere.' },
  { slug: 'oldies', name: 'Oldies', tags: ['oldies', '60s', '70s'], intro: 'Oldies radio plays the hits of the 1950s, 60s and 70s, from early rock and roll to disco. Relive the golden age of radio with stations dedicated to timeless songs.' },
  { slug: '80s', name: '80s', tags: ['80s', '80er'], intro: '80s stations play synth-pop, new wave, rock anthems and dance hits from the decade of big hair and bigger choruses. Pure nostalgia, streaming live.' },
  { slug: '90s', name: '90s', tags: ['90s', '90er'], intro: '90s radio brings back Britpop, grunge, eurodance, R&B and the pop hits that defined the decade. Tune in and press rewind.' },
  { slug: 'chillout', name: 'Chillout & Lounge', tags: ['chillout', 'chill', 'lounge', 'ambient', 'downtempo'], intro: 'Chillout and lounge stations stream relaxed electronic, ambient and downtempo music for working, studying or unwinding. Calm, continuous and ad-light on many streams.' },
  { slug: 'gospel', name: 'Gospel & Christian', tags: ['gospel', 'christian', 'christian music', 'worship'], intro: 'Gospel and Christian radio stations broadcast worship music, gospel choirs, contemporary Christian music and faith programming. Listen to ministries and community stations from every continent.' },
  { slug: 'religious', name: 'Religious & Spiritual', tags: ['religious', 'islamic', 'quran', 'spiritual', 'catholic'], intro: 'Religious radio includes Quran recitation, Catholic and Orthodox broadcasts, devotional music and spiritual talk from many faiths. Many stations stream prayers and services live.' },
  { slug: 'news', name: 'News', tags: ['news', 'news talk', 'information'], intro: 'News radio stations deliver live headlines, analysis and rolling coverage of world events. Listen to public broadcasters and international news services in many languages.' },
  { slug: 'talk', name: 'Talk', tags: ['talk', 'talk radio', 'speech'], intro: 'Talk radio is built on conversation: call-in shows, interviews, debate and opinion. Hear what people are discussing in different countries, live.' },
  { slug: 'sports', name: 'Sports', tags: ['sports', 'sport', 'football', 'soccer'], intro: 'Sports radio carries live match commentary, sports talk and news, with football taking the lead in much of the world. Follow your team from anywhere.' },
];

export const getGenre = (slug: string | undefined): Genre | undefined => GENRES.find((g) => g.slug === slug);

export const stationMatchesGenre = (tags: string[] | undefined, genre: Genre): boolean =>
  !!tags && tags.some((t) => genre.tags.includes(t));

/** Genres whose tags appear on a station, for linking from station pages. */
export const genresForTags = (tags: string[] | undefined): Genre[] =>
  tags ? GENRES.filter((g) => stationMatchesGenre(tags, g)) : [];

/** Genre names that differ outside English. Missing entries fall back to the English name. */
const GENRE_NAMES: Record<string, Partial<Record<string, string>>> = {
  news: { fr: 'Info', es: 'Noticias', de: 'Nachrichten', sw: 'Habari', zh: '新闻', ru: 'Новости', hi: 'समाचार', ar: 'أخبار', pt: 'Notícias', id: 'Berita' },
  talk: { fr: 'Débats', es: 'Tertulia', de: 'Talk', sw: 'Mazungumzo', zh: '谈话', ru: 'Ток-шоу', hi: 'टॉक', ar: 'برامج حوارية', pt: 'Entrevistas', id: 'Bincang' },
  sports: { fr: 'Sport', es: 'Deportes', de: 'Sport', sw: 'Michezo', zh: '体育', ru: 'Спорт', hi: 'खेल', ar: 'رياضة', pt: 'Esportes', id: 'Olahraga' },
  classical: { fr: 'Classique', es: 'Clásica', de: 'Klassik', sw: 'Classical', zh: '古典', ru: 'Классика', hi: 'शास्त्रीय', ar: 'كلاسيكي', pt: 'Clássica', id: 'Klasik' },
  oldies: { fr: 'Rétro', es: 'Clásicos', de: 'Oldies', sw: 'Nyimbo za zamani', zh: '怀旧', ru: 'Ретро', hi: 'पुराने गाने', ar: 'أغاني قديمة', pt: 'Antigas', id: 'Lagu lawas' },
  world: { fr: 'Musiques du monde', es: 'Música del mundo', de: 'Weltmusik', sw: 'Muziki wa dunia', zh: '世界音乐', ru: 'Музыка мира', hi: 'विश्व संगीत', ar: 'موسيقى العالم', pt: 'World music', id: 'Musik dunia' },
  folk: { fr: 'Folk et traditionnel', es: 'Folk y tradicional', de: 'Folk & Volksmusik', sw: 'Muziki wa asili', zh: '民谣与传统', ru: 'Фолк', hi: 'लोक संगीत', ar: 'فولك وتراثي', pt: 'Folk e tradicional', id: 'Folk & tradisional' },
  religious: { fr: 'Religieux', es: 'Religiosa', de: 'Religiös', sw: 'Dini', zh: '宗教', ru: 'Религиозное', hi: 'धार्मिक', ar: 'ديني', pt: 'Religiosa', id: 'Religi' },
  gospel: { fr: 'Gospel et chrétien', es: 'Góspel y cristiana', de: 'Gospel & christlich', sw: 'Injili', zh: '福音', ru: 'Госпел', hi: 'गॉस्पेल', ar: 'إنجيلي ومسيحي', pt: 'Gospel e cristã', id: 'Gospel & rohani' },
  chillout: { fr: 'Chill et lounge', es: 'Chill y lounge', de: 'Chillout & Lounge', zh: '放松与沙发音乐', ru: 'Чилаут', ar: 'استرخاء', pt: 'Chill e lounge' },
};

export const genreName = (genre: Genre, lang: string): string => GENRE_NAMES[genre.slug]?.[lang] ?? genre.name;
