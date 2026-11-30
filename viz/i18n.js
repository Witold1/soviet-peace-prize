var lang = "ru";

var OCC = {
  "Anglican priest": "англиканский священник",
  "Buddhist monk": "буддийский монах",
  "Catholic priest": "католический священник",
  "Politician and public figure": "государственный деятель и общественный деятель",
  "academic": "ученый",
  "activist": "активист",
  "anthropologist": "антрополог",
  "architect": "архитектор",
  "biographer": "биограф",
  "caricaturist": "карикатурист",
  "chemist": "химик",
  "choir director": "хормейстер",
  "composer": "композитор",
  "diplomat": "дипломат",
  "dressmaker": "портниха",
  "entrepreneur": "предприниматель",
  "film director": "кинорежиссер",
  "historian": "историк",
  "human rights defender": "правозащитник",
  "journalist": "журналист",
  "legal counselor": "юрист",
  "linguist": "лингвист",
  "mathematician": "математик",
  "military officer": "военный",
  "minister": "священник",
  "missionary": "миссионер",
  "novelist": "писатель",
  "nuclear physicist": "физик-ядерщик",
  "painter": "художник",
  "philanthropist": "филантроп",
  "physician": "врач",
  "physician writer": "врач и писатель",
  "physicist": "физик",
  "playwright": "драматург",
  "poet": "поэт",
  "political activist": "политический активист",
  "political scientist": "политолог",
  "politician": "государственный деятель",
  "priest": "священник",
  "public figure": "общественный деятель",
  "statesman": "государственный деятель",
  "civic leader": "общественный деятель",
  "screenwriter": "сценарист",
  "sculptor": "скульптор",
  "singer": "певец",
  "social worker": "общественный работник",
  "teacher": "учитель",
  "theologian": "богослов",
  "trade unionist": "профсоюзный деятель",
  "translator": "переводчик",
  "university teacher": "преподаватель",
  "women's rights activist": "активистка за права женщин",
  "writer": "писатель",
  "public_figure": "общественный деятель",
  "scientist": "ученый",
  "culture": "деятель культуры",
  "clergy": "религиозный деятель",
  "labor_movement": "деятель рабочего движения"
};

var COUNTRY = {
  "Algeria": "Алжир",
  "Angola": "Ангола",
  "Argentina": "Аргентина",
  "Australia": "Австралия",
  "Austria": "Австрия",
  "Belgium": "Бельгия",
  "Brazil": "Бразилия",
  "Bulgaria": "Болгария",
  "Burma": "Бирма",
  "Canada": "Канада",
  "Ceylon": "Цейлон",
  "Chile": "Чили",
  "China": "Китай",
  "Colombia": "Колумбия",
  "Croatia": "Хорватия",
  "Cuba": "Куба",
  "Czech Republic": "Чехия",
  "Czechoslovakia": "Чехословакия",
  "Denmark": "Дания",
  "East Germany": "ГДР",
  "Egypt": "Египет",
  "Finland": "Финляндия",
  "France": "Франция",
  "Germany": "Германия",
  "Ghana": "Гана",
  "Greece": "Греция",
  "Guatemala": "Гватемала",
  "Guinea": "Гвинея",
  "Hungary": "Венгрия",
  "India": "Индия",
  "Indonesia": "Индонезия",
  "Iraq": "Ирак",
  "Ireland": "Ирландия",
  "Italy": "Италия",
  "Japan": "Япония",
  "Lebanon": "Ливан",
  "Mali": "Мали",
  "Mandatory Palestine": "Подмандатная Палестина",
  "Mexico": "Мексика",
  "Mongolia": "Монголия",
  "Mozambique": "Мозамбик",
  "Namibia": "Намибия",
  "Netherlands": "Нидерланды",
  "Nicaragua": "Никарагуа",
  "Nigeria": "Нигерия",
  "North Korea": "КНДР",
  "Norway": "Норвегия",
  "Pakistan": "Пакистан",
  "Palestine": "Палестина",
  "People's Republic of China": "КНР",
  "Peru": "Перу",
  "Poland": "Польша",
  "Romania": "Румыния",
  "Russia": "Россия",
  "Slovenia": "Словения",
  "South Africa": "ЮАР",
  "South Vietnam": "Южный Вьетнам",
  "Soviet Union": "СССР",
  "Spain": "Испания",
  "Sudan": "Судан",
  "Sweden": "Швеция",
  "Switzerland": "Швейцария",
  "Syria": "Сирия",
  "Tanzania": "Танзания",
  "Ukraine": "Украина",
  "United Kingdom": "Великобритания",
  "United States": "США",
  "Uruguay": "Уругвай",
  "Venezuela": "Венесуэла",
  "Vietnam": "Вьетнам",
  "West Germany": "ФРГ"
};

// Genitive for «Представитель …» (Pravda’s country line).
var COUNTRY_GEN = {
  "Algeria": "Алжира",
  "Angola": "Анголы",
  "Argentina": "Аргентины",
  "Australia": "Австралии",
  "Austria": "Австрии",
  "Belgium": "Бельгии",
  "Brazil": "Бразилии",
  "Bulgaria": "Болгарии",
  "Burma": "Бирмы",
  "Canada": "Канады",
  "Ceylon": "Цейлона",
  "Chile": "Чили",
  "China": "Китая",
  "Colombia": "Колумбии",
  "Croatia": "Хорватии",
  "Cuba": "Кубы",
  "Czech Republic": "Чехии",
  "Czechoslovakia": "Чехословакии",
  "Denmark": "Дании",
  "East Germany": "ГДР",
  "Egypt": "Египта",
  "Finland": "Финляндии",
  "France": "Франции",
  "Germany": "Германии",
  "Ghana": "Ганы",
  "Greece": "Греции",
  "Guatemala": "Гватемалы",
  "Guinea": "Гвинеи",
  "Hungary": "Венгрии",
  "India": "Индии",
  "Indonesia": "Индонезии",
  "Iraq": "Ирака",
  "Ireland": "Ирландии",
  "Italy": "Италии",
  "Japan": "Японии",
  "Lebanon": "Ливана",
  "Mali": "Мали",
  "Mandatory Palestine": "Подмандатной Палестины",
  "Mexico": "Мексики",
  "Mongolia": "Монголии",
  "Mozambique": "Мозамбика",
  "Namibia": "Намибии",
  "Netherlands": "Нидерландов",
  "Nicaragua": "Никарагуа",
  "Nigeria": "Нигерии",
  "North Korea": "КНДР",
  "Norway": "Норвегии",
  "Pakistan": "Пакистана",
  "Palestine": "Палестины",
  "People's Republic of China": "КНР",
  "Peru": "Перу",
  "Poland": "Польши",
  "Romania": "Румынии",
  "Russia": "России",
  "Slovenia": "Словении",
  "South Africa": "ЮАР",
  "South Vietnam": "Южного Вьетнама",
  "Soviet Union": "СССР",
  "Spain": "Испании",
  "Sudan": "Судана",
  "Sweden": "Швеции",
  "Switzerland": "Швейцарии",
  "Syria": "Сирии",
  "Tanzania": "Танзании",
  "Ukraine": "Украины",
  "United Kingdom": "Великобритании",
  "United States": "США",
  "Uruguay": "Уругвая",
  "Venezuela": "Венесуэлы",
  "Vietnam": "Вьетнама",
  "West Germany": "ФРГ"
};

