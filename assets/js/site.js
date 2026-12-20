(() => {
  const translations = {
    brand: ["আমার বাংলাদেশ", "My Bangladesh"],
    profileKicker: ["ডেভেলপার পরিচিতি", "Developer profile"], profileName: ["Md Shaddam Hossein", "Md Shaddam Hossein"],
    profileDesignationLabel: ["পদবি", "Designation"], profileDesignation: ["Senior Software Engineer | AI & Robotics Engineer", "Senior Software Engineer | AI & Robotics Engineer"],
    profileCompanyLabel: ["প্রতিষ্ঠান", "Company"], profileExperienceLabel: ["অভিজ্ঞতা", "Experience"], profileExperience: ["৬+ বছর", "6+ Years"],
    profileExpertiseLabel: ["দক্ষতার ক্ষেত্র", "Expertise"],
    profileContactLabel: ["যোগাযোগ ও প্রোফাইল", "Contact & profiles"], profileDeveloperPortfolio: ["ডেভেলপার পোর্টফোলিও", "Developer portfolio"], profileProfessionalPortfolio: ["প্রফেশনাল পোর্টফোলিও", "Professional portfolio"], profileCompanySite: ["প্রতিষ্ঠানের ওয়েবসাইট", "Company website"], profileEmail: ["ইমেইল", "Email"], profileWhatsApp: ["WhatsApp", "WhatsApp"],
    navMap: ["মানচিত্র", "Map"], navAbout: ["পরিচিতি", "About"], navKnowledge: ["সাধারণ জ্ঞান", "General knowledge"], navHeritage: ["ঐতিহ্য", "Heritage"], cta: ["দেশকে জানুন", "Explore the country"],
    heroEyebrow: ["দক্ষিণ এশিয়ার নদীমাতৃক দেশ", "A river country in South Asia"], heroTitle: ["আমার সোনার<br><em>বাংলাদেশ</em>", "My Golden<br><em>Bangladesh</em>"], heroIndex: ["BD <span>·</span> ১৯৭১", "BD <span>·</span> 1971"],
    heroLead: ["নদী, সবুজ আর মানুষের ভালোবাসায় গড়া—আমাদের স্বাধীন, প্রাণবন্ত বাংলাদেশ।", "Shaped by rivers, green landscapes and the warmth of its people—this is our independent, vibrant Bangladesh."],
    heroButton: ["বাংলাদেশকে জানুন", "Discover Bangladesh"], heroCaption: ["একটি দেশ · অগণিত গল্প", "One country · countless stories"],
    anthemQuote: ["“আমার সোনার বাংলা, আমি তোমায় ভালোবাসি”", "“My Golden Bengal, I love you”"], flagCaption: ["লাল-সবুজের পতাকা", "The red and green flag"],
    heroBottomLeft: ["গঙ্গা–ব্রহ্মপুত্র–মেঘনা বদ্বীপ", "Ganges–Brahmaputra–Meghna Delta"], heroBottomRight: ["২৩° ৪৮′ উত্তর · ৯০° ২৪′ পূর্ব", "23° 48′ N · 90° 24′ E"],
    atGlance: ["এক নজরে", "At a glance"], country: ["বাংলাদেশ", "Bangladesh"], areaValue: ["১,৪৭,৫৭০", "147,570"], areaUnit: ["বর্গকিলোমিটার", "square kilometres"], capital: ["ঢাকা", "Dhaka"], capitalLabel: ["রাজধানী", "Capital"],
    divisions64: ["৮ বিভাগ", "8 divisions"], districts64: ["৬৪ জেলা", "64 districts"], populationShort: ["প্রায় ১৭ কোটি", "About 170 million"], censusLabel: ["জনসংখ্যা · ২০২২ শুমারি", "Population · 2022 census"],
    mapEyebrow: ["দেশটাকে দেখুন", "Explore the map"], mapTitle: ["নদী আর সবুজে আঁকা <em>মানচিত্র</em>", "A map shaped by <em>rivers and green</em>"],
    mapIntro: ["দক্ষিণ এশিয়ার বুকে, বঙ্গোপসাগরের উত্তরে—নদীবিধৌত এক বদ্বীপের দেশ বাংলাদেশ।", "In South Asia, north of the Bay of Bengal, Bangladesh is a country shaped by a great river delta."],
    mapCardTitle: ["বাংলাদেশের প্রশাসনিক মানচিত্র", "Administrative map of Bangladesh"], mapBadge: ["৮ বিভাগ · ৬৪ জেলা", "8 divisions · 64 districts"],
    mapCaption: ["জেলাগুলো নিজ নিজ বিভাগের রঙে চিহ্নিত", "Districts are colour-coded by division"], mapCredit: ["মানচিত্রের নকশা", "Map artwork"],
    divisionDhaka: ["ঢাকা", "Dhaka"], divisionChattogram: ["চট্টগ্রাম", "Chattogram"], divisionRajshahi: ["রাজশাহী", "Rajshahi"], divisionKhulna: ["খুলনা", "Khulna"],
    divisionBarishal: ["বরিশাল", "Barishal"], divisionSylhet: ["সিলেট", "Sylhet"], divisionRangpur: ["রংপুর", "Rangpur"], divisionMymensingh: ["ময়মনসিংহ", "Mymensingh"],
    mapRead: ["মানচিত্রের পাঠ", "Reading the map"], mapAsideTitle: ["বদ্বীপের<br>হৃদয়ে বাংলাদেশ", "Bangladesh<br>at the heart of a delta"],
    mapAsideText: ["পদ্মা, যমুনা ও মেঘনার পলিতে গড়ে ওঠা বিস্তীর্ণ সমভূমি; দক্ষিণে উন্মুক্ত বঙ্গোপসাগর, পূর্ব-দক্ষিণে পাহাড়ি অঞ্চল।", "A broad plain shaped by the Padma, Jamuna and Meghna rivers, opening to the Bay of Bengal in the south, with hills in the southeast."],
    locationTitle: ["অবস্থান", "Location"], locationText: ["দক্ষিণ এশিয়া · ২০°৩৪′–২৬°৩৮′ উত্তর", "South Asia · 20°34′–26°38′ N"],
    boundaryTitle: ["সীমানা", "Borders"], boundaryText: ["ভারত ও মিয়ানমার; দক্ষিণে বঙ্গোপসাগর", "India and Myanmar; Bay of Bengal to the south"],
    riverTitle: ["প্রধান নদী", "Major rivers"], riverText: ["পদ্মা · যমুনা · মেঘনা · ব্রহ্মপুত্র", "Padma · Jamuna · Meghna · Brahmaputra"],
    adminTitle: ["প্রশাসনিক বিন্যাস", "Administrative divisions"], adminText: ["৮ বিভাগ · ৬৪ জেলা", "8 divisions · 64 districts"],
    mapNote: ["মানচিত্রে জেলা-সীমানা দেখানো হয়েছে; জেলার বাংলা নাম নিচের তালিকায় পাবেন। এটি জরিপ বা নেভিগেশনের জন্য নয়।", "The map shows district boundaries; use the list below for district names. It is not for surveying or navigation."],
    districtEyebrow: ["জেলা পরিচিতি", "District guide"], districtTitle: ["বিভাগ অনুযায়ী <em>৬৪ জেলা</em>", "<em>64 districts</em> by division"], districtIntro: ["বিভাগের নাম খুলে প্রতিটি জেলার তালিকা দেখুন।", "Open a division to see its district list."],
    districtNamesLabel: ["জেলাসমূহ", "Districts"],
    districtsDhaka: ["ঢাকা · ফরিদপুর · গাজীপুর · গোপালগঞ্জ · কিশোরগঞ্জ · মাদারীপুর · মানিকগঞ্জ · মুন্সিগঞ্জ · নারায়ণগঞ্জ · নরসিংদী · রাজবাড়ী · শরীয়তপুর · টাঙ্গাইল", "Dhaka · Faridpur · Gazipur · Gopalganj · Kishoreganj · Madaripur · Manikganj · Munshiganj · Narayanganj · Narsingdi · Rajbari · Shariatpur · Tangail"],
    districtsChattogram: ["বান্দরবান · ব্রাহ্মণবাড়িয়া · চাঁদপুর · চট্টগ্রাম · কুমিল্লা · কক্সবাজার · ফেনী · খাগড়াছড়ি · লক্ষ্মীপুর · নোয়াখালী · রাঙামাটি", "Bandarban · Brahmanbaria · Chandpur · Chattogram · Cumilla · Cox’s Bazar · Feni · Khagrachhari · Lakshmipur · Noakhali · Rangamati"],
    districtsRajshahi: ["বগুড়া · চাঁপাইনবাবগঞ্জ · জয়পুরহাট · নওগাঁ · নাটোর · পাবনা · রাজশাহী · সিরাজগঞ্জ", "Bogura · Chapainawabganj · Joypurhat · Naogaon · Natore · Pabna · Rajshahi · Sirajganj"],
    districtsKhulna: ["বাগেরহাট · চুয়াডাঙ্গা · যশোর · ঝিনাইদহ · খুলনা · কুষ্টিয়া · মাগুরা · মেহেরপুর · নড়াইল · সাতক্ষীরা", "Bagerhat · Chuadanga · Jashore · Jhenaidah · Khulna · Kushtia · Magura · Meherpur · Narail · Satkhira"],
    districtsBarishal: ["বরগুনা · বরিশাল · ভোলা · ঝালকাঠি · পটুয়াখালী · পিরোজপুর", "Barguna · Barishal · Bhola · Jhalokati · Patuakhali · Pirojpur"],
    districtsSylhet: ["হবিগঞ্জ · মৌলভীবাজার · সুনামগঞ্জ · সিলেট", "Habiganj · Moulvibazar · Sunamganj · Sylhet"],
    districtsRangpur: ["দিনাজপুর · গাইবান্ধা · কুড়িগ্রাম · লালমনিরহাট · নীলফামারী · পঞ্চগড় · রংপুর · ঠাকুরগাঁও", "Dinajpur · Gaibandha · Kurigram · Lalmonirhat · Nilphamari · Panchagarh · Rangpur · Thakurgaon"],
    districtsMymensingh: ["জামালপুর · ময়মনসিংহ · নেত্রকোনা · শেরপুর", "Jamalpur · Mymensingh · Netrokona · Sherpur"],
    highlightsDhaka: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>আহসান মঞ্জিল · লালবাগ কেল্লা · পানাম নগর · জামদানি · পুরান ঢাকার খাবার", "<strong>Heritage & highlights</strong><br>Ahsan Manzil · Lalbagh Fort · Panam City · Jamdani · Old Dhaka cuisine"],
    highlightsRangpur: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>কান্তজিউ মন্দির · তাজহাট জমিদারবাড়ি · তিস্তা ব্যারাজ · বেগম রোকেয়ার স্মৃতি", "<strong>Heritage & highlights</strong><br>Kantajew Temple · Tajhat Palace · Teesta Barrage · Begum Rokeya's legacy"],
    highlightsChattogram: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>কক্সবাজার · সেন্ট মার্টিন · কাপ্তাই হ্রদ · পার্বত্য চট্টগ্রাম · মেজবানি খাবার", "<strong>Heritage & highlights</strong><br>Cox's Bazar · St. Martin's Island · Kaptai Lake · Chattogram Hill Tracts · Mezban feast"],
    highlightsRajshahi: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>পাহাড়পুর বৌদ্ধবিহার · পুঠিয়া মন্দির · বরেন্দ্র জাদুঘর · আম ও রেশম", "<strong>Heritage & highlights</strong><br>Paharpur Buddhist Vihara · Puthia temples · Varendra Museum · Mangoes and silk"],
    highlightsKhulna: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>সুন্দরবন · ষাট গম্বুজ মসজিদ · বাগেরহাটের ঐতিহাসিক মসজিদ নগরী · চুইঝাল", "<strong>Heritage & highlights</strong><br>The Sundarbans · Sixty Dome Mosque · Historic Mosque City of Bagerhat · Chui jhal"],
    highlightsBarishal: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>কুয়াকাটা · ভাসমান পেয়ারা বাজার · দুর্গাসাগর · ইলিশ", "<strong>Heritage & highlights</strong><br>Kuakata · Floating guava markets · Durga Sagar · Hilsa"],
    highlightsSylhet: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>চা-বাগান · জাফলং · রাতারগুল · হযরত শাহজালাল (র.)-এর মাজার · সাতকরা", "<strong>Heritage & highlights</strong><br>Tea gardens · Jaflong · Ratargul swamp forest · Shrine of Hazrat Shahjalal · Satkara"],
    highlightsMymensingh: ["<strong>ঐতিহ্য ও পরিচিতি</strong><br>শশী লজ · মুক্তাগাছার মণ্ডা · ব্রহ্মপুত্র নদ · গারো পাহাড়ি জনপদ", "<strong>Heritage & highlights</strong><br>Shashi Lodge · Muktagacha monda sweets · Brahmaputra River · Garo hills and communities"],
    aboutEyebrow: ["আমাদের পরিচয়", "Who we are"], aboutTitle: ["একটু সবুজ,<br>একটু <em>লাল।</em>", "A little green,<br>a little <em>red.</em>"],
    aboutText: ["বাংলাদেশ শুধু মানচিত্রের একটি দেশ নয়—এটি ভাষার জন্য লড়াই, স্বাধীনতার জন্য ত্যাগ, আর একসঙ্গে এগিয়ে চলার গল্প।", "Bangladesh is more than a shape on a map: it is a story of a language movement, the struggle for independence, and moving forward together."],
    flagMeaning: ["লালের বুকে সবুজ—অদম্য বাংলাদেশের প্রতীক", "A red sun on green: the spirit of Bangladesh"], detailsLabel: ["দেশের খুঁটিনাটি", "Country details"], detailsCount: ["০১ — ০৪", "01 — 04"],
    identityTitle: ["রাষ্ট্র ও পরিচয়", "Nation & identity"], identityText: ["<b>সরকারি নাম</b> গণপ্রজাতন্ত্রী বাংলাদেশ<br><b>রাজধানী</b> ঢাকা<br><b>রাষ্ট্রভাষা</b> বাংলা<br><b>মুদ্রা</b> বাংলাদেশি টাকা (৳ / BDT)<br><b>সময়</b> বাংলাদেশ মান সময় · UTC+6", "<b>Official name</b> People's Republic of Bangladesh<br><b>Capital</b> Dhaka<br><b>Official language</b> Bangla<br><b>Currency</b> Bangladeshi taka (৳ / BDT)<br><b>Time zone</b> Bangladesh Standard Time · UTC+6"],
    geographyTitle: ["ভূগোল ও প্রকৃতি", "Geography & nature"], geographyText: ["<b>অবস্থান</b> দক্ষিণ এশিয়া<br><b>আয়তন</b> ১,৪৭,৫৭০ বর্গকিমি<br><b>প্রধান নদী</b> পদ্মা, যমুনা, মেঘনা, ব্রহ্মপুত্র<br><b>ভূপ্রকৃতি</b> বদ্বীপ, সমভূমি ও পাহাড়<br><b>উপকূল</b> বঙ্গোপসাগর", "<b>Region</b> South Asia<br><b>Area</b> 147,570 sq km<br><b>Major rivers</b> Padma, Jamuna, Meghna, Brahmaputra<br><b>Landscape</b> Delta, plains and hills<br><b>Coast</b> Bay of Bengal"],
    historyTitle: ["ইতিহাসের দিন", "Days in history"], historyText: ["<b>ভাষা আন্দোলন</b> ২১ ফেব্রুয়ারি ১৯৫২<br><b>স্বাধীনতা দিবস</b> ২৬ মার্চ<br><b>বিজয় দিবস</b> ১৬ ডিসেম্বর<br><b>স্বাধীনতা অর্জন</b> ১৯৭১<br><b>জাতীয় সংগীত</b> আমার সোনার বাংলা", "<b>Language Movement</b> 21 February 1952<br><b>Independence Day</b> 26 March<br><b>Victory Day</b> 16 December<br><b>Independence</b> 1971<br><b>National anthem</b> Amar Shonar Bangla"],
    peopleTitle: ["প্রশাসন ও মানুষ", "People & administration"], peopleText: ["<b>বিভাগ</b> ৮টি<br><b>জেলা</b> ৬৪টি<br><b>জনসংখ্যা</b> প্রায় ১৭ কোটি · ২০২২ শুমারি<br><b>প্রতিবেশী</b> ভারত ও মিয়ানমার<br><b>জাতীয় পরিচয়</b> বৈচিত্র্যময় সংস্কৃতি ও ভাষা", "<b>Divisions</b> 8<br><b>Districts</b> 64<br><b>Population</b> About 170 million · 2022 census<br><b>Neighbours</b> India and Myanmar<br><b>Identity</b> Diverse cultures and languages"],
    heritageEyebrow: ["আমাদের গর্ব", "Our heritage"], heritageTitle: ["প্রকৃতি, সংস্কৃতি <em>ও ঐতিহ্য</em>", "Nature, culture <em>& heritage</em>"], heritageIntro: ["বাংলার ঋতু, নদী আর লোকজ সুরে মিশে আছে আমাদের পরিচয়।", "Our identity is woven through Bengal's seasons, rivers and folk traditions."],
    natureLabel: ["প্রকৃতি", "Nature"], sundarbansTitle: ["সুন্দরবন ও বঙ্গোপসাগর", "The Sundarbans & Bay of Bengal"], sundarbansText: ["বিশ্বের বৃহত্তম ম্যানগ্রোভ অরণ্যের অংশ বাংলাদেশের দক্ষিণে। নদী, উপকূল আর সবুজ বন এ দেশের প্রকৃতিকে দিয়েছে স্বতন্ত্র রূপ।", "The Sundarbans, the world's largest mangrove forest, extends into southern Bangladesh. Rivers, coasts and green forests shape the country's landscape."], tigerPhotoCredit: ["সুন্দরবনের রয়েল বেঙ্গল টাইগার", "Royal Bengal tiger in the Sundarbans"],
    newYear: ["শুভ<br>নববর্ষ", "Happy<br>New Year"], cultureLabel: ["সংস্কৃতি", "Culture"], cultureTitle: ["উৎসব ও লোকজ ঐতিহ্য", "Festivals & folk traditions"], cultureText: ["পহেলা বৈশাখ, নবান্ন, বাউলগান, জামদানি ও নকশিকাঁথা—বাংলার সৃজনশীলতা প্রজন্ম থেকে প্রজন্মে বয়ে চলে।", "Pohela Boishakh, Nabanna, Baul songs, Jamdani and Nakshi Kantha carry Bengali creativity from one generation to the next."],
    symbolsLabel: ["জাতীয় প্রতীক", "National symbols"], symbolsTitle: ["আমাদের আপন চিহ্ন", "Symbols close to home"], symbolsText: ["জাতীয় ফুল শাপলা, জাতীয় ফল কাঁঠাল, জাতীয় মাছ ইলিশ, জাতীয় পাখি দোয়েল—প্রকৃতির সঙ্গে আমাদের গভীর বন্ধন।", "The water lily, jackfruit, hilsa and magpie robin are national symbols that reflect a close bond with nature."], shaplaPhotoCredit: ["বাংলাদেশের জাতীয় ফুল শাপলা", "Shapla, Bangladesh's national flower"],
    closingEyebrow: ["লাল-সবুজের ভালোবাসা", "Love in red and green"], closingTitle: ["বাংলাদেশ—আমার<br><em>পরিচয়, আমার গর্ব।</em>", "Bangladesh—my<br><em>identity, my pride.</em>"],
    previewHint: ["<span aria-hidden=\"true\">⛶</span> বড় দেখুন", "<span aria-hidden=\"true\">⛶</span> View larger"],
    martyrsEyebrow: ["মুক্তিযুদ্ধের স্মরণে", "In memory of the Liberation War"], martyrsTitle: ["জাতীয় স্মৃতিসৌধ <em>সৃজনের ইতিহাস</em>", "National Martyrs' Monument <em>and its history</em>"],
    martyrsText: ["সাভারের এই স্মৃতিসৌধ বাংলাদেশের স্বাধীনতা সংগ্রামের এক জীবন্ত ইতিহাস। স্থপতি সৈয়দ মাইনুল হোসেনের নকশায় সাতটি উল্লম্ব স্তম্ভ ১৯৫২ সালের ভাষা আন্দোলন থেকে ১৯৭১ সালের মহান মুক্তিযুদ্ধ—সাতটি গুরুত্বপূর্ণ অধ্যায়কে স্মরণ করায়।", "At Savar, this monument is a living history of Bangladesh's independence struggle. Architect Syed Mainul Hossain's seven upward structures commemorate seven key chapters, from the 1952 Language Movement to the 1971 Liberation War."],
    martyrs1952: ["ভাষা আন্দোলন", "Language Movement"],
    martyrs1954: ["যুক্তফ্রন্ট বিজয়", "United Front victory"],
    martyrs1966: ["ছয় দফা আন্দোলন", "Six-Point Movement"],
    martyrs1969: ["গণঅভ্যুত্থান", "Mass uprising"],
    martyrs1970: ["নির্বাচনী বিজয়", "Election victory"],
    martyrs1971: ["মহান মুক্তিযুদ্ধ", "Liberation War"],
    martyrsToday: ["বিজয় ও স্বাধীনতা", "Victory and independence"],
    closingText: ["নদী থেকে সমুদ্র, ভাষা থেকে স্বাধীনতা—বাংলাদেশের গল্প বয়ে চলুক প্রজন্ম থেকে প্রজন্মে।", "From rivers to the sea, from language to freedom—may Bangladesh's story live on through generations."],
    loveEyebrow: ["বাংলাদেশের মানচিত্র", "Map of Bangladesh"], loveTitle: ["সবুজে-লালেই গড়া আমার বাংলাদেশ", "My Bangladesh in green and red"], loveText: ["পদ্মা ও মেঘনা থেকে সুন্দরবন ও কক্সবাজার—নদী, পাহাড়, সমুদ্র আর মানুষের গল্পে সমৃদ্ধ এই দেশ।", "From the Padma and Meghna to the Sundarbans and Cox's Bazar—rivers, hills, sea and people enrich this country."],
    anthemEyebrow: ["জাতীয় সংগীত", "National anthem"], anthemTitle: ["আমার সোনার বাংলা", "Amar Sonar Bangla"], anthemLines: ["আমার সোনার বাংলা, আমি তোমায় ভালোবাসি।<br>চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।<br><br>ও মা, ফাগুনে তোর আমের বনে ঘ্রাণে পাগল করে,<br>মরি হায়, হায় রে—<br>ও মা, অঘ্রাণে তোর ভরা ক্ষেতে আমি কী দেখেছি মধুর হাসি।<br><br>কী শোভা, কী ছায়া গো, কী স্নেহ, কী মায়া গো—<br>কী আঁচল বিছায়েছ বটের মূলে, নদীর কুলে কুলে।<br><br>মা, তোর মুখের বাণী আমার কানে লাগে অমৃতসমান।", "My golden Bengal, I love you.<br>Your sky and breeze play the flute within my life forever.<br><br>O mother, the fragrance of mango blossoms in spring drives me mad—<br>Alas, alas!<br>In autumn, I see the sweet smile in your harvest fields.<br><br>What beauty and shadow, what affection and tenderness—<br>What a garment you spread beneath banyan roots and along river banks.<br><br>Mother, your words are as sweet as nectar to my ears."], anthemAuthor: ["গীতিকার: রবীন্দ্রনাথ ঠাকুর", "Lyricist: Rabindranath Tagore"],
    knowledgeEyebrow: ["দ্রুত মনে রাখুন", "Quick revision"], knowledgeTitle: ["বাংলাদেশ <em>সাধারণ জ্ঞান</em>", "Bangladesh <em>general knowledge</em>"], knowledgeIntro: ["ইতিহাস, জাতীয় প্রতীক, ভৌগোলিক পরিচিতি ও গুরুত্বপূর্ণ তথ্য এক নজরে।", "History, national symbols, geography and key facts at a glance."],
    knowledgeLiberationTitle: ["মুক্তিযুদ্ধ ও স্বাধীনতা", "Liberation war & independence"], independenceLabel: ["স্বাধীনতা", "Independence"], independenceValue: ["২৬ মার্চ ১৯৭১", "26 March 1971"], victoryLabel: ["বিজয় দিবস", "Victory Day"], victoryValue: ["১৬ ডিসেম্বর ১৯৭১", "16 December 1971"], sectorLabel: ["মুক্তিযুদ্ধের সেক্টর", "War sectors"], sectorValue: ["১১টি", "11"], commanderLabel: ["সর্বাধিনায়ক", "Commander-in-chief"], commanderValue: ["জেনারেল এম. এ. জি. ওসমানী", "General M. A. G. Osmani"],
    knowledgeNationalTitle: ["জাতীয় প্রতীক ও পরিচয়", "National symbols"], anthemLabel: ["জাতীয় সংগীত", "National anthem"], anthemValue: ["আমার সোনার বাংলা", "Amar Sonar Bangla"], flowerLabel: ["জাতীয় ফুল", "National flower"], flowerValue: ["শাপলা", "Water lily"], fruitLabel: ["জাতীয় ফল", "National fruit"], fruitValue: ["কাঁঠাল", "Jackfruit"], fishAnimalLabel: ["জাতীয় মাছ ও পশু", "National fish & animal"], fishAnimalValue: ["ইলিশ · রয়েল বেঙ্গল টাইগার", "Hilsa · Royal Bengal tiger"],
    knowledgeConstitutionTitle: ["সংবিধান ও সরকার", "Constitution & government"], constitutionLabel: ["সংবিধান গ্রহণ", "Constitution adopted"], constitutionValue: ["৪ নভেম্বর ১৯৭২", "4 November 1972"], principlesLabel: ["মূলনীতি", "Principles"], principlesValue: ["জাতীয়তাবাদ · সমাজতন্ত্র · গণতন্ত্র · ধর্মনিরপেক্ষতা", "Nationalism · socialism · democracy · secularism"], parliamentLabel: ["আইনসভা", "Legislature"], parliamentValue: ["জাতীয় সংসদ", "Jatiya Sangsad"], courtLabel: ["সর্বোচ্চ আদালত", "Highest court"], courtValue: ["সুপ্রিম কোর্ট", "Supreme Court"],
    knowledgeGeographyTitle: ["ভৌগোলিক তথ্য", "Geography"], areaLabel: ["আয়তন", "Area"], areaValueLong: ["১,৪৭,৫৭০ বর্গকিলোমিটার", "147,570 square kilometres"], largestDistrictLabel: ["বড় জেলা", "Largest district"], largestDistrictValue: ["রাঙামাটি", "Rangamati"], smallestDistrictLabel: ["ছোট জেলা", "Smallest district"], smallestDistrictValue: ["নারায়ণগঞ্জ", "Narayanganj"], seaLabel: ["দক্ষিণে", "To the south"], seaValue: ["বঙ্গোপসাগর", "Bay of Bengal"],
    knowledgeCultureTitle: ["সাহিত্য ও সংস্কৃতি", "Literature & culture"], nationalPoetLabel: ["জাতীয় কবি", "National poet"], nationalPoetValue: ["কাজী নজরুল ইসলাম", "Kazi Nazrul Islam"], festivalLabel: ["প্রধান উৎসব", "Major festival"], festivalValue: ["পহেলা বৈশাখ", "Pohela Boishakh"], fabricLabel: ["ঐতিহ্যবাহী বস্ত্র", "Heritage fabric"], fabricValue: ["জামদানি", "Jamdani"], musicLabel: ["লোকসংগীত", "Folk music"], musicValue: ["বাউল গান · লালন গীতি", "Baul songs · Lalon songs"],
    knowledgeRememberTitle: ["এক মিনিটে মনে রাখুন", "Remember in one minute"], rememberLanguage: ["২১ ফেব্রুয়ারি — আন্তর্জাতিক মাতৃভাষা দিবস", "21 February — International Mother Language Day"], rememberIndependence: ["২৬ মার্চ — স্বাধীনতা দিবস", "26 March — Independence Day"], rememberVictory: ["১৬ ডিসেম্বর — বিজয় দিবস", "16 December — Victory Day"], rememberUn: ["১৯৭৪ — বাংলাদেশ জাতিসংঘের সদস্য", "1974 — Bangladesh joins the United Nations"], rememberTest: ["২০০০ — বাংলাদেশ টেস্ট ক্রিকেট মর্যাদা পায়", "2000 — Bangladesh earns Test cricket status"],
    knowledgeFlagTitle: ["জাতীয় পতাকা ও রূপকার", "National flag & creators"], firstFlagLabel: ["প্রথম নকশা", "First design"], firstFlagValue: ["শিব নারায়ণ দাস", "Shib Narayan Das"], currentFlagLabel: ["বর্তমান রূপকার", "Present form designer"], currentFlagValue: ["কামরুল হাসান", "Quamrul Hassan"], nationalEmblemLabel: ["জাতীয় স্মৃতিসৌধ", "National Martyrs' Monument"], nationalEmblemValue: ["সাভার · স্থপতি সৈয়দ মাইনুল হোসেন", "Savar · architect Syed Mainul Hossain"], nationalAssemblyLabel: ["জাতীয় সংসদ ভবন", "National Parliament"], nationalAssemblyValue: ["শেরেবাংলা নগর · স্থপতি লুই আই কান", "Sher-e-Bangla Nagar · architect Louis Kahn"], nationalMosqueLabel: ["জাতীয় মসজিদ", "National mosque"], nationalMosqueValue: ["বায়তুল মোকাররম", "Baitul Mukarram"],
    knowledgeBirshreshthoTitle: ["সাতজন বীরশ্রেষ্ঠ", "The seven Bir Sreshtho"], bir1: ["ক্যাপ্টেন মহিউদ্দিন জাহাঙ্গীর — সেনাবাহিনী", "Captain Mohiuddin Jahangir — Army"], bir2: ["সিপাহী হামিদুর রহমান — সেনাবাহিনী", "Sepoy Hamidur Rahman — Army"], bir3: ["সিপাহী মোস্তফা কামাল — সেনাবাহিনী", "Sepoy Mostafa Kamal — Army"], bir4: ["ফ্লাইট লেফটেন্যান্ট মতিউর রহমান — বিমানবাহিনী", "Flight Lieutenant Matiur Rahman — Air Force"], bir5: ["ইঞ্জিন রুম আর্টিফিসার মোহাম্মদ রুহুল আমিন — নৌবাহিনী", "Engine Room Artificer Mohammad Ruhul Amin — Navy"], bir6: ["ল্যান্স নায়েক মুন্সী আব্দুর রউফ — ইপিআর", "Lance Nayek Munshi Abdur Rouf — EPR"], bir7: ["ল্যান্স নায়েক নূর মোহাম্মদ শেখ — ইপিআর", "Lance Nayek Nur Mohammad Sheikh — EPR"],
    knowledgeFirstTitle: ["প্রথম ও গুরুত্বপূর্ণ তথ্য", "First & key facts"], firstPresidentLabel: ["প্রথম রাষ্ট্রপতি", "First president"], firstPresidentValue: ["বঙ্গবন্ধু শেখ মুজিবুর রহমান", "Bangabandhu Sheikh Mujibur Rahman"], firstPrimeMinisterLabel: ["প্রথম প্রধানমন্ত্রী", "First prime minister"], firstPrimeMinisterValue: ["তাজউদ্দীন আহমদ", "Tajuddin Ahmad"], firstUniversityLabel: ["প্রথম বিশ্ববিদ্যালয়", "First university"], firstUniversityValue: ["ঢাকা বিশ্ববিদ্যালয় · ১৯২১", "University of Dhaka · 1921"], firstPrivateUniversityLabel: ["প্রথম বেসরকারি বিশ্ববিদ্যালয়", "First private university"], firstPrivateUniversityValue: ["নর্থ সাউথ ইউনিভার্সিটি", "North South University"], firstMetroLabel: ["প্রথম মেট্রোরেল", "First metro rail"], firstMetroValue: ["চালু ২৮ ডিসেম্বর ২০২২", "Opened 28 December 2022"], firstSatelliteLabel: ["প্রথম কৃত্রিম উপগ্রহ", "First satellite"], firstSatelliteValue: ["বঙ্গবন্ধু স্যাটেলাইট-১ · ২০১৮", "Bangabandhu Satellite-1 · 2018"],
    previewHint: ["<span aria-hidden=\"true\">⛶</span> বড় দেখুন", "<span aria-hidden=\"true\">⛶</span> View large"],
    backToTop: ["শুরুতে ফিরে যান", "Back to top"], backToTopShort: ["উপরে", "Top"], sources: ["তথ্যসূত্র: বাংলাদেশ জাতীয় তথ্য বাতায়ন · বাংলাদেশ সংবিধান · বাংলাদেশ পরিসংখ্যান ব্যুরো", "Sources: Bangladesh National Portal · Constitution of Bangladesh · Bangladesh Bureau of Statistics"],
    footerRights: ["সর্বস্বত্ব সংরক্ষিত", "All rights reserved"]
  };

  const languageButtons = [...document.querySelectorAll("[data-language]")];
  const localDigits = value => value.replace(/\d/g, digit => "০১২৩৪৫৬৭৮৯"[digit]);
  document.querySelectorAll(".current-year").forEach(element => { element.textContent = String(new Date().getFullYear()); });

  function setLanguage(language) {
    const selected = language === "en" ? "en" : "bn";
    document.documentElement.lang = selected;
    document.title = selected === "en" ? "My Bangladesh" : "আমার বাংলাদেশ";
    const description = document.querySelector('meta[name="description"]');
    description.content = selected === "en"
      ? "Explore Bangladesh's flag, district map, history, nature and culture in this bilingual guide."
      : "বাংলাদেশের জেলা-মানচিত্র, পতাকা, পরিচিতি, ইতিহাস, প্রকৃতি ও সংস্কৃতি নিয়ে একটি বাংলা–English ওয়েবসাইট।";

    document.querySelectorAll("[data-i18n]").forEach(element => {
      const pair = translations[element.dataset.i18n];
      if (pair) element.innerHTML = pair[selected === "en" ? 1 : 0];
    });
    document.querySelectorAll("[data-alt-bn]").forEach(image => {
      image.alt = selected === "en" ? image.dataset.altEn : image.dataset.altBn;
    });
    document.querySelectorAll("[data-aria-bn]").forEach(element => {
      element.setAttribute("aria-label", selected === "en" ? element.dataset.ariaEn : element.dataset.ariaBn);
    });
    document.querySelector(".language-switch")?.setAttribute("aria-label", selected === "en" ? "Choose language" : "ভাষা নির্বাচন করুন");
    document.querySelectorAll(".card-number").forEach(number => {
      number.textContent = selected === "en" ? number.textContent.replace(/[০-৯]/g, digit => "০১২৩৪৫৬৭৮৯".indexOf(digit)) : localDigits(number.textContent);
    });
    document.querySelectorAll(".district-accordion summary b").forEach(count => {
      const counts = ["১৩ জেলা", "৮ জেলা", "৮ জেলা", "১০ জেলা", "৬ জেলা", "১১ জেলা", "৪ জেলা", "৪ জেলা"];
      const english = ["13 districts", "8 districts", "8 districts", "10 districts", "6 districts", "11 districts", "4 districts", "4 districts"];
      count.textContent = english[count.dataset.index] || counts[count.dataset.index];
    });
    languageButtons.forEach(button => {
      const active = button.dataset.language === selected;
      button.setAttribute("aria-pressed", String(active));
    });
    try { localStorage.setItem("sr-bangladesh-language", selected); } catch { /* storage may be disabled for local files */ }
  }

  document.querySelectorAll(".district-accordion summary b").forEach((count, index) => { count.dataset.index = String(index); });
  languageButtons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));

  let initialLanguage = "bn";
  try { initialLanguage = localStorage.getItem("sr-bangladesh-language") || "bn"; } catch { /* use Bangla by default */ }
  setLanguage(initialLanguage);

  const backToTop = document.querySelector(".back-to-top");
  function updateBackToTop() {
    if (!backToTop) return;
    const visible = window.scrollY > 320;
    backToTop.classList.toggle("is-visible", visible);
    backToTop.setAttribute("aria-hidden", String(!visible));
    backToTop.tabIndex = visible ? 0 : -1;
  }
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  const brandCluster = document.querySelector(".brand-cluster");
  const developerStar = document.querySelector(".developer-star");
  const developerModal = document.querySelector(".developer-modal");
  const developerCard = document.querySelector(".developer-card");
  const developerClose = document.querySelector(".developer-close");
  let profilePinned = false;
  function syncDeveloperCard() {
    if (!brandCluster || !developerStar || !developerModal || !developerCard) return;
    const visible = profilePinned;
    brandCluster.classList.toggle("is-open", visible);
    developerStar.setAttribute("aria-expanded", String(visible));
    developerModal.setAttribute("aria-hidden", String(!visible));
    developerCard.setAttribute("aria-modal", String(visible));
  }
  developerStar?.addEventListener("click", event => {
    event.stopPropagation();
    profilePinned = !profilePinned;
    syncDeveloperCard();
    if (profilePinned) developerClose?.focus();
  });
  developerClose?.addEventListener("click", event => {
    event.stopPropagation();
    profilePinned = false;
    syncDeveloperCard();
    developerStar?.focus();
  });
  document.querySelector(".developer-backdrop")?.addEventListener("click", () => {
    profilePinned = false;
    syncDeveloperCard();
    developerStar?.focus();
  });
  document.addEventListener("click", event => {
    if (brandCluster && !brandCluster.contains(event.target)) {
      profilePinned = false;
      syncDeveloperCard();
    }
  });
  document.addEventListener("keydown", event => {
    const preview = document.querySelector(".image-preview");
    const previewClose = document.querySelector(".image-preview-close");
    if (preview?.getAttribute("aria-hidden") === "false") {
      if (event.key === "Escape") {
        closeImagePreview();
        return;
      }
      if (event.key === "Tab") {
        event.preventDefault();
        previewClose?.focus();
        return;
      }
    }
    if (event.key === "Tab" && profilePinned) {
      event.preventDefault();
      developerClose?.focus();
      return;
    }
    if (event.key === "Escape" && developerModal?.getAttribute("aria-hidden") === "false") {
      profilePinned = false;
      syncDeveloperCard();
      developerStar?.focus();
    }
  });

  const imagePreview = document.querySelector(".image-preview");
  const imagePreviewImage = document.querySelector(".image-preview-image");
  const imagePreviewCaption = document.querySelector(".image-preview-caption");
  const imagePreviewClose = document.querySelector(".image-preview-close");
  let previewTrigger;
  function closeImagePreview() {
    if (!imagePreview || !imagePreviewImage || !imagePreviewCaption) return;
    imagePreview.classList.remove("is-open");
    imagePreview.setAttribute("aria-hidden", "true");
    imagePreviewImage.removeAttribute("src");
    imagePreviewImage.alt = "";
    imagePreviewCaption.textContent = "";
    previewTrigger?.setAttribute("aria-expanded", "false");
    previewTrigger?.focus({ preventScroll: true });
    previewTrigger = undefined;
  }
  function openImagePreview(image) {
    if (!imagePreview || !imagePreviewImage || !imagePreviewCaption) return;
    previewTrigger = image;
    imagePreviewImage.src = image.currentSrc || image.src;
    imagePreviewImage.alt = image.alt;
    imagePreviewCaption.textContent = image.alt;
    imagePreview.classList.add("is-open");
    imagePreview.setAttribute("aria-hidden", "false");
    image.setAttribute("aria-expanded", "true");
    imagePreviewClose?.focus();
  }
  document.querySelectorAll(".heritage-art > img, .bd-map-image, .martyrs-art > img, .bangladesh-love-showcase > img").forEach(image => {
    image.setAttribute("aria-expanded", "false");
    image.addEventListener("click", () => openImagePreview(image));
    image.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openImagePreview(image);
      }
    });
  });
  imagePreviewClose?.addEventListener("click", closeImagePreview);
  imagePreview?.querySelector(".image-preview-backdrop")?.addEventListener("click", closeImagePreview);
})();
