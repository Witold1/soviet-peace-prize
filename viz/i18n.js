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
    title: "From the Stalin Prize to the Lenin Prize: the Soviet international prize “For Strengthening Peace Among the Peoples”",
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
    tocOpening: "The prize",
    tocPrize: "Pravda, 1945–1950",
    tocFounding: "The 1949 decree",
    tocRename: "The 1956 rename",
    tocRename1989: "The 1989 statute",
    tocGhost: "Ghost winners (draft)",
    pressPlateKicker: "Decree",
    pressPlateWho: "of the Presidium of the Supreme Soviet of the USSR",
    fn1: "For example, two lists of peace prizes: <a href=\"https://en.wikipedia.org/wiki/List_of_peace_prizes\">List of peace prizes, English Wikipedia</a> and <a href=\"https://peacebellfoundation.org/peace-prizes/\">Peace Prizes, Peace Bell Foundation</a>.",
    fn2: "For example, see Taylor O’Connor’s account of seventy-two peace prizes: a description of each, then a summary, then an analysis. <a href=\"https://everydaypeacebuilding.com/peace-prize-award/\">Mapping 72 Peace Prize Award Programs Around the World, by Taylor O’Connor from Everyday Peacebuilding consultancy, September 7, 2023</a>.",
    fn3: "The most accessible online documents on the subject of this project. The <a href=\"https://ru.wikisource.org/wiki/Указ_Президиума_ВС_СССР_от_24.03.1951_о_дипломе_лауреата_международной_Сталинской_премии_«За_укрепление_мира_между_народами»\">decree on the diploma</a> and the <a href=\"https://ru.wikisource.org/wiki/Указ_Президиума_ВС_СССР_от_24.03.1951_о_золотой_нагрудной_медали_лауреата_международной_Сталинской_премии_«За_укрепление_мира_между_народами»\">decree on the gold medal</a> are on Wikisource. A typed text of the founding decree is also on <a href=\"https://oldgazette.org/pravda/21121949/text2.html#1\">oldgazette.org</a>.",
    fn4: "“Classes” are set by the author of this work. For simplicity, the first word or phrase in the decree goes to one of six classes. “Honorary director of the École Normale at Sèvres”: a scientist. “A woman writer”: a cultural figure.",
    fn5: "66 out of 161 laureates are described in the decree with more than one phrase. For example, “to a professor, member of parliament”; “to a pastor, public figure”; “to a public and state figure”; “to a professor of international and church law at the University of Graz.” We classify both and visualize the overlap.",
    fn6: "A round of the prize, here, means an announcement of laureates: one cycle, or a span of years. It did not mean the prize was handed over soon. There were many reasons it might not be.",
    fn7: "For many freedom fighters, and often in the Cold War more broadly, these were not the same day. Take Nelson Mandela. <em>Decision:</em> the committee resolved to give him the International Lenin Peace Prize. <em>Announcement:</em> the decision was published, for example in <em>Pravda</em>. <em>Honoring:</em> the title of laureate was his. <em>Handover:</em> the medal reached him only twelve years later (<a href=\"https://www.deseret.com/2002/10/30/19685808/mandela-finally-picks-up-his-lenin-peace-prize/\">Deseret News, October 30, 2002</a>). The charts here follow the year named in the decree and the announcement day, not the day the medal changed hands.",
    fn8: "The same decree is in <em>Vedomosti</em> of the Supreme Soviet of the USSR, the bulletin that printed laws and decrees. <a href=\"https://docs.historyrussia.org/ru/nodes/521433-o-pereimenovanii-mezhdunarodnyh-stalinskih-premiy-v-mezhdunarodnye-leninskie-premii-locale-nil-za-ukreplenie-mira-mezhdu-narodami-locale-nil-ukaz-prezidiuma-verhovnogo-soveta-sssr-moskva-6-sentyabrya-1956-g#mode/inspect/page/1/zoom/4\">Scan: Vedomosti of the Supreme Soviet of the USSR, 1956, no. 18, art. 393, page 258</a>.",
    fn9: "Also listed in Vedomosti of the Supreme Soviet of the USSR, <a href=\"https://vedomosti.sssr.su/1989/29/\">1989, no. 27, art. 534</a>, but not scanned.",
    fn10: "The 19th and 20th centuries were a time of active, documented border change. States and polities appeared and vanished. Millions of people moved - by choice or against their will. So we first geocoded the laureates’ birthplaces on the basis of Wikidata to show the overall scatter, then aggregated them into “birthplace regions” that are easier to compare by eye. From the prize decrees we then took, for each laureate, the country they were named as representing, and sorted those countries into “regions of activity” at the time of the prize. After that we compared these “regions” with each other.",
    fn11: "“2 in 3” is the middle two-thirds of the list by age on the announcement day: from the 16.7th percentile (one-sixth from the young end) to the 83.3rd (one-sixth from the old end). The dashed marks on the chart are those percentile ages; the middle dashed line is the mean.",
    fn12: "Under Soviet law, full power belonged to the Soviets (parliaments, representative bodies), and the Western separation of powers was considered a “bourgeois” relic. In a “classless society,” the whole people was said to have one interest.",
    fn13: "We collected real page views by people (not robots) on Wikipedia in every language for 60 days: from 2 October through 30 November 2026. We used <a href=\"https://www.mediawiki.org/wiki/Extension:PageViewInfo\">PageViewInfo</a>. An example request: https://{language}.wikipedia.org/w/api.php?action=query&amp;prop=pageviews, for example see <a href=\"https://en.wikipedia.org/w/api.php?action=query&amp;prop=pageviews&amp;titles=Pablo_Picasso\">Pablo_Picasso’s in English Wikipedia</a>. In total there were more than 5500 pages.",
    fn14: "We use headlines from the Soviet newspaper <em>Pravda</em>. The conflicts we selected are mixed visually with the events of peacetime routine. Some headlines are generated for now, so the event is easier to describe. A fuller list of conflicts since 1945 is in <a href=\"https://www.armyupress.army.mil/Portals/7/military-review/Archives/English/Dir-Select/military-review-december-1962-original.pdf\">Peace in Our Time: Fact or Fable?</a>, <em>Military Review</em>, December 1962, pp. 55–58. Newspaper analysis as a way to describe the Cold War narrative is used, for example, in <a href=\"https://www.jstor.org/stable/24758258\">How Dominant Narratives Rise and Fall: Military Conflict, Politics, and the Cold War Consensus</a>.",
    fn15: "Debates over the Nobel Committee’s commitment to the anti-war principles expressed in Alfred Nobel’s <a href=\"https://www.nobelpeaceprize.org/nobel-peace-prize/history/alfred-nobel-s-will\">last will</a> have been around since the founding date and continue to this day. Nobel prize's website maintains a page about some selected <a href=\"https://www.nobelprize.org/prizes/themes/controversies-and-criticisms/\">controversies and criticisms</a> from the past.",
    h1: "From the Stalin Prize to the Lenin Prize: the Soviet international prize “For Strengthening Peace Among the Peoples”",
    opener: "For forty years, from 1950 to 1990, the Soviet Union awarded a peace prize of its own. It ended with the state that gave it.",
    intro: "Peace prizes are awarded by <button type=\"button\" class=\"fn-ref\" id=\"fnref-1\" data-fn=\"1\">many kinds of institutions</button>. Governments give them, and so do religious organizations, universities, and private foundations. Some are known around the world, and some are known mainly to the people who receive them. Some last only a few years and then disappear. Others are still awarded decades after they were founded. Each prize works from its own definition of peace and of peacebuilding, and each prize committee judges by its own standards and <button type=\"button\" class=\"fn-ref\" id=\"fnref-2\" data-fn=\"2\">its own biases</button>. The story below is about one of the longest-running, most widely awarded, and most important peace prizes of the twentieth century.",
    destalinLabel: "De-Stalinization in Pravda, 1953-1956",
    destalinNext: "Next",
    destalinPrev: "Previous",
    destalinWhy: "But why?",
    destalinWhatNext: "What happened next?",
    destalinAskDeath: "How was it expressed?",
    destalinAskBeria: "What happened next?",
    destalinAskMalenkov: "What happened next?",
    destalinAskCult: "How did that affect the prize?",
    destalinAskRename: "But why did this happen?",
    destalinWantKnow: "Want to know?",
    destalinYes: "Yes",
    destalinNo: "No",
    destalinClickHint: "click to see",
    destalinCapDeath: "Three and a half years earlier, <mark>Stalin dies</mark>",
    destalinCapBeria: "Four months later <mark>Beria, head of state security, is dismissed and expelled from the party</mark>. Soon he is shot",
    destalinCapMalenkov: "Two years after that, <mark>Malenkov steps down too</mark>",
    destalinCapCult: "Within three years <mark class=\"is-ink\">Khrushchev has more and more of the power</mark>, and he is the one who speaks of Stalin’s cult of personality.",
    destalinCapRename: "On September 6, 1956 the prize is <mark>renamed</mark>",
    destalinRenameSum: "One ideological symbol replaced another. The procedure and the idea of the prize did not change. This was a <mark>visual change</mark>.<br>Earlier laureates were asked to hand back the medals with Stalin on them, to be exchanged. There are no statistics on the exchange. Early medals are now hard to find, or even to see.",
    destalinDeathScanAlt: "Pravda, March 6, 1953, page 1, announcing the death of J. V. Stalin.",
    destalinDeathSide: "Enlarge the death announcement",
    destalinDeathSource: "Front page of <em>Pravda</em> announcing the death of J. V. Stalin, including the medical report. <a href=\"https://archive.org/details/195365_1389\" title=\"Pravda, March 6, 1953, no. 65 (12633), page 1\">Scan of the issue</a>.",
    destalin1953191ScanAlt: "Pravda, July 10, 1953, page 1, with the report on Beria’s removal.",
    destalinBeriaSide: "Enlarge the Beria report",
    destalin1953191Source: "Front page of <em>Pravda</em> with the Central Committee report and the Presidium decree removing L. P. Beria. <a href=\"https://archive.org/details/1953191_3088\" title=\"Pravda, July 10, 1953, no. 191 (12759), page 1\">Scan of the issue</a>.",
    destalin1955040ScanAlt: "Pravda, February 9, 1955, page 1, with Malenkov’s resignation from the Council of Ministers.",
    destalinMalenkovSide: "Enlarge the Malenkov resignation",
    destalin1955040Source: "Front page of <em>Pravda</em> with the Supreme Soviet session that accepted G. M. Malenkov’s resignation as Chairman of the Council of Ministers. <a href=\"https://archive.org/details/195540_9158\" title=\"Pravda, February 9, 1955, no. 40 (13338), page 1\">Scan of the issue</a>.",
    destalinCultScanAlt: "Pravda, July 2, 1956, page 1, with the Central Committee resolution on overcoming the cult of personality.",
    destalinCultSide: "Enlarge the resolution title",
    destalinCultSource: "Front page of <em>Pravda</em> with the Central Committee resolution on overcoming the cult of personality. <a href=\"https://archive.org/details/1956184_2372\" title=\"Pravda, July 2, 1956, no. 184 (13847), page 1\">Scan of the issue</a>.",
    seeOriginal: "See the original",
    seeText: "See the text",
    decreeAnnotTitle: "On the establishment of the international Stalin Prizes “For strengthening peace among the peoples”",
    decreeAnnotAnyone: "…citizens of any country in the world, regardless of their political, religious, and racial differences, for outstanding services in the struggle against the instigators of war and for the strengthening of peace.",
    decreeAnnotGifts: "…a gold medal worn on the chest; a cash prize of 100,000 rubles.",
    decreeAnnotBirthday: "Award the prizes on the birthday of Joseph Vissarionovich Stalin - December 21 of each year.",
    renameAnnotTitle: "On renaming the international Stalin Prizes as the international Lenin Prizes “For strengthening peace among the peoples”",
    renameAnnotMedal: "…a gold medal worn on the chest, with a portrait of V. I. Lenin; a cash prize of 100,000 rubles.",
    renameAnnotExchange: "Extend subparagraphs (a) and (b) of § 2 - the diploma and the medal, not the cash - also to persons awarded the prize in 1950–1955.",
    renameAnnotTen: "…awarded each year, up to 10 prizes, by the Committee for the International Lenin Prizes.",
    destalinAnnotDeath: "Stalin combined two important roles — head of the government and leader of the party. After his death, power passed to “collective leadership”, and a struggle began among the leading factions of the elite. The Soviet system rejected the <button type=\"button\" class=\"fn-ref\" id=\"fnref-12\" data-fn=\"12\">“separation of powers”</button>, but everyone in that elite feared power gathered into one person's hands, so elaborate informal checks were built.",
    destalinAnnotBeria: "The report “…on the criminal anti-party and anti-state actions of L. P. Beria, aimed at undermining the Soviet state in the interests of foreign capital…” was read to the party leadership by <mark>Malenkov, head of the government</mark>",
    destalinAnnotMalenkov: "The Soviet parliament goes along. In one sitting it accepts both Malenkov’s resignation, at his own request, and the proposal of <mark>Khrushchev, head of the party</mark>, to name Bulganin the new head of the government.",
    destalinAnnotCult: "He speaks of Stalin’s cult of personality.<br>A year and a half after that, he holds both of Stalin’s offices",
    decreeScanAlt: "Pravda, December 21, 1949, page 2, with the decree marked in the upper left column.",
    decreeSide: "Enlarge the decree",
    decreePage: "Whole page",
    decreeSource: "The second page of <em>Pravda</em>, the official newspaper of the Soviet Communist Party - an issue devoted to the 70th anniversary of J. Stalin, with the printed <button type=\"button\" class=\"fn-ref\" id=\"fnref-3\" data-fn=\"3\">decree establishing</button> the Soviet peace prize.",
    rename: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Decree</p><p>of the Presidium of the Supreme Soviet of the USSR</p><p>On renaming the international</p><p>Stalin Prizes</p><p>as the international Lenin Prizes</p><p>\"For strengthening peace among the peoples\"</p></header><div class=\"ukaz-body\"><p>1. Taking into account the wishes of the Committees for the International Stalin Prizes,<sup>1</sup> rename the international Stalin Prizes as the international Lenin Prizes \"For strengthening peace among the peoples.\"</p><p>2. Establish that persons awarded the international Lenin Prize receive:</p><ul class=\"ukaz-items\"><li>a) a diploma of laureate of the international Lenin Prize;</li><li>b) a gold medal worn on the chest, with a portrait of V. I. Lenin;</li><li>c) a cash prize of 100,000 rubles.</li></ul><p>3. Extend subparagraphs (a) and (b) of § 2 of this Decree also to persons awarded the International Prize \"For strengthening peace among the peoples\" in 1950-1955.</p><p>4. Establish that the international Lenin Prizes \"For strengthening peace among the peoples\" are awarded each year, up to 10 prizes, by the Committee for the International Lenin Prizes.</p><p>5. The procedure for nominating candidates for the international Lenin Prizes \"For strengthening peace among the peoples,\" and the conditions for awarding these prizes, are drawn up and published by the Committee for the International Lenin Prizes.</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Moscow, the Kremlin. September 6, 1956.</p></footer><p class=\"ukaz-note\"><sup>1</sup> They were established by the Decree of the Presidium of the Supreme Soviet of the USSR of December 20, 1949 (Vedomosti of the Supreme Soviet of the USSR, 1949, no. 66).</p>",
    renameScanAlt: "Pravda, September 8, 1956, page 1, with the renaming decree marked in the lower left.",
    renameSource: "A page of <em>Pravda</em> with the printed decree <button type=\"button\" class=\"fn-ref\" id=\"fnref-8\" data-fn=\"8\">renaming the prize</button>. <a href=\"https://archive.org/details/1956252_3945\" title=\"Pravda, September 8, 1956, no. 252 (13915), page 1\">Scan of the issue</a>.",
    rename1989: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Resolution</p><p>of the Presidium of the Supreme Soviet of the USSR</p><p>of December 11, 1989, No. 905-1</p><p>On the International Lenin Peace Prize</p></header><div class=\"ukaz-body\"><p class=\"ukaz-note\"><em>Pravda</em>, December 12, 1989: “According to a report by the Committee of the Supreme Soviet of the USSR on International Affairs, presented by A. S. Dzasokhov, the issue of the International Lenin Peace Prize was considered. A new status for the prize was approved, together with regulations for the Committee for International Lenin Peace Prizes.”</p><p>Having considered the proposal of the Committee of the Supreme Soviet of the USSR on International Affairs on transforming the International Lenin Prize \"For strengthening peace among the peoples\" and improving the practice of its awarding in light of the present stage of the movement of broad public forces for the survival of humanity, the building of a nuclear-free and nonviolent world, and the establishment in international affairs of new political thinking, the Presidium of the Supreme Soviet of the USSR resolves:</p><p>1. Consider it expedient henceforth to name the International Lenin Prize \"For strengthening peace among the peoples\" the International Lenin Peace Prize.</p><p>2. Approve the Statute of the International Lenin Peace Prize.</p><p>3. Approve the Regulations on the Committee for the International Lenin Peace Prizes.</p><p>4. The following shall cease to have effect:</p><ul class=\"ukaz-items\"><li>the Decree of the Presidium of the Supreme Soviet of the USSR of September 6, 1956 \"On the international Lenin Prizes 'For strengthening peace among the peoples'\" as amended by the Decrees of February 15, 1980 and November 26, 1986;</li><li>the Decree of the Presidium of the Supreme Soviet of the USSR of April 22, 1957 \"On the approval of the diploma and the gold medal worn on the chest by a laureate of the International Lenin Prize 'For strengthening peace among the peoples'\" as amended by the Decree of February 15, 1980;</li><li>the Resolution of the Presidium of the Supreme Soviet of the USSR of April 22, 1966 \"On the Committee for the international Lenin Prizes 'For strengthening peace among the peoples'\" as amended by the Decrees of February 15, 1980 and November 26, 1986.</li></ul></div><header class=\"ukaz-head\"><p class=\"ukaz-kicker\">From the Statute</p><p>of the International Lenin Peace Prize</p><p>(approved by the same resolution)</p></header><div class=\"ukaz-body\"><p>1. The International Lenin Peace Prize is awarded to citizens of any country, irrespective of political views, nationality, race, religious belief and social status, for outstanding services in activities aimed at preventing nuclear catastrophe, ending the arms race and achieving disarmament, ensuring universal security, building a nuclear-free and nonviolent world, and strengthening the international community on the principles of new political thinking, and also for a contribution to the struggle for universal human interests and values.</p><p>3. Candidates for the prize may be nominated by: governments; academies of sciences; associations of scientists; unions of writers, journalists, artists, and composers; associations of lawyers; women’s and youth associations and organizations; initiative groups; national and international civic foundations, organizations, and movements; scientific and research centers, institutes and institutions; educational institutions.</p><p>7. … The decision of the Committee on awarding the prize is published in the press on the birthday of V. I. Lenin - April 22 of the corresponding year.</p><p>9. Persons awarded the International Lenin Peace Prize receive: a diploma of laureate of the International Lenin Peace Prize; a gold medal worn on the chest, with a portrait of V. I. Lenin; a cash award of 50,000 rubles, or the same sum in foreign currency. …</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Moscow, the Kremlin. December 11, 1989.</p></footer>",
    rename1989ScanAlt: "Pravda, December 12, 1989, page 1, with the Presidium meeting note marked in the upper right column.",
    rename1989Source: "A page of <em>Pravda</em> reporting the Presidium meeting the day after the resolution; details are not printed. The full resolution and the statute it approved are elsewhere. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Text of the resolution and the statute</a>. <a href=\"https://archive.org/details/1989346_4216\" title=\"Pravda, December 12, 1989, no. 346 (26064), page 1\">Scan of the issue</a>. <a href=\"https://vedomosti.sssr.su/1989/29/\">Vedomosti of the Congress of People's Deputies of the USSR and the Supreme Soviet of the USSR, 1989, no. 27, art. 534</a>.",
    n1: "Fig. 1.",
    hAll: "The laureates",
    capAll: "The laureates",
    heroLineGender: "men and women",
    heroLineParty: "Party members and non-Party people",
    heroLineFaith: "from many of the world's religions",
    heroLineWorld: "from every part of the world",
    heroFameSlip: "Not all of them are known today, but each of them has a place in (our)story. Portraits are scaled according to <button type=\"button\" class=\"fn-ref\" id=\"fnref-13\" data-fn=\"13\">popularity on the internet</button>.",
    heroScrubAria: "Fig. 1 scroll. Ticks mark equal portraits, page views, and the dove.",
    n2: "Fig. 2.",
    capPress: "The (post)war world in which the prize was founded",
    n2a: "Chronicle 1.",
    capFounding: "The decree that established the prize",
    foundingScrubAria: "Chronicle 1 scroll. Ticks mark each change.",
    destalinScrubAria: "Chronicle 2 scroll. Ticks mark each change.",
    rename1989ScrubAria: "Chronicle 3 scroll. Ticks mark each change.",
    pressScrubAria: "Fig. 2 scroll. Ticks mark each instability headline.",
    pressSlipAllies: "Unfortunately, the end of the Second World War and the victory over Germany and Japan <button type=\"button\" class=\"fn-ref\" id=\"fnref-14\" data-fn=\"14\">did not put an end</button> to <span class=\"press-rain-mark\">conflict and instability</span> around the world. The former allies struggled to reach common ground on many issues, while difficult and forced compromises only heightened tensions, freezing many unresolved conflicts.",
    pressBridge1: "However, as new conflicts emerged, international peace movements and congresses also grew in popularity. For example, Pablo Picasso drew a white Dove of Peace, <em>La Colombe</em>, for a peace congress held in Paris in 1949. It soon became an international symbol of peace.",
    pressBridge2: "An international peace award established in Moscow around the same time is often regarded as an alternative to the Nobel Peace Prize. One of the digitized <a href=\"https://docs.historyrussia.org/ru/nodes/441325-fadeev-stalinu-ob-uchrezhdenii-mezhdunarodnyh-premiy-sovetskogo-soyuza-11-noyabrya-1949-g#mode/inspect/page/1/zoom/4\">archival documents</a> does state that <button type=\"button\" class=\"fn-ref\" id=\"fnref-15\" data-fn=\"15\">members of the Nobel Committee</button> “flattered Anglo-American imperialists”, but the newly established Soviet prize should support <em>peace-loving progressive forces</em> around the world. Of course, on the opposite side of the polarized world, the new Soviet international award was also seen as a tool of ideological influence.",
    pressBridge3: "In any case, new “fires” continued to break out on different theaters of the global confrontation known as the Cold War. Against this backdrop, a new chapter in the international pursuit of peace was unfolding - and new stars were beginning to shine.",
    hOcc: "Their work",
    capOcc: "What work did they do, in brief?",
    hDrafts: "Draft ideas",
    draftsParkNote: "Parked here while we decide what belongs in the main story.",
    draftsList: "<ul><li>Illustrate the data we already have - a grid of Pravda scans.</li><li>Two people refused the cash award.</li><li>Dynamics and total prize fund in dollars, or in today’s dollars (decrees name a money prize; also the 1961 Soviet monetary reform and redenomination).</li><li>Composition or geography of the international committee that chose laureates - full data for roughly 5–15 of about 30 members; the chair is probably known for every year.</li><li>Something about the headlines of the longer newspaper pieces that introduce all laureates: «ЛАУРЕАТЫ МЕЖДУНАРОДНЫХ СТАЛИНСКИХ ПРЕМИЙ МИРА» (Laureates of the international Stalin Peace Prizes), «ВЫДАЮЩИЕСЯ БОРЦЫ ЗА МИР» (Outstanding fighters for peace), «В АВАНГАРДЕ БОРЦОВ ЗА МИР» (In the vanguard of the fight for peace), «В ПЕРВЫХ РЯДАХ БОРЦОВ ЗА МИР» (In the front ranks of the fight for peace), «СЛАВНЫЕ БОРЦЫ ЗА МИР И ДРУЖБУ МЕЖДУ НАРОДАМИ» (Glorious fighters for peace and friendship among the peoples), «РАДИ МИРА И ЖИЗНИ НА ЗЕМЛЕ» (For peace and for life on earth), «Люди с пламенными сердцами» (People with burning hearts).</li><li>For the ghosts: briefly note that there was also a World Peace Council / World Peace Congress prize, that that committee awarded its own medals, and that state awards given to foreigners - such as the <a href=\"https://ru.wikipedia.org/wiki/%D0%9E%D1%80%D0%B4%D0%B5%D0%BD_%D0%94%D1%80%D1%83%D0%B6%D0%B1%D1%8B_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BE%D0%B2\">Order of Friendship of Peoples</a> - can pull a name into secondary lists without a Lenin Peace Prize decree.</li><li>Parked for later: <a href=\"https://cyberleninka.ru/article/n/holodnaya-voyna-s-modernizmom-mezhdunarodnaya-stalinskaya-premiya-v-kontekste-zapadno-sovetskih-literaturnyh-vzaimodeystviy-perioda/viewer\">Holodnaya voyna s modernizmom… (CyberLeninka)</a> - it has several examples of data from the Russian archive.</li></ul>",
    draftStampStalinAlt: "USSR postage stamp showing the International Stalin Peace Prize medal.",
    draftStampLeninAlt: "USSR postage stamp showing the International Lenin Peace Prize medal.",
    draftMedalBaBefore: "Stalin, 1953",
    draftMedalBaAfter: "Lenin, 1976",
    draftMedalBaAria: "Compare the Stalin medal and the Lenin medal. Drag to wipe between them.",
    draftMedalBaCap: "Medals aligned: the Stalin Prize on a 1953 stamp (CPA 1717) and the Lenin Prize on a 1976 stamp (CPA 4606). Drag across the portrait. The 1956 decree changes the face on the medal.",
    n3: "Fig. 3.",
    n3a: "Fig. 3a.",
    n3b: "Fig. 3b.",
    capOccRain: "How the award decree introduced them",
    capOccChord: "More than one thing at once",
    occStackRain: "The decrees were dense. “Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.”",
    occStackClouds: "Let’s try to classify them and show them <button type=\"button\" class=\"fn-ref\" id=\"fnref-4\" data-fn=\"4\">in groups</button>.",
    occStackChord: "Still, for 41% of laureates <button type=\"button\" class=\"fn-ref\" id=\"fnref-5\" data-fn=\"5\">one class is not enough</button>.",
    occStackCivic: "At the same time, 61 of those 66 multi-class people are also “civic leaders” - the label added most often. A decree cannot hold the lives of those 66.",
    occStackTriple: "Two laureates have three classes at once. Hard to draw. Between the two of them: scientist, state figure, civic leader, cultural figure.",
    occStackHide: "(hide)",
    occStackShow: "(open\nstory)",
    occChordAria: "Flower-shaped hex chart: civic leaders in the center, five other occupation classes as petals, and stems of people who belong to two classes.",
    occChordHint: "Of the {m} laureates Pravda described with two classes, {c} were also called “civic leaders”: the label the paper most often added to someone’s main occupation.",
    occChordBridge: "{n} people in intersection hubs",
    occChordPair: "{a} ∩ {b}: {n}",

    hYear: "Prize years",
    capYearAward: "Award and handover?",
    capYear: "In which years were they awarded?",
    capYearSpan: "For a year, or several",
    yearSlipSpan: "Sometimes the decree names one year, sometimes two or three. The square stretches across those years. <mark>Hatching</mark> marks prizes for several years.",
    yearSlipAward: "The logistics of awarding the prize were complicated.<br>We know <span class=\"years-key years-key-on\">how things worked formally</span>. An international committee affiliated with the Soviet parliament <span class=\"years-key years-key-on\">selected the recipients</span> and determined the year or years for which the prize was awarded. The committee’s <span class=\"years-key years-key-on\">decrees were published</span> in newspapers and in the official gazette of government acts (<em>Vedomosti</em>, roughly equivalent to the U.S. Federal Register).<br>But we know very little about <span class=\"years-key years-key-on\">when the awards were actually presented</span>. Nelson Mandela, for example, did not receive his award until twelve years after the decree conferring it had been issued (<a href=\"https://www.deseret.com/2002/10/30/19685808/mandela-finally-picks-up-his-lenin-peace-prize/\">Deseret News, October 30, 2002</a>).",
    yearSlipAnnounce: "But the rhythm of awarding was complicated. The <mark class=\"is-stalin\">Stalin</mark> prize was announced in the same year; the <mark class=\"is-lenin\">Lenin</mark> pattern kept shifting. And sometimes the prize went quiet for years.",
    yearScrubAria: "Fig. 4 scroll. Ticks mark each change.",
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
    announceNoteLabelGap3: "…every three years?",
    announceNoteLabelPerestroika: "+3 years",
    announceNoteAnnualStalin: "From 1951 through 1955, the <mark class=\"is-stalin\">“Stalin”</mark> Prize was announced in December of the year named in the decree.",
    announceNoteRename: "After Stalin’s death there is a pause of about two years before the prize settles again, under Lenin’s name. The 1956 cohort is not announced until early 1958.",
    announceNoteAnnualLenin: "Through the mid-1960s the <mark class=\"is-lenin\">“Lenin”</mark> Prize was usually announced around May 1, for the previous year.",
    announceNoteBiennial: "From the late 1960s a cohort often covers two years. That practice enters the rules only in the 1989 resolution.",
    announceNoteGap3: "The 1980–1982 cohort names three years in one decree, the widest span on the chart.",
    announceNotePerestroika: "At the height of perestroika the prize goes quiet, then returns once more in 1990, about three years after the last regular cohort.",
    announceAria: "Two parallel time rails. Top: year or span named in the decree. Bottom: announcement day. Ribbons join award time to announcement; diamond size is the number of people.",
    hAge: "Their ages",
    capAge: "How old were they when it was awarded?",
    agesScrubAria: "Fig. 6 scroll. Ticks mark each focus change.",
    n6: "Fig. 6.",
    n6a: "Fig. 6a.",
    capBand: "The majority",
    bandAria: "Same age beeswarm as Fig. 6. The middle two-thirds stay in color with a ring; the tails fade. Dashed lines mark the mean and the edges of that band.",
    n6b: "Fig. 6b.",
    capYoung: "35 or under",
    youngAria: "Same age beeswarm as Fig. 6. Laureates aged 35 or under (rounded) stay in color with a ring; the rest fade.",
    n6c: "Fig. 6c.",
    capOld: "85 or older",
    oldAria: "Same age beeswarm as Fig. 6. Laureates aged 85 or older (rounded) stay in color with a ring; the rest fade.",
    n6d: "Fig. 6d.",
    capPosthumous: "Who was awarded posthumously?",
    posthumousYes: "Posthumous",
    posthumousNo: "While alive",
    posthumousAria: "Same age beeswarm as Fig. 6. Posthumous laureates stay in color with a ring; the rest fade.",
    n6e: "Fig. 6e.",
    capCentury: "Who was born in the 19th century?",
    centuryYes: "Born in the 19th century",
    centuryNo: "Born in the 20th century",
    centuryAria: "Same age beeswarm as Fig. 6. Laureates born before 1900 stay in color with a ring; the rest fade.",
    n6f: "Fig. 6f.",
    capDied21: "Who died in the 21st century?",
    died21Yes: "Died in the 21st century",
    died21No: "Died earlier or still alive",
    died21Aria: "Same age beeswarm as Fig. 6. Laureates who died in 2000 or later stay in color with a ring; the rest fade.",
    n6g: "Fig. 6g.",
    capAlive: "And how many of them are alive today?",
    aliveYes: "Alive today",
    aliveNo: "Deceased",
    aliveAria: "Same age beeswarm as Fig. 6. Deceased laureates are faded; anyone still living stays in color, with a ring.",
    n7: "Chronicle 3.",
    capRename1989: "From “For Strengthening Peace Among the Peoples” to the Lenin Peace Prize, during perestroika",
    rename1989Label: "The 1989 rewriting of the prize",
    rename1989Side: "Enlarge the note",
    rename1989UkazSide: "Enlarge the resolution",
    rename1989StatuteSide: "Enlarge the statute",
    rename1989AnnotTitle: "…the issue of the International Lenin Peace Prize was considered. A new status for the prize was approved, and so were the regulations for the committee.",
    rename1989AnnotHeader: "Presidium of the Supreme Soviet of the USSR. Resolution of December 11, 1989, No. 905-1. On the International Lenin Peace Prize",
    rename1989AnnotThinking: "…its awarding in light of the present stage of the movement of broad public forces for the survival of humanity, the building of a nuclear-free and nonviolent world, the establishment in international affairs of new political thinking…",
    rename1989AnnotRename: "1. Consider it expedient henceforth to name the International Lenin Prize “For strengthening peace among the peoples” the International Lenin Peace Prize.",
    rename1989AnnotIdeology: "First, the document moves us from “the struggle against the instigators of war and for the strengthening of peace” to the language of “disarmament, humanism, democratization, a world without violence, and the global problems of our time.”",
    rename1989AnnotGroups: "Second, candidates may now be nominated by “national and international civic foundations, organizations, and movements; scientific and research centers, institutes and institutions; and educational institutions.”",
    rename1989AnnotApril: "Third, the date is fixed again, “…on the birthday of V. I. Lenin — April 22…”.",
    rename1989AnnotCash: "…a gold medal with a portrait of V. I. Lenin and a cash award of 50,000 rubles, or the same sum in foreign currency.",
    rename1989CapPravda: "By the end of 1989 the country was already deep in “perestroika”: radical reform, political instability, shortages, an internal crisis. The prize was not spared. About the prize's last document, Pravda printed only a short note.",
    rename1989CapPravdaLead: "By the end of 1989 the country was already deep in “perestroika”: radical reform, political instability, shortages, an internal crisis. The prize was not spared.",
    rename1989CapPravdaZoom: "About the prize's last document, Pravda printed only a short note.",
    rename1989AskPravda: "So what did it say?",
    rename1989CapUkaz: "As in 1956, the prize is renamed again. The 1989 change went further. It speaks of renewal and improvement, of new political thinking, of the survival of humanity, of a world without nuclear weapons. It also lists the main documents that came before, which is what you need if you are checking the record.",
    rename1989AskUkaz: "And what’s in the statute?",
    rename1989CapStatute: "A statute of the prize also appears. <mark>A long document explaining the renewals and improvements</mark>.",
    rename1989AskStatute: "And what did Pravda print?",
    rename1989ScanAlt: "Pravda, December 12, 1989, page 1, with the Presidium meeting note marked in the upper right column.",
    rename1989UkazScanAlt: "Resolution of the Presidium of the Supreme Soviet of the USSR of December 11, 1989, No. 905-1, on the International Lenin Peace Prize.",
    rename1989StatuteScanAlt: "Statute of the International Lenin Peace Prize, approved December 11, 1989.",
    rename1989PravdaSource: "Front page of <em>Pravda</em> with a short note on the Presidium meeting. Details are not printed. <a href=\"https://archive.org/details/1989346_4216\" title=\"Pravda, December 12, 1989, no. 346 (26064), page 1\">Scan of the issue</a>.",
    rename1989UkazSource: "Resolution on the <button type=\"button\" class=\"fn-ref\" id=\"fnref-9\" data-fn=\"9\">last change to the prize</button>. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Full text</a>.",
    rename1989StatuteSource: "Statute of the International Lenin Peace Prize, approved by the same resolution. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Full text of the statute</a>.",
    n8: "Fig. 8.",
    n9: "Fig. 9.",
    hMap: "Their geography",
    capMapSeq: "Where are they from?",
    mapSeqAria: "Mercator map in three stages: a raw scatter of birthplaces, then birthplaces gathered by region, then the regions Pravda named. Scroll through the figure to move ahead. Anyone who changed region is filled in red.",
    occScrubAria: "Scrub Fig. 3 stages: decree lines, everyone together, occupation groups, class overlaps",
    mapSeqScrubAria: "Scrub Fig. 8 animation: births, regions, Pravda",
    mapSeqCard1Title: "Where were they born?",
    mapSeqCard1Body: "Each open circle is a birthplace.",
    mapSeqCard2Title: "In which <button type=\"button\" class=\"fn-ref\" id=\"fnref-10\" data-fn=\"10\">\"regions\" of the world</button>?",
    mapSeqCard2Body: "Country borders change. The borders of a \"region\" change less.",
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
    female: "Women",
    male: "Men",
    hGhost: "Ghost winners (draft)",
    capGhost: "Not on this list?",
    ghostEssay: "<p><strong>[нейрослоп] 8 спорных имён вне 161; почему не в основных графиках; архив R-9522.</strong> Eight names sit outside the portrait charts above. Louis Aragon, Funmilayo Ransome-Kuti, Hikmat Abu Zayd, Sam Nujoma, Charilaos Florakis, and Abdul Sattar Edhi appear on secondary lists, but this story does not count them with the 161 until the paper trail is settled. Halldór Laxness is named for 1952 on some prize pages, though his Soviet award that year was the World Peace Council literary prize. Martin Andersen Nexø appears on incomplete lists and sat on the prize committee, but is not in a decree.</p><p>Online pages, language Wikipedias, and even the Yearbook of the Great Soviet Encyclopedia do not always agree. Other Soviet orders and medals, and other international prizes, can pull a name into an encyclopedia entry or a web list without proving a Lenin Peace Prize decree in <em>Pravda</em>. The decisive file would be collection R-9522 at the State Archive of the Russian Federation, read in person and not only as a database record.</p><p>The wall below holds those eight. Sample scans, neighboring awards, and pictures of the pages that probably supplied each name will join them here. Until the paper trail is settled, the charts above stay with faces we can show.</p>",
    hData: "The data",
    dataLorem1: "The main source was the complete archive of the Soviet newspaper Pravda. We marked the old pages up by hand and with <a href=\"https://github.com/PADDLEPADDLE/PADDLEOCR\">PaddleOCR-VL-1.6</a>, a model that reads scanned pages and their layout.",
    dataLorem2: "Decrees awarding the international prize were printed in the newspaper in full. An issue usually gives the prize year, the surname and given name, the country the person represented, and a short biographical note. For the rest, the exact birthplace and the dates of birth and death, we used AI agents. They checked the newspaper against Wikipedia and Wikidata, in every language those projects have. We also asked the agents for an occupation and, where possible, the country where the person was active. Other primary sources, for example the archive of the Committee on the International Lenin Peace Prizes, 1949–1991 (collection R-9522, 1 inventory, 194 files, covering 1949–1991, State Archive of the Russian Federation), are probably still not digitized. Some published work shows that, besides the decrees, the archive holds verbatim transcripts of the committees’ meetings. Other secondary sources, such as the yearbooks of the Great Soviet Encyclopedia, are almost unavailable online and sometimes contain factual errors.",
    dataStrip1953Alt: "Pravda, December 21, 1953, page 1, the decree awarding the prize for 1953.",
    dataStrip1977Alt: "Pravda, May 1, 1979, page 4, the decree awarding the prize for 1977–1978.",
    dataStripToolAlt: "The annotator used to mark portrait boxes on a Pravda page and assign each box to a laureate.",
    dataSliderPrev: "Previous example",
    dataSliderNext: "Next example",
    dataSliderDots: "Marked examples",
    dataSliderPages: "Marked decree pages",
    dataSliderTool: "Portrait annotator",
    hintEn: "English Wikipedia article",
    hintRu: "Russian Wikipedia article",
    occMissing: "Occupation not recorded",
    birthCoords: "Birth coordinates",
    series_stalin: "Stalin Prize",
    series_lenin: "Lenin Prize",
    series_lenin_peace: "Lenin Peace Prize",
    yearAria: "Laureates by prize year. Each square is one person. Pink squares are women, teal squares are men.",
    yearAssembleAria: "One chart. Squares are laureates on the years named in the decree; pink is women, teal is men. Ribbons fall from those years to the announcement day. Diamond size is how many people were named together.",
    mapSeqFacetEurope: "Europe",
    mapSeqFacetAfrica: "Africa",
    mapSeqFacetNorthAmerica: "North & Central America",
    mapSeqFacetSouthAmerica: "South America",
    mapSeqFacetAsiaOceania: "Asia & Oceania",
    tocExtra: "Keepsakes",
    capExtra: "Keepsakes",
    extraLead: "Each chronicle unlocks one artifact from its era. Click to read.",
    extraWhere1949: "To unlock it, read the chronicle “The 1949 decree”, at the second change.",
    extraWhere1956: "To unlock it, read the chronicle “The 1956 rename”, at the second change.",
    extraWhere1989: "To unlock it, read the chronicle “The 1989 statute”, at the second change.",
    extraWherePrize: "To unlock it, collect the other four.",
    extraPrizePendingName: "Souvenir pin or postcard",
    extraPrizeWait: "A keepsake of the World Congress of Peace Forces, Moscow, October 1973. When the other four are here, one of the two is handed over.",
    extraBadgeName: "Souvenir pin of the Congress of Peace Forces",
    extraBadgeAbout: "A commemorative souvenir pin: World Congress of Peace Forces, Moscow, October 1973.",
    extraCardName: "Postcard of the Congress of Peace Forces",
    extraCardAbout: "A postal card for the congress in Moscow, 1973: “Peace is the business of all, and of each.”",
    extraComplete: "All five are here.",
    extraUnlocked: "Keepsake unlocked, %1/%5",
    extraListen: "Listen",
    extraHymnName: "Anthem of the Democratic Youth of the World",
    extraHymnAbout: "Anatoly Novikov wrote it for the 1947 youth festival, in the same postwar moment as the founding decree. The photograph is a Soviet Kontsertny EPG-4 record player.",
    extraStampName: "Stamp of the World Federation of Democratic Youth",
    extraStampAbout: "A 1960 Soviet stamp for the fifteenth year of the World Federation of Democratic Youth, 1945–1960.",
    extraTbilisiName: "Photocard of the unrest against the “criticism of J. V. Stalin” in Tbilisi, 1956",
    extraTbilisiAbout: "A photocard of the March 1956 demonstration at the Stalin monument in Tbilisi.",
    extraFilmName: "The film Good Bye, Lenin!",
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
    fnListTitle: "Пояснения",
    fnBack: "Вернуться к тексту",
    fnBackLink: "К тексту",
    tocLabel: "Содержание",
    tocOpening: "Премия",
    tocPrize: "«Правда», 1945–1950",
    tocFounding: "Указ 1949 года",
    tocRename: "Переименование 1956 года",
    tocRename1989: "Статут 1989 года",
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
    fn12: "По советским законам вся полнота власти принадлежала Советам (парламентам, представительным органам), а западное разделение властей считалось «буржуазным» пережитком. Считалось, что в «бесклассовом обществе» у всего народа единый интерес.",
    fn13: "Мы собрали данные о реальных просмотрах страниц людьми (без роботов), в Википедии на всех языках за 60 дней: со 2 октября по 30 ноября 2026 года. Для этого использовали <a href=\"https://www.mediawiki.org/wiki/Extension:PageViewInfo\">PageViewInfo</a>. Пример запроса: https://{язык}.wikipedia.org/w/api.php?action=query&amp;prop=pageviews, например <a href=\"https://en.wikipedia.org/w/api.php?action=query&amp;prop=pageviews&amp;titles=Pablo_Picasso\">Pablo_Picasso в английской Википедии</a>. Суммарно было больше 5500 страниц.",
    fn14: "Мы используем заголовки из советской газеты «Правда». Выбранные конфликты визуально смешаны с событиями мирной рутины. Важно, что сейчас некоторые заголовки сгенерированы, чтобы лучше описать событие. Более полный список конфликтов с 1945 года есть в статье <a href=\"https://www.armyupress.army.mil/Portals/7/military-review/Archives/English/Dir-Select/military-review-december-1962-original.pdf\">Peace in Our Time: Fact or Fable?</a>, <em>Military Review</em>, December 1962, pp. 55–58. Методология анализа газет для описания нарратива холодной войны была, например, в <a href=\"https://www.jstor.org/stable/24758258\">How Dominant Narratives Rise and Fall: Military Conflict, Politics, and the Cold War Consensus</a>.",
    fn15: "Впрочем, дискуссия о том, насколько Нобелевский комитет следует антивоенной части <a href=\"https://www.nobelpeaceprize.org/nobel-peace-prize/history/alfred-nobel-s-will\">завещания Альфреда Нобеля</a>, продолжается и сегодня. Сайт Нобелевской премии ведёт страницу о некоторых избранных <a href=\"https://www.nobelprize.org/prizes/themes/controversies-and-criticisms/\">спорах и критике</a> из прошлого.",
    h1: "От Сталинской до Ленинской: советская международная премия «За укрепление мира между народами»",
    opener: "Сорок лет, с 1950 по 1990 год, Советский Союз присуждал собственную премию мира. Она закончилась вместе с государством, которое её давало.",
    intro: "Премии мира присуждают <button type=\"button\" class=\"fn-ref\" id=\"fnref-1\" data-fn=\"1\">самые разные учреждения</button>. Их дают правительства, и их дают религиозные организации, университеты и частные фонды. Одни известны по всему миру, другие известны главным образом тем, кто их получил. Одни длятся всего несколько лет и затем исчезают. Другие присуждают и десятилетия спустя после учреждения. У каждой премии своё определение мира и миростроительства, и каждый наградный комитет судит по своим критериям и <button type=\"button\" class=\"fn-ref\" id=\"fnref-2\" data-fn=\"2\">своим пристрастиям</button>. История ниже - об одной из самых долгих, массовых и важных премий мира XX века.",
    destalinLabel: "Десталинизация в «Правде», 1953-1956",
    destalinNext: "Дальше",
    destalinPrev: "Назад",
    destalinWhy: "Но почему?",
    destalinWhatNext: "Что было дальше?",
    destalinAskDeath: "В чём она была выражена?",
    destalinAskBeria: "Что было дальше?",
    destalinAskMalenkov: "Что было дальше?",
    destalinAskCult: "Как это повлияло на премию?",
    destalinAskRename: "Но почему так произошло?",
    destalinWantKnow: "Хотите узнать?",
    destalinYes: "Да",
    destalinNo: "Нет",
    destalinClickHint: "нажмите, чтобы увидеть",
    destalinCapDeath: "3,5 года назад <mark>умер Сталин</mark>",
    destalinCapBeria: "Уже через 4 месяца <mark>увольняют и исключают из партии Берия</mark>, главу внутренней госбезопасности. Вскоре расстрелян",
    destalinCapMalenkov: "Но через 2 года <mark>уходит и Маленков</mark>",
    destalinCapCult: "За три года <mark class=\"is-ink\">Хрущёв получает всё больше власти и влияния</mark>, и он же говорит о культе личности Сталина.",
    destalinCapRename: "6 сентября 1956 премию <mark>переименовали</mark>",
    destalinRenameSum: "Один идеологический символ заменили на другой, но процедура и идея премии не изменились. Это были <mark>визуальные изменения</mark>.<br>Прошлых победителей попросили вернуть медали со Сталиным для обмена. Статистики по обмену нет. Сейчас сложно найти или увидеть ранние медали.",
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
    destalinAnnotDeath: "Сталин совмещал две важные роли — главы правительства и лидера партии. После его смерти власть перешла к «коллективному руководству», и между ведущими группировками элиты началась борьба. Советская система отрицала <button type=\"button\" class=\"fn-ref\" id=\"fnref-12\" data-fn=\"12\">«разделение властей»</button>, но в то же время все элиты опасались чрезмерной консолидации власти в одних руках, поэтому выстраивались сложные неформальные системы сдержек и противовесов.",
    destalinAnnotBeria: "Доклад «…о преступных антипартийных и антигосударственных действиях Л. П. Берия, направленных на подрыв Советского государства в интересах иностранного капитала…» перед партийным руководством читал <mark>Маленков, глава правительства</mark>",
    destalinAnnotMalenkov: "Советский парламент соглашается с происходящим. На одном собрании они принимают и оставку Маленкова по собственному желанию, и предложение <mark>Хрущёва, главы партии</mark>, о назначении Булганина новым главой правительства.",
    destalinAnnotCult: "Он же говорит о культе личности Сталина.<br>А ещё через полтора года он совместит на себе обе роли Сталина",
    decreeScanAlt: "«Правда», 21 декабря 1949 г., стр. 2. Указ отмечен в левой колонке сверху.",
    decreeSide: "Увеличить указ",
    decreePage: "Вся полоса",
    decreeSource: "Вторая страница «Правды», официальной газеты советской компартии, выпуск посвящённый 70-летию И. Сталина с напечатанным <button type=\"button\" class=\"fn-ref\" id=\"fnref-3\" data-fn=\"3\">указом об учреждении</button> советской премии мира.",
    rename: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Указ</p><p>Президиума Верховного Совета СССР</p><p>О переименовании международных</p><p>Сталинских премий</p><p>в международные Ленинские премии</p><p>«За укрепление мира между народами»</p></header><div class=\"ukaz-body\"><p>1. Учитывая пожелания Комитетов по международным Сталинским премиям<sup>1</sup>, переименовать международные Сталинские премии в международные Ленинские премии «За укрепление мира между народами».</p><p>2. Установить, что лица, награждаемые международной Ленинской премией, получают:</p><ul class=\"ukaz-items\"><li>а) диплом лауреата международной Ленинской премии;</li><li>б) золотую нагрудную медаль с изображением В. И. Ленина;</li><li>в) денежную премию в размере 100 тысяч рублей.</li></ul><p>3. П. п. а) и б) § 2 настоящего Указа распространить также и на лиц, получивших Международную премию «За укрепление мира между народами» в период 1950-1955 гг.</p><p>4. Установить, что международные Ленинские премии «За укрепление мира между народами» присуждаются ежегодно в количестве до 10 премий Комитетом по международным Ленинским премиям.</p><p>5. Порядок выдвижения кандидатов на международные Ленинские премии «За укрепление мира между народами» и условия присуждения этих премий разрабатывает и публикует Комитет по международным Ленинским премиям.</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Москва, Кремль. 6 сентября 1956 г.</p></footer><p class=\"ukaz-note\"><sup>1</sup> Были учреждены Указом Президиума Верховного Совета СССР от 20 декабря 1949 г. («Ведомости Верховного Совета СССР», 1949, № 66).</p>",
    renameScanAlt: "«Правда», 8 сентября 1956 г., стр. 1. Указ о переименовании отмечен слева внизу.",
    renameSource: "На снимке полоса «Правды» с напечатанным указом о <button type=\"button\" class=\"fn-ref\" id=\"fnref-8\" data-fn=\"8\">переименовании премии</button>. <a href=\"https://archive.org/details/1956252_3945\" title=\"«Правда», 8 сентября 1956 г., № 252 (13915), стр. 1\">Скан номера</a>.",
    rename1989: "<header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Постановление</p><p>Президиума Верховного Совета СССР</p><p>от 11 декабря 1989 г. № 905-1</p><p>О Международной Ленинской премии мира</p></header><div class=\"ukaz-body\"><p class=\"ukaz-note\"><em>«Правда»</em>, 12 декабря 1989 г.: «По сообщению Комитета Верховного Совета СССР по международным делам, с которым выступил А. С. Дзасохов, рассмотрен вопрос о международной Ленинской премии мира. Утверждены новый статус премии и положение о Комитете по международным Ленинским премиям мира.»</p><p>Рассмотрев предложение Комитета Верховного Совета СССР по международным делам о преобразовании международной Ленинской премии «За укрепление мира между народами» и совершенствовании практики ее присуждения с учетом современного этапа движения широких общественных сил за выживание человечества, строительство безъядерного и ненасильственного мира, утверждение в международных делах нового политического мышления, Президиум Верховного Совета СССР постановляет:</p><p>1. Считать целесообразным впредь именовать международную Ленинскую премию «За укрепление мира между народами» международной Ленинской премией мира.</p><p>2. Утвердить Статут международной Ленинской премии мира.</p><p>3. Утвердить Положение о Комитете по международным Ленинским премиям мира.</p><p>4. Считать утратившими силу:</p><ul class=\"ukaz-items\"><li>Указ Президиума Верховного Совета СССР от 6 сентября 1956 года «О международных Ленинских премиях «За укрепление мира между народами»» в редакции Указов от 15 февраля 1980 года и 26 ноября 1986 года;</li><li>Указ Президиума Верховного Совета СССР от 22 апреля 1957 года «Об утверждении диплома и золотой нагрудной медали лауреата международной Ленинской премии «За укрепление мира между народами»» в редакции Указа от 15 февраля 1980 года;</li><li>Постановление Президиума Верховного Совета СССР от 22 апреля 1966 года «О Комитете по международным Ленинским премиям «За укрепление мира между народами»» в редакции Указов от 15 февраля 1980 года и 26 ноября 1986 года.</li></ul></div><header class=\"ukaz-head\"><p class=\"ukaz-kicker\">Из статута</p><p>Международной Ленинской премии мира</p><p>(утверждён тем же постановлением)</p></header><div class=\"ukaz-body\"><p>1. Международная Ленинская премия мира присуждается гражданам любой страны независимо от их политических взглядов, национальности, расы, вероисповедания и общественного положения за выдающиеся заслуги в деятельности, направленной на предотвращение ядерной катастрофы, прекращение гонки вооружений и достижение разоружения, обеспечение всеобщей безопасности, строительство безъядерного и ненасильственного мира, укрепление международного сообщества на принципах нового политического мышления, а также за вклад в борьбу за общечеловеческие интересы и ценности.</p><p>3. Кандидатов на соискание премии могут выдвигать: правительства; академии наук; ассоциации научных работников; союзы писателей, журналистов, художников, композиторов; объединения юристов; женские и молодежные ассоциации и организации; инициативные группы; национальные и международные общественные фонды, организации и движения; научные и исследовательские центры, институты и учреждения; учебные заведения.</p><p>7. … Решение Комитета о присуждении премии публикуется в печати в день рождения В. И. Ленина - 22 апреля соответствующего года.</p><p>9. Лица, удостоенные Международной Ленинской премии мира, получают: диплом лауреата Международной Ленинской премии мира; золотую нагрудную медаль с изображением В. И. Ленина; денежную часть премии в размере 50 тысяч рублей или эквивалентную сумму в иностранной валюте. …</p></div><footer class=\"ukaz-signoff\"><p class=\"ukaz-place\">Москва, Кремль. 11 декабря 1989 г.</p></footer>",
    rename1989ScanAlt: "«Правда», 12 декабря 1989 г., стр. 1. Заметка о заседании Президиума отмечена в правой колонке сверху.",
    rename1989Source: "На снимке полоса «Правды» с сообщением о заседании Президиума на следующий день после постановления; детали не печатают. Полный текст постановления и утверждённого им статута - в другом месте. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Расшифровка постановления и статута</a>. <a href=\"https://archive.org/details/1989346_4216\" title=\"«Правда», 12 декабря 1989 г., № 346 (26064), стр. 1\">Скан номера</a>. <a href=\"https://vedomosti.sssr.su/1989/29/\">«Ведомости Съезда народных депутатов СССР и Верховного Совета СССР», 1989, № 27, ст. 534</a>.",
    n1: "Рис. 1.",
    hAll: "Лауреаты",
    capAll: "Лауреаты",
    heroLineGender: "мужчины и женщины",
    heroLineParty: "партийные и беспартийные",
    heroLineFaith: "из разных мировых религий",
    heroLineWorld: "из каждой части света",
    heroFameSlip: "Не все из них известны сегодня, но каждый из них определённо внёс свой вклад в историю. Портреты масштабированы согласно <button type=\"button\" class=\"fn-ref\" id=\"fnref-13\" data-fn=\"13\">популярности в интернете</button>.",
    heroScrubAria: "Прокрутка рис. 1. Засечки отмечают равные портреты, просмотры и голубя.",
    n2: "Рис. 2.",
    capPress: "(После)военный мир, в котором учреждали премию",
    n2a: "Хроника 1.",
    capFounding: "Указ, которым учреждали премию",
    foundingScrubAria: "Прокрутка хроники 1. Засечки отмечают каждую смену.",
    destalinScrubAria: "Прокрутка хроники 2. Засечки отмечают каждую смену.",
    rename1989ScrubAria: "Прокрутка хроники 3. Засечки отмечают каждую смену.",
    pressScrubAria: "Прокрутка рис. 2. Засечки отмечают каждый заголовок.",
    pressSlipAllies: "К сожалению, после окончания Второй мировой войны и победы над Германией и Японией <span class=\"press-rain-mark\">конфликты и нестабильность</span> в мире <button type=\"button\" class=\"fn-ref\" id=\"fnref-14\" data-fn=\"14\">никуда не исчезли</button>. Бывшие союзники не могли прийти к общему решению по многим вопросам, а сложные и вынужденные компромиссы лишь усиливали напряжённость, замораживая многие противоречия.",
    pressBridge1: "Однако вместе с новыми конфликтами росла и популярность международных движений и конгрессов за мир. Например, для одного из таких конгрессов, проходившего в Париже в 1949 году, Пабло Пикассо создал изображение белой голубки - <em>La Colombe</em>, которая вскоре стала известным всем символом мира.",
    pressBridge2: "Созданную примерно в то же время в Москве международную награду часто рассматривают как альтернативу Нобелевской премии мира. В одном из оцифрованных <a href=\"https://docs.historyrussia.org/ru/nodes/441325-fadeev-stalinu-ob-uchrezhdenii-mezhdunarodnyh-premiy-sovetskogo-soyuza-11-noyabrya-1949-g#mode/inspect/page/1/zoom/4\">архивных документов</a> действительно встречается утверждение, что <button type=\"button\" class=\"fn-ref\" id=\"fnref-15\" data-fn=\"15\">члены Нобелевского комитета</button> начали «угодничать перед англо-американскими империалистами». Новая советская премия, в свою очередь, должна была поддерживать миролюбивые прогрессивные силы во всех странах мира. Конечно, в противоположном лагере раскалывающегося мира новую советскую международную награду также стали считать инструментом идеологического влияния.",
    pressBridge3: "В любом случае на разных театрах глобального противостояния, известного как холодная война, вспыхивали всё новые «пожары». На этом фоне в истории послевоенного движения за мир открывалась новая глава — и зажигались новые звёзды.",
    hOcc: "Их деятельность",
    capOcc: "Чем они занимались, если кратко?",
    hDrafts: "Черновые идеи",
    draftsParkNote: "Отложено сюда, пока решаем, что войдёт в основной рассказ.",
    draftsList: "<ul><li>Иллюстрация данных, которые у нас уже есть - сетка сканов из «Правды».</li><li>Двое отказались от денежной награды.</li><li>Динамика и общий призовой фонд премии в долларах или в долларах на сегодня (указы называют денежную премию; также денежная реформа и деноминация 1961).</li><li>Состав или география международного комитета, решавшего, кого награждать - полные данные примерно по 5–15 из около 30 членов; председатель комитета, вероятно, известен по всем годам.</li><li>Что-нибудь про заголовки расширенных газетных статей, описывающих всех лауреатов: «ЛАУРЕАТЫ МЕЖДУНАРОДНЫХ СТАЛИНСКИХ ПРЕМИЙ МИРА», «ВЫДАЮЩИЕСЯ БОРЦЫ ЗА МИР», «В АВАНГАРДЕ БОРЦОВ ЗА МИР», «В ПЕРВЫХ РЯДАХ БОРЦОВ ЗА МИР», «СЛАВНЫЕ БОРЦЫ ЗА МИР И ДРУЖБУ МЕЖДУ НАРОДАМИ», «РАДИ МИРА И ЖИЗНИ НА ЗЕМЛЕ», «Люди с пламенными сердцами» и т. д.</li><li>К призракам: коротко описать, что была ещё премия Всемирного совета / конгресса мира, что этот комитет также выдавал свои медали, и что иностранцам давали государственные награды - например <a href=\"https://ru.wikipedia.org/wiki/%D0%9E%D1%80%D0%B4%D0%B5%D0%BD_%D0%94%D1%80%D1%83%D0%B6%D0%B1%D1%8B_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BE%D0%B2\">Орден Дружбы народов</a> - из-за которых имя может попасть во вторичные списки без указа о Ленинской премии мира.</li><li>Отложено на потом: <a href=\"https://cyberleninka.ru/article/n/holodnaya-voyna-s-modernizmom-mezhdunarodnaya-stalinskaya-premiya-v-kontekste-zapadno-sovetskih-literaturnyh-vzaimodeystviy-perioda/viewer\">«Холодная война с модернизмом…» (КиберЛенинка)</a> - там есть несколько примеров данных из российского архива.</li></ul>",
    draftStampStalinAlt: "Почтовая марка СССР с медалью Международной Сталинской премии мира.",
    draftStampLeninAlt: "Почтовая марка СССР с медалью Международной Ленинской премии мира.",
    draftMedalBaBefore: "Сталин, 1953",
    draftMedalBaAfter: "Ленин, 1976",
    draftMedalBaAria: "Сравнение медали Сталина и медали Ленина. Тяните, чтобы перейти от одной к другой.",
    draftMedalBaCap: "Медали совмещены: Сталинская премия на марке 1953 года (CPA 1717) и Ленинская на марке 1976 года (CPA 4606). Проведите по портрету. Указ 1956 года меняет лицо на медали.",
    n3: "Рис. 3.",
    n3a: "Рис. 3а.",
    n3b: "Рис. 3б.",
    capOccRain: "Кем их представили в указе о награждении",
    capOccChord: "Победители многогранны",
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

    hYear: "Годы присуждения",
    capYearAward: "Присуждение и вручение?",
    capYear: "В каких годах они были награждены?",
    capYearSpan: "За год или несколько",
    yearSlipSpan: "Иногда указ называет один год, иногда два или три. Квадрат тянется на эти годы. <mark>Штриховка</mark> отмечает премии за несколько лет.",
    yearSlipAward: "«Логистика» премии была сложной.<br>Мы знаем <span class=\"years-key years-key-on\">формальную сторону</span>. Международный комитет при Советском парламенте <span class=\"years-key years-key-on\">решал, кому присудить</span> премию за соответствующий период. Их <span class=\"years-key years-key-on\">указ публиковался</span> в газетах и сборнике государственных актов («Ведомости», аналог федерального реестра США).<br>Но мы почти не знаем <span class=\"years-key years-key-on\">даты фактических вручений</span>. Например, Нельсон Мандела смог получить свою награду только через 12 лет после указа о награждении (<a href=\"https://www.deseret.com/2002/10/30/19685808/mandela-finally-picks-up-his-lenin-peace-prize/\">Deseret News, 30 октября 2002</a>).",
    yearSlipAnnounce: "Но динамика награждения была сложной. <mark class=\"is-stalin\">«Сталинскую»</mark> объявляли в том же году, паттерн <mark class=\"is-lenin\">«Ленинской»</mark> менялся. А иногда премию не выдавали годами.",
    yearScrubAria: "Прокрутка рис. 4. Засечки отмечают каждую смену.",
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
    announceNoteLabelGap3: "…раз в три года?",
    announceNoteLabelPerestroika: "+3 года",
    announceNoteAnnualStalin: "С 1951 по 1955 год <mark class=\"is-stalin\">«сталинские»</mark> премии объявляли в декабре того же года, что назван в указе.",
    announceNoteRename: "После смерти Сталина около двух лет паузы, пока премия снова не устаканивается уже под именем Ленина; группу 1956 года объявляют только в начале 1958-го.",
    announceNoteAnnualLenin: "До середины 1960-х <mark class=\"is-lenin\">«Ленинские»</mark> премии обычно объявляли около 1 мая за предыдущий год.",
    announceNoteBiennial: "С конца 1960-х одна группа часто покрывает два года. В правилах эту практику запишут только в постановлении 1989 года.",
    announceNoteGap3: "Группа 1980-1982 называет три года в одном указе - самый широкий промежуток на графике.",
    announceNotePerestroika: "В разгар «перестройки» премия затихает и возвращается ещё раз в 1990-м - примерно три года от последней обычной группы.",
    announceAria: "Две параллельные оси времени. Вверху - год или промежуток в указе. Внизу - день объявления. Ленты соединяют присуждение с объявлением; размер ромба - число людей.",
    hAge: "Их возраст",
    capAge: "Сколько им было лет, когда их наградили?",
    agesScrubAria: "Прокрутка рис. 6. Засечки отмечают смену фокуса.",
    n6: "Рис. 6.",
    n6a: "Рис. 6а.",
    capBand: "Большинство",
    bandAria: "Тот же рой возрастов, что на рис. 6. Средние две трети списка в цвете и с кольцом; хвосты приглушены. Пунктир - средний возраст и границы этой полосы.",
    n6b: "Рис. 6б.",
    capYoung: "До 35 лет",
    youngAria: "Тот же рой возрастов, что на рис. 6. До 35 лет включительно (с округлением) остаются в цвете и с кольцом; остальные приглушены.",
    n6c: "Рис. 6в.",
    capOld: "85 лет и старше",
    oldAria: "Тот же рой возрастов, что на рис. 6. 85 лет и старше (с округлением) остаются в цвете и с кольцом; остальные приглушены.",
    n6d: "Рис. 6г.",
    capPosthumous: "Кого наградили посмертно?",
    posthumousYes: "Посмертно",
    posthumousNo: "При жизни",
    posthumousAria: "Тот же рой возрастов, что на рис. 6. Посмертные лауреаты остаются в цвете и с кольцом; остальные приглушены.",
    n6e: "Рис. 6д.",
    capCentury: "Кто родился в XIX веке?",
    centuryYes: "Родились в XIX веке",
    centuryNo: "Родились в XX веке",
    centuryAria: "Тот же рой возрастов, что на рис. 6. Родившиеся до 1900 года остаются в цвете и с кольцом; остальные приглушены.",
    n6f: "Рис. 6е.",
    capDied21: "Кто умер в XXI веке?",
    died21Yes: "Умерли в XXI веке",
    died21No: "Умерли раньше или ещё живы",
    died21Aria: "Тот же рой возрастов, что на рис. 6. Умершие в 2000 году и позже остаются в цвете и с кольцом; остальные приглушены.",
    n6g: "Рис. 6ж.",
    capAlive: "А сколько из них живы сегодня?",
    aliveYes: "Живы сегодня",
    aliveNo: "Умерли",
    aliveAria: "Тот же рой возрастов, что на рис. 6. Умершие лауреаты приглушены; живой знак остаётся в цвете и с кольцом.",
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
    rename1989AnnotIdeology: "Во-первых, от «дела борьбы против поджигателей войны и за укрепление мира» документ переносит нас к языку «разоружения, гуманизма, демократизации, мира без насилия, глобальных проблем современности».",
    rename1989AnnotGroups: "Во-вторых, лауреатами могут стать «национальные и международные общественные фонды, организации и движения; научные и исследовательские центры, институты и учреждения, учебные заведения».",
    rename1989AnnotApril: "В-третьих, снова цементируется практика награждения, «…в день рождения В. И. Ленина — 22 апреля…».",
    rename1989AnnotCash: "…золотая медаль с изображением В. И. Ленина и денежная часть премии в размере 50 тысяч рублей или эквивалентная сумма в иностранной валюте.",
    rename1989CapPravda: "К концу 1989 года страна уже была глубоко в «перестройке» — это был период радикальных реформ и политической нестабильности, дефицита и внутреннего кризиса. Однако, радикальные изменения в политике и обществе не обошли стороной и премию. О последнем документе премии «Правда» напечатала только короткую заметку.",
    rename1989CapPravdaLead: "К концу 1989 года страна уже была глубоко в «перестройке» — это был период радикальных реформ и политической нестабильности, дефицита и внутреннего кризиса. Однако, радикальные изменения в политике и обществе не обошли стороной и премию.",
    rename1989CapPravdaZoom: "О последнем документе премии «Правда» напечатала только короткую заметку.",
    rename1989AskPravda: "А что там сказано?",
    rename1989CapUkaz: "Как и в 1956 году, премию снова переименовывают. Но ребрендинг 1989 был глубже — он говорил про обновление и улучшение. Пишут про новое политическое мышление в международных делах, выживание человечества, безъядерный мир. Для исследовательских целей важно, что перечисляют список всех основных документов из прошлого.",
    rename1989AskUkaz: "А что в статуте?",
    rename1989CapStatute: "Также появляется статут о премии. <mark>Большой документ, поясняющий обновления и улучшения</mark>.",
    rename1989AskStatute: "А что написала «Правда»?",
    rename1989ScanAlt: "«Правда», 12 декабря 1989 г., стр. 1. Заметка о заседании Президиума отмечена в правой колонке сверху.",
    rename1989UkazScanAlt: "Постановление Президиума Верховного Совета СССР от 11 декабря 1989 г. № 905-1 о Международной Ленинской премии мира.",
    rename1989StatuteScanAlt: "Статут Международной Ленинской премии мира, утверждён 11 декабря 1989 г.",
    rename1989PravdaSource: "Первая полоса «Правды» с короткой заметкой о заседании Президиума. Детали не печатают. <a href=\"https://archive.org/details/1989346_4216\" title=\"«Правда», 12 декабря 1989 г., № 346 (26064), стр. 1\">Скан номера</a>.",
    rename1989UkazSource: "Постановление о <button type=\"button\" class=\"fn-ref\" id=\"fnref-9\" data-fn=\"9\">последнем изменении премии</button>. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Полный текст</a>.",
    rename1989StatuteSource: "Статут Международной Ленинской премии мира, утверждён тем же постановлением. <a href=\"http://pravo.levonevsky.org/baza/soviet/sssr1118.htm\">Полный текст статута</a>.",
    n8: "Рис. 8.",
    n9: "Рис. 9.",
    hMap: "Их география",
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
    ghostEssay: "<p><strong>[нейрослоп] 8 спорных имён вне 161; почему не в основных графиках; архив R-9522.</strong> Восемь имён стоят вне портретных графиков выше. Луи Арагон, Фунмилайо Рэнсем-Кути, Хикмат Абу-Зейд, Сэм Нуйома, Харилаос Флоракис и Абдул Саттар Эдхи есть во вторичных списках, но в этом рассказе они не входят в счёт 161, пока не сведена бумажная цепочка. Халлдоура Лакснесса на некоторых страницах премии называют за 1952 год, хотя его советская награда того года была литературной премией Всемирного совета мира. Мартин Андерсен-Нексё встречается в неполных списках и входил в комитет премии, но в указах его нет.</p><p>Сетевые страницы, языковые Википедии и даже Ежегодник Большой советской энциклопедии не всегда совпадают. Другие советские ордена и медали, как и другие международные премии, могут втянуть имя в энциклопедическую статью или веб-список, не доказывая указа о Ленинской премии мира в «Правде». Решающим корпусом был бы фонд Р-9522 в Государственном архиве Российской Федерации - прочитанный лично, а не только по записи в базе.</p><p>Стена ниже держит этих восьмерых. Образцы сканов, соседние награды и картинки того, откуда они, вероятно, пришли, присоединятся сюда. Пока бумажная цепочка не сведена, графики выше держатся лиц, которые мы можем показать.</p>",
    hData: "Данные",
    dataLorem1: "Основным источником данных был полный архив советской газеты «Правда». Для цикла подготовки данных были размечены старые газеты вручную и с помощью <a href=\"https://github.com/PADDLEPADDLE/PADDLEOCR\">PaddleOCR-VL-1.6</a>, ведущей на сегодня Visual-Language-Model для задач Optical Character Recognition и Complex Semantic Layout Analysis.",
    dataLorem2: "Указы о награждениях международной премией публиковались в газете дословно. Обычно из номера можно узнать год награждения, фамилию и имя, страну аффилиации и короткую выжимку биографии. Для сбора и проверки дополнительных данных, таких как точное место рождения, даты рождения и смерти, мы использовали AI-агентов, которые обходили их и сверяли с массивом данных от фонда Викимедиа - Википедия и Викиданные на всех доступных языках. Дополнительно мы просили агентов выделить биографические справки - род занятий, страну деятельности, где возможно. Другие первичные источники, например архив Комитета по Международным Ленинским премиям мира, 1949-1991 (Ф. Р-9522, 1 оп., 194 ед. хр., крайние даты: 1949-1991, Государственный архив Российской Федерации) вероятно до сих пор не оцифрованы - но некоторые работы онлайн показывают, что кроме текста указов там также хранятся стенограммы совещаний наградных комитетов. Другие вторичные источники, такие как Ежегодники Большой советской энциклопедии за все годы, практически недоступны онлайн и иногда содержат фактические ошибки.",
    dataStrip1953Alt: "«Правда», 21 декабря 1953, страница 1, указ о присуждении премии за 1953 год.",
    dataStrip1977Alt: "«Правда», 1 мая 1979, страница 4, указ о присуждении премии за 1977–1978 годы.",
    dataStripToolAlt: "Инструмент разметки: рамки портретов на полосе «Правды» и назначение каждой рамки лауреату.",
    dataSliderPrev: "Предыдущий пример",
    dataSliderNext: "Следующий пример",
    dataSliderDots: "Размеченные примеры",
    dataSliderPages: "Размеченные полосы указов",
    dataSliderTool: "Инструмент разметки портретов",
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
    tocExtra: "Вещи эпохи",
    capExtra: "Вещи эпохи",
    extraLead: "Каждая «хроника» открывала один артефакт соответствующей эпохи. Нажмите, чтобы прочитать.",
    extraWhere1949: "Чтобы разблокировать, прочитайте хронику «Указ 1949 года», на втором переходе.",
    extraWhere1956: "Чтобы разблокировать, прочитайте хронику «Переименование 1956 года», на втором переходе.",
    extraWhere1989: "Чтобы разблокировать, прочитайте хронику «Статут 1989 года», на втором переходе.",
    extraWherePrize: "Чтобы разблокировать, соберите остальные четыре.",
    extraPrizePendingName: "Значок или открытка",
    extraPrizeWait: "Памятная вещь Всемирного конгресса миролюбивых сил, Москва, октябрь 1973. Когда остальные четыре на месте, вручают одно из двух.",
    extraBadgeName: "Значок конгресса миролюбивых сил",
    extraBadgeAbout: "Памятный значок «Всемирный конгресс миролюбивых сил. Москва. Октябрь 1973».",
    extraCardName: "Открытка конгресса миролюбивых сил",
    extraCardAbout: "Почтовая открытка к конгрессу в Москве, 1973 год: «Мир — дело всех и каждого!».",
    extraComplete: "Все пять на месте.",
    extraUnlocked: "Памятный предмет разблокирован, %1/%5",
    extraListen: "Слушать",
    extraHymnName: "Гимн демократической молодёжи мира",
    extraHymnAbout: "Анатолий Новиков написал его к фестивалю молодёжи 1947 года, в том же послевоенном моменте, что и указ об учреждении. На фото советский электропроигрыватель «Концертный ЭПГ-4».",
    extraStampName: "Марка Всемирной федерации демократической молодёжи",
    extraStampAbout: "Марка СССР 1960 года к 15-летию Всемирной федерации демократической молодёжи, 1945–1960.",
    extraTbilisiName: "Фотокарточка с волнений против «критики И. В. Сталина» в г. Тбилиси, 1956",
    extraTbilisiAbout: "Фотокарточка митинга у памятника Сталину в Тбилиси, март 1956 года.",
    extraFilmName: "Фильм «Гудбай, Ленин!»",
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
  if (linkedKey) en.push("Representative of " + countryLabel(linkedKey));
  return en.join(". ") + (en.length ? "." : "");
}