var I18N = {
  en: {
    title: "From the Stalin Prize to the Lenin Prize: the Soviet international prize for strengthening peace among the peoples",
    langLabel: "Language",
    displayLabel: "Display",
    display_phone: "Phone",
    display_tablet: "Tablet",
    display_laptop: "Laptop",
    fnTitle: "Footnote",
    fnHide: "Hide footnote",
    fnClose: "Close footnote",
    fnRef: "Footnote",
    fnListTitle: "Footnotes",
    fnBack: "Back to the text",
    fnBackLink: "To the text",
    tocLabel: "Contents",
    tocOpening: "Forty years of one prize",
    tocPrize: "How the prize was founded",
    tocFounding: "The founding decree",
    tocRename: "From Stalin to Lenin",
    tocRename1989: "The Lenin Peace Prize",
    tocGhost: "Ghost winners (draft)",
    pressPlateKicker: "Decree",
    pressPlateWho: "of the Presidium of the Supreme Soviet of the USSR",
    fn1: "For example, here are two lists of peace prizes: <a href=\"https://en.wikipedia.org/wiki/List_of_peace_prizes\">List of peace prizes from English Wikipedia</a> and <a href=\"https://peacebellfoundation.org/peace-prizes/\">Peace Prizes, from the Peace Bell Foundation (501(c)(3) non-profit)</a>.",
    fn2: "For example, see Taylor O’Connor’s account of seventy-two peace prizes: descriptions of each, then a generalization and an analysis. <a href=\"https://everydaypeacebuilding.com/peace-prize-award/\">Mapping 72 Peace Prize Award Programs Around the World, by Taylor O’Connor from Everyday Peacebuilding consultancy, 7 September 2023</a>.",
    fn3: "The most accessible online documents on the subject of this project. The <a href=\"https://ru.wikisource.org/wiki/Указ_Президиума_ВС_СССР_от_24.03.1951_о_дипломе_лауреата_международной_Сталинской_премии_«За_укрепление_мира_между_народами»\">decree on the diploma</a> and the <a href=\"https://ru.wikisource.org/wiki/Указ_Президиума_ВС_СССР_от_24.03.1951_о_золотой_нагрудной_медали_лауреата_международной_Сталинской_премии_«За_укрепление_мира_между_народами»\">decree on the gold breast medal</a> are on Wikisource. A transcription of the founding decree is also on <a href=\"https://oldgazette.org/pravda/21121949/text2.html#1\">oldgazette.org</a>.",
    fn4: "“Classes” are set by the author of this work. First, for simplicity, we take the first word (phrase) in the decree and assign it to one of six “classes.” For example, “to the honorary director of the École Normale (Higher Normal School) at Sèvres” - scientist; “to a woman writer” - cultural figure.",
    fn5: "66 out of 161 laureates are described in the decree with more than one phrase. For example, “to a professor, member of parliament”; “to a pastor, public figure”; “to a public and state figure”; “to a professor of international and church law at the University of Graz.” We classify both and visualize the overlap.",
    fn6: "“Awardings” or “conferrals” here means announcements of laureates, award cycles, or award periods. That did not guarantee that the prize was handed over or received soon - for many reasons.",
    fn7: "For many freedom fighters, and often in the Cold War more broadly, award, announcement, and handover were not the same day. Take Nelson Mandela. <em>Award:</em> the decision was taken to give him the International Lenin Peace Prize. <em>Announcement:</em> the decision was made public, for example in <em>Pravda</em>. <em>Honoring:</em> Mandela was named a laureate. <em>Handover:</em> the prize was physically given to him - he collected it only twelve years later (<a href=\"https://www.deseret.com/2002/10/30/19685808/mandela-finally-picks-up-his-lenin-peace-prize/\">Deseret News, 30 October 2002</a>). The charts here follow the year named in the decree and the announcement day, not the day the medal changed hands.",
    fn8: "The decree is also available online in the official bulletin of state acts of the Soviet Supreme Soviet - a rough analogue of the American Federal Register. <a href=\"https://docs.historyrussia.org/ru/nodes/521433-o-pereimenovanii-mezhdunarodnyh-stalinskih-premiy-v-mezhdunarodnye-leninskie-premii-locale-nil-za-ukreplenie-mira-mezhdu-narodami-locale-nil-ukaz-prezidiuma-verhovnogo-soveta-sssr-moskva-6-sentyabrya-1956-g#mode/inspect/page/1/zoom/4\">Scan: Vedomosti of the Supreme Soviet of the USSR, 1956, no. 18, art. 393, page 258</a>.",
    fn9: "Also mentioned in the official bulletin of state acts of the Soviet Supreme Soviet, <a href=\"https://vedomosti.sssr.su/1989/29/\">1989, no. 27, art. 534</a>, but not scanned.",
    fn10: "The 19th and 20th centuries were a time of active, documented border change. States and polities appeared and vanished. Millions of people moved - by choice or against their will. So we first geocoded the laureates’ birthplaces on the basis of Wikidata to show the overall scatter, then aggregated them into “birthplace regions” that are easier to compare by eye. From the prize decrees we then took, for each laureate, the country as whose representative they were named (their affiliation) and likewise sorted those into “regions of activity” at the time of the prize. After that we compared these “regions” with each other.",
    fn11: "“2 in 3” is the middle two-thirds of the list by age on the announcement day: from the 16.7th percentile (one-sixth from the young end) to the 83.3rd (one-sixth from the old end). The dashed marks on the chart are those percentile ages; the middle dashed line is the mean.",
    h1: "From the Stalin Prize to the Lenin Prize: the Soviet international prize for strengthening peace among the peoples",
    opener: "For forty years, from 1950 to 1990, the Soviet Union awarded a peace prize of its own. It ended with the state that gave it.",
    intro: "Peace prizes are awarded by <button type=\"button\" class=\"fn-ref\" id=\"fnref-1\" data-fn=\"1\">many kinds of institutions</button>. Governments give them, and so do religious organizations, universities, and private foundations. Some are known around the world, and some are known mainly to the people who receive them. Some last only a few years and then disappear. Others are still awarded decades after they were founded. Each prize works from its own definition of peace and of peacebuilding, and each awarding committee judges by its own standards and <button type=\"button\" class=\"fn-ref\" id=\"fnref-2\" data-fn=\"2\">its own biases</button>. The story below is about one of the longest, most mass-scale, and most important peace prizes of the twentieth century.",
    hook: "<p><strong>[черновик] Копипаста из немецкой википедии</strong> The International Lenin Prize for Strengthening Peace Among Peoples (until 1955: International Stalin Prize for Strengthening Peace Among Peoples) was established on December 20, 1949, by the Presidium of the Supreme Soviet of the USSR on the occasion of Joseph Stalin's seventieth birthday. It was awarded annually in Moscow to up to ten people.</p><p>The award was considered the Soviet Union's answer to the Nobel Peace Prize and was bestowed by an international prize committee. Usually, several people were honored at a time. The chairman of the prize committee was the physicist Dmitri Skobelzyn from 1950 to 1973, followed by the oncologist Nikolai Blokhin until 1987, and finally, after the prize was restructured in 1989, the welding engineer Borys Paton.</p><p>In the course of de-Stalinization, the name was changed by decree of the Presidium of the Supreme Soviet on September 6, 1956, to the International Lenin Prize for Strengthening Peace Among Peoples (Russian: Международная Ленинская премия «За укрепление мира между народами»). All previous laureates were asked to return their medals for exchange. Subsequently, the announcement of the laureates no longer took place on Stalin's birthday in December, but usually on May 1.</p><p>On December 11, 1989, the Supreme Soviet reorganized the awarding of the prize. It was to be awarded every two years; the recipient(s) were to be announced on Lenin's birthday, April 22. Only one more prize was awarded under the new rules until the dissolution of the Soviet Union in 1991.</p>",
    coldWarEssay: "<p><strong>[черновик] один абзац про идеологический контекст: указ говорит о «мире без пристрастий», Запад видит инструмент влияния; зеркальное недоверие к Нобелю. Зачем: сдвиг от «что это» к «как это читали в холодной войне» перед тем, как идти в Who they were.</strong> The prize's founding document declared it to be an award for people who contributed to strengthening peace and fought against warmongers. It claimed to be free from political, religious, racial, or other biases. However, as multiple “fires” kept flaring up across various theaters of the global standoff popularized under the name of the Cold War, the Capitalist bloc came to frame the Soviet peace prize as an instrument of ideological influence from the Communist bloc. Unambiguous affiliation - the Soviet legislative branch established it and selected the international committee to discuss the nominations - with the leading player of the rival camp didn't ease the hostility. Notably, a very similar distrust existed on the other side of the “Iron Curtain” regarding the West’s own premier award, the Nobel Peace Prize.</p>",
    occEssay: "<p><strong>[нейрослоп] кто по роду публичной жизни: 64 statesmen / 49 culture + остальные; 27 женщин и где они стоят.</strong> The decree of 1949 assigns the prize to citizens of any country for the struggle against the instigators of war. The clouds show the kind of public life those people brought into the list.</p><p>Of the 161 people with portraits in this telling, 64 are classed as statesmen and 49 as cultural figures. Together they are most of the list. There are 15 scientists, 16 civic leaders, 10 religious figures, and 7 labor-movement figures. Twenty-seven are women. Twelve of the women are in the statesmen cloud, and seven are civic leaders. The cultural cloud holds four women, and so does the scientific cloud. The religious cloud and the labor cloud hold none.</p>",
    yearEssay: "<p><strong>[нейрослоп] обещание 5–10 в год держится только в начале; потом столбцы ниже, мультилетние когорты; дыры 1987–89; женщины по годам.</strong> The decree of 1949 promised five to ten prizes a year. The columns keep that promise only at the start.</p><p>From 1950 through 1955 there are six full years and 45 people. The shortest of those columns has six, and in 1953 the column reaches ten, the ceiling the decree set for itself. From 1956 the prize goes on, but the columns sit lower, often at four or five, and from the late 1960s a cohort often covers two years. The span 1980-1982 covers three. There are twenty-nine cohorts in all. One of them, 1990, is a single person. The list has no cohort of its own for 1987, 1988, or 1989 in the portrait charts.</p><p>Women are in the prize from the first year: three of the seven in 1950. After that, whole years pass without them. They stand thickest in the 1977-1978 cohort, four of six. Among the Stalin-year laureates, 10 of 45 are women. Among the later laureates with portraits, 17 of 116.</p>",
    renameEssay: "<p><strong>[нейрослоп] мост к карусели «Правды»: смерть Сталина → культ личности → переименование; что указ 1956 делает и чего не делает.</strong> On the chart, 1956 is not an empty year. That cohort has seven people with portraits, and the list already counts them as Lenin laureates. Between Stalin’s death and the renaming there are about three years of <em>Pravda</em> - on the order of a thousand issues. The carousel opens on the death announcement and then on ordinary front pages of a party struggle already under way: a crisis of leadership, and conflicting views and strategic plans in politics and the economy. The pattern is familiar - not a repeat, but a rhyme: like the Second Triumvirate after Caesar’s death (Octavian, Antony, Lepidus), or the Thermidorian Reaction in France after Robespierre’s execution. History doesn't repeat itself, but it often rhymes. Most of that carousel is noise for this story. Two frames matter: on 2 July 1956 the paper prints the Central Committee resolution “On overcoming the cult of personality and its consequences”; in September the prize changes its name, and the portrait on the medal.</p><p>The renaming decree is dated 6 September 1956. It does not found a new prize, and it does not close the old one. The first sentence explains the renaming by the wishes of the committees. The sum does not change: still 100,000 rubles. Point 3 extends to the laureates of 1950-1955 only the diploma and the medal, subparagraphs (a) and (b), and does not extend the cash. Those earlier laureates, as the text above has already said, were asked to hand the medal back for exchange: the old one bears Stalin, the new one bears Lenin. The decree still says each year, and up to ten. No column after 1953 reaches ten.</p>",
    destalinLabel: "De-Stalinization in Pravda, 1953-1956",
    destalinNext: "Next",
    destalinPrev: "Previous",
    destalinWhy: "But why?",
    destalinWhatNext: "What happened next?",
    destalinAskDeath: "How was it expressed?",
    destalinAskBeria: "What happened next?",
    destalinAskMalenkov: "What happened next?",
    destalinAskCult: "How did that affect the prize?",
    destalinAskRename: "But why?",
    destalinClickHint: "click to see",
    destalinCapDeath: "Three and a half years earlier Stalin died; he had combined the roles of head of the ruling party and head of government (paramount leader). A struggle for power began among the “collective” of elites",
    destalinCapBeria: "Four months later Beria, head of Internal Affairs and of the security apparatus, formerly the NKVD, is removed (soon executed)",
    destalinCapMalenkov: "Two years later Malenkov steps down as head of government",
    destalinCapCult: "In three years Khrushchev, head of the ruling party, consolidates power; he also speaks of Stalin’s cult of personality. Another year and a half later he combines both of Stalin’s roles in himself",
    destalinCapRename: "On 6 September 1956 the prize was renamed from the Stalin Prize to the Lenin Prize",
    destalinDeathScanAlt: "Pravda, 6 March 1953, page 1, announcing the death of J. V. Stalin.",
    destalinDeathSide: "Enlarge the death announcement",
    destalinDeathSource: "Front page of <em>Pravda</em> announcing the death of J. V. Stalin, including the medical report. <a href=\"https://archive.org/details/195365_1389\" title=\"Pravda, 6 March 1953, no. 65 (12633), page 1\">Scan of the issue</a>.",
    destalin1953191ScanAlt: "Pravda, 10 July 1953, page 1, with the report on Beria’s removal.",
    destalinBeriaSide: "Enlarge the Beria report",
    destalin1953191Source: "Front page of <em>Pravda</em> with the Central Committee report and the Presidium decree removing L. P. Beria. <a href=\"https://archive.org/details/1953191_3088\" title=\"Pravda, 10 July 1953, no. 191 (12759), page 1\">Scan of the issue</a>.",
    destalin1955040ScanAlt: "Pravda, 9 February 1955, page 1, with Malenkov’s resignation from the Council of Ministers.",
    destalinMalenkovSide: "Enlarge the Malenkov resignation",
    destalin1955040Source: "Front page of <em>Pravda</em> with the Supreme Soviet session that accepted G. M. Malenkov’s resignation as Chairman of the Council of Ministers. <a href=\"https://archive.org/details/195540_9158\" title=\"Pravda, 9 February 1955, no. 40 (13338), page 1\">Scan of the issue</a>.",
    destalinCultScanAlt: "Pravda, 2 July 1956, page 1, with the Central Committee resolution on overcoming the cult of personality.",
    destalinCultSide: "Enlarge the resolution title",
    destalinCultSource: "Front page of <em>Pravda</em> with the Central Committee resolution on overcoming the cult of personality. <a href=\"https://archive.org/details/1956184_2372\" title=\"Pravda, 2 July 1956, no. 184 (13847), page 1\">Scan of the issue</a>.",
    ageEssay: "<p><strong>[нейрослоп] средний ~60; мало молодых; премия = уже состоявшиеся биографии.</strong> The decree speaks of outstanding service. On the age chart that service belongs to a long public life. The mean sits near sixty, and the dashed line stands about there. Only eight people were under forty. Twenty-one were seventy-five or older. The mass of the list lies between those edges: 70 people from 40 to 59, and 62 from 60 to 74.</p><p>The women are a little younger than the men on average, about 57 against about 61. The gap is small. In this too the prize reads as a list of public lives already made. The youngest and the oldest are named in the line under this paragraph. The empty left end of the scale matters more than the extreme.</p>",
    mapEssay: "<p><strong>[нейрослоп] география рождений vs страна в указе; почему «регионы», а не только точки.</strong> The nineteenth and twentieth centuries were a time of well-documented border change. States appeared and vanished. Millions of people moved - by choice or against their will. So we first geocoded birthplaces from Wikidata to show the overall scatter, then grouped those points into “regions” that are easier to compare by eye. Finally we set those birth regions beside the regions of the countries named in the prize decree.</p>",
    decree: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Decree</p><p>of the Presidium of the Supreme Soviet of the USSR</p><p>On the establishment of the international</p><p>Stalin Prizes</p><p>\"For strengthening peace among the peoples\"</p></header><div class=\"ukaz-body\"><p>1. Establish the international Stalin Prizes \"For strengthening peace among the peoples.\"</p><p>The prizes are awarded to citizens of any country in the world, regardless of political, religious, and racial differences, for outstanding service in the struggle against the instigators of war and for the strengthening of peace.</p><p>2. Establish that persons awarded the international Stalin Prize receive:</p><ul class=\"ukaz-items\"><li>a) a diploma of laureate of the international Stalin Prize;</li><li>b) a gold breast medal with a portrait of J. V. Stalin;</li><li>c) a cash prize of 100,000 rubles.</li></ul><p>3. Establish that the international Stalin Prizes \"For strengthening peace among the peoples\" are awarded each year, from 5 to 10 prizes, by a special Committee for the International Stalin Prizes, formed by the Presidium of the Supreme Soviet of the USSR from representatives of the democratic forces of various countries of the world.</p><p>4. Award the prizes on the birthday of Joseph Vissarionovich Stalin - 21 December of each year.</p><p>Award the first prizes in 1950.</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-sign\">Chairman of the Presidium of the Supreme Soviet of the USSR <span class=\"ukaz-who\">N. SHVERNIK.</span></p><p class=\"ukaz-sign\">Secretary of the Presidium of the Supreme Soviet of the USSR <span class=\"ukaz-who\">A. GORKIN.</span></p><p class=\"ukaz-place\">Moscow, the Kremlin. 20 December 1949.</p></footer>",
    seeOriginal: "See the original",
    seeText: "See the transcription",
    decreeAnnotTitle: "On the establishment of the international Stalin Prizes “For strengthening peace among the peoples”",
    decreeAnnotAnyone: "…citizens of any country in the world, regardless of their political, religious, and racial differences, for outstanding service in the struggle against the instigators of war and for the strengthening of peace.",
    decreeAnnotGifts: "…a gold breast medal; a cash prize of 100,000 rubles.",
    decreeAnnotBirthday: "Award the prizes on the birthday of Joseph Vissarionovich Stalin - 21 December of each year.",
    renameAnnotTitle: "On renaming the international Stalin Prizes as the international Lenin Prizes “For strengthening peace among the peoples”",
    renameAnnotMedal: "…a gold breast medal with a portrait of V. I. Lenin; a cash prize of 100,000 rubles.",
    renameAnnotExchange: "Extend subparagraphs (a) and (b) of § 2 - the diploma and the medal, not the cash - also to persons who received the prize in 1950-1955.",
    renameAnnotTen: "…awarded each year, up to 10 prizes, by the Committee for the International Lenin Prizes.",
    destalinAnnotDeath: "On 5 March at 9:50 p.m., after a serious illness, the Chairman of the Council of Ministers … Joseph Vissarionovich STALIN passed away.",
    destalinAnnotBeria: "…having heard and discussed the report of Comrade G. M. Malenkov on the criminal anti-party and anti-state actions of L. P. Beria, aimed at undermining the Soviet state in the interests of foreign capital…",
    destalinAnnotMalenkov: "The Supreme Soviet of the USSR accepted the statement of Comrade G. M. Malenkov and relieved him of his duties as Chairman of the Council of Ministers of the USSR.",
    destalinAnnotCult: "On overcoming the cult of personality and its consequences",
    decreeScanAlt: "Pravda, 21 December 1949, page 2, with the decree marked in the upper left column.",
    decreeSide: "Enlarge the decree",
    decreePage: "Whole page",
    decreeSource: "The second page of <em>Pravda</em>, the official newspaper of the Soviet Communist Party - an issue devoted to the 70th anniversary of J. Stalin, with <button type=\"button\" class=\"fn-ref\" id=\"fnref-3\" data-fn=\"3\">the printed decree establishing the Soviet peace prize</button>.",
    rename: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Decree</p><p>of the Presidium of the Supreme Soviet of the USSR</p><p>On renaming the international</p><p>Stalin Prizes</p><p>as the international Lenin Prizes</p><p>\"For strengthening peace among the peoples\"</p></header><div class=\"ukaz-body\"><p>1. Taking into account the wishes of the Committees for the International Stalin Prizes,<sup>1</sup> rename the international Stalin Prizes as the international Lenin Prizes \"For strengthening peace among the peoples.\"</p><p>2. Establish that persons awarded the international Lenin Prize receive:</p><ul class=\"ukaz-items\"><li>a) a diploma of laureate of the international Lenin Prize;</li><li>b) a gold breast medal with a portrait of V. I. Lenin;</li><li>c) a cash prize of 100,000 rubles.</li></ul><p>3. Extend subparagraphs (a) and (b) of § 2 of this Decree also to persons who received the International Prize \"For strengthening peace among the peoples\" in 1950-1955.</p><p>4. Establish that the international Lenin Prizes \"For strengthening peace among the peoples\" are awarded each year, up to 10 prizes, by the Committee for the International Lenin Prizes.</p><p>5. The procedure for nominating candidates for the international Lenin Prizes \"For strengthening peace among the peoples,\" and the conditions for awarding these prizes, are drawn up and published by the Committee for the International Lenin Prizes.</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Moscow, the Kremlin. 6 September 1956.</p></footer><p class=\"ukaz-note\"><sup>1</sup> They were established by the Decree of the Presidium of the Supreme Soviet of the USSR of 20 December 1949 (Vedomosti of the Supreme Soviet of the USSR, 1949, no. 66).</p>",
    renameScanAlt: "Pravda, 8 September 1956, page 1, with the renaming decree marked in the lower left.",
    renameSource: "The picture is a page of <em>Pravda</em> with the printed decree <button type=\"button\" class=\"fn-ref\" id=\"fnref-8\" data-fn=\"8\">renaming the prize</button>. <a href=\"https://archive.org/details/1956252_3945\" title=\"Pravda, 8 September 1956, no. 252 (13915), page 1\">Scan of the issue</a>.",
    rename1989Essay: "<p><strong>[нейрослоп] короткий: постановление 11.12.1989; под новым именем только Мандела; дальше распад.</strong> The resolution is dated 11 December 1989. The full text sits elsewhere - and it is more than a rename.</p><p>Only one prize was given under the new name: Mandela, for 1990. The Union dissolved the next year.</p>",
    rename1989: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Resolution</p><p>of the Presidium of the Supreme Soviet of the USSR</p><p>of 11 December 1989, No. 905-1</p><p>On the International Lenin Peace Prize</p></header><div class=\"ukaz-body\"><p class=\"ukaz-note\"><em>Pravda</em>, 12 December 1989: “According to a report by the Committee of the Supreme Soviet of the USSR on International Affairs, presented by A. S. Dzasokhov, the issue of the International Lenin Peace Prize was considered. A new statute of the prize and the regulations on the Committee for International Lenin Peace Prizes were approved.”</p><p>Having considered the proposal of the Committee of the Supreme Soviet of the USSR on International Affairs on transforming the International Lenin Prize \"For strengthening peace among the peoples\" and improving the practice of its awarding in light of the present stage of the movement of broad public forces for the survival of humanity, the building of a nuclear-free and nonviolent world, and the establishment in international affairs of new political thinking, the Presidium of the Supreme Soviet of the USSR resolves:</p><p>1. Consider it expedient henceforth to name the International Lenin Prize \"For strengthening peace among the peoples\" the International Lenin Peace Prize.</p><p>2. Approve the Statute of the International Lenin Peace Prize.</p><p>3. Approve the Regulations on the Committee for the International Lenin Peace Prizes.</p><p>4. Consider as no longer in force:</p><ul class=\"ukaz-items\"><li>the Decree of the Presidium of the Supreme Soviet of the USSR of 6 September 1956 \"On the international Lenin Prizes 'For strengthening peace among the peoples'\" as amended by the Decrees of 15 February 1980 and 26 November 1986;</li><li>the Decree of the Presidium of the Supreme Soviet of the USSR of 22 April 1957 \"On the approval of the diploma and the gold breast medal of a laureate of the International Lenin Prize 'For strengthening peace among the peoples'\" as amended by the Decree of 15 February 1980;</li><li>the Resolution of the Presidium of the Supreme Soviet of the USSR of 22 April 1966 \"On the Committee for the international Lenin Prizes 'For strengthening peace among the peoples'\" as amended by the Decrees of 15 February 1980 and 26 November 1986.</li></ul></div><header class=\"ukaz-head\"><p class=\"ukaz-kicker\">From the Statute</p><p>of the International Lenin Peace Prize</p><p>(approved by the same resolution)</p></header><div class=\"ukaz-body\"><p>1. The International Lenin Peace Prize is awarded to citizens of any country, irrespective of political views, nationality, race, religious belief and social status, for outstanding services in activities aimed at preventing nuclear catastrophe, ending the arms race and achieving disarmament, ensuring universal security, building a nuclear-free and nonviolent world, and strengthening the international community on the principles of new political thinking, and also for a contribution to the struggle for universal human interests and values.</p><p>3. Candidates for the prize may be nominated by: governments; academies of sciences; associations of scientists; unions of writers, journalists, artists, and composers; associations of lawyers; women’s and youth associations and organizations; initiative groups; national and international public funds, organizations and movements; scientific and research centers, institutes and institutions; educational institutions.</p><p>7. … The decision of the Committee on awarding the prize is published in the press on the birthday of V. I. Lenin - 22 April of the corresponding year.</p><p>9. Persons awarded the International Lenin Peace Prize receive: a diploma of laureate of the International Lenin Peace Prize; a gold breast medal with a portrait of V. I. Lenin; a cash part of the prize in the amount of 50,000 rubles or an equivalent sum in foreign currency. …</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Moscow, the Kremlin. 11 December 1989.</p></footer>",
    rename1989ScanAlt: "Pravda, 12 December 1989, page 1, with the Presidium meeting note marked in the upper right column.",
    rename1989Source: "The picture is a page of <em>Pravda</em> reporting the Presidium meeting the day after the resolution; details are not printed. The full resolution and the statute it approved are elsewhere. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Transcription of the resolution and statute</a>. <a href=\"https://archive.org/details/1989346_4216\" title=\"Pravda, 12 December 1989, no. 346 (26064), page 1\">Scan of the issue</a>. <a href=\"https://vedomosti.sssr.su/1989/29/\">Vedomosti of the Congress of People's Deputies of the USSR and the Supreme Soviet of the USSR, 1989, no. 27, art. 534</a>.",
    n1: "Fig. 1.",
    hAll: "Who received the prize",
    capAll: "Who received the prize",
    heroLineGender: "men and women",
    heroLineParty: "party members and non-party",
    heroLineFaith: "from the world's religions",
    heroLineWorld: "from every part of the world",
    heroScrubAria: "Fig. 1 scroll. The tick marks the shift from portraits to the dove.",
    n2: "Fig. 2.",
    capPress: "The (post)war world the prize was founded in",
    n2a: "Chronicle 1.",
    capFounding: "The decree that established the prize",
    pressScrubAria: "Fig. 2 scroll. Ticks mark each instability headline.",
    hOcc: "Who they were",
    capOcc: "What work did they do, in brief?",
    capOccWorld: "Which “world” did they come from?",
    hDrafts: "Draft ideas",
    draftsParkNote: "Parked here while we decide what belongs in the main telling.",
    draftsList: "<ul><li>Illustrate the data we already have - a grid of Pravda scans.</li><li>Two people refused the cash award.</li><li>Dynamics and total prize fund in dollars, or in today’s dollars (decrees name a money prize; also the 1961 Soviet monetary reform and redenomination).</li><li>Composition or geography of the international committee that chose laureates - full data for roughly 5–15 of about 30 members; the chair is probably known for every year.</li><li>Something about the headlines of the longer newspaper pieces that introduce all laureates: «ЛАУРЕАТЫ МЕЖДУНАРОДНЫХ СТАЛИНСКИХ ПРЕМИЙ МИРА», «ВЫДАЮЩИЕСЯ БОРЦЫ ЗА МИР», «В АВАНГАРДЕ БОРЦОВ ЗА МИР», «В ПЕРВЫХ РЯДАХ БОРЦОВ ЗА МИР», «СЛАВНЫЕ БОРЦЫ ЗА МИР И ДРУЖБУ МЕЖДУ НАРОДАМИ», «РАДИ МИРА И ЖИЗНИ НА ЗЕМЛЕ», «Люди с пламенными сердцами», and so on.</li><li>For the ghosts: briefly note that there was also a World Peace Council / World Peace Congress prize, that that committee awarded its own medals, and that state awards given to foreigners - such as the <a href=\"https://ru.wikipedia.org/wiki/%D0%9E%D1%80%D0%B4%D0%B5%D0%BD_%D0%94%D1%80%D1%83%D0%B6%D0%B1%D1%8B_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BE%D0%B2\">Order of Friendship of Peoples</a> - can pull a name into secondary lists without a Lenin Peace Prize decree.</li><li>Parked for later: <a href=\"https://cyberleninka.ru/article/n/holodnaya-voyna-s-modernizmom-mezhdunarodnaya-stalinskaya-premiya-v-kontekste-zapadno-sovetskih-literaturnyh-vzaimodeystviy-perioda/viewer\">Holodnaya voyna s modernizmom… (CyberLeninka)</a> - it has several examples of data from the Russian archive.</li></ul>",
    draftStampStalinAlt: "USSR postage stamp showing the International Stalin Peace Prize medal.",
    draftStampLeninAlt: "USSR postage stamp showing the International Lenin Peace Prize medal.",
    draftMedalBaBefore: "Stalin, 1953",
    draftMedalBaAfter: "Lenin, 1976",
    draftMedalBaAria: "Compare the Stalin medal and the Lenin medal. Drag to wipe between them.",
    draftMedalBaCap: "Medals aligned: the Stalin Prize on a 1953 stamp (CPA 1717) and the Lenin Prize on a 1976 stamp (CPA 4606). Drag across the portrait. The 1956 decree is what changes the face on the medal.",
    hWorlds: "Cold War worlds (scratch)",
    worldsParkNote: "Parked here while we decide whether they belong in the main telling.",
    splitNextAria: "Next grouping",
    splitNextToWorld: "Show Cold War worlds",
    splitNextToWork: "Show work classes",
    yearColorNextAria: "Next coloring",
    yearColorNextToWorld: "Color by Cold War world",
    yearColorNextToGender: "Color by gender",
    world_first: "“First world”",
    world_second: "“Second world”",
    world_third: "“Third world”",
    srcOcc: "One main class per person. Women sit nearer the center of their cloud.",
    srcOccWorld: "Each cloud is a Cold War three-world reading of WINNER_COUNTRY: “First world” = US / Western sphere, “Second world” = Soviet / socialist sphere, “Third world” = other. Dual listings use the first country. Women are drawn toward the center of their cloud. Source: laureates.csv.",
    n3: "Fig. 3.",
    n3a: "Fig. 3a.",
    n3b: "Fig. 3b.",
    capOccRain: "How the award decree introduced them",
    srcOccRain: "Occupation lines from the award decrees published in Pravda, and from portrait captions.",
    srcOccFlock: "Each hex is one laureate. Women sit nearer the center.",
    capOccChord: "Winners are many-sided",
    srcOccChord: "Stems hold people Pravda placed in two classes.",
    occStackRain: "The decrees were rather compact. “Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.”",
    occStackClouds: "Let’s try to classify them and show them <button type=\"button\" class=\"fn-ref\" id=\"fnref-4\" data-fn=\"4\">in groups</button>.",
    occStackChord: "Still, for 41% of laureates <button type=\"button\" class=\"fn-ref\" id=\"fnref-5\" data-fn=\"5\">one class is not enough</button>.",
    occStackCivic: "At the same time, 61 of those 66 multi-class people are also “civic leaders” - the label added most often. Bureaucratic decree language probably cannot hold a life story.",
    occStackTriple: "Two laureates have three classes at once. That is hard to show visually, but they are scientists, state, public, and cultural figures.",
    occStackHide: "(hide)",
    occStackShow: "(open\nstory)",
    occChordAria: "Flower-shaped hex chart: civic leaders in the center, five other occupation classes as petals, and stems of people who belong to two classes.",
    occChordHint: "Of the {m} laureates Pravda described with two classes, {c} were also called “civic leaders”: the label the paper most often added to someone’s main occupation.",
    occChordBridge: "{n} people in intersection hubs",
    occChordPair: "{a} ∩ {b}: {n}",

    hYear: "When it was awarded",
    capYear: "In which years were they awarded?",
    capYearSpan: "One year, or a span of years?",
    yearSlipSpan: "Sometimes the decree names one year, sometimes two or three. The square stretches across those years. Hatch marks a span.",
    yearSlipAnnounce: "The square stays on the year in the decree. The ribbon falls to the day the prize was announced. A larger diamond means more people named together.",
    yearScrubAria: "Fig. 4 scroll. Ticks mark each change.",
    srcYear: "Each column is one prize cohort, placed at the middle of the year or span in the decree. Women are drawn at the foot of the column. The Stalin Prize runs through 1955; from 1956 the prize is the Lenin Prize, and 1990 is the single Lenin Peace Prize. Source: laureates.csv.",
    srcYearWorld: "Each column is one prize cohort, placed at the middle of the year or span in the decree. Marks are colored by a Cold War three-world reading of WINNER_COUNTRY: “First world” = US / Western sphere, “Second world” = Soviet / socialist sphere, “Third world” = other. “First world” sits at the foot of the column. Source: laureates.csv.",
    srcYearSpan: "Multi-year cohorts stretch across the years named in the decree; the hatch marks those spans. Single-year prizes stay one square. Women stay at the foot of the stack. Source: laureates.csv.",
    srcYearSpanWorld: "Multi-year cohorts stretch across the years named in the decree; the hatch marks those spans. Marks stay colored by Cold War world. “First world” sits at the foot of the stack. Source: laureates.csv.",
    yearAriaWorld: "Laureates by prize year. Each square is one person, colored by Cold War world.",
    n4: "Fig. 4.",
    n4a: "Fig. 4a.",
    n5: "Chronicle 2.",
    capDestalin: "From the Stalin Prize to the Lenin Prize in Pravda",
    capAnnounce: "When was each prize announced?",
    announcePrize: "Prize year(s)",
    announceDate: "Announcement date",
    announcePravda: "Pravda issue (if different day)",
    announceNoteLabelAnnual: "annually",
    announceNoteLabelRename: "+2 years",
    announceNoteLabelBiennial: "…every two years…",
    announceNoteLabelGap3: "+3 years",
    announceNoteLabelPerestroika: "+3 years",
    announceNoteAnnualStalin: "From 1951 through 1955, Stalin prizes were announced in December of the same year named in the decree.",
    announceNoteRename: "After Stalin’s death there are about two years of pause before the prize settles again under Lenin’s name; the 1956 cohort is only announced in early 1958.",
    announceNoteAnnualLenin: "Through the mid-1960s Lenin prizes were usually announced around 1 May for the previous year.",
    announceNoteBiennial: "From the late 1960s a cohort often covers two years. The rules write this practice down only in the 1989 resolution.",
    announceNoteGap3: "The 1980-1982 cohort names three years in one decree - the widest span on the chart.",
    announceNotePerestroika: "Deep in perestroika the prize goes quiet, then returns once more in 1990 - about three years from the last regular cohort.",
    announceAria: "Two parallel time rails. Top: year or span named in the decree. Bottom: announcement day. Ribbons join award time to announcement; diamond size is the number of people.",
    srcAnnounce: "Squares above are laureates on the years named in the decree. Ribbons fall from those years to the announcement day; diamond size is the number of people in that announcement. Source: laureates.csv.",
    hAge: "How old they were",
    capAge: "How old were they when they received it?",
    agesScrubAria: "Fig. 6 scroll. Ticks mark each focus change.",
    srcAge: "Each dot is one laureate, placed at the exact age on the announcement day, not rounded to a whole year. If the birth day is unknown, the dot stays on the whole year. Color is gender. Source: laureates.csv.",
    n6: "Fig. 6.",
    n6a: "Fig. 6a.",
    capBand: "Two in three",
    bandAria: "Same age beeswarm as Fig. 6. The middle two-thirds stay in color with a ring; the tails fade. Dashed lines mark the mean and the edges of that band.",
    srcBand: "Same age beeswarm as Fig. 6. The middle two-thirds stay in color with a ring; the tails fade. Dashed lines mark the mean and the edges of that band (about the 16.7th and 83.3rd percentiles). Color is gender. Source: laureates.csv.",
    n6b: "Fig. 6b.",
    capYoung: "35 or under",
    youngAria: "Same age beeswarm as Fig. 6. Laureates aged 35 or under (rounded) stay in color with a ring; the rest fade.",
    srcYoung: "Same age beeswarm as Fig. 6. Ages are rounded to whole years for the cutoff: 35 or under stay in color with a ring; the rest fade. Source: laureates.csv.",
    n6c: "Fig. 6c.",
    capOld: "85 or older",
    oldAria: "Same age beeswarm as Fig. 6. Laureates aged 85 or older (rounded) stay in color with a ring; the rest fade.",
    srcOld: "Same age beeswarm as Fig. 6. Ages are rounded to whole years for the cutoff: 85 or older stay in color with a ring; the rest fade. Source: laureates.csv.",
    n6d: "Fig. 6d.",
    capPosthumous: "Who was awarded posthumously?",
    posthumousYes: "Posthumous",
    posthumousNo: "Awarded in life",
    posthumousAria: "Same age beeswarm as Fig. 6. Posthumous laureates stay in color with a ring; the rest fade.",
    srcPosthumous: "Same age beeswarm as Fig. 6. A mark is posthumous when the decree says so, or when the recorded death year falls before the announcement year. Source: laureates.csv; decree wording in pravda_occupations.js.",
    n6e: "Fig. 6e.",
    capCentury: "Who was born in the 19th century?",
    centuryYes: "Born in the 19th century",
    centuryNo: "Born in the 20th century",
    centuryAria: "Same age beeswarm as Fig. 6. Laureates born before 1900 stay in color with a ring; the rest fade.",
    srcCentury: "Same age beeswarm as Fig. 6. Marks with birth year before 1900 stay in color; the rest fade. Source: laureates.csv (WINNER_BIRTH_year).",
    n6f: "Fig. 6f.",
    capDied21: "Who died in the 21st century?",
    died21Yes: "Died in the 21st century",
    died21No: "Died earlier or still alive",
    died21Aria: "Same age beeswarm as Fig. 6. Laureates who died in 2000 or later stay in color with a ring; the rest fade.",
    srcDied21: "Same age beeswarm as Fig. 6. Marks with death year 2000 or later stay in color; the rest fade. Source: laureates.csv (WINNER_DEATH_year).",
    n6g: "Fig. 6g.",
    capAlive: "And how many of them are alive today?",
    aliveYes: "Alive today",
    aliveNo: "Deceased",
    aliveAria: "Same age beeswarm as Fig. 6. Deceased laureates are faded; the living mark stays in color with a ring.",
    srcAlive: "Same age beeswarm as Fig. 6. Marks without a recorded death date stay in color; the rest fade. Living status is WINNER_BIO_living from laureates.csv (no death date on Wikidata). Source: laureates.csv.",
    n7: "Chronicle 3.",
    capRename1989: "From “For Strengthening Peace Among Peoples” to the International Lenin Prize in perestroika",
    rename1989Label: "The 1989 rewriting of the prize",
    rename1989Side: "Enlarge the note",
    rename1989UkazSide: "Enlarge the resolution",
    rename1989StatuteSide: "Enlarge the statute",
    rename1989AnnotTitle: "…the issue of the International Lenin Peace Prize was considered. A new statute and the committee regulations were approved.",
    rename1989AnnotHeader: "Presidium of the Supreme Soviet of the USSR. Resolution of 11 December 1989, No. 905-1. On the International Lenin Peace Prize",
    rename1989AnnotThinking: "…its awarding in light of the present stage of the movement of broad public forces for the survival of humanity, the building of a nuclear-free and nonviolent world, the establishment in international affairs of new political thinking…",
    rename1989AnnotRename: "1. Consider it expedient henceforth to name the International Lenin Prize “For strengthening peace among the peoples” the International Lenin Peace Prize.",
    rename1989AnnotIdeology: "…for outstanding services in activities aimed at preventing nuclear catastrophe, ending the arms race and disarmament, ensuring universal and equal security, building a nuclear-free and nonviolent world, and strengthening mutual understanding and cooperation among peoples; for a real contribution to establishing new political thinking, to the demilitarization, democratization and humanization of international relations on the basis of generally accepted norms of morality and law, and to solving the global problems of our time; for active peacekeeping and tireless struggle in defense of universal human interests and values.",
    rename1989AnnotGroups: "3. Candidates for the prize may be: citizens of any country irrespective of political views and worldview; initiative groups; national and international public funds, organizations and movements; scientific and research centers, institutes and institutions; educational institutions.",
    rename1989AnnotApril: "…published in the press on Lenin’s birthday - 22 April…",
    rename1989AnnotCash: "…a gold medal with a portrait of V. I. Lenin and a cash part of the prize in the amount of 50,000 rubles or an equivalent sum in foreign currency.",
    rename1989CapPravda: "By late 1989 the country was already deep in perestroika: shortages, political instability, and an internal crisis. Pravda printed only a short note, but the changes in politics and society did not leave the prize untouched",
    rename1989AskPravda: "So what did it say?",
    rename1989CapUkaz: "The resolution renames the prize and states a new idea: a mass movement for the survival of humanity, building a nuclear-free world without violence, new political thinking. For the first time a fairly broad statute of the prize also appears",
    rename1989AskUkaz: "And what’s in the statute?",
    rename1989CapStatute: "The statute develops the idea from the resolution: equal security, mutual understanding, demilitarization, democratization, shared morality and law, global problems. It also says groups of people and organizations may now receive the prize",
    rename1989AskStatute: "And what did Pravda print?",
    rename1989ScanAlt: "Pravda, 12 December 1989, page 1, with the Presidium meeting note marked in the upper right column.",
    rename1989UkazScanAlt: "Resolution of the Presidium of the Supreme Soviet of the USSR of 11 December 1989, No. 905-1, on the International Lenin Peace Prize.",
    rename1989StatuteScanAlt: "Statute of the International Lenin Peace Prize, approved 11 December 1989.",
    rename1989PravdaSource: "Front page of <em>Pravda</em> with a short note on the Presidium meeting. Details are not printed. <a href=\"https://archive.org/details/1989346_4216\" title=\"Pravda, 12 December 1989, no. 346 (26064), page 1\">Scan of the issue</a>.",
    rename1989UkazSource: "Resolution on the <button type=\"button\" class=\"fn-ref\" id=\"fnref-9\" data-fn=\"9\">last change to the prize</button>. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Full text</a>.",
    rename1989StatuteSource: "Statute of the International Lenin Peace Prize, approved by the same resolution. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Full text of the statute</a>.",
    n8: "Fig. 8.",
    n9: "Fig. 9.",
    hMap: "Where they came from",
    capMapSeq: "Where are they from?",
    mapSeqAria: "Mercator map in three stages: raw birth-place scatter, then aggregation by birth region, then aggregation by the region Pravda named. Scroll through the figure to advance. Movers fill red.",
    occScrubAria: "Scrub Fig. 3 stages: decree lines, everyone together, occupation groups, class overlaps",
    mapSeqScrubAria: "Scrub Fig. 8 animation: births, regions, Pravda",
    mapSeqCard1Title: "Where were they born?",
    mapSeqCard1Body: "Each open circle is a birthplace.",
    mapSeqCard2Title: "In which <button type=\"button\" class=\"fn-ref\" id=\"fnref-10\" data-fn=\"10\">\"regions\" of the world</button>?",
    mapSeqCard2Body: "Country borders change; \"region\" borders hold steadier.",
    mapSeqCard3Title: "And what did Pravda write?",
    mapSeqCard3Body: "The decree named a country. Sometimes it <span class=\"map-seq-differed\">differed</span> from the country and the \"region\" of birth.",
    mapSqUnitedStates: "United States",
    mapSqCanada: "Canada",
    mapSqCuba: "Cuba",
    mapSqCentralAmerica: "Central America",
    mapSqCaribbean: "Caribbean",
    mapSqSouthAmerica: "South America",
    mapSqWesternEurope: "Western Europe",
    mapSqCentralEurope: "Central Europe",
    mapSqNorthernEurope: "Northern Europe",
    mapSqSouthernEurope: "Southern Europe",
    mapSqEasternEurope: "Eastern Europe",
    mapSqAfrica: "Africa",
    mapSqWestAsia: "West Asia",
    mapSqSouthAsia: "South Asia",
    mapSqSoutheastAsia: "Southeast Asia",
    mapSqEastAsia: "East Asia",
    mapSqOceania: "Oceania",
    female: "Female",
    male: "Male",
    hGhost: "Ghost winners (draft)",
    capGhost: "Not on this list?",
    srcGhost: "Each cell is one disputed name. Faces come from the English Wikipedia lead image, not from a Pravda decree plate. Archival documents will join this wall later.",
    ghostEssay: "<p><strong>[нейрослоп] 8 спорных имён вне 161; почему не в основных графиках; архив R-9522.</strong> Eight names sit outside the portrait charts above. Louis Aragon, Funmilayo Ransome-Kuti, Hikmat Abu Zayd, Sam Nujoma, Charilaos Florakis, and Abdul Sattar Edhi appear on secondary lists, but this telling does not count them with the 161 until the paper trail is settled. Halldór Laxness is named for 1952 on some prize pages, though his Soviet award that year was the World Peace Council literary prize. Martin Andersen Nexø appears on incomplete lists and sat on the prize committee, but is not in a decree.</p><p>Online pages, language Wikipedias, and even the Yearbook of the Great Soviet Encyclopedia do not always agree. Other Soviet orders and medals, and other international prizes, can pull a name into an encyclopedia entry or a web list without proving a Lenin Peace Prize decree in <em>Pravda</em>. The decisive holding would be fond R-9522 in the State Archive of the Russian Federation - read in person, not only through a database record.</p><p>The wall below holds those eight. Sample scans, neighboring awards, and pictures of where they came from will join them here. Until the paper trail is settled, the charts above stay with faces we can show.</p>",
    methTitle: "Methodology",
    meth1: "Primary source for the list: scanned issues of <em>Pravda</em>, read decree by decree. Secondary checks: year-by-year lists on the prize pages in <a href=\"https://de.wikipedia.org/wiki/Internationaler_Lenin-Friedenspreis\">German</a>, <a href=\"https://ru.wikipedia.org/wiki/%D0%9C%D0%B5%D0%B6%D0%B4%D1%83%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0%D1%8F_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%BF%D1%80%D0%B5%D0%BC%D0%B8%D1%8F_%C2%AB%D0%97%D0%B0_%D1%83%D0%BA%D1%80%D0%B5%D0%BF%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%BC%D0%B8%D1%80%D0%B0_%D0%BC%D0%B5%D0%B6%D0%B4%D1%83_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B0%D0%BC%D0%B8%C2%BB\">Russian</a>, and <a href=\"https://en.wikipedia.org/wiki/Lenin_Peace_Prize\">English</a> Wikipedia; the Yearbook of the Great Soviet Encyclopedia (Ежегодник Большой советской энциклопедии); and a database of the archive of the Committee on the International Lenin Peace Prizes, 1949-1991 (<a href=\"https://guides.rusarchives.ru/terms/6/346/mezhdunarodnye-otnosheniya\">fond R-9522, 1 inventory, 194 files, extreme dates 1949-1991, State Archive of the Russian Federation</a>).",
    meth2: "Where a Wikipedia footnote or encyclopedia year-list points to a decree, the issue is read in the scanned <em>Pravda</em> archives and the paper is treated as decisive. Disagreements between language Wikipedias, the Yearbook of the Great Soviet Encyclopedia, and other online lists are held for the ghost section. Picasso and Niemeyer keep the years those pages give them when a matching decree line is still open. Fond R-9522 would be the fullest FOIA-like holding; that fund was not opened in person for this project.",
    meth3: "The prize year is the year named in the decree, not the day the medal was handed over.",
    meth4: "Stalin prizes for 1951-1955 were announced in December of that year. The 1950 prize was announced on 6 April 1951. Lenin prizes were usually announced around 1 May and named the previous year, or a span such as 1968-1969.",
    meth5: "Stalin laureates who later exchanged the medal for a Lenin medal are one row, under the Stalin prize.",
    meth6: "Occupation is the text before the first semicolon in the Wikidata list. Near-synonyms are not merged.",
    meth7: "Age is the exact fraction of a year between the birth date and the announcement date, not rounded to a whole year. If only the birth year is known, the mark stays on that whole year.",
    meth8: "The map places each person at the recorded birth coordinates. Shared points are drawn as a small ring. People with no coordinates are left off.",
    meth9: "Halldór Laxness, Martin Andersen Nexø, and names found only on incomplete lists are held for the ghost section. Laxness's 1952 Soviet prize was the World Peace Council literary prize. Nexø sat on the committee and is not in a decree.",
    meth10: "Biography, occupation, and coordinates come from Wikidata. Arthur Moulton's birth place follows his English Wikipedia infobox. John Hanly Morgan has no Wikidata item; his dates and New Albany birthplace come from a Unitarian Universalist Ministers Association obituary. A few other birth places without Wikidata coordinates (Thakin Kodaw Hmaing, Ragnar Forbech, Udakendawala Siri Saranankara Thero, Peter Ayodele Curtis Joseph, Hikmat Abu Zayd, Gordon Schaffer) are filled from Wikipedia or local gazetteers. Schaffer's place is Clapham, South London, where Wikipedia says he grew up.",
    meth12: "Charts before the ghost section count only the 161 laureates who have a portrait file here. The eight without decree portraits are held for that closing section.",
    meth11: "Headlines in the title wall are generated, not copied from Pravda. The exception is five lines from 19-21 December 1949, the decree on the Stalin Prizes, and «События в Корее» from Pravda, 3 November 1950, no. 307 (11779), which stays in the wall. The date and issue at the side change with the red event then in view. Issue numbers are counted from 18 December 1949, no. 352 (11459), and are not an archival record.",
    hintEn: "English Wikipedia article",
    hintRu: "Russian Wikipedia article",
    occMissing: "Occupation not recorded",
    birthCoords: "Birth coordinates",
    series_stalin: "Stalin Peace Prize",
    series_lenin: "Lenin Peace Prize",
    series_lenin_peace: "Lenin Peace Prize",
    yearAria: "Laureates by prize year. Each square is one person. Pink squares are women, teal squares are men.",
    yearAssembleAria: "One chart. Squares are laureates on the years named in the decree; pink is women, teal is men. Ribbons fall from those years to the announcement day. Diamond size is how many people were named together.",
    mapSeqFacetEurope: "Europe",
    mapSeqFacetAfrica: "Africa",
    mapSeqFacetNorthAmerica: "North & Central America",
    mapSeqFacetSouthAmerica: "South America",
    mapSeqFacetAsiaOceania: "Asia & Oceania",
    tocExtra: "Achievements",
    capExtra: "Achievements",
    extraLead: "Each “chronicle” opened one artifact of its era. Click to read.",
    extraWhere1949: "In the chronicle “The founding decree”.",
    extraWhere1956: "In the chronicle “From Stalin to Lenin”, on the second step.",
    extraWhere1989: "In the chronicle “The Lenin Peace Prize”, on the second step.",
    extraWherePrize: "Handed over when the other four are here.",
    extraPrizePendingName: "Badge or postcard",
    extraPrizeWait: "A keepsake of the World Congress of Peace Forces, Moscow, October 1973. When the other four are here, one of the two is handed over.",
    extraBadgeName: "Badge of the Congress of Peace Forces",
    extraBadgeAbout: "A commemorative badge: World Congress of Peace Forces, Moscow, October 1973.",
    extraCardName: "Postcard of the Congress of Peace Forces",
    extraCardAbout: "A postal card for the congress in Moscow, 1973: “Peace is the business of everyone.”",
    extraComplete: "All five are here.",
    extraUnlocked: "Unlocked",
    extraListen: "Listen",
    extraHymnName: "Hymn of the Democratic Youth of the World",
    extraHymnAbout: "Anatoly Novikov wrote it for the 1947 youth festival, in the same postwar moment as the founding decree.",
    extraStampName: "Stamp of the World Federation of Democratic Youth",
    extraStampAbout: "A 1960 Soviet stamp for the fifteenth year of the World Federation of Democratic Youth, 1945–1960.",
    extraTbilisiName: "Tbilisi, 1956",
    extraTbilisiAbout: "A photograph of the March 1956 demonstration at the Stalin monument in Tbilisi.",
    extraFilmName: "Good Bye, Lenin!",
    extraFilmAbout: "The German film about a country that by 1989 was already coming to an end."
  },
  ru: {
    title: "От Сталинской до Ленинской: советская международная премия «За укрепление мира между народами»",
    langLabel: "Язык",
    displayLabel: "Экран",
    display_phone: "Телефон",
    display_tablet: "Планшет",
    display_laptop: "Ноутбук",
    fnTitle: "Сноска",
    fnHide: "Скрыть сноску",
    fnClose: "Закрыть сноску",
    fnRef: "Сноска",
    fnListTitle: "Сноски",
    fnBack: "Вернуться к тексту",
    fnBackLink: "К тексту",
    tocLabel: "Содержание",
    tocOpening: "Сорок лет одной премии",
    tocPrize: "История создания премии",
    tocFounding: "Указ об учреждении",
    tocRename: "От Сталинской к Ленинской",
    tocRename1989: "Ленинская премия мира",
    tocGhost: "«Призраки» списков (черновик)",
    pressPlateKicker: "Указ",
    pressPlateWho: "Президиума Верховного Совета СССР",
    fn1: "Например, вот два списка премий мира: <a href=\"https://en.wikipedia.org/wiki/List_of_peace_prizes\">List of peace prizes from English Wikipedia</a> и <a href=\"https://peacebellfoundation.org/peace-prizes/\">Peace Prizes, авторства Peace Bell Foundation (501(c)(3) non-profit)</a>.",
    fn2: "Например, смотрите разбор семидесяти двух премий мира от Taylor O’Connor: описания, обобщение и затем анализ. <a href=\"https://everydaypeacebuilding.com/peace-prize-award/\">Mapping 72 Peace Prize Award Programs Around the World, авторства Taylor O’Connor из Everyday Peacebuilding consultancy, 7 September 2023</a>.",
    fn3: "Самый доступный в интернете документ на тему проекта. <a href=\"https://ru.wikisource.org/wiki/Указ_Президиума_ВС_СССР_от_24.03.1951_о_дипломе_лауреата_международной_Сталинской_премии_«За_укрепление_мира_между_народами»\">Указ о дипломе</a>, <a href=\"https://ru.wikisource.org/wiki/Указ_Президиума_ВС_СССР_от_24.03.1951_о_золотой_нагрудной_медали_лауреата_международной_Сталинской_премии_«За_укрепление_мира_между_народами»\">указ о золотой нагрудной медали</a> - есть на Wikisource. Расшифровка указа об учреждении есть также на <a href=\"https://oldgazette.org/pravda/21121949/text2.html#1\">oldgazette.org</a>.",
    fn4: "«Классы» задаёт автор этой работы. Сначала для простоты берём первое слово (фразу) в указе и относим его к одному из шести «классов». Например, «почетному директору Эколь Нормаль (Высшей нормальной школы) в Севре» - учёный; «писательнице» - деятель культуры.",
    fn5: "66 из 161 лауреатов в указе описаны больше чем одной фразой. Например, «профессору, депутату парламента», «пастору, общественному деятелю», «общественному и государственному деятелю», «профессору международного и церковного права университета гор. Грац». Мы классифицируем оба и визуализируем пересечение.",
    fn6: "«Награждений» или «присуждений» - в значении объявлений лауреатов, наградных циклов или наградных периодов. Это не гарантировало передачу или получение награды в ближайшее время по многим причинам.",
    fn7: "Для многих борцов за свободу, и нередко во времена холодной войны шире, между этими шагами была большая разница. На примере Нельсона Манделы. <em>Присуждение:</em> принято решение присудить ему Международную Ленинскую премию мира. <em>Объявление:</em> решение публично объявлено, например опубликовано в газете «Правда». <em>Награждение:</em> Мандела удостоен премии. <em>Вручение:</em> ему фактически передали награду - он получил её только через 12 лет (<a href=\"https://www.deseret.com/2002/10/30/19685808/mandela-finally-picks-up-his-lenin-peace-prize/\">Deseret News, 30 октября 2002</a>). Графики здесь следуют году из указа и дню объявления, а не дню, когда медаль оказалась в руках.",
    fn8: "Указ также доступен онлайн в официальном бюллетене государственных актов советского Верховного Совета. <a href=\"https://docs.historyrussia.org/ru/nodes/521433-o-pereimenovanii-mezhdunarodnyh-stalinskih-premiy-v-mezhdunarodnye-leninskie-premii-locale-nil-za-ukreplenie-mira-mezhdu-narodami-locale-nil-ukaz-prezidiuma-verhovnogo-soveta-sssr-moskva-6-sentyabrya-1956-g#mode/inspect/page/1/zoom/4\">Скан: «Ведомости Верховного Совета СССР», 1956, № 18, ст. 393, стр. 258</a>.",
    fn9: "Также упомянут в официальном бюллетене государственных актов советского Верховного Совета от <a href=\"https://vedomosti.sssr.su/1989/29/\">1989, № 27, ст. 534</a>, но не отсканирован.",
    fn10: "XIX и XX века были временем активного, документированного изменения границ. Страны и политические образования появлялись и исчезали. Миллионы людей переезжали - добровольно или против своей воли. Поэтому мы сначала геокодировали места рождения лауреатов на основе Викиданных, чтобы показать общее распределение, а затем собрали их в «регионы мест рождения», удобные для визуального сравнения. Далее из указов о премии мы взяли у каждого лауреата страну, представителем которой его объявляли (аффилиацию), и также разделили их на «регионы активной деятельности» на момент премии. После мы сравнили эти «регионы» между собой.",
    fn11: "«2 из 3» - средние две трети списка по возрасту на день объявления: от 16,7-го процентиля (одна шестая с молодого края) до 83,3-го (одна шестая со стороны старших). Пунктир на графике - эти возрасты; средний пунктир - среднее арифметическое.",
    h1: "От Сталинской до Ленинской: советская международная премия «За укрепление мира между народами»",
    opener: "Сорок лет, с 1950 по 1990 год, Советский Союз присуждал собственную премию мира. Она закончилась вместе с государством, которое её давало.",
    intro: "Премии мира присуждают <button type=\"button\" class=\"fn-ref\" id=\"fnref-1\" data-fn=\"1\">самые разные учреждения</button>. Их дают правительства, и их дают религиозные организации, университеты и частные фонды. Одни известны по всему миру, другие известны главным образом тем, кто их получил. Одни длятся всего несколько лет и затем исчезают. Другие присуждают и десятилетия спустя после учреждения. У каждой премии своё определение мира и миростроительства, и каждый наградный комитет судит по своим критериям и <button type=\"button\" class=\"fn-ref\" id=\"fnref-2\" data-fn=\"2\">своим пристрастиям</button>. История ниже - об одной из самых долгих, массовых и важных премий мира XX века.",
    hook: "<p><strong>[черновик] Копипаста из немецкой википедии</strong> Международная Ленинская премия «За укрепление мира между народами» (до 1955 года: Международная Сталинская премия «За укрепление мира между народами») учреждена 20 декабря 1949 года Президиумом Верховного Совета СССР к семидесятилетию Иосифа Сталина. Её присуждали ежегодно в Москве, не более чем десяти человекам.</p><p>Премия считалась ответом Советского Союза на Нобелевскую премию мира, и её присуждал международный комитет. Обычно награждали сразу нескольких человек. Председателем комитета с 1950 по 1973 год был физик Дмитрий Скобельцын, затем до 1987 года онколог Николай Блохин и, наконец, после того как в 1989 году порядок премии изменили, инженер-сварщик Борис Патон.</p><p>В ходе десталинизации название изменили указом Президиума Верховного Совета от 6 сентября 1956 года на Международную Ленинскую премию «За укрепление мира между народами». Всех прежних лауреатов попросили вернуть медали для обмена. После этого лауреатов объявляли уже не в день рождения Сталина в декабре, а обычно 1 мая.</p><p>11 декабря 1989 года Верховный Совет заново установил порядок присуждения премии. Её должны были присуждать раз в два года, а лауреата или лауреатов объявлять в день рождения Ленина, 22 апреля. До распада Советского Союза в 1991 году по новым правилам премию присудили только ещё один раз.</p>",
    coldWarEssay: "<p><strong>[черновик] один абзац про идеологический контекст: указ говорит о «мире без пристрастий», Запад видит инструмент влияния; зеркальное недоверие к Нобелю. Зачем: сдвиг от «что это» к «как это читали в холодной войне» перед тем, как идти в Who they were.</strong> Учредительный документ объявил премию наградой людям, которые способствовали укреплению мира и боролись против поджигателей войны. Он заявлял о свободе от политических, религиозных, расовых и иных пристрастий. Однако по мере того как во всё новых театрах глобального противостояния, известного как холодная война, вспыхивали всё новые «пожары», капиталистический блок стал представлять советскую премию мира орудием идеологического влияния коммунистического блока. Однозначная связь с ведущим игроком противоположного лагеря - премию учредила советская законодательная власть и она же формировала международный комитет для рассмотрения номинаций - не смягчала враждебности. Примечательно, что очень похожее недоверие существовало и по другую сторону «железного занавеса» в отношении главной западной награды - Нобелевской премии мира.</p>",
    occEssay: "<p><strong>[нейрослоп] кто по роду публичной жизни: 64 statesmen / 49 culture + остальные; 27 женщин и где они стоят.</strong> Указ 1949 года назначает премию гражданам любой страны за борьбу против поджигателей войны. Облака показывают, из какой публичной жизни эти люди попали в список.</p><p>Из 161 человека с портретами в этом рассказе 64 отнесены к государственным деятелям и 49 к деятелям культуры. Вместе они составляют большую часть списка. Ученых 15, общественных деятелей 16, религиозных деятелей 10, деятелей рабочего движения 7. Женщин 27. Двенадцать из них стоят в облаке государственных деятелей, семь среди общественных деятелей. В культурном облаке женщин четыре, и столько же среди ученых. Среди религиозных деятелей и в рабочем движении женщин нет.</p>",
    yearEssay: "<p><strong>[нейрослоп] обещание 5–10 в год держится только в начале; потом столбцы ниже, мультилетние когорты; дыры 1987–89; женщины по годам.</strong> Указ 1949 года обещал от пяти до десяти премий в год. Столбики держат это обещание только вначале.</p><p>На 1950-1955 годы приходятся шесть полных лет и 45 человек. Самый короткий из этих столбиков насчитывает шесть человек, а в 1953 году столбик доходит до десяти, до потолка, который указ сам себе поставил. С 1956 года премия не прерывается, но столбики становятся ниже, часто в четыре или пять человек, а с конца 1960-х одна группа часто покрывает два года. Промежуток 1980-1982 покрывает три года. Всего групп двадцать девять. Одна из них, за 1990 год, состоит из одного человека. Отдельной группы за 1987, 1988 и 1989 год на портретных графиках нет.</p><p>Женщины в премии с первого года: в 1950-м их трое из семи. Дальше целые годы проходят без них. Плотнее всего они стоят в группе 1977-1978 годов: четыре из шести. Среди лауреатов сталинских лет женщин 10 из 45, среди более поздних с портретами 17 из 116.</p>",
    renameEssay: "<p><strong>[нейрослоп] мост к карусели «Правды»: смерть Сталина → культ личности → переименование; что указ 1956 делает и чего не делает.</strong> На графике 1956 год не пустой. В этой группе семь человек с портретами, и в списке они уже идут как лауреаты Ленинской премии. Между смертью Сталина и переименованием - около трёх лет «Правды», порядка тысячи номеров. Карусель начинается с сообщения о смерти и дальше идёт через обычные полосы уже начавшейся партийной борьбы: кризис лидерства, конфликт взглядов и планов - стратегий в политике и экономике. Рисунок знаком - не повтор, а рифма: как Второй триумвират после смерти Цезаря (Октавиан, Антоний, Лепид) или термидорианский переворот во Франции после казни Робеспьера. История не повторяется, но часто рифмуется. Для этой истории почти вся карусель - шум. Важны два кадра: 2 июля 1956 года газета печатает постановление ЦК «О преодолении культа личности и его последствий»; в сентябре премия меняет имя и портрет на медали.</p><p>Указ о переименовании датирован 6 сентября 1956 года. Он не учреждает новую премию и не закрывает старую. Первая фраза объясняет переименование пожеланиями комитетов. Сумма не меняется: по-прежнему 100 тысяч рублей. Пункт 3 распространяет на лауреатов 1950-1955 годов только диплом и медаль, подпункты «а» и «б», и не распространяет на них денежную часть. Прежних лауреатов, как уже сказано выше, просили вернуть медаль для обмена: на старой портрет Сталина, на новой портрет Ленина. Указ по-прежнему говорит «ежегодно» и «до десяти». Ни один столбик после 1953 года до десяти не доходит.</p>",
    destalinLabel: "Десталинизация в «Правде», 1953-1956",
    destalinNext: "Дальше",
    destalinPrev: "Назад",
    destalinWhy: "Но почему?",
    destalinWhatNext: "Что было дальше?",
    destalinAskDeath: "В чём она была выражена?",
    destalinAskBeria: "Что было дальше?",
    destalinAskMalenkov: "Что было дальше?",
    destalinAskCult: "Как это повлияло на премию?",
    destalinAskRename: "Но почему?",
    destalinClickHint: "нажмите, чтобы увидеть",
    destalinCapDeath: "3,5 года назад умер Сталин, совмещавший роли главы партии и главы правительства. Началась борьба за власть среди «коллектива» элит",
    destalinCapBeria: "Через 4 месяца снимают Берию, главу МВД и органов госбезопасности, прежде НКВД (вскоре расстрелян)",
    destalinCapMalenkov: "Через 2 года с поста главы правительства уходит Маленков",
    destalinCapCult: "За три года власть консолидирует Хрущёв, глава правящей партии; он же говорит о культе личности Сталина. Ещё через полтора года он совместит на себе обе роли Сталина",
    destalinCapRename: "6 сентября 1956 премию переименовали из сталинской в ленинскую",
    destalinDeathScanAlt: "«Правда», 6 марта 1953 г., стр. 1. Сообщение о смерти И. В. Сталина.",
    destalinDeathSide: "Увеличить сообщение о смерти",
    destalinDeathSource: "Первая полоса «Правды» с сообщением о смерти И. В. Сталина, включая медицинское заключение. <a href=\"https://archive.org/details/195365_1389\" title=\"«Правда», 6 марта 1953 г., № 65 (12633), стр. 1\">Скан номера</a>.",
    destalin1953191ScanAlt: "«Правда», 10 июля 1953 г., стр. 1. Сообщение о снятии Берии.",
    destalinBeriaSide: "Увеличить сообщение о Берии",
    destalin1953191Source: "Первая полоса «Правды» с сообщением ЦК и указом Президиума о снятии Л. П. Берии. <a href=\"https://archive.org/details/1953191_3088\" title=\"«Правда», 10 июля 1953 г., № 191 (12759), стр. 1\">Скан номера</a>.",
    destalin1955040ScanAlt: "«Правда», 9 февраля 1955 г., стр. 1. Освобождение Маленкова от обязанностей Председателя Совета Министров.",
    destalinMalenkovSide: "Увеличить сообщение об отставке Маленкова",
    destalin1955040Source: "Первая полоса «Правды» с заседанием Верховного Совета, принявшим заявление Г. М. Маленкова об освобождении от обязанностей Председателя Совета Министров. <a href=\"https://archive.org/details/195540_9158\" title=\"«Правда», 9 февраля 1955 г., № 40 (13338), стр. 1\">Скан номера</a>.",
    destalinCultScanAlt: "«Правда», 2 июля 1956 г., стр. 1. Постановление ЦК о преодолении культа личности.",
    destalinCultSide: "Увеличить заголовок постановления",
    destalinCultSource: "Первая полоса «Правды» с постановлением ЦК о преодолении культа личности. <a href=\"https://archive.org/details/1956184_2372\" title=\"«Правда», 2 июля 1956 г., № 184 (13847), стр. 1\">Скан номера</a>.",
    ageEssay: "<p><strong>[нейрослоп] средний ~60; мало молодых; премия = уже состоявшиеся биографии.</strong> Указ говорит о выдающихся заслугах. На графике возраста эти заслуги принадлежат долгой публичной жизни. Средний возраст около шестидесяти лет, и пунктир стоит примерно там. Моложе сорока только восемь человек. Семидесяти пяти и старше двадцать один человек. Основная масса списка между этими краями: 70 человек от 40 до 59 лет и 62 человека от 60 до 74.</p><p>Женщины в среднем немного моложе мужчин: около 57 лет против около 61. Разрыв небольшой. И в этом премия читается как список уже состоявшихся общественных биографий. Самых молодых и самых старых называет строка под этим абзацем. Важнее не край, а то, как пуст левый конец шкалы.</p>",
    mapEssay: "<p><strong>[нейрослоп] география рождений vs страна в указе; почему «регионы», а не только точки.</strong> Тот же указ говорит: граждане любой страны, независимо от политических, религиозных и расовых различий. Карта проверяет географию в этой фразе и не проверяет остальное. Рождение не есть гражданство и не есть страна, от которой человека выдвинули. Будь премия домашней почестью Советского Союза, рождения сгустились бы там.</p><p>Они сгустились в других местах. Больше всего записанных рождений во Франции, 12, затем в Германии, 12, в США, 9, и в Индии, 6. Германия в файле одна подпись, без деления на восточную и западную. Россия и Украина вместе дают восемь рождений. Других советских республик среди стран рождения нет. Названных стран рождения больше пятидесяти, так что список широкий. У каждого записанного рождения есть координаты на карте. Мир этой премии - по большей части мир людей, родившихся вне государства, которое её подписало.</p>",
    decree: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Указ</p><p>Президиума Верховного Совета СССР</p><p>Об учреждении международных</p><p>Сталинских премий</p><p>«За укрепление мира между народами»</p></header><div class=\"ukaz-body\"><p>1. Учредить международные Сталинские премии «За укрепление мира между народами».</p><p>Премии присуждаются гражданам любой страны мира, независимо от их политических, религиозных и расовых различий, за выдающиеся заслуги в деле борьбы против поджигателей войны и за укрепление мира.</p><p>2. Установить, что лица, награждаемые международной Сталинской премией, получают:</p><ul class=\"ukaz-items\"><li>а) диплом лауреата международной Сталинской премии;</li><li>б) золотую нагрудную медаль с изображением И. В. Сталина;</li><li>в) денежную премию в размере 100 тысяч рублей.</li></ul><p>3. Установить, что международные Сталинские премии «За укрепление мира между народами» присуждаются ежегодно в количестве от 5 до 10 премий специальным Комитетом по международным Сталинским премиям, образуемым Президиумом Верховного Совета СССР из представителей демократических сил различных стран мира.</p><p>4. Присуждение премий производить в день рождения Иосифа Виссарионовича Сталина - 21 декабря каждого года.</p><p>Первые премии присудить в 1950 году.</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-sign\">Председатель Президиума Верховного Совета СССР <span class=\"ukaz-who\">Н. ШВЕРНИК.</span></p><p class=\"ukaz-sign\">Секретарь Президиума Верховного Совета СССР <span class=\"ukaz-who\">А. ГОРКИН.</span></p><p class=\"ukaz-place\">Москва, Кремль. 20 декабря 1949 г.</p></footer>",
    seeOriginal: "Увидеть оригинал",
    seeText: "Увидеть расшифровку",
    decreeAnnotTitle: "Об учреждении международных Сталинских премий «За укрепление мира между народами»",
    decreeAnnotAnyone: "…гражданам любой страны мира, независимо от их политических, религиозных и расовых различий, за выдающиеся заслуги в деле борьбы против поджигателей войны и за укрепление мира.",
    decreeAnnotGifts: "…золотую нагрудную медаль; денежную премию в размере 100 тысяч рублей.",
    decreeAnnotBirthday: "Присуждение премий производить в день рождения Иосифа Виссарионовича Сталина - 21 декабря каждого года.",
    renameAnnotTitle: "О переименовании международных Сталинских премий в международные Ленинские премии «За укрепление мира между народами»",
    renameAnnotMedal: "…золотую нагрудную медаль с изображением В. И. Ленина; денежную премию в размере 100 тысяч рублей.",
    renameAnnotExchange: "П.п. а) и б) § 2 - диплом и медаль, без денег - распространить также на получивших премию в 1950-1955 гг.",
    renameAnnotTen: "…присуждаются ежегодно в количестве до 10 премий Комитетом по международным Ленинским премиям.",
    destalinAnnotDeath: "5 марта в 9 час. 50 минут вечера после тяжелой болезни скончался Председатель Совета Министров … Иосиф Виссарионович СТАЛИН.",
    destalinAnnotBeria: "…заслушав и обсудив доклад тов. Маленкова Г. М. о преступных антипартийных и антигосударственных действиях Л. П. Берия, направленных на подрыв Советского государства в интересах иностранного капитала…",
    destalinAnnotMalenkov: "Верховный Совет СССР принял заявление тов. Маленкова Г. М. и освободил его от обязанностей Председателя Совета Министров СССР.",
    destalinAnnotCult: "О преодолении культа личности и его последствий",
    decreeScanAlt: "«Правда», 21 декабря 1949 г., стр. 2. Указ отмечен в левой колонке сверху.",
    decreeSide: "Увеличить указ",
    decreePage: "Вся полоса",
    decreeSource: "Вторая страница «Правды», официальной газеты советской компартии, выпуск посвящённый 70-летию И. Сталина с напечатанным <button type=\"button\" class=\"fn-ref\" id=\"fnref-3\" data-fn=\"3\">указом об учреждении советской премии мира</button>.",
    rename: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Указ</p><p>Президиума Верховного Совета СССР</p><p>О переименовании международных</p><p>Сталинских премий</p><p>в международные Ленинские премии</p><p>«За укрепление мира между народами»</p></header><div class=\"ukaz-body\"><p>1. Учитывая пожелания Комитетов по международным Сталинским премиям<sup>1</sup>, переименовать международные Сталинские премии в международные Ленинские премии «За укрепление мира между народами».</p><p>2. Установить, что лица, награждаемые международной Ленинской премией, получают:</p><ul class=\"ukaz-items\"><li>а) диплом лауреата международной Ленинской премии;</li><li>б) золотую нагрудную медаль с изображением В. И. Ленина;</li><li>в) денежную премию в размере 100 тысяч рублей.</li></ul><p>3. П. п. а) и б) § 2 настоящего Указа распространить также и на лиц, получивших Международную премию «За укрепление мира между народами» в период 1950-1955 гг.</p><p>4. Установить, что международные Ленинские премии «За укрепление мира между народами» присуждаются ежегодно в количестве до 10 премий Комитетом по международным Ленинским премиям.</p><p>5. Порядок выдвижения кандидатов на международные Ленинские премии «За укрепление мира между народами» и условия присуждения этих премий разрабатывает и публикует Комитет по международным Ленинским премиям.</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Москва, Кремль. 6 сентября 1956 г.</p></footer><p class=\"ukaz-note\"><sup>1</sup> Были учреждены Указом Президиума Верховного Совета СССР от 20 декабря 1949 г. («Ведомости Верховного Совета СССР», 1949, № 66).</p>",
    renameScanAlt: "«Правда», 8 сентября 1956 г., стр. 1. Указ о переименовании отмечен слева внизу.",
    renameSource: "На снимке полоса «Правды» с напечатанным указом о <button type=\"button\" class=\"fn-ref\" id=\"fnref-8\" data-fn=\"8\">переименовании премии</button>. <a href=\"https://archive.org/details/1956252_3945\" title=\"«Правда», 8 сентября 1956 г., № 252 (13915), стр. 1\">Скан номера</a>.",
    rename1989Essay: "<p><strong>[нейрослоп] короткий: постановление 11.12.1989; под новым именем только Мандела; дальше распад.</strong> Постановление датировано 11 декабря 1989 года. Полный текст - в другом месте, и это больше, чем переименование.</p><p>Под новым именем премию присудили только один раз: Манделе, за 1990 год. На следующий год Союз распался.</p>",
    rename1989: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Постановление</p><p>Президиума Верховного Совета СССР</p><p>от 11 декабря 1989 г. № 905-1</p><p>О Международной Ленинской премии мира</p></header><div class=\"ukaz-body\"><p class=\"ukaz-note\"><em>«Правда»</em>, 12 декабря 1989 г.: «По сообщению Комитета Верховного Совета СССР по международным делам, с которым выступил А. С. Дзасохов, рассмотрен вопрос о международной Ленинской премии мира. Утверждены новый статус премии и положение о Комитете по международным Ленинским премиям мира.»</p><p>Рассмотрев предложение Комитета Верховного Совета СССР по международным делам о преобразовании международной Ленинской премии «За укрепление мира между народами» и совершенствовании практики ее присуждения с учетом современного этапа движения широких общественных сил за выживание человечества, строительство безъядерного и ненасильственного мира, утверждение в международных делах нового политического мышления, Президиум Верховного Совета СССР постановляет:</p><p>1. Считать целесообразным впредь именовать международную Ленинскую премию «За укрепление мира между народами» международной Ленинской премией мира.</p><p>2. Утвердить Статут международной Ленинской премии мира.</p><p>3. Утвердить Положение о Комитете по международным Ленинским премиям мира.</p><p>4. Считать утратившими силу:</p><ul class=\"ukaz-items\"><li>Указ Президиума Верховного Совета СССР от 6 сентября 1956 года «О международных Ленинских премиях «За укрепление мира между народами»» в редакции Указов от 15 февраля 1980 года и 26 ноября 1986 года;</li><li>Указ Президиума Верховного Совета СССР от 22 апреля 1957 года «Об утверждении диплома и золотой нагрудной медали лауреата международной Ленинской премии «За укрепление мира между народами»» в редакции Указа от 15 февраля 1980 года;</li><li>Постановление Президиума Верховного Совета СССР от 22 апреля 1966 года «О Комитете по международным Ленинским премиям «За укрепление мира между народами»» в редакции Указов от 15 февраля 1980 года и 26 ноября 1986 года.</li></ul></div><header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Из статута</p><p>Международной Ленинской премии мира</p><p>(утверждён тем же постановлением)</p></header><div class=\"ukaz-body\"><p>1. Международная Ленинская премия мира присуждается гражданам любой страны независимо от их политических взглядов, национальности, расы, вероисповедания и общественного положения за выдающиеся заслуги в деятельности, направленной на предотвращение ядерной катастрофы, прекращение гонки вооружений и достижение разоружения, обеспечение всеобщей безопасности, строительство безъядерного и ненасильственного мира, укрепление международного сообщества на принципах нового политического мышления, а также за вклад в борьбу за общечеловеческие интересы и ценности.</p><p>3. Кандидатов на соискание премии могут выдвигать: правительства; академии наук; ассоциации научных работников; союзы писателей, журналистов, художников, композиторов; объединения юристов; женские и молодежные ассоциации и организации; инициативные группы; национальные и международные общественные фонды, организации и движения; научные и исследовательские центры, институты и учреждения; учебные заведения.</p><p>7. … Решение Комитета о присуждении премии публикуется в печати в день рождения В. И. Ленина - 22 апреля соответствующего года.</p><p>9. Лица, удостоенные Международной Ленинской премии мира, получают: диплом лауреата Международной Ленинской премии мира; золотую нагрудную медаль с изображением В. И. Ленина; денежную часть премии в размере 50 тысяч рублей или эквивалентную сумму в иностранной валюте. …</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Москва, Кремль. 11 декабря 1989 г.</p></footer>",
    rename1989ScanAlt: "«Правда», 12 декабря 1989 г., стр. 1. Заметка о заседании Президиума отмечена в правой колонке сверху.",
    rename1989Source: "На снимке полоса «Правды» с сообщением о заседании Президиума на следующий день после постановления; детали не печатают. Полный текст постановления и утверждённого им статута - в другом месте. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Расшифровка постановления и статута</a>. <a href=\"https://archive.org/details/1989346_4216\" title=\"«Правда», 12 декабря 1989 г., № 346 (26064), стр. 1\">Скан номера</a>. <a href=\"https://vedomosti.sssr.su/1989/29/\">«Ведомости Съезда народных депутатов СССР и Верховного Совета СССР», 1989, № 27, ст. 534</a>.",
    n1: "Рис. 1.",
    hAll: "Кто получил премию",
    capAll: "Кто получил премию",
    heroLineGender: "мужчины и женщины",
    heroLineParty: "партийные и беспартийные",
    heroLineFaith: "из разных мировых религий",
    heroLineWorld: "из каждой части света",
    heroScrubAria: "Прокрутка рис. 1. Засечка отмечает переход от портретов к голубю.",
    n2: "Рис. 2.",
    capPress: "(После)военный мир, в котором учреждали премию",
    n2a: "Хроника 1.",
    capFounding: "Указ, которым учреждали премию",
    pressScrubAria: "Прокрутка рис. 2. Засечки отмечают каждый заголовок.",
    hOcc: "Кем они были",
    capOcc: "Чем они занимались, если кратко?",
    capOccWorld: "Из какого «мира» они были?",
    hDrafts: "Черновые идеи",
    draftsParkNote: "Отложено сюда, пока решаем, что войдёт в основной рассказ.",
    draftsList: "<ul><li>Иллюстрация данных, которые у нас уже есть - сетка сканов из «Правды».</li><li>Двое отказались от денежной награды.</li><li>Динамика и общий призовой фонд премии в долларах или в долларах на сегодня (указы называют денежную премию; также денежная реформа и деноминация 1961).</li><li>Состав или география международного комитета, решавшего, кого награждать - полные данные примерно по 5–15 из около 30 членов; председатель комитета, вероятно, известен по всем годам.</li><li>Что-нибудь про заголовки расширенных газетных статей, описывающих всех лауреатов: «ЛАУРЕАТЫ МЕЖДУНАРОДНЫХ СТАЛИНСКИХ ПРЕМИЙ МИРА», «ВЫДАЮЩИЕСЯ БОРЦЫ ЗА МИР», «В АВАНГАРДЕ БОРЦОВ ЗА МИР», «В ПЕРВЫХ РЯДАХ БОРЦОВ ЗА МИР», «СЛАВНЫЕ БОРЦЫ ЗА МИР И ДРУЖБУ МЕЖДУ НАРОДАМИ», «РАДИ МИРА И ЖИЗНИ НА ЗЕМЛЕ», «Люди с пламенными сердцами» и т. д.</li><li>К призракам: коротко описать, что была ещё премия Всемирного совета / конгресса мира, что этот комитет также выдавал свои медали, и что иностранцам давали государственные награды - например <a href=\"https://ru.wikipedia.org/wiki/%D0%9E%D1%80%D0%B4%D0%B5%D0%BD_%D0%94%D1%80%D1%83%D0%B6%D0%B1%D1%8B_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BE%D0%B2\">Орден Дружбы народов</a> - из-за которых имя может попасть во вторичные списки без указа о Ленинской премии мира.</li><li>Отложено на потом: <a href=\"https://cyberleninka.ru/article/n/holodnaya-voyna-s-modernizmom-mezhdunarodnaya-stalinskaya-premiya-v-kontekste-zapadno-sovetskih-literaturnyh-vzaimodeystviy-perioda/viewer\">«Холодная война с модернизмом…» (КиберЛенинка)</a> - там есть несколько примеров данных из российского архива.</li></ul>",
    draftStampStalinAlt: "Почтовая марка СССР с медалью Международной Сталинской премии мира.",
    draftStampLeninAlt: "Почтовая марка СССР с медалью Международной Ленинской премии мира.",
    draftMedalBaBefore: "Сталин, 1953",
    draftMedalBaAfter: "Ленин, 1976",
    draftMedalBaAria: "Сравнение медали Сталина и медали Ленина. Тяните, чтобы перейти от одной к другой.",
    draftMedalBaCap: "Медали совмещены: Сталинская премия на марке 1953 года (CPA 1717) и Ленинская на марке 1976 года (CPA 4606). Проведите по портрету. Указ 1956 года меняет лицо на медали.",
    hWorlds: "Миры холодной войны (черновик)",
    worldsParkNote: "Отложено сюда, пока решаем, вписываются ли они в основной рассказ.",
    splitNextAria: "Следующая группировка",
    splitNextToWorld: "Показать миры холодной войны",
    splitNextToWork: "Показать занятия",
    yearColorNextAria: "Следующая окраска",
    yearColorNextToWorld: "Окрасить по миру холодной войны",
    yearColorNextToGender: "Окрасить по полу",
    world_first: "«Первый мир»",
    world_second: "«Второй мир»",
    world_third: "«Третий мир»",
    srcOcc: "Один главный класс на человека. Женщины ближе к центру своего облака.",
    srcOccWorld: "Каждое облако - чтение WINNER_COUNTRY по трём мирам холодной войны: «Первый мир» = сфера США / Запада, «Второй мир» = советская / социалистическая сфера, «Третий мир» = остальные. При двух странах берётся первая. Женщины ближе к центру своего облака. Источник: laureates.csv.",
    n3: "Рис. 3.",
    n3a: "Рис. 3а.",
    n3b: "Рис. 3б.",
    capOccRain: "Кем их представили в указе о награждении",
    srcOccRain: "Строки о занятиях из указов о присуждении, опубликованных в «Правде», и из подписей к портретам.",
    srcOccFlock: "Каждый шестиугольник - один лауреат. Женщины ближе к центру.",
    capOccChord: "Победители многогранны",
    srcOccChord: "На стеблях - люди, которых «Правда» отнесла к двум классам.",
    occStackRain: "Указы были довольно ёмкие. «Совершенство достигается не тогда, когда уже нечего прибавить, а когда уже ничего нельзя отнять».",
    occStackClouds: "Попробуем их классифицировать и показать <button type=\"button\" class=\"fn-ref\" id=\"fnref-4\" data-fn=\"4\">группами</button>.",
    occStackChord: "Однако, для 41% лауреатов <button type=\"button\" class=\"fn-ref\" id=\"fnref-5\" data-fn=\"5\">одного класса мало</button>.",
    occStackCivic: "В то же время, 61 из 66 человек с несколькими классами также названы «общественными деятелями» - этот ярлык добавляли чаще всего. Вероятно, бюрократический язык указов не может уместить истории жизни.",
    occStackTriple: "У двоих сразу три класса. Это сложно показать визуально, но они ученые, государственные, общественные, и культурные деятели.",
    occStackHide: "(скрыть)",
    occStackShow: "(открыть\nисторию)",
    occChordAria: "Гекс-диаграмма в форме цветка: общественные деятели в центре, пять других классов - лепестки, стебли - люди сразу из двух классов.",
    occChordHint: "Из {m} лауреатов, которых «Правда» описала двумя классами, {c} - ещё и «общественные деятели»: этот ярлык газета чаще всего добавляла к основной профессии.",
    occChordBridge: "{n} человек в хабах пересечений",
    occChordPair: "{a} ∩ {b}: {n}",

    hYear: "Когда присуждали премию",
    capYear: "В каких годах они были награждены?",
    capYearSpan: "Один год или промежуток?",
    yearSlipSpan: "Иногда указ называет один год, иногда два или три. Квадрат тянется на эти годы. Штриховка отмечает промежуток.",
    yearSlipAnnounce: "Квадрат остаётся на годе из указа. Лента падает к дню, когда премию объявили. Чем больше ромб, тем больше людей назвали вместе.",
    yearScrubAria: "Прокрутка рис. 4. Засечки отмечают каждую смену.",
    srcYear: "Каждый столбик - одна группа премии, на середине года или промежутка в указе. Женщины внизу столбика. Сталинская премия идет по 1955 год. С 1956 года это Ленинская премия, а 1990 год - единственная Ленинская премия мира. Источник: laureates.csv.",
    srcYearWorld: "Каждый столбик - одна группа премии, на середине года или промежутка в указе. Знаки окрашены по трём мирам холодной войны из WINNER_COUNTRY: «Первый мир» = сфера США / Запада, «Второй мир» = советская / социалистическая сфера, «Третий мир» = остальные. «Первый мир» внизу столбика. Источник: laureates.csv.",
    srcYearSpan: "Группы за несколько лет растянуты на годы из указа; штриховка отмечает эти промежутки. Однолетние премии остаются квадратом. Женщины по-прежнему внизу столбика. Источник: laureates.csv.",
    srcYearSpanWorld: "Группы за несколько лет растянуты на годы из указа; штриховка отмечает эти промежутки. Окраска по миру холодной войны сохраняется. «Первый мир» внизу столбика. Источник: laureates.csv.",
    yearAriaWorld: "Лауреаты по году премии. Каждый квадрат - один человек, цвет - мир холодной войны.",
    n4: "Рис. 4.",
    n4a: "Рис. 4а.",
    n5: "Хроника 2.",
    capDestalin: "От Сталинской к Ленинской в «Правде»",
    capAnnounce: "Когда объявляли каждую премию?",
    announcePrize: "Год(-ы) премии",
    announceDate: "Дата объявления",
    announcePravda: "Выпуск «Правды» (если другой день)",
    announceNoteLabelAnnual: "ежегодно",
    announceNoteLabelRename: "+2 года",
    announceNoteLabelBiennial: "…раз в два года…",
    announceNoteLabelGap3: "+3 года",
    announceNoteLabelPerestroika: "+3 года",
    announceNoteAnnualStalin: "С 1951 по 1955 год сталинские премии объявляли в декабре того же года, что назван в указе.",
    announceNoteRename: "После смерти Сталина около двух лет паузы, пока премия снова не устаканивается уже под именем Ленина; группу 1956 года объявляют только в начале 1958-го.",
    announceNoteAnnualLenin: "До середины 1960-х Ленинские премии обычно объявляли около 1 мая за предыдущий год.",
    announceNoteBiennial: "С конца 1960-х одна группа часто покрывает два года. В правилах эту практику запишут только в постановлении 1989 года.",
    announceNoteGap3: "Группа 1980-1982 называет три года в одном указе - самый широкий промежуток на графике.",
    announceNotePerestroika: "В разгар перестройки премия затихает и возвращается ещё раз в 1990-м - примерно три года от последней обычной группы.",
    announceAria: "Две параллельные оси времени. Вверху - год или промежуток в указе. Внизу - день объявления. Ленты соединяют присуждение с объявлением; размер ромба - число людей.",
    srcAnnounce: "Квадраты сверху - лауреаты на годах из указа. Ленты падают от этих годов к дню объявления; размер ромба - число людей в объявлении. Источник: laureates.csv.",
    hAge: "Сколько им было лет",
    capAge: "Сколько им было лет, когда их наградили?",
    agesScrubAria: "Прокрутка рис. 6. Засечки отмечают смену фокуса.",
    srcAge: "Каждая точка - один лауреат, по точному возрасту на день объявления, без округления до целого года. Если день рождения неизвестен, точка остаётся на целом годе. Цвет - пол. Источник: laureates.csv.",
    n6: "Рис. 6.",
    n6a: "Рис. 6а.",
    capBand: "2 из 3",
    bandAria: "Тот же рой возрастов, что на рис. 6. Средние две трети списка в цвете и с кольцом; хвосты приглушены. Пунктир - средний возраст и границы этой полосы.",
    srcBand: "Тот же рой возрастов, что на рис. 6. Средние две трети списка в цвете и с кольцом; хвосты приглушены. Пунктир - средний возраст и границы этой полосы (примерно 16,7% и 83,3%). Цвет - пол. Источник: laureates.csv.",
    n6b: "Рис. 6б.",
    capYoung: "До 35 лет",
    youngAria: "Тот же рой возрастов, что на рис. 6. До 35 лет включительно (с округлением) остаются в цвете и с кольцом; остальные приглушены.",
    srcYoung: "Тот же рой возрастов, что на рис. 6. Для порога возраст округляется до целых лет: 35 и младше остаются в цвете и с кольцом; остальные бледнеют. Источник: laureates.csv.",
    n6c: "Рис. 6в.",
    capOld: "85 лет и старше",
    oldAria: "Тот же рой возрастов, что на рис. 6. 85 лет и старше (с округлением) остаются в цвете и с кольцом; остальные приглушены.",
    srcOld: "Тот же рой возрастов, что на рис. 6. Для порога возраст округляется до целых лет: 85 и старше остаются в цвете и с кольцом; остальные бледнеют. Источник: laureates.csv.",
    n6d: "Рис. 6г.",
    capPosthumous: "Кого наградили посмертно?",
    posthumousYes: "Посмертно",
    posthumousNo: "При жизни",
    posthumousAria: "Тот же рой возрастов, что на рис. 6. Посмертные лауреаты остаются в цвете и с кольцом; остальные приглушены.",
    srcPosthumous: "Тот же рой возрастов, что на рис. 6. Посмертно - если так сказано в указе, или если год смерти раньше года объявления. Источник: laureates.csv; формулировка указа в pravda_occupations.js.",
    n6e: "Рис. 6д.",
    capCentury: "Кто родился в XIX веке?",
    centuryYes: "Родились в XIX веке",
    centuryNo: "Родились в XX веке",
    centuryAria: "Тот же рой возрастов, что на рис. 6. Родившиеся до 1900 года остаются в цвете и с кольцом; остальные приглушены.",
    srcCentury: "Тот же рой возрастов, что на рис. 6. Знаки с годом рождения до 1900 остаются в цвете; остальные бледнеют. Источник: laureates.csv (WINNER_BIRTH_year).",
    n6f: "Рис. 6е.",
    capDied21: "Кто умер в XXI веке?",
    died21Yes: "Умерли в XXI веке",
    died21No: "Умерли раньше или ещё живы",
    died21Aria: "Тот же рой возрастов, что на рис. 6. Умершие в 2000 году и позже остаются в цвете и с кольцом; остальные приглушены.",
    srcDied21: "Тот же рой возрастов, что на рис. 6. Знаки с годом смерти 2000 и позже остаются в цвете; остальные бледнеют. Источник: laureates.csv (WINNER_DEATH_year).",
    n6g: "Рис. 6ж.",
    capAlive: "А сколько из них живы сегодня?",
    aliveYes: "Живы сегодня",
    aliveNo: "Умерли",
    aliveAria: "Тот же рой возрастов, что на рис. 6. Умершие лауреаты приглушены; живой знак остаётся в цвете и с кольцом.",
    srcAlive: "Тот же рой возрастов, что на рис. 6. Знаки без записанной даты смерти остаются в цвете; остальные бледнеют. Живы сегодня - WINNER_BIO_living из laureates.csv (нет даты смерти в Викиданных). Источник: laureates.csv.",
    n7: "Хроника 3.",
    capRename1989: "От «За укрепление мира между народами» к Международной Ленинской в «перестройку»",
    rename1989Label: "Переписывание премии в 1989 году",
    rename1989Side: "Увеличить заметку",
    rename1989UkazSide: "Увеличить постановление",
    rename1989StatuteSide: "Увеличить статут",
    rename1989AnnotTitle: "…рассмотрен вопрос о международной Ленинской премии мира. Утверждены новый статус премии и положение о Комитете…",
    rename1989AnnotHeader: "Президиум Верховного Совета СССР. Постановление от 11 декабря 1989 г. № 905-1. О Международной Ленинской премии мира",
    rename1989AnnotThinking: "…её присуждения с учетом современного этапа движения широких общественных сил за выживание человечества, строительство безъядерного и ненасильственного мира, утверждение в международных делах нового политического мышления…",
    rename1989AnnotRename: "1. Считать целесообразным впредь именовать международную Ленинскую премию «За укрепление мира между народами» международной Ленинской премией мира.",
    rename1989AnnotIdeology: "…за выдающиеся заслуги в деятельности, направленной на предотвращение ядерной катастрофы, прекращение гонки вооружений и разоружение, обеспечение всеобщей и равной безопасности, строительство безъядерного и ненасильственного мира, укрепление взаимопонимания и сотрудничества между народами; за реальный вклад в утверждение нового политического мышления, в демилитаризацию, демократизацию и гуманизацию международных отношений на основе общепринятых норм морали и права, в решение глобальных проблем современности; за активную миротворческую деятельность и неустанную борьбу в защиту общечеловеческих интересов и ценностей.",
    rename1989AnnotGroups: "3. Соискателями премии могут быть: граждане любой страны независимо от политических взглядов и мировоззренческих позиций; инициативные группы; национальные и международные общественные фонды, организации и движения; научные и исследовательские центры, институты и учреждения, учебные заведения.",
    rename1989AnnotApril: "…публикуется в печати в день рождения В. И. Ленина - 22 апреля…",
    rename1989AnnotCash: "…золотая медаль с изображением В. И. Ленина и денежная часть премии в размере 50 тысяч рублей или эквивалентная сумма в иностранной валюте.",
    rename1989CapPravda: "К концу 1989 года страна уже была глубоко в «перестройке»: дефицит, политическая нестабильность и внутренний кризис. «Правда» напечатала только короткую заметку, но изменение в политике и обществе не обошли и премию стороной",
    rename1989AskPravda: "А что там сказано?",
    rename1989CapUkaz: "Постановление переименовывает премию и формулирует новую идею - движение масс за выживание человечества, строительство безъядерного мира без насилия, новое политическое мышление. Также впервые появляется и довольно широкий статут о премии",
    rename1989AskUkaz: "А что в статуте?",
    rename1989CapStatute: "Статут поясняет идею из постановления, говоря о равной безопасности, укреплении взаимопонимания, демилитаризации, демократизации, общей морали и праве, глобальных проблемах. Также говорит, что премию теперь могут получать группы людей и организации",
    rename1989AskStatute: "А что написала «Правда»?",
    rename1989ScanAlt: "«Правда», 12 декабря 1989 г., стр. 1. Заметка о заседании Президиума отмечена в правой колонке сверху.",
    rename1989UkazScanAlt: "Постановление Президиума Верховного Совета СССР от 11 декабря 1989 г. № 905-1 о Международной Ленинской премии мира.",
    rename1989StatuteScanAlt: "Статут Международной Ленинской премии мира, утверждён 11 декабря 1989 г.",
    rename1989PravdaSource: "Первая полоса «Правды» с короткой заметкой о заседании Президиума. Детали не печатают. <a href=\"https://archive.org/details/1989346_4216\" title=\"«Правда», 12 декабря 1989 г., № 346 (26064), стр. 1\">Скан номера</a>.",
    rename1989UkazSource: "Постановление о <button type=\"button\" class=\"fn-ref\" id=\"fnref-9\" data-fn=\"9\">последнем изменении премии</button>. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Полный текст</a>.",
    rename1989StatuteSource: "Статут Международной Ленинской премии мира, утверждён тем же постановлением. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Полный текст статута</a>.",
    n8: "Рис. 8.",
    n9: "Рис. 9.",
    hMap: "Откуда они родом",
    capMapSeq: "Откуда они родом?",
    mapSeqAria: "Карта Меркатора в три стадии: сырое распределение мест рождения, затем агрегация по регионам рождения, затем агрегация по региону «Правды». Скролл по фигуре ведёт стадии. Кто сменил регион, заливается красным.",
    occScrubAria: "Перемотка рис. 3: строки указа, все вместе, группы занятий, пересечения классов",
    mapSeqScrubAria: "Перемотка анимации рис. 8: рождения, регионы, «Правда»",
    mapSeqCard1Title: "Где они родились?",
    mapSeqCard1Body: "Каждый кружок - место рождения.",
    mapSeqCard2Title: "В каких <button type=\"button\" class=\"fn-ref\" id=\"fnref-10\" data-fn=\"10\">\"регионах\" мира</button>?",
    mapSeqCard2Body: "Границы стран меняются, границы \"регионов\" стабильнее.",
    mapSeqCard3Title: "А что написали в «Правде»?",
    mapSeqCard3Body: "В указе была принадлежность к стране. Порой она <span class=\"map-seq-differed\">отличалась</span> от страны и \"региона\" рождения.",
    mapSqUnitedStates: "США",
    mapSqCanada: "Канада",
    mapSqCuba: "Куба",
    mapSqCentralAmerica: "Центральная Америка",
    mapSqCaribbean: "Карибы",
    mapSqSouthAmerica: "Южная Америка",
    mapSqWesternEurope: "Западная Европа",
    mapSqCentralEurope: "Центральная Европа",
    mapSqNorthernEurope: "Северная Европа",
    mapSqSouthernEurope: "Южная Европа",
    mapSqEasternEurope: "Восточная Европа",
    mapSqAfrica: "Африка",
    mapSqWestAsia: "Западная Азия",
    mapSqSouthAsia: "Южная Азия",
    mapSqSoutheastAsia: "Юго-Восточная Азия",
    mapSqEastAsia: "Восточная Азия",
    mapSqOceania: "Океания",
    female: "Женщины",
    male: "Мужчины",
    hGhost: "«Призраки» списков (черновик)",
    capGhost: "В «Правде» не значатся?",
    srcGhost: "Каждая ячейка - одно спорное имя. Лица взяты с заглавного снимка английской Википедии, а не с портретной полосы указа в «Правде». Архивные документы присоединятся к этой стене позже.",
    ghostEssay: "<p><strong>[нейрослоп] 8 спорных имён вне 161; почему не в основных графиках; архив R-9522.</strong> Восемь имён стоят вне портретных графиков выше. Луи Арагон, Фунмилайо Рэнсем-Кути, Хикмат Абу-Зейд, Сэм Нуйома, Харилаос Флоракис и Абдул Саттар Эдхи есть во вторичных списках, но в этом рассказе они не входят в счёт 161, пока не сведена бумажная цепочка. Халлдоура Лакснесса на некоторых страницах премии называют за 1952 год, хотя его советская награда того года была литературной премией Всемирного совета мира. Мартин Андерсен-Нексё встречается в неполных списках и входил в комитет премии, но в указах его нет.</p><p>Сетевые страницы, языковые Википедии и даже Ежегодник Большой советской энциклопедии не всегда совпадают. Другие советские ордена и медали, как и другие международные премии, могут втянуть имя в энциклопедическую статью или веб-список, не доказывая указа о Ленинской премии мира в «Правде». Решающим корпусом был бы фонд Р-9522 в Государственном архиве Российской Федерации - прочитанный лично, а не только по записи в базе.</p><p>Стена ниже держит этих восьмерых. Образцы сканов, соседние награды и картинки того, откуда они, вероятно, пришли, присоединятся сюда. Пока бумажная цепочка не сведена, графики выше держатся лиц, которые мы можем показать.</p>",
    methTitle: "Методология",
    meth1: "Главный источник списка: сканы номеров «Правды», прочитанные указ за указом. Дополнительные проверки: списки по годам на страницах премии в <a href=\"https://de.wikipedia.org/wiki/Internationaler_Lenin-Friedenspreis\">немецкой</a>, <a href=\"https://ru.wikipedia.org/wiki/%D0%9C%D0%B5%D0%B6%D0%B4%D1%83%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0%D1%8F_%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D0%BF%D1%80%D0%B5%D0%BC%D0%B8%D1%8F_%C2%AB%D0%97%D0%B0_%D1%83%D0%BA%D1%80%D0%B5%D0%BF%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%BC%D0%B8%D1%80%D0%B0_%D0%BC%D0%B5%D0%B6%D0%B4%D1%83_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B0%D0%BC%D0%B8%C2%BB\">русской</a> и <a href=\"https://en.wikipedia.org/wiki/Lenin_Peace_Prize\">английской</a> Википедии; Ежегодник Большой советской энциклопедии; база архива Комитета по Международным Ленинским премиям мира, 1949-1991 (<a href=\"https://guides.rusarchives.ru/terms/6/346/mezhdunarodnye-otnosheniya\">Ф. Р-9522, 1 оп., 194 ед. хр., крайние даты: 1949-1991, Государственный архив Российской Федерации</a>).",
    meth2: "Там, где сноска Википедии или годовой список энциклопедии указывает на указ, номер читается по сканам «Правды», и газета считается решающей. Расхождения между языковыми Википедиями, Ежегодником Большой советской энциклопедии и другими сетевыми списками оставлены для раздела о призраках. Пикассо и Нимейер стоят в годах, которые дают эти статьи, пока строка указа ещё открыта. Фонд Р-9522 был бы самым полным «FOIA-подобным» корпусом; лично для проекта к нему доступа не было.",
    meth3: "Год премии - это год в заголовке указа, а не день вручения медали.",
    meth4: "Сталинские премии за 1951-1955 годы объявляли в декабре того же года. Премию за 1950 год объявили 6 апреля 1951 года. Ленинские премии обычно объявляли около 1 мая и называли предыдущим годом или промежутком, например 1968-1969.",
    meth5: "Сталинские лауреаты, которых позже просили обменять медаль на ленинскую, записаны один раз, как лауреаты Сталинской премии.",
    meth6: "Род занятий - текст до первой точки с запятой в списке Викиданных. Близкие названия не объединяются.",
    meth7: "Возраст - точная доля года между датой рождения и датой объявления, без округления до целого. Если известен только год рождения, точка остаётся на этом целом годе.",
    meth8: "На карте каждый человек стоит в записанных координатах рождения. Общие точки рисуются маленьким кольцом. Люди без координат не показаны.",
    meth9: "Халлдоур Лакснесс, Мартин Андерсен-Нексё и имена только из неполных списков оставлены для раздела о призраках. Советская премия Лакснесса за 1952 год была литературной премией Всемирного совета мира. Нексё входил в комитет, и в указах его нет.",
    meth10: "Биография, род занятий и координаты взяты из Викиданных. Место рождения Артура Моултона взято из карточки английской Википедии. У Джона Хэнли Моргана нет объекта Викиданных; даты и место рождения в Нью-Олбани взяты из некролога Ассоциации унитарианских священников. Несколько других мест рождения без координат в Викиданных (Такин Кодо Хмайн, Рагнар Форбекк, Удакендавала Сарананкара Тхеро, Питер Айоделе Куртис Джозеф, Хикмат Абу-Зейд, Гордон Шаффер) заполнены по Википедии или местным справочникам. У Шаффера это Клапхем в Южном Лондоне, где, по Википедии, он вырос.",
    meth12: "Графики до раздела о призраках считают только 161 лауреата, у которых здесь есть файл портрета. Восемь без портретов из указов оставлены для заключительного раздела.",
    meth11: "Заголовки в стене составлены искусственно, а не взяты из «Правды». Исключение - пять строк 19-21 декабря 1949 года, указ об учреждении Сталинских премий и «События в Корее» из «Правды» от 3 ноября 1950 года, № 307 (11779): этот заголовок остается в стене. Дата и номер «Правды» сбоку меняются вместе с красным событием, которое сейчас на экране. Номера выпусков отсчитаны от 18 декабря 1949 года, № 352 (11459), и не являются архивной справкой.",
    hintEn: "Статья английской Википедии",
    hintRu: "Статья русской Википедии",
    occMissing: "Занятие не записано",
    birthCoords: "Координаты рождения",
    series_stalin: "Международная Сталинская премия",
    series_lenin: "Международная Ленинская премия",
    series_lenin_peace: "Международная Ленинская премия мира",
    yearAria: "Лауреаты по году премии. Каждый квадрат - один человек. Розовые квадраты - женщины, бирюзовые - мужчины.",
    yearAssembleAria: "Один график. Квадраты - лауреаты на годах из указа; розовые - женщины, бирюзовые - мужчины. Ленты падают от этих годов к дню объявления. Размер ромба - сколько человек назвали вместе.",
    mapSeqFacetEurope: "Европа",
    mapSeqFacetAfrica: "Африка",
    mapSeqFacetNorthAmerica: "С. и Центр. Америка",
    mapSeqFacetSouthAmerica: "Южная Америка",
    mapSeqFacetAsiaOceania: "Азия и Океания",
    tocExtra: "Достижения",
    capExtra: "Достижения",
    extraLead: "Каждая «хроника» открывала один артефакт соответствующей эпохи. Нажмите, чтобы прочитать.",
    extraWhere1949: "В хронике «Указ об учреждении».",
    extraWhere1956: "В хронике «От Сталинской к Ленинской», на втором переходе.",
    extraWhere1989: "В хронике «Ленинская премия мира», на втором переходе.",
    extraWherePrize: "Вручают, когда собраны остальные четыре.",
    extraPrizePendingName: "Значок или открытка",
    extraPrizeWait: "Памятная вещь Всемирного конгресса миролюбивых сил, Москва, октябрь 1973. Когда остальные четыре на месте, вручают одно из двух.",
    extraBadgeName: "Значок конгресса миролюбивых сил",
    extraBadgeAbout: "Памятный значок «Всемирный конгресс миролюбивых сил. Москва. Октябрь 1973».",
    extraCardName: "Открытка конгресса миролюбивых сил",
    extraCardAbout: "Почтовая открытка к конгрессу в Москве, 1973 год: «Мир — дело всех и каждого!».",
    extraComplete: "Все пять на месте.",
    extraUnlocked: "Открыто",
    extraListen: "Слушать",
    extraHymnName: "Гимн демократической молодёжи мира",
    extraHymnAbout: "Анатолий Новиков написал его к фестивалю молодёжи 1947 года, в том же послевоенном моменте, что и указ об учреждении.",
    extraStampName: "Марка Всемирной федерации демократической молодёжи",
    extraStampAbout: "Марка СССР 1960 года к 15-летию Всемирной федерации демократической молодёжи, 1945–1960.",
    extraTbilisiName: "Тбилиси, 1956",
    extraTbilisiAbout: "Фотокарточка митинга у памятника Сталину в Тбилиси, март 1956 года.",
    extraFilmName: "Good Bye, Lenin!",
    extraFilmAbout: "Немецкий фильм о стране, которая в 1989-м уже подходила к концу."
  }
};

