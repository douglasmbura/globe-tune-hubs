/**
 * Longer English guides shown on genre pages under the station list: where the style
 * comes from, and what to listen for on the radio. Countries are ISO codes with a page.
 */
export interface GenreGuide {
  /** Where the style comes from and how it reached the radio. */
  origins: string;
  /** What to expect from stations of this genre, and how to get the most from them. */
  listening: string;
  /** Countries whose stations are a good place to start. */
  countries: string[];
}

export const GENRE_GUIDES: Record<string, GenreGuide> = {
  pop: {
    origins: 'Pop music and radio grew up together. From the 1950s, Top 40 formats in the United States and pirate stations off the British coast turned short, catchy songs into a shared soundtrack, and every country soon developed its own pop stars singing in its own language. Today pop is the most common format on commercial radio worldwide, from Swedish songwriting factories to Nigerian Afropop and Korean idol groups.',
    listening: 'Pop stations rotate a tight playlist of current hits, so you will hear the same big songs several times a day. That makes pop radio a quick way to learn what a country is listening to right now: tune into a station in Seoul, Lagos or São Paulo and compare. Morning shows on pop stations are often the most popular programmes in a market, mixing music with presenters, games and local news.',
    countries: ['US', 'GB', 'SE', 'KR', 'BR', 'NG'],
  },
  'top-40': {
    origins: 'The Top 40 format was invented in the United States in the 1950s, when station owners noticed that jukebox customers played the same few records over and over. Stations began playing only the best-selling songs in strict rotation, guided by weekly charts. The idea spread worldwide, and national charts such as the UK Singles Chart and Billboard Hot 100 became radio events in their own right.',
    listening: 'Hit stations follow the charts closely, so their playlists refresh every week. Weekly countdown shows are still a radio tradition in many countries. Listening to hit stations in several countries is a good way to spot songs before they cross borders, and to notice how different the charts are in, say, Germany, Brazil and the Philippines.',
    countries: ['US', 'GB', 'DE', 'AU', 'PH', 'MX'],
  },
  rock: {
    origins: 'Rock and roll exploded on American radio in the mid-1950s, built on rhythm and blues, country and gospel. In the following decades rock split into countless branches, from British Invasion bands and psychedelia to hard rock, punk and grunge. Album-oriented rock and later classic rock formats made radio the home of guitar music, and Latin American, Japanese and European rock scenes developed their own stars.',
    listening: 'Classic rock stations focus on the 1960s to 1990s, while active rock and modern rock stations play newer bands. Many rock stations have specialist shows in the evening, such as live concert recordings, deep cuts or local band showcases. Try Argentine rock nacional, Finnish or German rock stations for a different take on the genre.',
    countries: ['US', 'GB', 'DE', 'AR', 'FI', 'AU'],
  },
  alternative: {
    origins: 'Alternative and indie radio grew out of college radio stations in the United States and the John Peel show on BBC Radio 1 in the UK, which played music the commercial charts ignored. Independent labels, punk, post-punk and the do-it-yourself ethic shaped the sound. In the 1990s many alternative bands broke into the mainstream, and today stations like these remain where new artists often get their first airplay.',
    listening: 'Expect a mix of guitar bands, electronic indie, singer-songwriters and newer artists. Presenters often matter more on alternative stations: many have curated specialist shows and interviews. Public broadcasters run some of the best alternative channels, such as youth and indie stations in the UK, Australia, Austria and Belgium.',
    countries: ['GB', 'US', 'AU', 'AT', 'BE', 'CA'],
  },
  metal: {
    origins: 'Heavy metal was born in the industrial English Midlands at the end of the 1960s and grew through the New Wave of British Heavy Metal, American thrash, Scandinavian black and death metal and countless other subgenres. For decades mainstream radio largely ignored it, so metal fans built their own networks of specialist shows, fanzines and, later, internet radio stations.',
    listening: 'Most metal stations are run by dedicated fans and stream around the clock, often split by subgenre. Finland and Sweden are exceptions where metal reaches mainstream radio. Look for stations that play new releases alongside classics, and specialist shows that feature local scenes from Brazil, Germany, Japan or Indonesia.',
    countries: ['FI', 'SE', 'DE', 'NO', 'BR', 'US'],
  },
  jazz: {
    origins: 'Jazz was born in New Orleans at the start of the 20th century and spread with the radio itself: dance band broadcasts in the 1920s and 1930s made swing the popular music of its time. Bebop, cool jazz, modal, free jazz, fusion and today\'s new generation followed. Europe and Japan became second homes for jazz, and public broadcasters in many countries still run dedicated jazz channels.',
    listening: 'Jazz stations range from smooth jazz, which focuses on relaxed, melodic recordings, to stations that cover the full history of the music. Look out for live concert broadcasts and presenters who give context on the musicians. French, Dutch, Danish and American public radio are especially strong for jazz.',
    countries: ['US', 'FR', 'NL', 'DK', 'JP', 'GB'],
  },
  blues: {
    origins: 'The blues came from African American communities in the Deep South of the United States at the end of the 19th century, rooted in work songs, spirituals and field hollers. Delta blues moved north with the Great Migration and became electric in Chicago, where it shaped rock and roll. British bands in the 1960s brought the blues back to American listeners, and the style remains the foundation of much modern music.',
    listening: 'Blues stations tend to have deep catalogues, mixing acoustic Delta recordings, Chicago electric blues and modern players. Many are run by enthusiasts who programme long sets and live recordings. They pair naturally with soul, R&B and roots rock stations if you want to follow the music\'s family tree.',
    countries: ['US', 'GB', 'CA', 'FR', 'DE', 'AU'],
  },
  classical: {
    origins: 'Classical music has been part of radio since the first broadcasts. Public broadcasters founded orchestras, choirs and concert series, and many still run full-time classical channels with live concerts, opera and expert presentation. Commercial classical stations, such as those that play well-known pieces for relaxed listening, have also become popular in several countries.',
    listening: 'Public classical channels often broadcast live from concert halls and opera houses in the evening, and many share concerts through the European Broadcasting Union. Daytime programming tends to be lighter. Austria, Germany, France, the Czech Republic, the UK and the Nordic countries are excellent places to start.',
    countries: ['AT', 'DE', 'FR', 'GB', 'CZ', 'IT'],
  },
  electronic: {
    origins: 'Electronic music has roots in mid-20th-century experiments with tape and synthesisers, but it became a popular radio format in the 1980s and 1990s with house, techno, trance and drum and bass. Germany, the UK, the Netherlands and Belgium became centres of the scene, and today electronic music covers everything from ambient and downtempo to festival EDM.',
    listening: 'Electronic stations often run long DJ mixes rather than individual songs, and many specialise in a single style. Weekend schedules often feature live sets from clubs and festivals. If you like music without vocals for work or study, ambient and downtempo stations are a great choice.',
    countries: ['DE', 'NL', 'GB', 'BE', 'US', 'FR'],
  },
  dance: {
    origins: 'Dance radio grew from disco in the 1970s and from the club scenes of the 1980s and 1990s, when Eurodance, house and trance crossed over into the pop charts. Radio stations dedicated to dance music emerged across Europe, and DJ shows became some of the most-listened-to programmes on weekend radio.',
    listening: 'Expect club hits, remixes and upbeat pop, often with continuous mixes in the evening and weekend. Dance stations are a good choice for workouts and parties. Many stations from the Netherlands, Germany, Poland and Romania have a strong dance focus.',
    countries: ['NL', 'DE', 'PL', 'RO', 'GB', 'IT'],
  },
  house: {
    origins: 'House music was born in Chicago in the early 1980s, in clubs such as the Warehouse, where DJs mixed disco, soul and drum machines into a new sound. It spread to New York, the UK and Ibiza, and later to South Africa, where house became the country\'s most popular music and gave rise to gqom and amapiano.',
    listening: 'House stations usually play long mixes at a steady tempo, from soulful and deep house to tech house. Look for live sets from clubs and festivals. South African stations show how house became mainstream pop, while European stations lean towards club and Ibiza sounds.',
    countries: ['ZA', 'US', 'GB', 'ES', 'DE', 'NL'],
  },
  techno: {
    origins: 'Techno was created in Detroit in the mid-1980s by artists such as Juan Atkins, Derrick May and Kevin Saunderson, and found a second home in Berlin after the fall of the Wall. Trance, its more melodic cousin, grew up in Germany and the Netherlands in the 1990s and filled stadium-sized events.',
    listening: 'Techno and trance stations favour long DJ mixes and live recordings. Expect hypnotic, repetitive grooves designed to build slowly. Berlin and Amsterdam stations are a good place to start, and many stations stream recordings of famous club nights.',
    countries: ['DE', 'NL', 'BE', 'GB', 'US', 'ES'],
  },
  'hip-hop': {
    origins: 'Hip-hop began at block parties in the Bronx, New York, in the 1970s, where DJs looped breakbeats and MCs rapped over them. Radio played a key role in its rise, with mixtape shows and specialist DJs breaking new artists. Today hip-hop is one of the most popular genres in the world, with major scenes in France, Germany, the UK, Nigeria, South Africa, Brazil and Korea.',
    listening: 'Hip-hop stations play current hits alongside classics, and many have mixtape shows with exclusive tracks and freestyles. Listening to stations from different countries shows how rap adapts to each language, from French rap and UK drill to Nigerian and South African hip-hop.',
    countries: ['US', 'FR', 'GB', 'DE', 'ZA', 'BR'],
  },
  rnb: {
    origins: 'Rhythm and blues was a term coined in the 1940s for African American popular music, and it evolved into soul with artists signed to labels such as Motown, Stax and Atlantic in the 1960s. Contemporary R&B emerged in the 1980s and 1990s, mixing soul vocals with hip-hop production. Neo-soul and alternative R&B have carried the tradition into the 21st century.',
    listening: 'R&B and soul stations range from Motown classics and quiet storm formats to modern R&B and Afro-R&B. They are excellent for relaxed evening listening. Many urban contemporary stations mix R&B with hip-hop.',
    countries: ['US', 'GB', 'FR', 'NG', 'ZA', 'CA'],
  },
  reggae: {
    origins: 'Reggae emerged in Jamaica in the late 1960s from ska and rocksteady, and Bob Marley and the Wailers carried it worldwide in the 1970s. Dub, lovers rock and dancehall followed. Reggae became a global language of resistance and celebration, with strong scenes in the UK, West Africa, Brazil and the Pacific islands.',
    listening: 'Reggae stations mix roots reggae, dub, lovers rock and dancehall. Jamaican stations are the obvious start, but UK, French and West African stations offer a different perspective, and Pacific island stations play their own island reggae.',
    countries: ['JM', 'GB', 'FR', 'NG', 'BR', 'FJ'],
  },
  latin: {
    origins: 'Latin radio covers the music of Latin America and Spain, from bolero and ranchera to Latin pop, cumbia and bachata. Spanish-language radio in the United States grew rapidly in the late 20th century, and artists such as Shakira, Ricky Martin and Bad Bunny turned Latin music into a global force.',
    listening: 'Latin stations vary widely by country: Mexican regional music on stations from Mexico and the US South-West, vallenato and cumbia in Colombia, and Latin pop almost everywhere. Morning shows and football commentary are huge in Latin American radio.',
    countries: ['MX', 'CO', 'AR', 'ES', 'US', 'PE'],
  },
  reggaeton: {
    origins: 'Reggaeton grew in the 1990s from Panamanian reggae en español and Puerto Rican underground rap, built on the dembow rhythm. Daddy Yankee\'s "Gasolina" in 2004 brought it to the world, and in the 2010s and 2020s artists like J Balvin, Bad Bunny and Karol G made reggaeton and Latin trap some of the most streamed music on the planet.',
    listening: 'Reggaeton stations play the latest urbano releases, Latin trap and dembow. They are high-energy and popular with younger listeners. Stations in Puerto Rico, Colombia and the Dominican Republic are often first to play new releases.',
    countries: ['CO', 'DO', 'PA', 'MX', 'ES', 'US'],
  },
  salsa: {
    origins: 'Salsa took shape in New York in the 1960s and 1970s, when Cuban and Puerto Rican musicians combined son, mambo and jazz. Labels such as Fania Records made stars of Celia Cruz, Héctor Lavoe and Willie Colón. Tropical radio also covers merengue and bachata from the Dominican Republic and cumbia from Colombia.',
    listening: 'Tropical stations are all about dancing. Colombian cities such as Cali, the self-proclaimed salsa capital of the world, have dedicated salsa stations, and Dominican stations specialise in merengue and bachata. Look for classic salsa shows that dig into the Fania era.',
    countries: ['CO', 'PR', 'DO', 'VE', 'CU', 'US'],
  },
  afrobeats: {
    origins: 'Afrobeats, a 21st-century pop sound from Nigeria and Ghana, draws on highlife, Afrobeat, hip-hop and dancehall. Artists such as Wizkid, Burna Boy and Tems took it to global charts. Across the continent, other styles have also boomed on radio, from South African amapiano to Tanzanian bongo flava and Congolese rumba.',
    listening: 'African music stations mix the latest Afrobeats and amapiano with classics. Lagos, Accra, Johannesburg and Nairobi stations are a great way to discover new artists before they reach international playlists. Many stations also stream for the African diaspora in Europe and North America.',
    countries: ['NG', 'GH', 'ZA', 'KE', 'TZ', 'CD'],
  },
  country: {
    origins: 'Country music grew from the folk songs of the American South, the Appalachians and the West, and spread through early radio barn-dance shows such as the Grand Ole Opry, on air since 1925. Nashville became its capital, and the genre has produced countless stars from Hank Williams and Dolly Parton to modern country-pop. Canada and Australia have thriving country scenes of their own.',
    listening: 'Country stations in the United States play current country hits, while classic country and Americana stations focus on older and rootsier sounds. Australian country stations feature local artists from the bush ballad tradition.',
    countries: ['US', 'CA', 'AU', 'IE', 'GB', 'NZ'],
  },
  folk: {
    origins: 'Folk and traditional music is the music of communities, passed down by ear for generations. Radio helped preserve it: public broadcasters recorded singers and musicians, and folk revivals in the 1960s brought traditional songs to new audiences. Today stations celebrate everything from Irish and Scottish music to Nordic folk, Balkan brass and Andean music.',
    listening: 'Folk stations are often run by enthusiasts and community organisations, and many focus on one country or region. They are a great way to hear the instruments and singing styles that make each place unique.',
    countries: ['IE', 'GB', 'NO', 'BO', 'HU', 'RS'],
  },
  world: {
    origins: 'The term "world music" was coined by record labels in the 1980s to market music from outside the Anglo-American mainstream, from West African guitar music to Pakistani qawwali. Radio played a key role, with specialist shows introducing listeners to artists such as Youssou N\'Dour, Nusrat Fateh Ali Khan and Cesária Évora.',
    listening: 'World music stations mix languages and traditions, often in a single hour. They are perfect if you want variety. A good alternative is to spin the globe and listen directly to local stations from the region you are curious about.',
    countries: ['FR', 'GB', 'DE', 'SN', 'ML', 'CV'],
  },
  bollywood: {
    origins: 'Film music has been the heart of Indian popular music since the first sound films of the 1930s. Playback singers such as Lata Mangeshkar, Mohammed Rafi and Kishore Kumar recorded thousands of songs, and radio, from Radio Ceylon to All India Radio\'s Vividh Bharati, made them household names. Private FM radio in the 2000s brought Bollywood hits to every city.',
    listening: 'Bollywood stations play new film songs and classics, often with request shows. Regional stations play Tamil, Telugu, Punjabi and Bengali music, and stations abroad serve the Indian diaspora in the Gulf, the UK, North America and Fiji.',
    countries: ['IN', 'AE', 'GB', 'FJ', 'MU', 'US'],
  },
  'k-pop': {
    origins: 'Modern K-pop took shape in the 1990s with groups such as Seo Taiji and Boys and the rise of entertainment companies that trained idol groups. In the 2010s, groups like BTS and BLACKPINK became global stars. Korean radio remains important to the industry, with idols hosting their own shows and appearing for live performances.',
    listening: 'Korean music stations mix K-pop, ballads, Korean hip-hop and indie. Many shows hosted by idols are popular with fans worldwide. Fan-run internet stations also stream K-pop around the clock.',
    countries: ['KR', 'US', 'JP', 'PH', 'ID', 'TH'],
  },
  'j-pop': {
    origins: 'Japanese popular music developed after the Second World War from kayōkyoku songs and Western influences. City pop in the late 1970s and 1980s has had a recent revival online, and anime soundtracks have made Japanese music popular worldwide. Japan\'s radio stations, both public and commercial, are a major platform for new releases.',
    listening: 'J-pop and anime stations play Japanese pop, anime theme songs, game music and city pop. Many are fan-run internet stations. Late-night radio shows hosted by musicians and comedians are a much-loved Japanese tradition.',
    countries: ['JP', 'US', 'TW', 'KR', 'FR', 'BR'],
  },
  oldies: {
    origins: 'Oldies radio emerged in the 1970s and 1980s, when listeners who grew up with early rock and roll, doo-wop, Motown and the British Invasion wanted a station of their own. Today oldies formats cover the hits of the 1950s to the 1970s, including disco and soft rock.',
    listening: 'Oldies stations play songs everyone knows, often with presenters sharing stories and memories. They are perfect for relaxed listening. Many countries have their own oldies stations focusing on local hits from those decades, such as French yé-yé or Italian canzone.',
    countries: ['US', 'GB', 'FR', 'IT', 'DE', 'CA'],
  },
  '80s': {
    origins: 'The 1980s brought synthesisers, drum machines, MTV and a wave of new pop styles: new wave, synth-pop, hair metal, early hip-hop and Italo disco. Many of the decade\'s songs have never left the radio, and dedicated 80s stations became popular as the generation that grew up with them looked for nostalgia.',
    listening: 'Expect big choruses and familiar hits from both English-language and local artists. German, Dutch and French 80s stations often mix in hits from their own charts.',
    countries: ['US', 'GB', 'DE', 'NL', 'FR', 'IT'],
  },
  '90s': {
    origins: 'The 1990s saw grunge, Britpop, Eurodance, boy bands, R&B and golden-age hip-hop. It was also the decade when radio began to face competition from the internet. Stations dedicated to 90s music are now popular with listeners who grew up with that decade.',
    listening: '90s stations mix pop, rock, dance and R&B hits from the decade, often with throwback shows and listener requests. They make excellent background music for work.',
    countries: ['US', 'GB', 'DE', 'NL', 'FR', 'PL'],
  },
  chillout: {
    origins: 'Chillout music grew from the ambient rooms of 1990s clubs and the sunset sessions of Ibiza, where DJs played slower, more atmospheric music. Lounge, downtempo and lo-fi hip-hop share the same aim: music that creates a relaxed mood without demanding attention.',
    listening: 'Chillout and lounge stations are ideal for work, study and relaxing in the evening. Expect few interruptions and long, flowing playlists. Our guide to [the best radio genres for work and study](/blog/best-radio-genres-for-work-and-study) has more ideas.',
    countries: ['ES', 'FR', 'DE', 'GB', 'US', 'GR'],
  },
  gospel: {
    origins: 'Gospel music grew in African American churches in the early 20th century, combining spirituals, hymns and the blues. Thomas A. Dorsey and Mahalia Jackson made gospel a powerful force, and it shaped soul and R&B. Contemporary Christian and gospel radio has huge audiences in the United States, sub-Saharan Africa, Brazil and the Caribbean.',
    listening: 'Gospel and Christian stations play worship music, choirs and contemporary Christian pop, often alongside talks and sermons. African gospel stations are among the most popular in Nigeria, Ghana, Kenya and Zambia.',
    countries: ['US', 'NG', 'GH', 'KE', 'BR', 'JM'],
  },
  religious: {
    origins: 'Religious broadcasting is as old as radio itself: Vatican Radio was set up by Guglielmo Marconi in 1931, and Christian missionary stations began broadcasting internationally in the 1930s. Islamic stations dedicated to Quran recitation are found throughout the Muslim world, and Hindu, Buddhist and Jewish stations also stream online.',
    listening: 'Religious stations range from continuous Quran recitation and Christian liturgy to talk programmes and spiritual music. Many broadcast prayers at set times. They offer a window into the faiths and devotional music of different cultures.',
    countries: ['VA', 'SA', 'EG', 'US', 'IN', 'ID'],
  },
  news: {
    origins: 'News has been central to radio since the 1920s. During the Second World War, broadcasters such as the BBC became trusted sources across occupied Europe, and international services still broadcast in dozens of languages. All-news stations, which repeat bulletins around the clock, began in the 1960s.',
    listening: 'News stations are a great way to follow events in another country or keep up a language you are learning. Many public broadcasters run news channels with hourly bulletins, analysis and live coverage. Read our guide to [listening to news and sports radio abroad](/blog/listen-to-sports-and-news-radio-abroad).',
    countries: ['GB', 'US', 'FR', 'DE', 'ES', 'AU'],
  },
  talk: {
    origins: 'Talk radio grew in the second half of the 20th century, with phone-in shows giving listeners a voice on air. Talk stations cover politics, current affairs, culture, comedy and advice. In many countries talk radio is one of the most influential media for public debate.',
    listening: 'Talk stations range from serious current affairs to entertainment and comedy. Phone-in shows give a real sense of what ordinary people care about in a country. They are excellent for language learning, because the speech is natural and conversational.',
    countries: ['US', 'GB', 'IE', 'AU', 'CA', 'ES'],
  },
  sports: {
    origins: 'Radio and sport have been partners since the 1920s, when the first live commentaries of boxing, baseball and football captivated audiences. Sports radio remains hugely popular, with dedicated stations covering football, cricket, baseball, American football and more, and commentators who become national figures.',
    listening: 'Sports stations broadcast live commentary, pre- and post-match analysis, and phone-in shows. They are a great way to follow your team from abroad. Note that some live matches may be restricted to listeners within the broadcaster\'s country for rights reasons.',
    countries: ['GB', 'US', 'ES', 'AR', 'BR', 'IN'],
  },
};