function sortName(person) {
  return personName(person);
}

function occLabel(value) {
  if (!value) return t("occMissing");
  var english = {
    politician: "State figure",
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
    politician: ["state figure", "state figures", "государственный деятель", "государственных деятеля", "государственных деятелей"],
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
    return lang === "ru" ? "Год премии не установлен" : "Prize year unknown";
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
  if (lang === "ru") return countNoun(n, "", "", "лауреат", "лауреата", "лауреатов") + " рядами, затем по просмотрам Википедии, затем силуэтом голубя с оливковой ветвью";
  return countNoun(n, "laureate", "laureates", "", "", "") + " in rows, then by Wikipedia page views, then as a dove with an olive branch";
}

function heroCountLabel(n) {
  if (lang === "ru") {
    return countNoun(n, "", "", "человек", "человека", "человек") + " в этом рассказе";
  }
  return countNoun(n, "person", "people", "", "", "") + " in this story";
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
  return countNoun(n, "round", "rounds", "", "", "");
}

function tallyLaureates(n) {
  if (lang === "ru") return countNoun(n, "", "", "лауреат", "лауреата", "лауреатов");
  return countNoun(n, "laureate", "laureates", "", "", "");
}

function tallyCountries(n) {
  if (lang === "ru") return countNoun(n, "", "", "страна", "страны", "стран");
  return countNoun(n, "country", "countries", "", "", "");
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
  return twoThirds + " laureates were between " + from + " and " + to + " years old when the prize was awarded.";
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
  return "Indira Gandhi, the only laureate awarded " + ageKey("posthumously", "on") + ", a stateswoman and prime minister of India. Everyone else was awarded the prize " + ageKey("while alive", "off") + ".";
}

function posthumousMarkAria(person, posthumous) {
  var base = ageMarkAria(person);
  if (lang === "ru") {
    return base + (posthumous ? ", посмертно" : ", при жизни");
  }
  return base + (posthumous ? ", posthumous" : ", while alive");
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
    ageKey("Three people were 35 or under", "on") + " on the day of the award:",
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
    "... and " + ageKey("three people aged 85 or older", "on") + ":",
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