function t(key) {
  var pack = I18N[lang] || I18N.en;
  if (pack[key] != null) return pack[key];
  return I18N.en[key] != null ? I18N.en[key] : "";
}

function ruPlural(n, one, few, many) {
  var n10 = n % 10;
  var n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
  return many;
}

function enPlural(n, one, many) {
  return n === 1 ? one : many;
}

function countNoun(n, enOne, enMany, ruOne, ruFew, ruMany) {
  if (lang === "ru") return n + " " + ruPlural(n, ruOne, ruFew, ruMany);
  return n + " " + enPlural(n, enOne, enMany);
}

function personName(person) {
  if (lang === "ru" && person.nameRu) return person.nameRu;
  return person.name;
}

function personNativeName(person) {
  return (person && person.nameNative) ? String(person.nameNative).trim() : "";
}

function personAlt(person) {
  var primary = personName(person);
  var native = personNativeName(person);
  if (native && native !== primary) return native;
  return "";
}

function tipBornAffiliatedLine(person) {
  var born = birthPlaceText(person);
  if (!born && person && person.birthCountry) born = countryLabel(person.birthCountry);
  var linkedKey = "";
  if (typeof pravdaCountryKey === "function") {
    linkedKey = pravdaCountryKey(person) || "";
  }
  if (!linkedKey && person && person.country) {
    linkedKey = String(person.country).split(";")[0].trim();
  }
  var female = !!(person && person.gender === "female");
  if (lang === "ru") {
    var ru = [];
    if (born) ru.push((female ? "Родилась в г. " : "Родился в г. ") + born);
    // Pravda line: «представитель [страны]».
    if (linkedKey) {
      ru.push((female ? "Представительница " : "Представитель ") + countryGenitiveLabel(linkedKey));
    }
    return ru.join(". ") + (ru.length ? "." : "");
  }
  var en = [];
  if (born) en.push("Born in " + born);
  if (linkedKey) en.push("Affiliated with " + countryLabel(linkedKey));
  return en.join(". ") + (en.length ? "." : "");
}

