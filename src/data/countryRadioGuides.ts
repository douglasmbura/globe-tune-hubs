/**
 * Written radio guides for countries without a full entry in countryRadioContent.ts.
 * Each guide is original editorial copy: a one-sentence intro, a paragraph on the
 * country's radio landscape (broadcasters, languages, music) and an optional fun fact.
 * Keep claims verifiable; update when stations close or rebrand.
 */
export interface CountryRadioGuide {
  intro: string;
  landscape: string;
  funFact?: string;
}

export const COUNTRY_RADIO_GUIDES: Record<string, CountryRadioGuide> = {
  AD: {
    intro: "Andorra, the small Pyrenean principality between France and Spain, has a compact radio scene in Catalan with strong influences from its two large neighbours.",
    landscape: "The public broadcaster RTVA (Ràdio i Televisió d'Andorra) runs Ràdio Nacional d'Andorra, the main source of local news, parliamentary coverage and community information in Catalan. A handful of private stations add music and entertainment, and because the country sits in a mountain valley system, many listeners also tune in to Spanish and French stations whose signals reach across the border. Ski-season traffic and weather reports are a big part of daytime programming.",
    funFact: "In the 1930s and 1940s, Radio Andorra was a powerful commercial station whose broadcasts reached much of southern Europe, long before most countries allowed private radio.",
  },
  AE: {
    intro: "The United Arab Emirates has one of the most international radio markets in the world, with stations in Arabic, English, Hindi, Malayalam, Tagalog, Urdu and more for its large expatriate population.",
    landscape: "Government-linked networks such as Dubai Media Incorporated and Abu Dhabi Media run Arabic news, Quran and music channels, while commercial groups like Arabian Radio Network operate popular stations across languages. Dubai Eye 103.8 is known for talk and business programming, and several stations serve South Asian listeners with Bollywood and Malayalam film music. Khaleeji music, Arabic pop and international hits share the airwaves, and car commuting makes FM radio a daily habit for millions.",
    funFact: "Many UAE stations broadcast in languages spoken thousands of kilometres away, making the Emirates one of the few places where you can hear Malayalam, Tagalog and Arabic stations side by side on FM.",
  },
  AF: {
    intro: "In Afghanistan, radio has long been the most important source of news and information, reaching rural communities across a mountainous country with limited internet access.",
    landscape: "Radio Television Afghanistan (RTA) is the state broadcaster, and international services such as the BBC's Pashto and Dari services, VOA Dari and Radio Azadi (Radio Free Europe/Radio Liberty) have long had large audiences. Programming is mainly in Dari and Pashto. After 2001 dozens of private and community stations opened across the provinces, but since 2021 many have closed or changed their programming under new restrictions, including on music, which has made online and international radio more important for Afghan listeners at home and abroad.",
  },
  AG: {
    intro: "Antigua and Barbuda's radio stations mix calypso, soca, reggae and gospel with lively talk shows about island politics and cricket.",
    landscape: "The Antigua and Barbuda Broadcasting Service (ABS) is the public broadcaster, joined by private stations that carry music, call-in talk and church programming. Carnival season in late July and early August fills the airwaves with new soca releases and road-march contenders. The island has also hosted international relay transmitters: the BBC and Deutsche Welle once used Antigua as a Caribbean relay site for their shortwave broadcasts.",
  },
  AL: {
    intro: "Albania's radio dial reflects a country that opened up rapidly after 1991, moving from a single state voice to a lively mix of public, commercial and diaspora-focused stations.",
    landscape: "Radio Tirana, part of public broadcaster RTSH, has been on air since 1938 and runs national, regional and international services. Commercial stations such as Top Albania Radio and Club FM dominate music listening with Albanian pop, rap and international hits. Traditional styles such as iso-polyphonic singing from the south and northern epic songs still feature in cultural programming. Many stations stream for the large Albanian diaspora in Italy, Greece, Germany and the United States.",
    funFact: "During the Cold War, Radio Tirana's foreign service broadcast in more than 20 languages and was one of the few ways outsiders could hear from isolated Albania.",
  },
  AM: {
    intro: "Armenian radio blends news and talk in Armenian with a rich musical palette, from traditional duduk melodies to Armenian pop and rabiz.",
    landscape: "Public Radio of Armenia, founded in 1926, runs the main national service and an international Voice of Armenia service for the worldwide diaspora. Private FM stations in Yerevan play Armenian and Russian pop, rock, jazz and electronic music, and Russian-language programming remains common. Traditional and classical music, including works by composers like Komitas and Aram Khachaturian, has a strong place on cultural channels.",
  },
  AO: {
    intro: "Angola's radio is a stage for kizomba, semba and kuduro, the rhythms Luanda gave to the Portuguese-speaking world.",
    landscape: "Rádio Nacional de Angola (RNA) is the public broadcaster, with national channels, provincial stations and services in national languages such as Umbundu, Kimbundu and Kikongo. In Luanda, commercial and religious stations such as Rádio Luanda, LAC (Luanda Antena Comercial) and Rádio Ecclesia compete for listeners with music, sport and talk. Angolan music shows are a showcase for semba, kizomba and kuduro, and Portuguese-language football coverage draws big audiences.",
  },
  AT: {
    intro: "Austria combines one of Europe's strongest public broadcasters with a lively private sector and a deep tradition of classical music radio.",
    landscape: "Public broadcaster ORF runs Ö1 for culture, classical music and in-depth news, Ö3 for pop and hits, the alternative youth station FM4 (largely in English) and nine regional stations, one for each federal state. Private radio was only allowed nationwide from the late 1990s, and Kronehit is now the largest commercial network. Vienna's classical heritage is everywhere: Ö1 broadcasts opera and concerts from the Vienna State Opera and the Salzburg Festival, and the Vienna Philharmonic's New Year's Concert is a broadcasting institution.",
    funFact: "FM4, ORF's youth station, broadcasts much of its daytime programming in English, unusual for a national public broadcaster in a German-speaking country.",
  },
  AZ: {
    intro: "Azerbaijani radio mixes news and talk in Azerbaijani with mugham, the country's classical improvised music, and modern Azerbaijani and Turkish pop.",
    landscape: "The state broadcaster AzTV operates Azerbaijan Radio, and the public broadcaster İctimai runs its own radio service. Baku has a number of commercial FM stations playing Azerbaijani, Turkish, Russian and international pop. Mugham, recognised by UNESCO as intangible cultural heritage, along with ashiq folk music and jazz-mugham fusion, give Azerbaijani music programmes a distinctive sound.",
  },
  BA: {
    intro: "Bosnia and Herzegovina has a crowded radio market shaped by the country's three main communities and its complex political structure.",
    landscape: "Public radio is split between BH Radio 1 at state level, Radio FBiH in the Federation and Radio Republike Srpske in Republika Srpska, alongside many municipal and private stations. Commercial stations play turbo-folk, pop and rock from across the former Yugoslavia, while sevdalinka, the melancholic traditional love songs of Bosnia, remain a beloved part of the musical identity. Sarajevo's stations also have a strong tradition of rock and jazz.",
  },
  BB: {
    intro: "Barbados' radio stations carry the island's love of calypso, soca, cricket and spirited call-in talk shows.",
    landscape: "The Caribbean Broadcasting Corporation (CBC) is the public broadcaster, running stations such as Quality 100.7 FM and Radio Liberty FM. Private networks including the Starcom Network (with VOB 92.9) are popular for news and talk. Crop Over, the summer festival that marks the end of the sugar cane harvest, dominates the airwaves each year with new soca and calypso releases and live coverage of the competitions.",
  },
  BD: {
    intro: "Bangladesh has a fast-growing radio scene in Bengali, from the state broadcaster to dozens of private FM stations and community radio for rural districts.",
    landscape: "Bangladesh Betar is the state broadcaster, with regional stations across the country and an external service. Private FM radio arrived in the mid-2000s, and stations such as Radio Foorti, Radio Today and ABC Radio became popular with young listeners in Dhaka and other cities. Community radio stations serve farming and coastal communities with programmes on agriculture, health and cyclone warnings. Bengali music, from Rabindra Sangeet and Nazrul Geeti to modern band music, is central to programming.",
    funFact: "During the 1971 Liberation War, the clandestine Swadhin Bangla Betar Kendra broadcast songs and news that became a rallying point for the independence movement.",
  },
  BE: {
    intro: "Belgium has two separate radio worlds, one in Dutch for Flanders and one in French for Wallonia and Brussels, plus a small German-language service.",
    landscape: "In Flanders, public broadcaster VRT runs Radio 1, Radio 2, the youth station Studio Brussel and the classical channel Klara, while in French-speaking Belgium RTBF runs La Première, VivaCité, Classic 21, Tipik and Musiq3. Commercial networks such as Qmusic, Joe, NRJ and Bel RTL compete for listeners in both languages, and BRF serves the German-speaking community. Belgium has a strong dance and electronic music tradition, and festival coverage from Tomorrowland, Rock Werchter and Pukkelpop is a summer highlight.",
  },
  BF: {
    intro: "In Burkina Faso, radio is the main way most people follow news, music and public debate, in French and in national languages such as Mooré, Dioula and Fulfulde.",
    landscape: "Radiodiffusion Télévision du Burkina (RTB) operates the national radio and regional stations. Private, religious and community stations are numerous, and Radio Savane FM and Radio Omega are among the well-known names in Ouagadougou. Programmes in local languages are essential in rural areas, where radio carries agricultural advice, health information and local news. Music shows feature Burkinabè artists alongside Ivorian coupé-décalé and Malian sounds.",
  },
  BG: {
    intro: "Bulgarian radio ranges from the public Bulgarian National Radio to commercial pop stations and a strong following for chalga, the country's pop-folk.",
    landscape: "Bulgarian National Radio (BNR) operates Horizont for news, Hristo Botev for culture and classical music, and regional stations in cities such as Plovdiv, Varna and Shumen. Commercial radio groups run popular stations such as Radio Fresh, Radio N-Joy and BG Radio, which plays only Bulgarian music. Bulgarian folk music, famous for its complex rhythms and women's choirs, is preserved on cultural programmes, while chalga dominates many commercial playlists.",
    funFact: "The Bulgarian State Television Female Vocal Choir, known through the album 'Le Mystère des Voix Bulgares', won a Grammy in 1990 and brought Bulgarian folk singing to world audiences.",
  },
  BH: {
    intro: "Bahrain's radio stations serve both Bahraini listeners and a large expatriate community, broadcasting in Arabic, English and South Asian languages.",
    landscape: "Radio Bahrain, run by the Information Affairs Authority, operates Arabic and English-language services, including news, Quran recitation and music. Commercial stations broadcast contemporary hits and Arabic pop, and there are programmes for Indian and Pakistani listeners. Khaleeji music and traditional pearl-diving songs (fijiri) are part of the musical heritage featured on cultural programmes.",
  },
  BI: {
    intro: "In Burundi, radio is the main source of information for most people, broadcasting in Kirundi, French and Swahili.",
    landscape: "Radio-Télévision Nationale du Burundi (RTNB) is the state broadcaster. Independent stations such as Radio Isanganiro and the church-run Radio Maria have played an important role in news and community dialogue, and some well-known independent stations have faced suspensions and closures in recent years. Music programming features Burundian artists and regional East and Central African music, and the famous royal drummers of Burundi are a symbol of national culture.",
  },
  BJ: {
    intro: "Benin's radio scene is lively and local, with dozens of commercial, religious and community stations broadcasting in French and languages such as Fon, Yoruba and Bariba.",
    landscape: "Office de Radiodiffusion et Télévision du Bénin (ORTB) is the public broadcaster. Since the liberalisation of the airwaves in the late 1990s, private stations have flourished, especially in Cotonou and Porto-Novo, and rural community radio carries local news and development programmes. Benin's musical heritage, from the Afro-funk of Orchestre Poly-Rythmo de Cotonou to modern artists like Angélique Kidjo, features strongly on the airwaves.",
  },
  BN: {
    intro: "Brunei's radio is run largely by the state broadcaster, with channels in Malay, English and Chinese for a small, mostly urban population.",
    landscape: "Radio Television Brunei (RTB) operates several radio channels, including Nasional FM for Malay news and culture, Pilihan FM for English and Chinese programming, Pelangi FM for younger listeners, Harmoni FM and the religious channel Nur Islam. Kristal FM is a commercial station playing contemporary hits. Programming reflects the country's Malay Islamic Monarchy philosophy, with prayer times, Quran recitation and royal events featured prominently.",
  },
  BO: {
    intro: "Bolivia has one of Latin America's most remarkable radio traditions, with community and union stations that broadcast in Spanish, Quechua, Aymara and Guaraní.",
    landscape: "The state broadcaster Radio Illimani and the network of Radios de los Pueblos Originarios serve listeners across the Andes and lowlands, while commercial stations such as Radio Fides and Radio Panamericana have long histories in news and sport. Community radio is especially important in rural highland areas, where programmes in Quechua and Aymara are often the only media in local languages. Music programming covers Andean folk, morenada, caporales and saya, as well as cumbia and Latin pop.",
    funFact: "From the late 1940s, Bolivian tin miners ran their own radio stations, funded by miners' wages, which became one of the world's earliest examples of worker-owned community radio.",
  },
  BS: {
    intro: "Radio in The Bahamas mixes island news, gospel, reggae and the home-grown sound of rake-and-scrape and Junkanoo.",
    landscape: "The Broadcasting Corporation of The Bahamas (ZNS) is the public broadcaster, with stations serving New Providence and the Family Islands. Private stations in Nassau and Freeport carry talk shows, Caribbean music and American hits. Junkanoo, the street festival held around Boxing Day and New Year's Day, brings live coverage and the sound of goatskin drums, cowbells and horns to the airwaves.",
  },
  BT: {
    intro: "Bhutan's radio is small and personal, with Dzongkha and English programming that mixes news, call-in requests and the country's own rigsar pop.",
    landscape: "The Bhutan Broadcasting Service (BBS) began as a volunteer radio station in 1973 and is now the national public broadcaster, broadcasting in Dzongkha, English, Sharchop and Lhotshamkha. Private FM stations such as Kuzoo FM and Radio Valley opened in the late 2000s and brought youth-oriented programming and request shows. Rigsar, a modern Bhutanese pop style, sits alongside traditional zhungdra and boedra songs.",
    funFact: "Bhutan's national broadcaster began in 1973 as a weekly amateur radio show run by a group of young volunteers called the National Youth Association of Bhutan.",
  },
  BW: {
    intro: "Botswana's radio stations broadcast in Setswana and English, with music that ranges from kwaito and house to the country's own folk and gospel traditions.",
    landscape: "Radio Botswana, run by the government's Department of Broadcasting Services, operates RB1 for news and information and RB2 for music and entertainment. Private stations such as Duma FM, Yarona FM and Gabz FM are popular in Gaborone and other towns. Music shows feature Botswana artists, South African house and amapiano, and Setswana traditional music.",
  },
  BY: {
    intro: "Belarus' radio is dominated by state-owned broadcasters, with programming in Russian and Belarusian.",
    landscape: "The National State Teleradiocompany of Belarus runs the main radio networks, including Radio Belarus for international listeners and channels for news, culture and music. Commercial FM stations in Minsk play Russian and international pop. Independent media have faced severe restrictions, especially since 2020, so many Belarusian listeners rely on stations and podcasts produced in exile or on international services such as Radio Svaboda.",
  },
  BZ: {
    intro: "Belize is the only English-speaking country in Central America, and its radio mixes English, Kriol, Spanish and Garifuna programming.",
    landscape: "Love FM is one of the country's best-known stations, alongside commercial broadcasters such as KREM and Wave Radio. Stations play punta and brukdown, Belize's own styles, alongside reggae, soca and Latin music, reflecting the country's Caribbean and Central American identities. Punta rock, popularised by Garifuna musicians, became a national sound in the 1980s and remains a radio favourite.",
  },
  CD: {
    intro: "The Democratic Republic of the Congo is the home of rumba and soukous, and its radio stations broadcast that music across Central Africa.",
    landscape: "Radio-Télévision Nationale Congolaise (RTNC) is the state broadcaster. Radio Okapi, created with support from the UN peacekeeping mission, became one of the most trusted news sources in the country, broadcasting in French, Lingala, Swahili, Tshiluba and Kikongo. Hundreds of community and religious stations operate across the vast country. Congolese rumba, inscribed by UNESCO as intangible cultural heritage in 2021, and the music of stars like Franco, Papa Wemba and Fally Ipupa are central to Congolese radio.",
  },
  CF: {
    intro: "In the Central African Republic, radio is often the only source of news and information, broadcast in French and Sango.",
    landscape: "Radio Centrafrique is the national broadcaster. Radio Ndeke Luka, an independent station founded in 2000 with international support, is one of the most widely followed sources of news and public information. Community radio stations operate in several provincial towns. Music programming features Central African and Congolese styles, and Sango, the national language, is spoken by almost the whole population.",
  },
  CG: {
    intro: "In the Republic of the Congo, radio from Brazzaville carries news in French, Lingala and Kituba and the Congolese rumba that the city shares with Kinshasa across the river.",
    landscape: "Radio Congo is the national public broadcaster, alongside private and religious stations in Brazzaville and Pointe-Noire. Brazzaville was a major centre of the rumba and soukous scene, and its stations still celebrate the music of the two Congos. During the Second World War, Radio Brazzaville was the voice of Free France in Africa.",
    funFact: "In 1940, Radio Brazzaville became the main broadcasting voice of Charles de Gaulle's Free French movement, reaching occupied France on shortwave.",
  },
  CH: {
    intro: "Switzerland's radio is organised by language, with public stations in German, French, Italian and Romansh, plus a large number of local private stations.",
    landscape: "The public broadcaster SRG SSR runs SRF in German-speaking Switzerland, RTS in the French-speaking west, RSI in Italian-speaking Ticino and RTR in Romansh. Each language region has its own news, pop, culture and classical channels, such as SRF 3, Couleur 3 and Rete Uno. Switzerland is also one of the leaders in DAB+ digital radio, and FM switch-off has been planned for public stations. Private local stations such as Radio Energy and Radio 24 serve the major cities.",
    funFact: "Switzerland is one of the few countries with national radio in four official languages, including Romansh, spoken by less than one percent of the population.",
  },
  CI: {
    intro: "Côte d'Ivoire is a powerhouse of West African music, and its radio stations broadcast coupé-décalé, zouglou and Afropop to listeners far beyond Abidjan.",
    landscape: "Radiodiffusion Télévision Ivoirienne (RTI) runs the public stations Radio Côte d'Ivoire and Fréquence 2. Commercial stations such as Radio Nostalgie and Radio JAM are popular in Abidjan, and community and religious stations operate across the country. Abidjan is a major hub for francophone African music, and coupé-décalé, born in the Ivorian diaspora in Paris in the early 2000s, still dominates dance music shows.",
  },
  CM: {
    intro: "Cameroon's radio broadcasts in French, English and many local languages, reflecting one of Africa's most linguistically diverse countries.",
    landscape: "Cameroon Radio Television (CRTV) is the public broadcaster, with national and provincial stations in both official languages. Private and community stations have multiplied since the airwaves were opened in 2000, especially in Douala and Yaoundé. Cameroonian music genres such as makossa, bikutsi and assiko are radio staples, and Manu Dibango's 'Soul Makossa' remains one of Africa's most famous recordings.",
  },
  CR: {
    intro: "Costa Rica's radio mixes news, football and Latin music, with stations that keep listeners company from San José to the Pacific and Caribbean coasts.",
    landscape: "The public system SINART operates Radio Nacional, while Radio Universidad de Costa Rica is known for classical and cultural programming. Commercial groups run popular stations such as Columbia, Monumental and Radio Reloj, which has been on air for decades with news and time checks. Music programming covers Latin pop, reggaeton, salsa, merengue and the calypso limonense of the Caribbean coast. National football team matches are major radio events.",
  },
  CU: {
    intro: "Cuban radio is state-run and steeped in music, from son and bolero to timba, and carries some of the longest-running programmes in Latin America.",
    landscape: "All stations belong to the Instituto Cubano de Radio y Televisión. Radio Rebelde, founded by Che Guevara in the Sierra Maestra in 1958, broadcasts news and music; Radio Reloj reads news against a ticking clock; Radio Progreso specialises in entertainment and soap operas; and CMBF Radio Musical Nacional plays classical music. Radio Habana Cuba is the international service. Cuban son, danzón, mambo, salsa and nueva trova are the heart of music programming.",
    funFact: "Radio Reloj has broadcast the time every minute, over a ticking clock and Morse code signature, since 1947.",
  },
  CV: {
    intro: "Cape Verde's radio brings the islands' morna, funaná and coladeira to listeners at home and in the large diaspora.",
    landscape: "Rádio de Cabo Verde (RCV) is the public broadcaster, alongside private stations based mainly in Praia and Mindelo. Programming is in Portuguese and Cape Verdean Creole (Kriolu). Morna, the melancholic song style made famous worldwide by Cesária Évora and recognised by UNESCO in 2019, shares airtime with upbeat funaná, coladeira and the kizomba-influenced pop of the islands.",
  },
  CY: {
    intro: "Cyprus has a crowded radio dial in Greek, Turkish and English, from the public broadcaster to dozens of local commercial stations.",
    landscape: "The Cyprus Broadcasting Corporation (CyBC) runs four radio programmes, including services in Greek, English, Turkish and Armenian, and a classical and cultural channel. Many private stations play Greek pop, laïko and international hits. In the north, Bayrak Radio and private Turkish-language stations serve Turkish Cypriot listeners. British Forces Broadcasting Service radio also operates for the bases on the island.",
  },
  CZ: {
    intro: "Czech radio combines a highly regarded public broadcaster with popular commercial stations and a strong tradition of classical and jazz music.",
    landscape: "Český rozhlas (Czech Radio) runs Radiožurnál for news, Dvojka for family entertainment, Vltava for culture and classical music, Radio Wave for young listeners, Jazz, and a network of regional stations. Leading commercial stations include Evropa 2, Frekvence 1, Impuls and Kiss. Classical music by Dvořák, Smetana and Janáček is part of the national identity, and the Prague Spring festival is broadcast every year.",
    funFact: "During the 1968 Soviet-led invasion, Czechoslovak Radio journalists kept broadcasting from improvised locations, and a battle for the radio building in Prague became one of the defining moments of the Prague Spring.",
  },
  DJ: {
    intro: "Djibouti's radio broadcasts in French, Arabic, Somali and Afar from a small but strategically placed country on the Horn of Africa.",
    landscape: "Radiodiffusion Télévision de Djibouti (RTD) is the national broadcaster and the main domestic source of news and music. International broadcasters are widely heard, and the country hosts relay transmitters for foreign services. Music programmes feature Somali and Afar songs, with the oud and Somali pop styles popular in the capital.",
  },
  DK: {
    intro: "Denmark's radio is led by public broadcaster DR, whose channels are among the most listened to in the Nordic region.",
    landscape: "DR runs P1 for news and talk, P2 for classical music and culture, P3 for young listeners, P4 with regional programmes across the country, and P6 Beat and P8 Jazz on digital radio. Commercial competition comes from stations such as Nova, Radio4, Pop FM and regional broadcasters like Radio Viborg. Denmark has a strong songwriting tradition, and DR's annual P3 Guld awards and Roskilde Festival broadcasts are highlights of the music year.",
    funFact: "Denmark's public broadcaster started regular radio transmissions in 1925 and is one of the oldest national broadcasters in Europe.",
  },
  DM: {
    intro: "Dominica, the 'Nature Island' of the Caribbean, has a small radio scene in English and Kwéyòl that keeps islanders connected, especially during hurricane season.",
    landscape: "DBS Radio is the national station, alongside private broadcasters such as Kairi FM and Q95 FM. Programming mixes news, call-in talk, gospel and music, especially bouyon, Dominica's high-energy dance music, and cadence-lypso. Radio played a vital role in communication after Hurricane Maria in 2017.",
  },
  DO: {
    intro: "The Dominican Republic's radio is loud, joyful and full of merengue and bachata, the two styles the island gave to the world.",
    landscape: "Hundreds of FM and AM stations operate across the country, with the largest concentration in Santo Domingo and Santiago. Stations play merengue, bachata, dembow, salsa and Latin pop, and morning talk shows known for lively political debate are some of the most listened-to programmes. Baseball, the national passion, fills the airwaves during the winter league season.",
    funFact: "Bachata, once dismissed as rural 'bitter music' and kept off mainstream radio, became the Dominican Republic's most famous export and was recognised by UNESCO in 2019.",
  },
  DZ: {
    intro: "Algerian radio broadcasts in Arabic, Tamazight and French, and is the home of raï, the music born in the city of Oran.",
    landscape: "The public broadcaster Radio Algérienne runs Chaîne 1 in Arabic, Chaîne 2 in Tamazight, Chaîne 3 in French, the international station Radio Algérie Internationale, the cultural channel Radio Culture, the youth station Jil FM and regional stations in nearly every wilaya. Music programmes feature raï, chaâbi from Algiers, Kabyle song and Andalusian classical music.",
  },
  EC: {
    intro: "Ecuador's radio spans the Pacific coast, the Andes and the Amazon, with stations in Spanish and Kichwa and music from pasillo to reggaeton.",
    landscape: "HCJB, one of the world's first missionary radio stations, began broadcasting from Quito in 1931. Today hundreds of commercial and community stations operate across the country, with major players in Quito and Guayaquil. Public broadcaster Radio Pública de Ecuador carries news and culture. Pasillo, a melancholic national song style, shares airtime with cumbia, salsa and Latin pop, and football coverage is a big draw.",
    funFact: "HCJB, which first broadcast from Quito on Christmas Day 1931, was one of the first radio stations in Ecuador and an early pioneer of international shortwave broadcasting.",
  },
  EE: {
    intro: "Estonia's radio is compact and modern, with public channels in Estonian and Russian and a lively commercial sector.",
    landscape: "Public broadcaster ERR runs Vikerraadio for news and talk, Raadio 2 for alternative music, Klassikaraadio for classical, Raadio 4 in Russian and Raadio Tallinn for news and music. Commercial groups operate popular stations such as Sky Plus and Star FM. Estonia's choral tradition, celebrated at the huge Song Festival in Tallinn, and composers such as Arvo Pärt are regular features on public radio.",
  },
  ER: {
    intro: "Eritrea's radio is state-run and broadcasts in several of the country's languages, including Tigrinya, Arabic and Tigre.",
    landscape: "Dimtsi Hafash (Voice of the Broad Masses), the state broadcaster, began as the clandestine radio of the independence movement and today runs the national radio services. There are no independent broadcasters inside the country, so diaspora-run online stations and international services are also listened to. Music programmes feature Tigrinya pop and traditional krar music.",
  },
  ET: {
    intro: "Ethiopian radio broadcasts in Amharic, Afaan Oromo, Tigrinya, Somali and many other languages, with music that includes the distinctive sound of Ethio-jazz.",
    landscape: "The Ethiopian Broadcasting Corporation (EBC) is the national public broadcaster, joined by regional state broadcasters and a growing number of private FM stations in Addis Ababa, such as Sheger FM and Fana Broadcasting Corporation. Programming mixes news, talk shows, sport and music. Traditional styles built on the pentatonic qenet scales, along with Ethio-jazz, pioneered by Mulatu Astatke, and modern Ethiopian pop are radio staples.",
  },
  FI: {
    intro: "Finnish radio is led by public broadcaster Yle, with channels in Finnish and Swedish and a strong appetite for rock and metal.",
    landscape: "Yle runs Yle Radio Suomi for news, regional programmes and sport, Yle Radio 1 for culture and classical music, the youth station YleX, and Swedish-language channels Yle Vega and Yle X3M. Commercial stations from groups such as Bauer and Sanoma, including Radio Nova and Radio Rock, are popular. Finland has more heavy metal bands per capita than almost anywhere, and metal has a real place on mainstream radio.",
    funFact: "From 1989 to 2019 Yle broadcast Nuntii Latini, a weekly news bulletin in Latin, one of the only regular Latin news programmes in the world.",
  },
  FJ: {
    intro: "Fiji's radio broadcasts in English, iTaukei (Fijian) and Fiji Hindi, reflecting the islands' two largest communities.",
    landscape: "Public broadcaster Fiji Broadcasting Corporation runs stations including Radio Fiji One in iTaukei, Radio Fiji Two in Hindi, and the commercial channels Bula FM, Mirchi FM and 2Day FM. Communications Fiji Limited operates FM96, Navtarang, Viti FM and Legend FM. Music ranges from Fijian vude and sigidrigi to Bollywood, reggae and Pacific pop, and rugby sevens coverage is a national obsession.",
  },
  FM: {
    intro: "In the Federated States of Micronesia, small government and community stations serve islands scattered across a huge stretch of the western Pacific.",
    landscape: "Each of the four states, Yap, Chuuk, Pohnpei and Kosrae, has had its own radio station, broadcasting in English and local languages with news, announcements and island music. Church-run stations also operate. Because the islands are so spread out, radio is a key source of weather warnings and community notices.",
  },
  GA: {
    intro: "Gabon's radio broadcasts in French and local languages, and Africa N°1, once one of the continent's best-known stations, was based in Libreville.",
    landscape: "Radio Gabon, part of the public broadcaster Gabon 1ère, is the national station, joined by private stations in Libreville and Port-Gentil. Africa N°1, launched in 1981, broadcast pan-African news and music across French-speaking Africa for decades. Music programming features Gabonese artists and Congolese and Ivorian sounds.",
  },
  GD: {
    intro: "Grenada, the 'Spice Isle', has a lively radio scene full of soca, calypso, reggae and talk shows on island affairs.",
    landscape: "The Grenada Broadcasting Network (GBN) runs stations such as HOTT FM and Klassic AM, and private stations including WeFM and Real FM add music and talk. Spicemas carnival in August brings the year's biggest soca anthems to the airwaves. Cricket coverage and gospel programming are also popular.",
  },
  GE: {
    intro: "Georgian radio carries news in Georgian and the country's famous polyphonic singing, along with Georgian pop, rock and jazz.",
    landscape: "Georgian Public Broadcaster runs Radio 1 for news and talk and Radio 2 for music and culture. Commercial stations such as Fortuna, Imedi and Radio Tbilisi are popular in the capital. Georgian polyphonic singing, recognised by UNESCO as a Masterpiece of the Oral and Intangible Heritage of Humanity, and the Tbilisi Jazz Festival are highlights of cultural programming.",
    funFact: "A recording of the Georgian folk song 'Chakrulo' was sent into space aboard the Voyager probes in 1977 as part of the Golden Record.",
  },
  GM: {
    intro: "Gambian radio is the country's main source of news and music, broadcasting in English, Mandinka, Wolof, Fula and other languages.",
    landscape: "The Gambia Radio and Television Service (GRTS) is the public broadcaster, joined by private stations such as Paradise FM, West Coast Radio and Capital FM. Community radio serves rural areas along the Gambia River. Music shows feature mbalax, kora music from the griot tradition and modern Gambian Afro-Manding pop.",
  },
  GN: {
    intro: "Guinea's radio broadcasts in French and national languages such as Pular, Malinké and Soussou, with a deep musical heritage of Mande griots.",
    landscape: "Radio Télévision Guinéenne (RTG) is the state broadcaster. Since the airwaves opened in 2006, private stations such as Espace FM and Djoma FM have become major sources of news and debate. Music programmes celebrate Guinean classics like Bembeya Jazz National and the kora and balafon traditions, alongside modern Afropop.",
  },
  GQ: {
    intro: "Equatorial Guinea is the only Spanish-speaking country in mainland Africa, and its radio broadcasts in Spanish, French and local languages such as Fang and Bubi.",
    landscape: "Radio Nacional de Guinea Ecuatorial, with studios in Malabo and Bata, is the state broadcaster. Radio Asonga, a private station, also broadcasts in the country. Music programming includes local styles such as balélé alongside Congolese rumba, Cameroonian makossa and Latin music.",
  },
  GR: {
    intro: "Greek radio ranges from the public broadcaster ERT to hundreds of private stations playing laïko, éntechno and international hits.",
    landscape: "ERT runs national channels including ERA Proto for news and culture, Deftero Programma for Greek music, Trito Programma for classical and jazz, and ERA Sport, plus regional stations across the mainland and islands. Private radio exploded after the late 1980s, and Athens and Thessaloniki have dozens of commercial stations. Greek music, from rebetiko and bouzouki-driven laïko to modern Greek pop, dominates many playlists.",
  },
  GT: {
    intro: "Guatemala's radio broadcasts in Spanish and many Mayan languages, from evangelical stations to marimba music and football commentary.",
    landscape: "Radio TGW is the government station, and commercial networks such as Emisoras Unidas and Radio Sonora are major sources of news and talk. Hundreds of community and religious stations broadcast in K'iche', Q'eqchi', Kaqchikel, Mam and other Mayan languages. The marimba, Guatemala's national instrument, has its own dedicated programmes, alongside cumbia, ranchera and Latin pop.",
  },
  GW: {
    intro: "Guinea-Bissau's radio is the main source of information for most people, broadcasting in Portuguese and Kriol.",
    landscape: "Radiodifusão Nacional is the state broadcaster, and community and private stations play a big role in news and local debate. Gumbe, the country's best-known music style, and the music of bands such as Super Mama Djombo feature on the airwaves. Radio is crucial in rural areas and the Bijagós islands.",
  },
  GY: {
    intro: "Guyana is the only English-speaking country in South America, and its radio reflects Caribbean, Indian and African heritage.",
    landscape: "The National Communications Network (NCN) runs Voice of Guyana and Hot FM, while a growing number of private stations add music and talk. Programming mixes soca, chutney, reggae, Bollywood and gospel, mirroring the country's Indo-Guyanese and Afro-Guyanese communities. Cricket commentary is followed closely.",
  },
  HN: {
    intro: "Honduras' radio carries news, football and music in Spanish, with community stations broadcasting in Garífuna and Indigenous languages.",
    landscape: "HRN, founded in 1933, is one of the country's oldest and most influential stations, and Radio América is another big name in news and sport. Community stations serve the Caribbean coast and rural areas, including Garífuna-language stations. Music programming covers punta, banda, cumbia, reggaeton and Latin pop, and national football team matches attract large audiences.",
  },
  HR: {
    intro: "Croatian radio ranges from public broadcaster HRT to commercial stations playing pop, rock and the Dalmatian vocal harmonies known as klapa.",
    landscape: "HRT's Hrvatski radio runs HR1 for news and talk, HR2 for music and entertainment, HR3 for culture and classical, and regional stations in cities such as Split, Rijeka and Osijek. Commercial networks such as Otvoreni Radio and Narodni Radio, which plays only Croatian music, are popular. Klapa singing from the Dalmatian coast, recognised by UNESCO, has a loyal audience.",
  },
  HT: {
    intro: "In Haiti, radio is the most important medium, broadcasting in Haitian Creole and French to listeners who rely on it for news, music and community announcements.",
    landscape: "Port-au-Prince alone has dozens of FM stations, including long-established names such as Radio Kiskeya, Radio Métropole and Radio Caraïbes, and the state broadcaster Radio Télévision Nationale d'Haïti. Talk shows are lively and influential. Kompa, Haiti's signature dance music, rara and racine (roots) music fill the airwaves. After the 2010 earthquake, radio stations were vital for locating people and sharing emergency information.",
    funFact: "Radio Haïti-Inter, led by journalist Jean Dominique, was among the first stations to broadcast news in Haitian Creole, helping make Creole the language of Haitian radio.",
  },
  HU: {
    intro: "Hungarian radio combines the public MTVA channels with commercial stations, and has a long tradition of classical music and literary programmes.",
    landscape: "Public broadcaster Magyar Rádió runs Kossuth Rádió for news, Petőfi Rádió for pop, Bartók Rádió for classical music, Dankó Rádió for folk music and operetta, and services for national minorities. Commercial stations such as Retro Rádió and Rádió 1 are among the most popular. Hungary's musical heritage, from Liszt and Bartók to the folk revival of the táncház movement, has a strong presence on public radio.",
  },
  IE: {
    intro: "Ireland has a famously talkative radio culture, from RTÉ's national channels to dozens of local stations and Irish-language radio.",
    landscape: "Public broadcaster RTÉ runs RTÉ Radio 1 for news and talk, 2FM for pop, Lyric FM for classical, and RTÉ Raidió na Gaeltachta in Irish. National commercial stations Today FM and Newstalk compete with more than 30 local and regional stations, which are among the most listened to in their areas. Traditional Irish music, GAA sports commentary and phone-in shows are pillars of Irish radio.",
    funFact: "Ireland has among the highest radio listening rates in Europe: around four in five adults tune in on a typical day.",
  },
  IL: {
    intro: "Israeli radio broadcasts in Hebrew, Arabic, Russian, English and more, with an influential mix of public, army and regional stations.",
    landscape: "The public broadcaster Kan runs channels such as Kan Bet for news, Kan Gimel for Israeli music, Kan 88 for alternative music, and Kan Reka for immigrants in many languages. Galei Tzahal, the army radio station, and its music channel Galgalatz have been among the most popular stations in the country. Regional commercial stations such as Radio Tel Aviv also have large audiences. Israeli pop, Mizrahi music and rock dominate playlists.",
  },
  IQ: {
    intro: "Iraqi radio broadcasts in Arabic, Kurdish, Turkmen and Syriac, with stations that reflect the country's many communities.",
    landscape: "The Iraqi Media Network runs the public Radio Iraq, and after 2003 many private stations opened, including Radio Sawa and Radio Dijla. In the Kurdistan Region, stations broadcast in Sorani and Badini Kurdish. The Iraqi maqam, a classical vocal tradition recognised by UNESCO, along with Iraqi pop and khaleeji music, features strongly on the airwaves.",
  },
  IR: {
    intro: "Iranian radio is run by the state broadcaster IRIB, with national, provincial and international channels in Persian and many other languages.",
    landscape: "IRIB operates national channels such as Radio Iran, Radio Payam (traffic and music), Radio Javan for young listeners, Radio Farhang for culture and Radio Quran, plus provincial stations broadcasting in Azerbaijani, Kurdish, Arabic, Baluchi and other languages. Persian classical music, based on the radif repertoire, has a long tradition on Iranian radio. Many Iranians also listen to diaspora-run stations broadcasting from abroad.",
  },
  IS: {
    intro: "Iceland's radio is small but influential, with public broadcaster RÚV and a lively music scene that punches far above its size.",
    landscape: "RÚV runs Rás 1 for news, culture and classical music and Rás 2 for pop, rock and current affairs. Commercial stations such as Bylgjan and FM957 are popular. Iceland's music, from Björk and Sigur Rós to Of Monsters and Men, has given it a global reputation, and the Iceland Airwaves festival is a broadcasting highlight. Weather and maritime forecasts remain essential in an island nation.",
  },
  JM: {
    intro: "Jamaica gave the world reggae, ska, rocksteady and dancehall, and its radio stations are where many of those sounds first broke.",
    landscape: "Leading stations include RJR 94 FM, Irie FM, the first all-reggae station, Zip FM, Fame FM and Hitz 92. Talk radio is a central part of public debate, and sound-system culture and radio DJs have shaped Jamaican music for decades. Programming mixes roots reggae, dancehall, gospel and R&B, and cricket and athletics coverage is followed closely.",
    funFact: "Irie FM, launched in the early 1990s, is widely described as the world's first radio station to play reggae around the clock.",
  },
  JO: {
    intro: "Jordan's radio mixes news and talk in Arabic with Arabic pop, Bedouin music and English-language stations for Amman's young and international audience.",
    landscape: "Radio Jordan, run by the Jordan Radio and Television Corporation, is the public broadcaster with Arabic, English and French services. Since commercial radio was allowed in 2003, stations such as Rotana Jordan, Mazaj FM, Play 99.6 and Beat FM have become popular, and community stations like Radio Al Balad cover local affairs. Music programming spans Levantine pop, khaleeji and Western hits.",
  },
  KG: {
    intro: "Kyrgyz radio broadcasts in Kyrgyz and Russian, with music from the komuz and epic Manas recitations to modern Kyrgyz pop.",
    landscape: "The public broadcaster KTRK runs Kyrgyz Radio (Birinchi Radio) and other channels. Commercial FM stations in Bishkek play Kyrgyz, Russian and international pop. The Epic of Manas, one of the longest epic poems in the world and recognised by UNESCO, is still performed by manaschi storytellers and sometimes broadcast.",
  },
  KH: {
    intro: "Cambodian radio is a central part of daily life, broadcasting news, talk, Khmer pop and classic songs from the golden age of the 1960s.",
    landscape: "National Radio of Cambodia (Radio National Kampuchea) is the state broadcaster, alongside many private FM stations in Phnom Penh, Siem Reap and Battambang. Programming mixes call-in shows, Khmer pop, karaoke-style songs and classics by singers such as Sinn Sisamouth and Ros Serey Sothea, whose 1960s and 1970s recordings remain beloved. Several independent news stations have been closed in recent years.",
  },
  KI: {
    intro: "Kiribati's radio links atolls spread across more than three million square kilometres of the central Pacific.",
    landscape: "Radio Kiribati, run by the Broadcasting and Publications Authority, broadcasts in I-Kiribati (Gilbertese) and English, carrying news, government announcements, church programmes and local music. For many outer islands, radio is the main source of information, including weather warnings and shipping notices.",
    funFact: "Kiribati spans all four hemispheres and was the first country to enter each new day, so its radio is among the first in the world to welcome the new year.",
  },
  KM: {
    intro: "The Comoros' radio broadcasts in Comorian (Shikomori), French and Arabic across its three islands in the Indian Ocean.",
    landscape: "Radio Comores, part of the public broadcaster ORTC, is the national station, and private and community stations operate on Grande Comore (Ngazidja), Anjouan and Mohéli. Music programmes feature twarab, the Comorian version of the Swahili taarab tradition, and modern Comorian pop.",
  },
  KN: {
    intro: "St Kitts and Nevis has a small, lively radio scene that celebrates soca, calypso, reggae and the twin-island federation's own carnival culture.",
    landscape: "ZIZ Radio is the national public broadcaster, and private stations such as WINN FM and SugarCity FM add music and talk. Sugar Mas carnival, held over Christmas and New Year, fills the airwaves with new soca releases and live coverage. Radio is also a key source of local news and hurricane updates.",
  },
  KP: {
    intro: "North Korea's radio is entirely state-controlled, and domestic radios are typically fixed to official stations.",
    landscape: "Korean Central Broadcasting Station is the main domestic network, and Voice of Korea is the international shortwave service, broadcasting in several languages. Programming consists of news, political content and patriotic music by state ensembles. Foreign broadcasts aimed at North Korea are restricted, which makes the country one of the most closed radio environments in the world.",
  },
  KW: {
    intro: "Kuwaiti radio broadcasts in Arabic and English, mixing news, Quran recitation and khaleeji music with modern Arabic pop.",
    landscape: "Radio Kuwait, run by the Ministry of Information, operates channels for general programming, Quran, music and an English-language service. Private stations such as Marina FM are popular, especially with younger listeners. Kuwait has a respected tradition of Gulf music, including sawt, and its musicians have shaped khaleeji music across the region.",
  },
  KZ: {
    intro: "Kazakhstan's radio broadcasts in Kazakh and Russian across the world's largest landlocked country, mixing pop, dombra music and news.",
    landscape: "The public broadcaster Qazaq Radiosy runs national channels, and the media group Khabar operates radio stations as well. Commercial FM networks such as Europa Plus Kazakhstan, Russkoe Radio Asia and Hit FM play Kazakh, Russian and international hits. Traditional music played on the two-stringed dombra and the vibrant Q-pop scene, with groups such as Ninety One, feature on many stations.",
  },
  LA: {
    intro: "Lao radio broadcasts in Lao and minority languages, mixing state news with mor lam, the sung poetry accompanied by the khaen mouth organ.",
    landscape: "Lao National Radio is the state broadcaster, with national and provincial stations and foreign-language services. Commercial and provincial FM stations in Vientiane and Luang Prabang play Lao and Thai pop. Mor lam and the khaen, recognised by UNESCO, are central to Lao musical identity, and many listeners near the Mekong also tune in to Thai stations.",
  },
  LB: {
    intro: "Lebanon has one of the most diverse and outspoken radio scenes in the Arab world, broadcasting in Arabic, French, English and Armenian.",
    landscape: "Radio Liban is the state broadcaster, but most listening goes to private stations. Many are linked to political or religious groups, such as Voice of Lebanon and Radio Nour, while music stations including Mix FM, NRJ Lebanon and Radio One play international hits. Lebanon is a capital of Arabic music, home to Fairuz, the Rahbani brothers and countless modern stars, and Fairuz's morning songs are a radio ritual across the Levant.",
    funFact: "In Lebanon and much of the Arab world, the day traditionally starts with Fairuz: many stations play her songs every morning.",
  },
  LC: {
    intro: "St Lucia's radio mixes English and Kwéyòl programming with soca, dennery segment, reggae and gospel.",
    landscape: "Radio St Lucia (RSL) is the national station, alongside private broadcasters such as Hot FM and Radio 100 Helen FM. Kwéyòl programmes are important for preserving the island's French-based Creole. Dennery segment, St Lucia's own fast soca style, and Carnival in July dominate music programming in summer.",
  },
  LI: {
    intro: "Liechtenstein, one of the smallest countries in Europe, has a tiny radio scene in German and shares much of its listening with Switzerland and Austria.",
    landscape: "Radio Liechtenstein was the country's main domestic station for decades, broadcasting news, local information and music from Vaduz, until voters decided in a 2023 referendum to end its public funding. Listeners in Liechtenstein also tune in to Swiss and Austrian stations, whose signals cover the Rhine valley.",
  },
  LK: {
    intro: "Sri Lanka has the oldest radio station in Asia and a busy dial in Sinhala, Tamil and English.",
    landscape: "The Sri Lanka Broadcasting Corporation (SLBC), which began as Colombo Radio in 1925, is the state broadcaster. Private networks such as Hiru FM, Sirasa FM, Shaa FM and Yes FM are among the most popular stations. Programming mixes Sinhala and Tamil pop, baila, film music and cricket commentary, which can bring the country to a standstill during big matches.",
    funFact: "Radio Ceylon, the forerunner of the SLBC, was the most listened-to station in South Asia in the 1950s and 1960s and helped make Hindi film songs popular across the region.",
  },
  LR: {
    intro: "Liberian radio broadcasts in English and Liberian English, with community stations playing a vital role across the country.",
    landscape: "The Liberia Broadcasting System (LBS) runs the national radio, ELBC. Private stations such as Truth FM, Radio Veritas (Catholic) and Sky FM are important for news and talk, and dozens of community radio stations serve the counties. Radio was a key tool for public health information during the 2014 Ebola epidemic. Music programming features hipco, Liberia's own hip-hop, and other West African sounds.",
  },
  LS: {
    intro: "Lesotho's radio broadcasts in Sesotho and English to listeners spread across a mountain kingdom completely surrounded by South Africa.",
    landscape: "Radio Lesotho is the national broadcaster, joined by private and church stations such as Harvest FM, MoAfrika FM and People's Choice FM. Talk shows are influential in political life. Famo music, played on the accordion and sung in Sesotho, is the signature sound of the country, alongside South African house and gospel.",
  },
  LT: {
    intro: "Lithuanian radio combines the public broadcaster LRT with commercial hit stations and a rich tradition of choral and folk music.",
    landscape: "LRT runs LRT Radijas for news and talk, LRT Klasika for classical music and culture, and LRT Opus for alternative and new music. Commercial stations such as M-1, Lietus, Power Hit Radio and Radiocentras are among the most popular. Sutartinės, Lithuanian polyphonic songs recognised by UNESCO, and the national Song Festival feature in cultural programmes.",
    funFact: "On 13 January 1991, Soviet troops stormed the TV tower in Vilnius, but a small studio in Kaunas kept broadcasting appeals to the world in several languages.",
  },
  LU: {
    intro: "Luxembourg is a small country with a giant radio legacy: it was home to Radio Luxembourg and is still the headquarters of the RTL group.",
    landscape: "RTL Radio Lëtzebuerg is the most listened-to station, broadcasting mainly in Luxembourgish, and radio 100,7 is the public service station focused on culture and news. Other stations such as Eldoradio and L'Essentiel Radio serve younger and French-speaking listeners. Many residents also listen to French, German and Belgian stations in a country where three or more languages are used every day.",
    funFact: "Radio Luxembourg's English service, 208, was the station millions of British and Irish teenagers listened to under the covers in the 1950s and 1960s, long before the BBC played much pop music.",
  },
  LV: {
    intro: "Latvian radio broadcasts in Latvian and Russian, mixing the public Latvijas Radio channels with commercial pop stations.",
    landscape: "Latvijas Radio runs LR1 for news and talk, LR2 for Latvian pop music, LR3 Klasika for classical music, LR4 in Russian, and the youth-oriented Pieci. Commercial stations such as Radio SWH and European Hit Radio are popular. The Latvian Song and Dance Festival, with tens of thousands of singers, is one of the great events of Latvian broadcasting.",
  },
  LY: {
    intro: "Libyan radio broadcasts in Arabic and Tamazight, with a mix of state and private stations that multiplied after 2011.",
    landscape: "Before 2011, radio was dominated by state broadcasting. Since then many private and local stations have opened, especially in Tripoli, Benghazi and Misrata, though the media landscape has been shaped by the country's political divisions. Music programming includes Libyan malouf, Andalusian-rooted traditional music, and Arab pop.",
  },
  MA: {
    intro: "Moroccan radio broadcasts in Arabic, Darija, Amazigh and French, with a lively private sector that opened up in the 2000s.",
    landscape: "The public broadcaster SNRT runs Radio Nationale, the Amazigh channel, Chaîne Inter and regional stations, while Médi 1, based in Tangier, is known for news across the Maghreb. Since private licences were issued in 2006, stations such as Hit Radio, Medina FM, Radio Mars (sport), Chada FM and MFM have attracted large audiences. Music shows mix chaabi, gnawa, raï, Amazigh music and Moroccan pop.",
  },
  MC: {
    intro: "Monaco's radio has a long history of reaching far beyond the principality's tiny borders.",
    landscape: "Radio Monaco broadcasts music and local news in French and Italian, and Riviera Radio broadcasts in English for the many English speakers on the Côte d'Azur. Monaco also hosts transmitters for international broadcasters, including Trans World Radio, which has used Monaco for religious broadcasting since the 1950s. The Monaco Grand Prix is the biggest broadcasting event of the year.",
    funFact: "Radio Monte Carlo, founded in Monaco in 1943, grew into a network with French-, Italian- and Arabic-language stations heard across Europe and the Middle East.",
  },
  MD: {
    intro: "Moldovan radio broadcasts in Romanian and Russian, mixing the public broadcaster with commercial pop stations from Chișinău.",
    landscape: "Radio Moldova, part of public broadcaster Teleradio-Moldova, runs news, culture and music channels. Commercial stations play Romanian, Russian and international pop, and many listeners also tune in to stations from neighbouring Romania. Moldovan folk music, with its pan flute, cimbalom and violin traditions, has a strong place on cultural programmes, and Moldova's pop scene became famous through the 2004 hit 'Dragostea din tei'.",
  },
  ME: {
    intro: "Montenegro's radio broadcasts in Montenegrin and Serbian, with public and private stations serving a small, mountainous Adriatic country.",
    landscape: "Radio Crne Gore, part of the public broadcaster RTCG, runs national news and music programmes and Radio 98 for younger listeners. Private stations in Podgorica and along the coast play pop, rock and turbo-folk from across the former Yugoslavia. Summer brings tourist-focused programming along the Budva Riviera.",
  },
  MG: {
    intro: "In Madagascar, radio is the most important source of news and entertainment, broadcasting in Malagasy and French across the world's fourth-largest island.",
    landscape: "Radio Nasionaly Malagasy (RNM) is the public broadcaster. Hundreds of private, religious and local stations operate across the island, many of them linked to politicians or churches. Music programmes feature salegy, the fast dance music of the north, tsapiky from the south-west and the valiha, a tube zither seen as the national instrument.",
  },
  MH: {
    intro: "In the Marshall Islands, radio is a lifeline for communities living on low-lying coral atolls across the central Pacific.",
    landscape: "The government station V7AB broadcasts from Majuro in Marshallese and English, carrying news, announcements, church programmes and island music. A Christian station also broadcasts from the capital. Weather and sea-level warnings make radio essential for outer atolls.",
  },
  MK: {
    intro: "North Macedonia's radio broadcasts in Macedonian, Albanian and other minority languages, reflecting the country's diverse communities.",
    landscape: "Macedonian Radio, part of public broadcaster MRT, runs Radio Skopje for news and talk, Radio 2 for music, Radio 3 for culture and channels in Albanian, Turkish, Romani and other languages. Commercial stations such as Antenna 5 and Kanal 77 are popular. Traditional Macedonian music, known for complex rhythms in 7/8 and 9/8, and the brass bands of the south-east appear on cultural programmes.",
  },
  ML: {
    intro: "Mali's radio broadcasts in French, Bambara and other national languages, and carries one of Africa's richest musical traditions.",
    landscape: "Office de Radiodiffusion Télévision du Mali (ORTM) is the state broadcaster. Since the early 1990s, hundreds of private and community stations have opened, and in rural areas radio is often the only source of news. Malian music, from the kora and griot songs to the desert blues of Ali Farka Touré and Tinariwen and the voices of Oumou Sangaré and Salif Keita, gives Malian radio a sound of its own.",
  },
  MM: {
    intro: "Myanmar's radio broadcasts in Burmese and ethnic minority languages, with state and private FM stations alongside international services.",
    landscape: "Myanma Radio is the state broadcaster, and private FM stations such as Mandalay FM, Cherry FM and Shwe FM opened in the 2000s and 2010s. International services from the BBC, VOA, RFA and DVB have long had large audiences. Since the 2021 coup, independent media have faced severe restrictions, and many listeners rely on broadcasts from outside the country. Burmese pop and traditional saing waing ensemble music are both heard on the airwaves.",
  },
  MN: {
    intro: "Mongolian radio is an essential companion for herders across the steppe, broadcasting in Mongolian with music from throat singing to Mongolian rock.",
    landscape: "Mongolian National Broadcaster runs the national radio, which has been broadcasting since 1934 and reaches remote areas on long and medium wave. Ulaanbaatar has many commercial FM stations playing Mongolian pop, hip-hop and rock. Khöömii throat singing and the horse-head fiddle (morin khuur), both recognised by UNESCO, are a proud part of Mongolian musical heritage.",
  },
  MR: {
    intro: "Mauritanian radio broadcasts in Arabic (Hassaniya), French, Pulaar, Soninke and Wolof across a largely desert country.",
    landscape: "Radio Mauritanie is the state broadcaster, with national and regional stations. Private radio was allowed from 2011, and several commercial stations now operate in Nouakchott. Moorish music, played on the tidinit lute and the ardin harp, and the songs of griot families such as that of Dimi Mint Abba are central to Mauritanian musical heritage.",
  },
  MT: {
    intro: "Malta's radio broadcasts in Maltese and English, with a crowded dial for such a small island nation.",
    landscape: "Public Broadcasting Services runs Radju Malta, Magic Malta and Radju Parlament. Private stations, including several owned by political parties and the Church, such as One Radio, NET FM and RTK, are a distinctive feature of Maltese radio. Bay Radio and Vibe FM play hits for younger listeners. Għana, Malta's folk singing tradition, and the festa band marches are part of local cultural programming.",
  },
  MU: {
    intro: "Mauritian radio broadcasts in Kreol, French, English, Hindi, Bhojpuri and other languages, reflecting the island's multicultural population.",
    landscape: "The Mauritius Broadcasting Corporation (MBC) runs several radio channels, including services for Indian and Chinese communities. Private stations such as Radio Plus, Radio One and Top FM, launched after liberalisation in 2002, are very popular. Sega, the island's signature music, recognised by UNESCO, shares airtime with seggae, Bollywood songs and international pop.",
  },
  MV: {
    intro: "Maldivian radio broadcasts in Dhivehi to communities spread across more than a thousand coral islands in the Indian Ocean.",
    landscape: "Public Service Media runs the national radio, Dhivehi Raajjeyge Adu, which has been on air since the 1960s. Private stations operate in Malé and serve island communities and resort workers. Music programmes feature boduberu, the traditional drumming and chanting, and Dhivehi pop influenced by Bollywood and South Asian music.",
  },
  MW: {
    intro: "Malawi's radio broadcasts in Chichewa, English, Tumbuka and other languages, and is the main source of news across the country.",
    landscape: "The Malawi Broadcasting Corporation (MBC) runs Radio 1 and Radio 2. Since the 1990s, private and community stations such as Zodiak Broadcasting Station, Capital FM and Radio Maria Malawi have become very popular. Music programmes feature Malawian artists alongside Afro-pop, reggae and a great deal of gospel.",
  },
  MY: {
    intro: "Malaysian radio broadcasts in Malay, English, Chinese and Tamil, with some of Southeast Asia's most popular commercial networks.",
    landscape: "Public broadcaster RTM runs national stations including Radio Klasik, TraXX FM, Ai FM in Chinese and Minnal FM in Tamil, plus state stations. Commercial groups Astro Radio (with ERA, Hitz, Sinar, MY and Raaga) and Media Prima's Hot FM and Fly FM attract huge audiences. Programming mixes Malay pop, dangdut, Chinese and Tamil music and international hits, and Ramadan and Hari Raya bring special programming each year.",
  },
  MZ: {
    intro: "Mozambican radio broadcasts in Portuguese and many local languages, with music from marrabenta to pandza.",
    landscape: "Rádio Moçambique is the public broadcaster, with national channels, provincial stations and programmes in about 20 Mozambican languages. Community radio is widespread in rural areas, and private stations serve Maputo and other cities. Marrabenta, the urban dance music born in Maputo, and the Timbila orchestras of the Chopi people, recognised by UNESCO, are proud parts of Mozambican music.",
  },
  NA: {
    intro: "Namibian radio broadcasts in English, Afrikaans, Oshiwambo, Otjiherero, German and other languages to a vast but sparsely populated country.",
    landscape: "The Namibian Broadcasting Corporation (NBC) runs a national English service and language services in Oshiwambo, Otjiherero, Afrikaans, German and other languages. Private stations such as Fresh FM, Energy 100, Radiowave and the German-language Hitradio Namibia are popular in Windhoek. Kwaito, Namibian house and gospel are radio staples.",
  },
  NE: {
    intro: "In Niger, radio is the main source of information, broadcasting in French, Hausa, Zarma and other national languages.",
    landscape: "Office de Radiodiffusion Télévision du Niger (ORTN) runs the national Voix du Sahel. Private stations such as Radio Anfani and Radio Saraounia, and hundreds of community stations in rural areas, carry news, debate and programmes on farming and health. The guitar music of the Tuareg, played by artists such as Bombino, has brought Niger's sound to the world.",
  },
  NI: {
    intro: "Nicaraguan radio broadcasts in Spanish and, on the Caribbean coast, in Miskito and English Creole.",
    landscape: "Radio Nicaragua is the state broadcaster, and stations such as Radio Ya and Radio Corporación have long histories in news. In recent years several independent stations have been closed, and some journalists now broadcast from exile online. Music programming features Latin pop, cumbia, palo de mayo from the Caribbean coast and the marimba-based music of the Pacific region.",
  },
  NP: {
    intro: "Nepal has one of South Asia's most vibrant community radio movements, with hundreds of stations broadcasting in Nepali and dozens of local languages.",
    landscape: "Radio Nepal is the state broadcaster, on air since 1951. Radio Sagarmatha, founded in 1997, was South Asia's first independent community radio station, and today hundreds of FM stations serve towns and valleys across the country. Programming mixes news, Nepali folk songs (lok geet), modern Nepali pop and talk, and radio was crucial for information after the 2015 earthquake.",
    funFact: "Radio Sagarmatha in Kathmandu, launched in 1997, was the first independent community radio station in South Asia.",
  },
  NR: {
    intro: "Nauru, one of the world's smallest countries, has a single main radio station serving its population of about 12,000.",
    landscape: "Radio Nauru, run by the government's media bureau, broadcasts news, announcements and music in Nauruan and English. Relays of international broadcasters such as the ABC and BBC are also available. Music programming features Pacific island pop and reggae.",
  },
  NZ: {
    intro: "New Zealand's radio combines a respected public broadcaster with big commercial networks and a strong network of te reo Māori stations.",
    landscape: "RNZ (Radio New Zealand) runs RNZ National for news and talk, RNZ Concert for classical music and RNZ Pacific for the Pacific region. Commercial groups NZME (Newstalk ZB, ZM, The Hits) and MediaWorks (The Edge, The Rock, More FM) dominate commercial listening. More than 20 iwi (tribal) stations broadcast in te reo Māori. A voluntary New Zealand Music Code encourages commercial stations to play local artists, and student radio stations have long championed new Kiwi bands.",
  },
  OM: {
    intro: "Omani radio broadcasts in Arabic and English, mixing news, Quran recitation and the country's distinctive traditional music.",
    landscape: "Oman Radio, run by the Ministry of Information, operates general Arabic programmes, an English service, Quran radio and youth channels. Private stations such as Hala FM, Hi FM and Merge 104.8 have been popular since private radio was allowed in the late 2000s. Traditional Omani music, shaped by Arabian, East African and Indian influences, is celebrated on cultural programmes.",
  },
  PA: {
    intro: "Panamanian radio mixes news, sports and Latin music, from salsa and típico to reggae en español, the forerunner of reggaeton.",
    landscape: "Radio Nacional de Panamá is the public broadcaster, and commercial groups run dozens of stations in Panama City and the provinces, such as KW Continente and Radio Panamá. Música típica, played on the accordion, is beloved in the countryside. Panamanian artists like El General helped create reggae en español in the 1980s and 1990s, which grew into modern reggaeton.",
    funFact: "Many music historians trace reggaeton's roots to Panama, where artists in the 1980s began singing Spanish lyrics over Jamaican dancehall rhythms.",
  },
  PE: {
    intro: "Peruvian radio ranges from Lima's big news networks to Quechua and Aymara stations in the Andes, with music from cumbia to huayno.",
    landscape: "RPP (Radio Programas del Perú) is the country's leading news station, and Radio Nacional del Perú is the state broadcaster. Commercial networks such as Radio Moda, La Karibeña, Onda Cero and Radio Oxígeno play cumbia, reggaeton, salsa and rock. Huayno, Andean music sung in Quechua and Spanish, and Afro-Peruvian music from the coast have dedicated stations and programmes.",
  },
  PG: {
    intro: "Papua New Guinea is one of the most linguistically diverse countries on Earth, and its radio broadcasts in Tok Pisin, English, Hiri Motu and local languages.",
    landscape: "The National Broadcasting Corporation (NBC) runs a national service and provincial stations across the country. Commercial stations such as FM100 and Yumi FM are popular in towns. For remote highland and island communities, radio is often the main source of news. PNG music programmes feature stringband music, Pacific reggae and local pop.",
  },
  PK: {
    intro: "Pakistani radio broadcasts in Urdu, English and regional languages such as Punjabi, Sindhi, Pashto and Balochi, with music from qawwali to Pakistani pop.",
    landscape: "Radio Pakistan, run by the Pakistan Broadcasting Corporation, operates national, regional and FM channels and an external service. Private FM radio grew rapidly from the early 2000s, with stations such as FM 100, City FM89 and Mast FM 103 popular in big cities. Qawwali, made famous worldwide by Nusrat Fateh Ali Khan, ghazals, Sufi music and Coke Studio hits are radio favourites, and cricket commentary draws huge audiences.",
    funFact: "On the night of 14 August 1947, Radio Pakistan announced the country's independence in Urdu and English from Lahore, Peshawar and Dhaka.",
  },
  PW: {
    intro: "Palau's radio serves a small Pacific island nation with programmes in Palauan and English.",
    landscape: "A handful of stations, including Eco Paradise FM and a religious station, broadcast news, community announcements and music. Programming mixes Palauan and Pacific pop, reggae and American hits. Radio is a key source of typhoon warnings and local news.",
  },
  PY: {
    intro: "Paraguay is one of the few countries where an Indigenous language, Guaraní, is spoken by most people, and its radio broadcasts in both Guaraní and Spanish.",
    landscape: "Radio Nacional del Paraguay is the public broadcaster. Commercial stations such as Radio Ñandutí, Radio Cardinal and Radio 1000 are leading sources of news and talk. Community radio is important in rural areas. Paraguayan polka, guarania and the sound of the Paraguayan harp are central to musical identity, alongside cumbia and Latin pop.",
  },
  QA: {
    intro: "Qatari radio broadcasts in Arabic, English and South Asian languages for a population made up largely of expatriate workers.",
    landscape: "Qatar Radio, run by Qatar Media Corporation, broadcasts Arabic programmes, Quran radio and an English-language service. Commercial stations such as QF Radio and Radio Olive, which serves Indian listeners in Malayalam and Hindi, add music and talk. Khaleeji music, Arabic pop and Bollywood songs all have big audiences, and Qatar's hosting of the 2022 FIFA World Cup made football programming more prominent than ever.",
  },
  RO: {
    intro: "Romanian radio combines a strong public broadcaster with commercial hit networks and a lively appetite for manele and Romanian pop.",
    landscape: "Radio România, the public broadcaster, runs Radio România Actualități for news, Radio România Cultural, Radio România Muzical for classical music, Antena Satelor for rural listeners, regional stations and Radio Romania International. Kiss FM, Europa FM, Radio ZU and Magic FM are among the most listened-to commercial stations. Romanian folk music, the lăutari tradition and manele have dedicated audiences, while Romanian dance pop has produced international hits.",
  },
  RS: {
    intro: "Serbian radio ranges from public broadcaster RTS to commercial stations playing pop, rock and turbo-folk, the high-energy pop folk that dominates much of the Balkans.",
    landscape: "Radio Beograd, part of RTS, runs Radio Beograd 1 for news and talk, Radio Beograd 2 and 3 for culture and classical music, and the pop-focused Beograd 202. Commercial stations such as TDI Radio, Radio S and Play Radio are popular. Belgrade's B92 radio, which began in 1989, became a symbol of independent journalism in the 1990s. Brass band music from the Guča trumpet festival and Serbian folk also feature on the airwaves.",
  },
  RW: {
    intro: "Rwandan radio broadcasts in Kinyarwanda, English, French and Swahili, and today plays a central role in news, education and reconciliation.",
    landscape: "Radio Rwanda, part of the Rwanda Broadcasting Agency, is the national public broadcaster. Since the media sector opened in the 2000s, private stations such as Radio 10, KISS FM, Royal FM and Isango Star have grown popular. Radio has a painful history in Rwanda, where hate broadcasts fuelled the 1994 genocide, and programmes promoting reconciliation, such as the long-running radio drama Musekeweya, have been an important part of rebuilding.",
  },
  SB: {
    intro: "In the Solomon Islands, radio links communities scattered across hundreds of islands, broadcasting in Solomon Islands Pijin and English.",
    landscape: "The Solomon Islands Broadcasting Corporation (SIBC), on air from Honiara, is the national broadcaster and the main source of news, announcements and emergency information. Private FM stations such as PAOA FM and Gold Ridge FM serve the capital. Music programmes feature island reggae, Pacific pop and traditional panpipe music from Malaita.",
  },
  SC: {
    intro: "Seychelles' radio broadcasts in Seychellois Creole, English and French to an archipelago of 115 islands in the Indian Ocean.",
    landscape: "The Seychelles Broadcasting Corporation (SBC) runs the national radio channels, and private stations such as Pure FM and Paradise FM serve younger listeners. Music programming features moutya and sega, the islands' traditional styles, alongside Creole pop, zouk and reggae.",
  },
  SD: {
    intro: "Sudanese radio broadcasts mainly in Arabic, with a musical heritage that has influenced much of the Horn of Africa and the Sahel.",
    landscape: "Omdurman Radio, the national broadcaster, has been on air since 1940. Private FM stations opened in Khartoum in the 2000s, but the war that began in April 2023 has disrupted broadcasting severely, and many Sudanese now rely on online and international stations. Sudanese music, with its pentatonic melodies and the haqiba and modern song traditions of artists such as Mohammed Wardi, is loved far beyond the country's borders.",
  },
  SG: {
    intro: "Singapore's radio broadcasts in English, Mandarin, Malay and Tamil, with a compact but highly professional set of stations.",
    landscape: "Mediacorp runs most stations, including CNA938 for news, Class 95 and 987 for English-language hits, YES 933 and Capital 958 in Mandarin, Warna 942 in Malay and Oli 968 in Tamil, plus Symphony 924 for classical music. Stations such as Kiss92 and ONE FM 91.3 from rival operator SPH Radio are also popular. Programming reflects Singapore's multicultural identity, and festive seasons such as Chinese New Year, Hari Raya and Deepavali bring special music.",
  },
  SI: {
    intro: "Slovenian radio combines the public broadcaster RTV Slovenija with local commercial stations and a fondness for polka-style folk music.",
    landscape: "Radio Slovenija runs Prvi program for news and talk, Val 202 for pop and sport, Ars for culture and classical music, regional stations in Maribor and Koper and stations for the Italian and Hungarian minorities. Commercial networks such as Radio 1 and Radio Center are popular. Slovenian 'narodno-zabavna' music, made famous by the Avsenik brothers' Oberkrainer sound, has a large following.",
  },
  SK: {
    intro: "Slovak radio combines the public broadcaster's national channels with popular commercial stations playing Slovak and international hits.",
    landscape: "The public broadcaster (now STVR) runs Rádio Slovensko for news and talk, Rádio Regina for regional programmes, Rádio Devín for culture and classical music, the youth station Rádio FM and minority-language programmes including Hungarian. Commercial stations such as Rádio Expres, Fun rádio and Rádio Europa 2 are among the most listened to. Slovak folk music, including the fujara shepherd's flute recognised by UNESCO, appears on cultural programmes.",
  },
  SL: {
    intro: "In Sierra Leone, radio is the main source of news and entertainment, broadcasting in English and Krio, the country's lingua franca.",
    landscape: "The Sierra Leone Broadcasting Corporation (SLBC) is the public broadcaster. Private and community stations such as Radio Democracy, Capital Radio and dozens of district stations carry news, call-in programmes and music. Radio was critical during the 2014 to 2016 Ebola epidemic, when schools were closed and lessons were broadcast on air. Music shows feature Afrobeats, Sierra Leonean pop and the classic palm-wine guitar sound.",
  },
  SM: {
    intro: "San Marino, one of the world's oldest republics, has its own public broadcaster serving a population of about 34,000 surrounded by Italy.",
    landscape: "San Marino RTV runs Radio San Marino and Radio San Marino Classic, broadcasting news, local information and music in Italian. Most listeners also tune in to Italian national and regional stations, whose signals cover the republic. San Marino's participation in the Eurovision Song Contest has given its broadcaster an international profile.",
  },
  SN: {
    intro: "Senegal's radio is lively and influential, broadcasting in French and Wolof and spreading the mbalax sound of Youssou N'Dour across West Africa.",
    landscape: "Radiodiffusion Télévision Sénégalaise (RTS) is the public broadcaster. Since the 1990s, private stations such as Sud FM, RFM (Radio Futurs Médias) and Walf FM have shaped political debate, and community stations serve rural regions. Talk shows in Wolof are hugely popular. Mbalax, built on sabar drums, and the music of stars like Youssou N'Dour, Baaba Maal and Orchestra Baobab are the heartbeat of Senegalese radio.",
  },
  SO: {
    intro: "Somali radio broadcasts in Somali and Arabic, and in a country with an oral poetry tradition, radio has long been the most trusted medium.",
    landscape: "Radio Mogadishu, the state broadcaster, has been on air since the 1950s, and private stations such as Radio Kulmiye, Radio Shabelle and Radio Dalsan broadcast news and music. Somaliland and Puntland have their own stations, such as Radio Hargeisa. The BBC Somali service has been one of the most listened-to news sources for decades. Somali music, with its distinctive pentatonic melodies and oud, and recitations of Somali poetry are cherished parts of programming.",
  },
  SR: {
    intro: "Suriname's radio broadcasts in Dutch, Sranan Tongo, Sarnami Hindustani, Javanese and other languages, reflecting one of the most diverse populations in the Americas.",
    landscape: "Radio Suriname (SRS) is the government station, while private stations such as Radio 10, Radio Apintie and Radio Boskopu serve Paramaribo and the interior. Programmes in Sarnami and Javanese serve the Indo-Surinamese and Javanese communities. Music shows mix kaseko, Suriname's own Afro-Surinamese dance music, with baithak gana, Bollywood songs, Javanese pop and Caribbean sounds.",
  },
  SS: {
    intro: "South Sudan, the world's newest country, relies heavily on radio for news and information, broadcasting in English, Juba Arabic and many local languages.",
    landscape: "South Sudan Broadcasting Corporation (SSBC) is the public broadcaster, and Radio Miraya, set up by the United Nations mission, became one of the most widely listened-to stations. Community and church stations, such as those of the Catholic Radio Network, serve towns across the country. Music programming features South Sudanese artists and East African pop.",
  },
  ST: {
    intro: "São Tomé and Príncipe, a small island nation in the Gulf of Guinea, has a compact radio scene broadcasting in Portuguese and Forro.",
    landscape: "Rádio Nacional de São Tomé e Príncipe is the national broadcaster, alongside a few private and religious stations. International stations such as RFI and RDP África are also heard. Music programmes feature ússua and socopé, the islands' traditional dances, and Lusophone African music from Angola and Cape Verde.",
  },
  SV: {
    intro: "Salvadoran radio mixes news, football and Latin music, from cumbia to reggaeton, for listeners at home and in the large diaspora in the United States.",
    landscape: "Radio Nacional de El Salvador is the public broadcaster, and commercial groups operate dozens of stations, such as YSKL, one of the oldest news stations, and popular music stations playing cumbia, bachata and Latin pop. Radio Venceremos, the guerrilla station during the civil war of the 1980s, is part of the country's history. Community radio stations serve rural municipalities.",
  },
  SY: {
    intro: "Syrian radio broadcasts in Arabic and Kurdish, with a rich musical heritage from Aleppo's tarab tradition to modern Syrian pop.",
    landscape: "The state-run Syrian Arab Radio and Television operated the national radio for decades, and private music stations such as Al-Madina FM and Sham FM opened in the 2000s. During the civil war that began in 2011, many new stations were founded inside the country and in exile, including community stations in the north. Aleppo's muwashshahat and qudud, recognised by UNESCO, and the voice of singers such as Sabah Fakhri are treasured parts of Syrian music.",
  },
  SZ: {
    intro: "Eswatini's radio broadcasts in siSwati and English, with music from gospel to the South African house that is hugely popular across the region.",
    landscape: "The Eswatini Broadcasting and Information Service runs the national radio channels in siSwati and English. Trans World Radio has broadcast from Eswatini to Africa since the 1970s. Traditional ceremonies such as Umhlanga, the Reed Dance, are covered extensively, and music shows feature gospel, maskandi and South African house and amapiano.",
  },
  TD: {
    intro: "Chadian radio broadcasts in French, Chadian Arabic and many local languages across a vast country stretching from the Sahara to the savanna.",
    landscape: "Radiodiffusion Nationale Tchadienne is the public broadcaster. Private and community stations such as FM Liberté are important for news and local debate, and community stations broadcast in languages such as Sara and Kanembu. International stations such as RFI are also widely heard. Music programmes feature Chadian artists alongside Congolese rumba and Sahelian music.",
  },
  TG: {
    intro: "Togolese radio broadcasts in French, Ewe, Kabiyè and other languages, with a lively mix of public, private and religious stations.",
    landscape: "Radio Lomé and Radio Kara are the public stations, run by the national broadcaster. Private stations such as Radio Nana FM and Radio Zéphyr, and many religious and community stations, have opened since the late 1990s. Music shows mix Togolese artists, Ghanaian highlife, Nigerian Afrobeats and Ivorian coupé-décalé.",
  },
  TJ: {
    intro: "Tajik radio broadcasts in Tajik and Russian, with music rooted in the shashmaqam classical tradition of Central Asia.",
    landscape: "The state broadcaster runs national channels such as Radioi Tojikiston and Ovozi Tojik, as well as regional programmes. A small number of private FM stations operate in Dushanbe, playing Tajik, Persian and Russian pop. Shashmaqam, the classical music shared with Uzbekistan and recognised by UNESCO, and the music of the Pamir mountains are part of the country's rich heritage.",
  },
  TL: {
    intro: "Timor-Leste's radio broadcasts in Tetum, Portuguese and local languages, and has been central to nation-building since independence in 2002.",
    landscape: "Radio Timor-Leste (RTTL) is the public broadcaster, and community radio stations operate in many districts, often the only local media for their communities. Catholic radio is also popular. Music programmes feature Timorese pop, traditional tebe dance songs and music from Indonesia and Portugal.",
  },
  TM: {
    intro: "Turkmen radio is entirely state-run, broadcasting in Turkmen with national, cultural and youth channels.",
    landscape: "The state broadcaster operates several national radio channels, including Watan, Owaz, Miras and Çar Tarapdan, covering news, music, culture and youth programming. Programming emphasises Turkmen culture and traditional music played on the dutar, whose craftsmanship and music UNESCO has recognised, alongside Turkmen pop.",
  },
  TN: {
    intro: "Tunisian radio has transformed since 2011, from state control to one of the freest and most varied radio scenes in North Africa.",
    landscape: "The public broadcaster Radio Tunisienne runs Radio Nationale, Radio Culturelle, Radio Jeunes, the French-language RTCI and regional stations in Sfax, Monastir, Gafsa, Le Kef and Tataouine. Private stations such as Mosaïque FM, Diwan FM, Express FM and Jawhara FM attract large audiences with news, talk and music. Malouf, the Andalusian-rooted classical music, along with mezoued and Tunisian rap, all have their place on the airwaves.",
  },
  TO: {
    intro: "Tonga's radio broadcasts in Tongan and English to a Pacific kingdom of around 170 islands.",
    landscape: "The Tonga Broadcasting Commission runs Radio Tonga (A3Z), the main national station, alongside FM stations and church broadcasters. Programming mixes news, community notices, church services and music, especially Tongan choirs, brass bands and Pacific reggae. Radio is essential during cyclones and was a key source of information after the 2022 Hunga Tonga eruption.",
  },
  TT: {
    intro: "Trinidad and Tobago is the birthplace of calypso, soca and steelpan, and its radio stations are the heartbeat of Carnival.",
    landscape: "Dozens of commercial stations broadcast from Port of Spain, including Power 102 FM, Red 96.7, Slam 100.5 and WACK 90.1, alongside the long-established 95.5 and stations for Indo-Trinidadian listeners playing chutney and Bollywood music. In the weeks before Carnival, soca dominates every station, and the battle for Road March title is fought on the airwaves. Talk radio about politics is also popular.",
    funFact: "The steelpan, invented in Trinidad in the 1930s and 1940s from oil drums, is often called the only acoustic instrument invented in the 20th century.",
  },
  TV: {
    intro: "Tuvalu, one of the world's smallest and lowest-lying countries, has a single national radio station serving about 11,000 people.",
    landscape: "Radio Tuvalu, run by the Tuvalu Media Department, broadcasts in Tuvaluan and English from Funafuti, carrying news, government announcements, church services and Pacific music. With islands only a few metres above sea level, radio is crucial for weather warnings and information about climate impacts.",
  },
  TW: {
    intro: "Taiwanese radio broadcasts in Mandarin, Taiwanese Hokkien, Hakka and Indigenous languages, with a dense dial of public, commercial and community stations.",
    landscape: "Public stations include the Broadcasting Corporation of China, Police Broadcasting Service, Hakka and Indigenous language stations and Radio Taiwan International. Popular commercial stations include Hit FM, Kiss Radio and UFO Radio. Mandopop, Taiwanese Hokkien pop, Indigenous music and the island's indie scene are all well represented.",
  },
  TZ: {
    intro: "Tanzania is the home of bongo flava and Swahili radio, broadcasting to listeners across East Africa.",
    landscape: "The Tanzania Broadcasting Corporation (TBC) runs TBC Taifa and TBC FM, while private stations such as Clouds FM, Radio One and Wasafi FM are hugely popular. Radio Free Africa and many regional stations serve the interior. Bongo flava, Tanzania's Swahili hip-hop and R&B, alongside singeli and taarab from Zanzibar, fills the airwaves, and stars like Diamond Platnumz are regulars on the dial.",
  },
  UA: {
    intro: "Ukrainian radio has become a lifeline since the full-scale invasion in 2022, while also championing a boom in Ukrainian-language music.",
    landscape: "The public broadcaster Suspilne runs Ukrainian Radio for news and talk, Radio Promin for music and Radio Kultura for culture. Commercial networks such as Hit FM, Lux FM, Radio Roks and Kiss FM are popular. Language quotas introduced in 2016 increased the share of Ukrainian songs on air, and Ukrainian pop, rock and folk-fusion artists such as Kalush Orchestra and Okean Elzy are radio favourites.",
  },
  UG: {
    intro: "Uganda has one of Africa's most crowded radio markets, with hundreds of stations broadcasting in English, Luganda, Swahili and many local languages.",
    landscape: "The Uganda Broadcasting Corporation (UBC) is the public broadcaster. Private stations exploded after liberalisation in the 1990s, and CBS FM, Capital FM, Radio Simba, Galaxy FM and Sanyu FM are among the best-known names in Kampala. Local-language stations in every region carry news, talk and music. Ugandan music, from kadongo kamu to modern dancehall and Afrobeat by artists like Eddy Kenzo, is a staple.",
  },
  UY: {
    intro: "Uruguayan radio is famous for long-running news and talk stations, football commentary and the rhythms of candombe and tango.",
    landscape: "The public system includes Radio Nacional del Uruguay's stations such as Radio Clarín and Emisora del Sur. Leading private stations include Radio Sarandí, El Espectador, Radio Carve and Montecarlo, which have been central to news and politics for decades. Candombe, the Afro-Uruguayan drumming recognised by UNESCO, tango and murga are deeply rooted in local programming.",
  },
  UZ: {
    intro: "Uzbek radio broadcasts in Uzbek and Russian, mixing state channels with commercial pop stations and the classical shashmaqam tradition.",
    landscape: "The National Television and Radio Company of Uzbekistan runs channels such as O'zbekiston, Yoshlar for young listeners and Mahalla. Commercial FM stations in Tashkent play Uzbek and Russian pop, and the media landscape has opened up since 2016. Shashmaqam and the music of Uzbek estrada stars like Sevara Nazarkhan are celebrated across the airwaves.",
  },
  VA: {
    intro: "Vatican City, the smallest country in the world, has one of the most international radio stations: Vatican Radio.",
    landscape: "Vatican Radio was founded in 1931 by Pope Pius XI, with equipment designed by Guglielmo Marconi, the pioneer of radio himself. Today it is part of Vatican Media and broadcasts papal events, news and religious programmes in more than 40 languages. Its programming includes liturgy, Gregorian chant and sacred music, and many local Catholic stations around the world relay its content.",
    funFact: "Guglielmo Marconi personally introduced Pope Pius XI at Vatican Radio's first broadcast on 12 February 1931.",
  },
  VC: {
    intro: "St Vincent and the Grenadines has a vibrant radio scene in English, filled with soca, calypso and reggae.",
    landscape: "NBC Radio is the national station, alongside private broadcasters such as Hot 97 FM, Nice Radio and WE FM. Vincy Mas carnival, held in June and July, is the year's biggest music event, and stations play the new soca releases nonstop. Radio was vital during the 2021 eruption of La Soufrière volcano.",
  },
  VE: {
    intro: "Venezuelan radio ranges from salsa and merengue to llanera music, and broadcasts to listeners at home and in the large diaspora.",
    landscape: "The state system includes Radio Nacional de Venezuela, while commercial networks such as Unión Radio, Éxitos and La Mega have been major names in news and music. Dozens of stations have been closed by regulators since the 2000s. Música llanera, played on the cuatro, harp and maracas, and gaita zuliana at Christmas, are distinctive Venezuelan sounds, alongside salsa and reggaeton.",
  },
  VU: {
    intro: "Vanuatu's radio broadcasts in Bislama, English and French across an archipelago of more than 80 islands.",
    landscape: "Radio Vanuatu, part of the Vanuatu Broadcasting and Television Corporation, is the national station and the main source of news and cyclone warnings. FM stations in Port Vila and Luganville add music and talk. Vanuatu's music scene, known for stringband music and Pacific reggae, features strongly, and Bislama is the language that unites the country's many local languages.",
  },
  WS: {
    intro: "Samoa's radio broadcasts in Samoan and English, mixing church programmes, news and Pacific music.",
    landscape: "Radio 2AP, once the national station, has served Samoa since the 1940s, and private FM stations serve Apia and the islands. Church services, choirs and community announcements are a big part of programming. Samoan pop and Pacific reggae are radio favourites, and rugby coverage is followed closely.",
  },
  YE: {
    intro: "Yemeni radio broadcasts in Arabic, with a musical heritage that includes the ancient songs of Sana'a and the distinctive sound of the qanbus lute.",
    landscape: "Radio Sana'a and Radio Aden were the main state stations for decades. Since the conflict that began in 2014, broadcasting has been divided among the different authorities, and private and community stations have opened in several cities. Song of Sana'a (al-ghina al-san'ani), recognised by UNESCO, is a treasured part of Yemeni music, alongside Hadrami and Adeni styles.",
  },
  ZM: {
    intro: "Zambian radio broadcasts in English and seven main local languages, with dozens of community stations across the country.",
    landscape: "The Zambia National Broadcasting Corporation (ZNBC) runs Radio 1, Radio 2 and Radio 4. Private and community stations such as Hot FM, Radio Phoenix and Radio Christian Voice are popular, and community stations broadcast in Bemba, Nyanja, Tonga, Lozi and other languages. Zamrock, the 1970s fusion of psychedelic rock and local rhythms, has been rediscovered worldwide, and modern Zambian pop, kalindula and gospel are radio staples.",
  },
  ZW: {
    intro: "Zimbabwean radio broadcasts in English, Shona and Ndebele, and has carried the mbira and chimurenga music that shaped the nation's identity.",
    landscape: "The Zimbabwe Broadcasting Corporation (ZBC) runs Radio Zimbabwe, National FM, Power FM and Classic 263. Private licences issued from 2012 added stations such as Star FM and ZiFM Stereo. Chimurenga music, pioneered by Thomas Mapfumo, the mbira tradition, sungura and Zimdancehall all feature, and many Zimbabweans abroad listen online.",
  },
};