function sortName(person) {
  return personName(person);
}

function occLabel(value) {
  if (!value) return t("occMissing");
  var english = {
    politician: "Statesman",
    public_figure: "Civic leader",
    scientist: "Scientist",
    culture: "Cultural figure",
    clergy: "Religious figure",
    labor_movement: "Labor-movement figure"
  };
  if (lang === "ru" && OCC[value]) return OCC[value].charAt(0).toUpperCase() + OCC[value].slice(1);
  if (english[value]) return english[value];
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function occCountCaption(key, n) {
  var forms = {
    politician: ["statesman", "statesmen", "государственный деятель", "государственных деятеля", "государственных деятелей"],
    public_figure: ["civic leader", "civic leaders", "общественный деятель", "общественных деятеля", "общественных деятелей"],
    scientist: ["scientist", "scientists", "ученый", "ученых", "ученых"],
    culture: ["cultural figure", "cultural figures", "деятель культуры", "деятеля культуры", "деятелей культуры"],
    clergy: ["religious figure", "religious figures", "религиозный деятель", "религиозных деятеля", "религиозных деятелей"],
    labor_movement: ["labor-movement figure", "labor-movement figures", "деятель рабочего движения", "деятеля рабочего движения", "деятелей рабочего движения"]
  };
  var row = forms[key];
  if (row) return countNoun(n, row[0], row[1], row[2], row[3], row[4]);
  return n + " " + occLabel(key);
}

function cloudCaption(n, key) {
  return occCountCaption(key, n);
}

function worldLabel(value) {
  return t("world_" + value) || value;
}

function countryLabel(value) {
  if (!value) return "";
  return value.split(";").map(function (part) {
    var name = part.trim();
    if (lang === "ru" && COUNTRY[name]) return COUNTRY[name];
    return name;
  }).join(", ");
}

function countryGenitiveLabel(value) {
  if (!value) return "";
  return value.split(";").map(function (part) {
    var name = part.trim();
    if (COUNTRY_GEN[name]) return COUNTRY_GEN[name];
    if (COUNTRY[name]) return COUNTRY[name];
    return name;
  }).join(", ");
}

function seriesLabel(code) {
  return t("series_" + code) || code;
}

function workText(person) {
  var raw = lang === "ru" && person.workRu ? person.workRu : (person.work || "");
  return raw.replace(/\u2013|\u2014/g, "-");
}

function birthPlaceText(person) {
  if (lang === "ru" && person.birthPlaceRu) return person.birthPlaceRu;
  return person.birthPlace || "";
}

function wikiFor(person) {
  if (lang === "ru") return person.wikiRu || person.wiki || "";
  return person.wiki || person.wikiRu || "";
}

function wikiHint(person) {
  var url = wikiFor(person);
  if (!url) return "";
  if (person.wikiRu && url === person.wikiRu) return t("hintRu");
  return t("hintEn");
}

function formatAge(age) {
  var n = Number(age);
  if (!isFinite(n)) return "";
  if (Math.abs(n - Math.round(n)) < 1e-4) return String(Math.round(n));
  var text = (Math.round(n * 10) / 10).toFixed(1);
  if (lang === "ru") text = text.replace(".", ",");
  return text;
}

function ageUnit(age) {
  var n = Number(age);
  if (Math.abs(n - Math.round(n)) >= 1e-4) return "года";
  return ruPlural(Math.round(n), "год", "года", "лет");
}

function agePhrase(age) {
  if (lang === "ru") return formatAge(age) + " " + ageUnit(age) + " на день объявления";
  return "age " + formatAge(age) + " on the announcement day";
}

function formatPersonDate(value) {
  if (value == null || value === "") return "";
  var s = String(value);
  var m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) {
    var year = m[1];
    var month = Number(m[2]);
    var day = Number(m[3]);
    if (lang === "ru") {
      var monthsRu = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
      return day + " " + monthsRu[month - 1] + " " + year;
    }
    var monthsEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    return monthsEn[month - 1] + " " + day + ", " + year;
  }
  if (/^\d{4}$/.test(s)) return s;
  return s;
}

function tipLifeDatesLine(person) {
  var born = person.birthDate
    ? formatPersonDate(person.birthDate)
    : (person.birthYear != null ? String(person.birthYear) : "");
  if (person.living) {
    if (!born) return "";
    if (lang === "ru") {
      return born + " - " + (person.gender === "female" ? "жива" : "жив");
    }
    return born + " - present";
  }
  var died = person.deathDate
    ? formatPersonDate(person.deathDate)
    : (person.deathYear != null ? String(person.deathYear) : "");
  if (born && died) return born + " - " + died;
  if (born) return born;
  if (died) return died;
  return "";
}

function tipPrizeLine(person) {
  var year = person.year;
  if (!year || year === "—") {
    return lang === "ru" ? "Год премии не установлен" : "Prize year unsettled";
  }
  var span = String(year).indexOf("-") >= 0;
  if (lang === "ru") {
    return "Премия за " + year + (span ? " годы" : " год");
  }
  return "Prize for " + year;
}

function tipPlaceAgeLine(person) {
  return countryLabel(person.country) + ". " + agePhrase(person.age);
}

function tipMeta(person) {
  return tipPrizeLine(person) + "\n" + tipPlaceAgeLine(person);
}

function bornLine(place) {
  if (lang === "ru") return "Место рождения: " + place;
  return "Born in " + place;
}

function coordLine(place, lat, lon) {
  return (place || t("birthCoords")) + ", " + lat + ", " + lon;
}

function joinNames(people) {
  var names = people.map(personName);
  if (names.length <= 1) return names[0] || "";
  if (names.length === 2) return names[0] + (lang === "ru" ? " и " : " and ") + names[1];
  return names.slice(0, -1).join(", ") + (lang === "ru" ? " и " : ", and ") + names[names.length - 1];
}

function moreNames(n) {
  if (lang === "ru") return " и еще " + n;
  return ", and " + n + " more";
}

function groupBorn(n) {
  if (lang === "ru") return countNoun(n, "", "", "лауреат", "лауреата", "лауреатов") + " родились здесь";
  return countNoun(n, "laureate", "laureates", "", "", "") + " born here";
}

function groupPackMeta(n, mode) {
  var count = countNoun(n, "laureate", "laureates", "лауреат", "лауреата", "лауреатов");
  if (mode === "affiliation") {
    // Pravda’s country line - not birthplace.
    return lang === "ru" ? count + " названы здесь в «Правде»" : count + " named here in Pravda";
  }
  return groupBorn(n);
}

function heroAria(n) {
  if (lang === "ru") return countNoun(n, "", "", "лауреат", "лауреата", "лауреатов") + " рядами, затем силуэтом голубя с оливковой ветвью";
  return countNoun(n, "laureate", "laureates", "", "", "") + " in rows, then as a dove with an olive branch";
}

function heroCountLabel(n) {
  if (lang === "ru") {
    return countNoun(n, "", "", "человек", "человека", "человек") + " в этом рассказе";
  }
  return countNoun(n, "person", "people", "", "", "") + " in this telling";
}

function heroCountLines(n) {
  return [
    heroCountLabel(n),
    t("heroLineGender"),
    t("heroLineParty"),
    t("heroLineFaith"),
    t("heroLineWorld")
  ];
}

function markAria(person) {
  return personName(person) + ", " + person.year + ", " + occLabel(person.occupation);
}

function ageMarkAria(person) {
  if (lang === "ru") return personName(person) + ", " + person.year + ", " + formatAge(person.age) + " " + ageUnit(person.age);
  return personName(person) + ", " + person.year + ", age " + formatAge(person.age);
}

function mapMarkAria(person) {
  return personName(person) + ", " + person.birthLat + ", " + person.birthLon;
}

function cloudAria(n, label, women) {
  if (lang === "ru") {
    return countNoun(n, "", "", "лауреат", "лауреата", "лауреатов") + ", " + label + ", " + countNoun(women, "", "", "женщина", "женщины", "женщин");
  }
  return countNoun(n, "laureate", "laureates", "", "", "") + ", " + label + ", " + countNoun(women, "woman", "women", "", "", "");
}

function splitLead(d) {
  if (d.mode === "world") {
    if (lang === "ru") {
      return "Те же " + countNoun(d.n, "", "", "человек", "человека", "человек") + " разложены по трём мирам холодной войны.";
    }
    return "The same " + d.n + " people, repacked into the three Cold War worlds.";
  }
  if (lang === "ru") {
    return "Те же " + countNoun(d.n, "", "", "человек", "человека", "человек") + " разложены по " + d.clouds + " " + ruPlural(d.clouds, "облаку", "облакам", "облакам") + ".";
  }
  return "The same " + d.n + " people, repacked into " + d.clouds + " clouds.";
}

function splitFinding(d) {
  if (d.mode === "world") {
    var parts = (d.worlds || []).map(function (row) {
      return worldLabel(row.key) + " " + row.count;
    });
    if (lang === "ru") {
      return "По стране премии: " + parts.join("; ") + ". Крупнее всех " + worldLabel(d.key) + " - " + d.count + " из " + d.n + ", в том числе " + d.womenHere + " из " + d.women + " женщин.";
    }
    return "By prize country: " + parts.join("; ") + ". Largest is " + worldLabel(d.key) + " - " + d.count + " of " + d.n + ", including " + d.womenHere + " of the " + d.women + " women.";
  }
  if (lang === "ru") {
    return occLabel(d.occupation) + " - класс у " + d.count + " из " + d.n + " лауреатов, в том числе у " + d.womenHere + " из " + d.women + " женщин. Вне этой группы " + countNoun(d.otherWomen, "", "", "женщина", "женщины", "женщин") + " и " + countNoun(d.otherOcc, "", "", "класс", "класса", "классов") + ".";
  }
  return occLabel(d.occupation) + " is the class for " + d.count + " of the " + d.n + " laureates, including " + d.womenHere + " of the " + d.women + " women. The other " + d.otherWomen + " women are spread across " + d.otherOcc + " classes.";
}

function tallyMen(n) {
  if (lang === "ru") return countNoun(n, "", "", "мужчина", "мужчины", "мужчин");
  return countNoun(n, "man", "men", "", "", "");
}

function tallyWomen(n) {
  if (lang === "ru") return countNoun(n, "", "", "женщина", "женщины", "женщин");
  return countNoun(n, "woman", "women", "", "", "");
}

function tallyBefore() {
  return lang === "ru" ? "" : "For ";
}

function tallyMid() {
  return lang === "ru" ? ", " : ", there are ";
}

function tallyYears(n) {
  if (lang === "ru") return countNoun(n, "", "", "год", "года", "лет");
  return countNoun(n, "year", "years", "", "", "");
}

function tallyPrizes(n) {
  if (lang === "ru") return countNoun(n, "", "", "премия", "премии", "премий");
  return countNoun(n, "prize", "prizes", "", "", "");
}

function tallyAwards(n) {
  if (lang === "ru") return countNoun(n, "", "", "награждение", "награждения", "награждений");
  return countNoun(n, "awarding", "awardings", "", "", "");
}

function tallyLaureates(n) {
  if (lang === "ru") return countNoun(n, "", "", "лауреат", "лауреата", "лауреатов");
  return countNoun(n, "laureate", "laureates", "", "", "");
}

function tallyCountries(n) {
  if (lang === "ru") return countNoun(n, "", "", "страна", "страны", "стран");
  return countNoun(n, "country", "countries", "", "", "");
}

function yearLead(d) {
  if (d.color === "world") {
    if (lang === "ru") {
      return "Группы вроде 1968-1969 закрывают годы из указа; штриховка отмечает промежуток. Цвет - мир холодной войны. Больше всего из одного мира в группе - " + d.peakCount + " из " + worldLabel(d.peakWorld) + ", в " + d.year + ".";
    }
    return "Cohorts such as 1968-1969 cover the years named in the decree; the hatch marks the span. Color is Cold War world. The most from one world in a cohort is " + d.peakCount + " from " + worldLabel(d.peakWorld) + ", in " + d.year + ".";
  }
  if (lang === "ru") {
    return "Каждый квадрат - один лауреат. Женщины внизу. Иногда премия вручалась за каждый год, например «за 1954 год», а иногда за группу в несколько лет. Больше всего женщин - " + d.women + ", в «группе» «за " + d.year + "гг.». Штриховка выделяет группы.";
  }
  return "Cohorts such as 1968-1969 cover the years named in the decree («за 1968-69 гг.»); the hatch marks the span. One person is still one mark. The most women in one cohort is " + d.women + ", in " + d.year + ".";
}

function ageEsc(text) {
  return String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function ageKey(text, kind) {
  return "<span class=\"ages-key ages-key-" + kind + "\">" + text + "</span>";
}

function fnPhrase(text, n, className) {
  var cls = "fn-ref" + (className ? " " + className : "");
  return "<button type=\"button\" class=\"" + cls + "\" id=\"fnref-" + n + "\" data-fn=\"" + n + "\">" + text + "</button>";
}

function ageLead(d) {
  var from = lang === "ru" ? d.pLowText.replace(".", ",") : d.pLowText;
  var to = lang === "ru" ? d.pHighText.replace(".", ",") : d.pHighText;
  var twoThirds = fnPhrase(lang === "ru" ? "2 из 3" : "2 in 3", 11, "ages-key ages-key-on");
  if (lang === "ru") {
    return twoThirds + " лауреатам было от " + from + " лет до " + to + " лет на момент награждения.";
  }
  return twoThirds + " laureates were from " + from + " to " + to + " years old at the award.";
}

function ageAria(meanText) {
  if (lang === "ru") return "Рой возрастов на день объявления. Каждая точка - один лауреат. Цвет - пол.";
  return "Beeswarm of age on the announcement day. Each dot is one laureate. Color is gender.";
}

function bandMarkAria(person, hot) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    return base + (hot ? ", в средних двух третях" : ", вне средних двух третей");
  }
  return base + (hot ? ", in the middle two-thirds" : ", outside the middle two-thirds");
}

function ageMean(meanText) {
  var n = parseFloat(String(meanText).replace(",", "."));
  var shown = meanText;
  if (isFinite(n) && Math.abs(n - Math.round(n)) < 0.05) shown = String(Math.round(n));
  else if (lang === "ru") shown = String(meanText).replace(".", ",");
  var unit = ageYearUnit(shown);
  if (lang === "ru") return "в среднем " + shown + " " + unit;
  return "on average " + shown + " " + unit;
}

function ageYearUnit(text) {
  if (lang !== "ru") return "years";
  var n = parseFloat(String(text).replace(",", "."));
  if (!isFinite(n)) return "лет";
  var whole = Math.floor(Math.abs(n) + 1e-9);
  var mod100 = whole % 100;
  var mod10 = whole % 10;
  if (mod10 === 1 && mod100 !== 11) return "год";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "года";
  return "лет";
}

function ageBandEdgeLabel(text) {
  var shown = lang === "ru" ? String(text).replace(".", ",") : String(text);
  return shown + " " + ageYearUnit(text);
}

function ageAxisTickUnit() {
  return lang === "ru" ? "лет" : "years";
}

function ageAxisTickLabel(age, edge) {
  if (!edge) return String(age);
  return age + " " + ageAxisTickUnit();
}

function aliveLead() {
  if (lang === "ru") {
    return "Из всех лауреатов сегодня " + ageKey("жива", "on") + " только Анджела Дэвис, общественная деятельница, лево-радикальная активистка из США. Сейчас она профессор в Калифорнийском университете в Санта-Крузе. Остальные уже " + ageKey("умерли", "off") + ".";
  }
  return "Of all the laureates, only Angela Davis is still " + ageKey("alive", "on") + " today: a civic leader and left-wing radical activist from the United States. She is now a professor at the University of California, Santa Cruz. The rest have " + ageKey("died", "off") + ".";
}

function aliveMarkAria(person) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    if (person.living) return base + (person.gender === "female" ? ", жива сегодня" : ", жив сегодня");
    return base + (person.gender === "female" ? ", умерла" : ", умер");
  }
  return base + (person.living ? ", alive today" : ", deceased");
}

function posthumousLead() {
  if (lang === "ru") {
    return "Индира Ганди, единственный лауреат " + ageKey("посмертно", "on") + ", политический деятель и премьер-министр Индии. Остальные получили премию " + ageKey("при жизни", "off") + ".";
  }
  return "Indira Gandhi, the only laureate awarded " + ageKey("posthumously", "on") + ", a stateswoman and prime minister of India. Everyone else received the prize " + ageKey("in life", "off") + ".";
}

function posthumousMarkAria(person, posthumous) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    return base + (posthumous ? ", посмертно" : ", при жизни");
  }
  return base + (posthumous ? ", posthumous" : ", awarded in life");
}

function centuryLead() {
  if (lang === "ru") {
    return "37% родились " + ageKey("в XIX веке", "on") + ", с 1861 по 1899. Остальные родились " + ageKey("в XX веке", "off") + ".";
  }
  return "37% were born " + ageKey("in the 19th century", "on") + ", from 1861 to 1899. The rest were born " + ageKey("in the 20th century", "off") + ".";
}

function centuryMarkAria(person, born19) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    var born = person.gender === "female" ? "родилась" : "родился";
    return base + ", " + born + (born19 ? " в XIX веке" : " в XX веке");
  }
  return base + (born19 ? ", born in the 19th century" : ", born in the 20th century");
}

function died21Lead() {
  if (lang === "ru") {
    return "16%, или 26 лауреатов, умерли " + ageKey("в XXI веке", "on") + ".";
  }
  return "16%, or 26 laureates, died " + ageKey("in the 21st century", "on") + ".";
}

function died21MarkAria(person, died21) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    if (person.living) return base + (person.gender === "female" ? ", ещё жива" : ", ещё жив");
    var died = person.gender === "female" ? "умерла" : "умер";
    return base + ", " + died + (died21 ? " в XXI веке" : " раньше");
  }
  if (person.living) return base + ", still alive";
  return base + (died21 ? ", died in the 21st century" : ", died earlier");
}

function ageLeadLines(intro, people) {
  return intro + '<span class="ages-people">' + people.map(function (line) {
    return '<span class="ages-person">' + line + "</span>";
  }).join("") + "</span>";
}

function youngExtremeLead() {
  if (lang === "ru") {
    return ageLeadLines(
      "Интересно, что мы можем видеть " + ageKey("трёх людей до 35 лет", "on") + " на момент награждения:",
      [
        "Дольчи, Данило — «Ганди Сицилии», писатель и общественный деятель из Италии",
        "Кастро, Фидель — революционер и государственный деятель из Кубы",
        "Дэвис, Анджела из США — награждена всего через несколько месяцев после 35-летия"
      ]
    );
  }
  return ageLeadLines(
    "Interestingly, we can see " + ageKey("three people aged 35 or under", "on") + " on the day of the award:",
    [
      "Danilo Dolci — the “Gandhi of Sicily,” a writer and civic leader from Italy",
      "Fidel Castro — a revolutionary and statesman from Cuba",
      "Angela Davis from the United States — awarded only a few months after her 35th birthday"
    ]
  );
}

function oldExtremeLead() {
  if (lang === "ru") {
    return ageLeadLines(
      "... и " + ageKey("трёх людей старше 85 лет", "on") + ":",
      [
        "Кент, Рокуэлл — деятель культуры и социалист из США",
        "У. Э. Б. Дюбуа — борец против расовой сегрегации и социалист из США",
        "Санин Кано, Бальдомеро — учёный и общественный деятель из Колумбии"
      ]
    );
  }
  return ageLeadLines(
    "... and " + ageKey("three people over 85", "on") + ":",
    [
      "Rockwell Kent — a cultural figure and socialist from the United States",
      "W. E. B. Du Bois — a fighter against racial segregation and a socialist from the United States",
      "Baldomero Sanín Cano — a scholar and civic leader from Colombia"
    ]
  );
}

function youngExtremeMarkAria(person, hot) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    return base + (hot ? ", до 35 лет" : "");
  }
  return base + (hot ? ", aged 35 or under" : "");
}

function oldExtremeMarkAria(person, hot) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    return base + (hot ? ", 85 лет и старше" : "");
  }
  return base + (hot ? ", aged 85 or older" : "");
}

function applyChrome() {
  document.documentElement.lang = lang;
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var value = t(el.getAttribute("data-i18n"));
    if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
    else el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
    el.alt = t(el.getAttribute("data-i18n-alt"));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });
    syncOriginalButton();
    if (typeof syncPageZoom === "function") syncPageZoom();
    if (typeof syncDecreeAnnotChrome === "function") syncDecreeAnnotChrome();
    if (typeof syncDestalin === "function") syncDestalin();
    if (typeof syncRename1989 === "function") syncRename1989();
    if (typeof syncExtra === "function") syncExtra();
    if (typeof refreshOccMorphCopy === "function") refreshOccMorphCopy();
    if (typeof syncMethod === "function") syncMethod();
  document.querySelectorAll("[data-set-lang]").forEach(function (button) {
    if (button.getAttribute("data-set-lang") === lang) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  var nav = document.getElementById("lang");
  if (nav) nav.setAttribute("aria-label", t("langLabel"));
  var shown = document.documentElement.getAttribute("data-display");
  document.querySelectorAll("[data-set-display]").forEach(function (button) {
    var id = button.getAttribute("data-set-display");
    button.setAttribute("aria-label", t("display_" + id));
    if (id === shown) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  var displayNav = document.getElementById("display");
  if (displayNav) displayNav.setAttribute("aria-label", t("displayLabel"));
  if (typeof syncDisplayControls === "function") syncDisplayControls();
  document.querySelectorAll('a[href^="http"]').forEach(function (anchor) {
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
  });
}

function syncOriginalButton() {
  document.querySelectorAll(".ukaz").forEach(function (quote) {
    var button = quote.querySelector(".ukaz-original");
    if (!button) return;
    var open = quote.classList.contains("is-open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
    var label = button.querySelector(".ukaz-original-label");
    if (label) label.textContent = t(open ? "seeText" : "seeOriginal");
  });
}

function initialLang() {
  var query = new URLSearchParams(window.location.search).get("lang");
  if (query === "ru" || query === "en") return query;
  try {
    var saved = localStorage.getItem("laureates-lang");
    if (saved === "ru" || saved === "en") return saved;
  } catch (err) {}
  return "ru";
}
