const ORIGIN = "6.1180974,80.7152545";

// Verified road-route estimates from The Village Island (OSRM / OpenStreetMap).
// Only destinations with a checked road snap and route are listed here.
const verifiedRoadRoutes = {
  "Kiruwana Ella": { distance: "41.7 km", duration: "60 min" },
  "Lankaberiya Waterfall": { distance: "57.0 km", duration: "80 min" },
  "Sandagiri Stupa": { distance: "86.3 km", duration: "80 min" },
  "Sinharaja Aranya Senasanaya": { distance: "65.2 km", duration: "86 min" },
  "Sella Kataragama": { distance: "94.5 km", duration: "89 min" },
  "Chandrika Lake": { distance: "19.9 km", duration: "27 min" }
};


// Approximate planning estimates for all listed destinations.
// Rounded estimates based on approximate map positions; NOT verified turn-by-turn routes.
// Confirm the live route and access point in Google Maps before travelling.
const approximateRoadRoutes = {
  "Nilwella Underwater Gallery": { distance: "20 km", duration: "30 min" },
  "Kirinda Beach": { distance: "90 km", duration: "120 min" },
  "Galle Dutch Fort": { distance: "70 km", duration: "95 min" },
  "Galle Lighthouse": { distance: "70 km", duration: "95 min" },
  "Dondra Head Lighthouse": { distance: "35 km", duration: "50 min" },
  "Koggala Stilt Fishermen": { distance: "55 km", duration: "75 min" },
  "Hiriketiya Beach": { distance: "20 km", duration: "30 min" },
  "Silent Beach": { distance: "20 km", duration: "30 min" },
  "Talpe Natural Pool": { distance: "65 km", duration: "85 min" },
  "Unawatuna Beach": { distance: "70 km", duration: "95 min" },
  "Jungle Beach - Rumassala": { distance: "70 km", duration: "95 min" },
  "Hikkaduwa Coral Reef": { distance: "85 km", duration: "115 min" },
  "Mirissa Beach": { distance: "45 km", duration: "70 min" },
  "Coconut Tree Hill": { distance: "45 km", duration: "70 min" },
  "Parrot Rock": { distance: "45 km", duration: "70 min" },
  "Weligama Beach": { distance: "45 km", duration: "70 min" },
  "Blue Beach Island": { distance: "20 km", duration: "30 min" },
  "Seethagalla Natural Seawater Pool": { distance: "25 km", duration: "40 min" },
  "Bathigama Turtle Beach": { distance: "20 km", duration: "30 min" },
  "Dickwella Bay": { distance: "20 km", duration: "30 min" },
  "Pehembiya Beach": { distance: "20 km", duration: "30 min" },
  "Goyambokka Beach": { distance: "20 km", duration: "30 min" },
  "Paraiwella Beach and Hill Garden": { distance: "20 km", duration: "30 min" },
  "Rekawa Turtle Beach": { distance: "25 km", duration: "40 min" },
  "Pallikaduwa Beach": { distance: "15 km", duration: "25 min" },
  "Medaketiya Beach": { distance: "15 km", duration: "25 min" },
  "Marakolliya Beach": { distance: "20 km", duration: "30 min" },
  "Unakuruwa Beach": { distance: "20 km", duration: "30 min" },
  "Beliwaththa Beach": { distance: "20 km", duration: "30 min" },
  "Seenimodara Beach": { distance: "20 km", duration: "30 min" },
  "Secret Jungle Beach": { distance: "50 km", duration: "65 min" },
  "Pelena Beach": { distance: "45 km", duration: "70 min" },
  "Taprobane Island": { distance: "45 km", duration: "70 min" },
  "Turtle View Point": { distance: "20 km", duration: "30 min" },
  "Madunagala Hot Springs": { distance: "40 km", duration: "60 min" },
  "Ussangoda National Park": { distance: "40 km", duration: "60 min" },
  "Sinharaja Rainforest": { distance: "60 km", duration: "80 min" },
  "Sinharaja Kurulugala Entrance": { distance: "45 km", duration: "70 min" },
  "Sinharaja Pitadeniya Entrance": { distance: "65 km", duration: "85 min" },
  "Patna Sliding Rock": { distance: "45 km", duration: "70 min" },
  "Sathmahal Ella": { distance: "45 km", duration: "70 min" },
  "Kekuna Ella": { distance: "55 km", duration: "75 min" },
  "Pena Ella": { distance: "45 km", duration: "70 min" },
  "Kiruwana Ella": { distance: "40 km", duration: "60 min" },
  "Pusmella Falls": { distance: "40 km", duration: "60 min" },
  "Olu Dola": { distance: "30 km", duration: "45 min" },
  "Kosgahadola Falls": { distance: "25 km", duration: "40 min" },
  "Biso Ella": { distance: "30 km", duration: "45 min" },
  "Atha Mala Ella": { distance: "40 km", duration: "60 min" },
  "Kalu Wala Akuressa": { distance: "35 km", duration: "50 min" },
  "Hulan Wanguwa": { distance: "45 km", duration: "70 min" },
  "Buluthota Ella": { distance: "45 km", duration: "70 min" },
  "Galdola Ella": { distance: "40 km", duration: "60 min" },
  "Silver Pot Ereporuwa": { distance: "35 km", duration: "50 min" },
  "Handapan Ella": { distance: "55 km", duration: "75 min" },
  "Lankaberiya Waterfall": { distance: "60 km", duration: "80 min" },
  "Hummanaya Blow Hole": { distance: "20 km", duration: "30 min" },
  "Tangalle Lagoon": { distance: "15 km", duration: "25 min" },
  "Dandeniya Wewa": { distance: "10 km", duration: "15 min" },
  "Yala National Park": { distance: "120 km", duration: "160 min" },
  "Bundala National Park": { distance: "70 km", duration: "95 min" },
  "Ridiyagama Safari Park": { distance: "40 km", duration: "60 min" },
  "Udawalawe National Park": { distance: "50 km", duration: "65 min" },
  "Udawalawe Elephant Transit Home": { distance: "55 km", duration: "75 min" },
  "Wirawila Bird Sanctuary": { distance: "80 km", duration: "105 min" },
  "Kalametiya Bird Sanctuary": { distance: "30 km", duration: "45 min" },
  "Kosgoda Turtle Conservation Project": { distance: "100 km", duration: "135 min" },
  "Mirissa Whale Watching Harbour": { distance: "45 km", duration: "70 min" },
  "Weligama Snake Farm": { distance: "30 km", duration: "45 min" },
  "Rekawa Turtle Lagoon": { distance: "20 km", duration: "30 min" },
  "Dry Zone Botanic Gardens - Mirijjawila": { distance: "60 km", duration: "80 min" },
  "Kahandagala Aranya Senasanaya": { distance: "10 km", duration: "15 min" },
  "Kirinda Raja Maha Vihara": { distance: "90 km", duration: "120 min" },
  "Mulkirigala Raja Maha Vihara": { distance: "5 km", duration: "10 min" },
  "Parevi Duwa Temple": { distance: "35 km", duration: "50 min" },
  "Weherahena Temple": { distance: "30 km", duration: "45 min" },
  "Japanese Peace Pagoda - Rumassala": { distance: "70 km", duration: "95 min" },
  "Wewurukannala Temple": { distance: "20 km", duration: "30 min" },
  "Sithamgallena Raja Maha Viharaya": { distance: "40 km", duration: "60 min" },
  "Katuwana Dutch Fort": { distance: "20 km", duration: "30 min" },
  "Kataragama Temple": { distance: "95 km", duration: "125 min" },
  "Kiri Vehera - Kataragama": { distance: "100 km", duration: "135 min" },
  "Sella Kataragama": { distance: "95 km", duration: "125 min" },
  "Wedihitikanda Temple": { distance: "95 km", duration: "125 min" },
  "Kebiliththa Devalaya": { distance: "140 km", duration: "185 min" },
  "Kataragama Museum": { distance: "95 km", duration: "125 min" },
  "Tissamaharama Raja Maha Vihara": { distance: "85 km", duration: "115 min" },
  "Yatala Stupa": { distance: "85 km", duration: "115 min" },
  "Sandagiri Stupa": { distance: "90 km", duration: "120 min" },
  "Maduwanwela Walawwa": { distance: "40 km", duration: "60 min" },
  "Sinharaja Aranya Senasanaya": { distance: "65 km", duration: "90 min" },
  "Agrabodhi Temple - Weligama": { distance: "45 km", duration: "70 min" },
  "Sankhapala Temple": { distance: "65 km", duration: "85 min" },
  "Rambha Viharaya": { distance: "45 km", duration: "70 min" },
  "Sri Bodhiraja Temple": { distance: "35 km", duration: "50 min" },
  "Panamure Elephant Kraal": { distance: "35 km", duration: "50 min" },
  "Weligama Clock Tower": { distance: "45 km", duration: "70 min" },
  "Kushtarajagala Statue": { distance: "45 km", duration: "70 min" },
  "Suriyakanda Mini World's End": { distance: "45 km", duration: "70 min" },
  "Suriyakanda Morning Side": { distance: "45 km", duration: "70 min" },
  "Gongala Mountain": { distance: "45 km", duration: "70 min" },
  "Rakwana 10 Bends": { distance: "40 km", duration: "60 min" },
  "Springwood Viewpoint": { distance: "30 km", duration: "45 min" },
  "Nalagama Viewpoint": { distance: "10 km", duration: "15 min" },
  "Ethabendigala": { distance: "90 km", duration: "120 min" },
  "Diya Bubula": { distance: "25 km", duration: "40 min" },
  "Madu River Boat Safari": { distance: "95 km", duration: "125 min" },
  "Polwathu Ganga River Safari": { distance: "55 km", duration: "75 min" },
  "Tissa Lake": { distance: "85 km", duration: "115 min" },
  "Debarawewa": { distance: "80 km", duration: "105 min" },
  "Detagamuwa Tank": { distance: "95 km", duration: "125 min" },
  "Minikirula Wewa": { distance: "35 km", duration: "50 min" },
  "Chandrika Lake": { distance: "20 km", duration: "30 min" },
  "Udawalawe Dam": { distance: "50 km", duration: "65 min" },
  "Kiriibban Wewa": { distance: "50 km", duration: "65 min" },
  "Kawanthissa Lake": { distance: "35 km", duration: "50 min" },
  "Liyangastota Anicut": { distance: "30 km", duration: "45 min" }
};

const places = [
  // BEACHES & COAST
  ["Nilwella Underwater Gallery","beaches"],
  ["Kirinda Beach","beaches"],
  ["Galle Dutch Fort","beaches"],
  ["Galle Lighthouse","beaches"],
  ["Dondra Head Lighthouse","beaches"],
  ["Koggala Stilt Fishermen","beaches"],
  ["Hiriketiya Beach","beaches"],
  ["Silent Beach","beaches"],
  ["Talpe Natural Pool","beaches"],
  ["Unawatuna Beach","beaches"],
  ["Jungle Beach - Rumassala","beaches"],
  ["Hikkaduwa Coral Reef","beaches"],
  ["Mirissa Beach","beaches"],
  ["Coconut Tree Hill","beaches"],
  ["Parrot Rock","beaches"],
  ["Weligama Beach","beaches"],
  ["Blue Beach Island","beaches"],
  ["Seethagalla Natural Seawater Pool","beaches"],
  ["Bathigama Turtle Beach","beaches"],
  ["Dickwella Bay","beaches"],
  ["Pehembiya Beach","beaches"],
  ["Goyambokka Beach","beaches"],
  ["Paraiwella Beach and Hill Garden","beaches"],
  ["Rekawa Turtle Beach","beaches"],
  ["Pallikaduwa Beach","beaches"],
  ["Medaketiya Beach","beaches"],
  ["Marakolliya Beach","beaches"],
  ["Unakuruwa Beach","beaches"],
  ["Beliwaththa Beach","beaches"],
  ["Seenimodara Beach","beaches"],
  ["Secret Jungle Beach","beaches"],
  ["Pelena Beach","beaches"],
  ["Taprobane Island","beaches"],
  ["Turtle View Point","beaches"],

  // NATURE & WATERFALLS
  ["Madunagala Hot Springs","nature"],
  ["Ussangoda National Park","nature"],
  ["Sinharaja Rainforest","nature"],
  ["Sinharaja Kurulugala Entrance","nature"],
  ["Sinharaja Pitadeniya Entrance","nature"],
  ["Patna Sliding Rock","nature"],
  ["Sathmahal Ella","nature"],
  ["Kekuna Ella","nature"],
  ["Pena Ella","nature"],
  ["Kiruwana Ella","nature"],
  ["Pusmella Falls","nature"],
  ["Olu Dola","nature"],
  ["Kosgahadola Falls","nature"],
  ["Biso Ella","nature"],
  ["Atha Mala Ella","nature"],
  ["Kalu Wala Akuressa","nature"],
  ["Hulan Wanguwa","nature"],
  ["Buluthota Ella","nature"],
  ["Galdola Ella","nature"],
  ["Silver Pot Ereporuwa","nature"],
  ["Handapan Ella","nature"],
  ["Lankaberiya Waterfall","nature"],
  ["Hummanaya Blow Hole","nature"],
  ["Tangalle Lagoon","nature"],
  ["Dandeniya Wewa","nature"],

  // WILDLIFE & PARKS
  ["Yala National Park","wildlife"],
  ["Bundala National Park","wildlife"],
  ["Ridiyagama Safari Park","wildlife"],
  ["Udawalawe National Park","wildlife"],
  ["Udawalawe Elephant Transit Home","wildlife"],
  ["Wirawila Bird Sanctuary","wildlife"],
  ["Kalametiya Bird Sanctuary","wildlife"],
  ["Kosgoda Turtle Conservation Project","wildlife"],
  ["Mirissa Whale Watching Harbour","wildlife"],
  ["Weligama Snake Farm","wildlife"],
  ["Rekawa Turtle Lagoon","wildlife"],
  ["Dry Zone Botanic Gardens - Mirijjawila","wildlife"],

  // TEMPLES & HISTORICAL PLACES
  ["Kahandagala Aranya Senasanaya","culture"],
  ["Kirinda Raja Maha Vihara","culture"],
  ["Mulkirigala Raja Maha Vihara","culture"],
  ["Parevi Duwa Temple","culture"],
  ["Weherahena Temple","culture"],
  ["Japanese Peace Pagoda - Rumassala","culture"],
  ["Wewurukannala Temple","culture"],
  ["Sithamgallena Raja Maha Viharaya","culture"],
  ["Katuwana Dutch Fort","culture"],
  ["Kataragama Temple","culture"],
  ["Kiri Vehera - Kataragama","culture"],
  ["Sella Kataragama","culture"],
  ["Wedihitikanda Temple","culture"],
  ["Kebiliththa Devalaya","culture"],
  ["Kataragama Museum","culture"],
  ["Tissamaharama Raja Maha Vihara","culture"],
  ["Yatala Stupa","culture"],
  ["Sandagiri Stupa","culture"],
  ["Maduwanwela Walawwa","culture"],
  ["Sinharaja Aranya Senasanaya","culture"],
  ["Agrabodhi Temple - Weligama","culture"],
  ["Sankhapala Temple","culture"],
  ["Rambha Viharaya","culture"],
  ["Sri Bodhiraja Temple","culture"],
  ["Panamure Elephant Kraal","culture"],
  ["Weligama Clock Tower","culture"],
  ["Kushtarajagala Statue","culture"],

  // MOUNTAINS & VIEWPOINTS
  ["Suriyakanda Mini World's End","mountains"],
  ["Suriyakanda Morning Side","mountains"],
  ["Gongala Mountain","mountains"],
  ["Rakwana 10 Bends","mountains"],
  ["Springwood Viewpoint","mountains"],
  ["Nalagama Viewpoint","mountains"],
  ["Ethabendigala","mountains"],

  // LAKES & RIVERS
  ["Diya Bubula","water"],
  ["Madu River Boat Safari","water"],
  ["Polwathu Ganga River Safari","water"],
  ["Tissa Lake","water"],
  ["Debarawewa","water"],
  ["Detagamuwa Tank","water"],
  ["Minikirula Wewa","water"],
  ["Chandrika Lake","water"],
  ["Udawalawe Dam","water"],
  ["Kiriibban Wewa","water"],
  ["Kawanthissa Lake","water"],
  ["Liyangastota Anicut","water"],
];

// Short destination introductions in Sinhala and English, keyed by the exact place name.
const placeDescriptions = {
  "Nilwella Underwater Gallery": { si: "නිල්වැල්ල මුහුදු පතුලේ සැඟවුණු සුන්දරත්වය සොයා යන්න. පැහැදිලි ජලය සහ සාගර ජීවීන් නිරීක්ෂණය කිරීමට අපූරු ස්ථානයකි.", en: "Discover the beauty hidden beneath Nilwella’s waters, with a chance to observe the coastal marine world." },
  "Kirinda Beach": { si: "නිල්වන් මුහුදත් රන්වන් වැල්ලත් එක්වන කිරින්ද වෙරළේ නිස්කලංක වෙරළ අත්දැකීමක් විඳින්න.", en: "Enjoy a peaceful coastal escape where blue waters meet golden sand at Kirinda Beach." },
  "Galle Dutch Fort": { si: "ඉතිහාසය, පැරණි ගෘහ නිර්මාණ ශිල්පය සහ මුහුදු දර්ශන එකට හමුවන ගාලු කොටුවේ වීදි අතර ඇවිදින්න.", en: "Wander through historic streets, colonial architecture and ocean views at the iconic Galle Fort." },
  "Galle Lighthouse": { si: "ගාලු කොටුවේ මුහුදු තීරය අසල පිහිටි ප්‍රසිද්ධ ප්‍රදීපාගාරය නැරඹිමෙන් සුන්දර වෙරළබඩ මතකයක් එක්කරගන්න.", en: "Take in a memorable coastal view beside the famous lighthouse within Galle Fort." },
  "Dondra Head Lighthouse": { si: "ශ්‍රී ලංකාවේ දකුණු කෙළවරේ මුහුදු සුළඟත් විහිදෙන සාගර දර්ශනත් සමඟ ප්‍රදීපාගාරයේ අලංකාරය විඳින්න.", en: "Admire the graceful lighthouse and sweeping ocean scenery at Sri Lanka’s southernmost point." },
  "Koggala Stilt Fishermen": { si: "මුහුද මැද කණු මත හිඳ මසුන් අල්ලන සාම්ප්‍රදායික ධීවර ක්‍රමය දැකගන්න ලැබෙන සුවිශේෂී අත්දැකීමක්.", en: "See a distinctive traditional fishing practice as fishermen perch on slender poles above the sea." },
  "Hiriketiya Beach": { si: "අශ්ව ලාඩමක හැඩැති සුන්දර බොක්ක, රළ සහ නිදහස් වෙරළබඩ වාතාවරණය විඳින්න.", en: "Enjoy a horseshoe-shaped bay, inviting waves and a relaxed beach atmosphere." },
  "Silent Beach": { si: "සෙනඟින් ඈත්ව නිහඬ වෙරළබඩ මොහොතක් ගත කිරීමට සුදුසු සුන්දර වෙරළ තීරයකි.", en: "A beautiful stretch of coast for a quieter escape away from busy beach crowds." },
  "Talpe Natural Pool": { si: "ගල්පර අතර ස්වභාවිකව නිර්මාණය වූ මුහුදු තටාකවල වෙනස්ම වෙරළ අත්දැකීමක් විඳින්න.", en: "Experience unusual natural seawater pools formed among the coastal rocks." },
  "Unawatuna Beach": { si: "පොල් ගස්වලින් සැරසුණු වෙරළ තීරය, නිල් මුහුද සහ සජීවී වෙරළබඩ පරිසරය ඔබට ආරාධනා කරයි.", en: "A palm-fringed shoreline, blue water and lively coastal atmosphere make this a favourite seaside stop." },
  "Jungle Beach - Rumassala": { si: "රුමස්සල හරිත වනාන්තරය මැදින් ළඟා විය හැකි සැඟවුණු වෙරළක නිස්කලංකත්වය විඳින්න.", en: "Find a tucked-away beach framed by the lush greenery of Rumassala." },
  "Hikkaduwa Coral Reef": { si: "වර්ණවත් කොරල් පර සහ සාගර ජීවීන්ගෙන් පිරුණු හික්කඩුවේ මුහුදු ලෝකය ගවේෂණය කරන්න.", en: "Explore Hikkaduwa’s underwater world, known for coral formations and colourful marine life." },
  "Mirissa Beach": { si: "නිල් මුහුද, මෘදු වැලි සහ සන්ධ්‍යාවේ අහස එකතුවන මිරිස්ස වෙරළේ විවේකීව කාලය ගත කරන්න.", en: "Unwind on soft sand while enjoying blue water and beautiful evening skies at Mirissa." },
  "Coconut Tree Hill": { si: "මුහුදට ඉහළින් නැගී සිටින පොල් ගස් අතරින් ලැබෙන මිරිස්ස වෙරළේ අමතක නොවන දර්ශනයක්.", en: "Capture a memorable coastal panorama framed by the iconic coconut palms above the sea." },
  "Parrot Rock": { si: "මුහුද මැදට දිවෙන ගල් පර්වතය වෙත ගොස් මිරිස්ස වෙරළ සහ සාගරය ඉහළින් නරඹන්න.", en: "Climb to this rocky viewpoint for a striking view across Mirissa Beach and the ocean." },
  "Weligama Beach": { si: "දිගු වැලි වෙරළ, සර්ෆින් රළ සහ වෙරළබඩ ජීවිතය අත්විඳීමට සුදුසු ජනප්‍රිය ස්ථානයකි.", en: "A popular long sandy bay for surfing, beach walks and watching local coastal life." },
  "Blue Beach Island": { si: "නිල් මුහුදෙන් වටවූ කුඩා දූපත් පරිසරයක වෙරළබඩ සුන්දරත්වය විඳින්න.", en: "Enjoy the charm of a small island setting surrounded by beautiful blue water." },
  "Seethagalla Natural Seawater Pool": { si: "මුහුදු ජලයෙන් පිරුණු ස්වභාවික ගල් තටාකයක් අසල වෙනස්ම වෙරළ අත්දැකීමක් ලබන්න.", en: "Discover a distinctive coastal spot where seawater gathers in natural rock pools." },
  "Bathigama Turtle Beach": { si: "වෙරළේ සන්සුන් පරිසරය සහ මුහුදු කැස්බෑවන් පිළිබඳ දැනගැනීමට හැකි වෙරළබඩ ප්‍රදේශයකි.", en: "A calm coastal area where visitors can enjoy the beach and learn about local turtle life." },
  "Dickwella Bay": { si: "පොල් ගස් සහිත වෙරළ තීරයත් නිල්වන් බොක්කත් සමඟ නිදහසේ විවේක ගන්න.", en: "Relax beside a scenic bay framed by palms and the blue waters of the southern coast." },
  "Pehembiya Beach": { si: "ඩික්වැල්ල වෙරළ තීරයේ සුන්දරත්වය විඳිමින් සන්සුන් මුහුදුබඩ ඇවිදීමකට එක්වන්න.", en: "Enjoy a relaxed seaside walk along this lovely stretch of the Dickwella coastline." },
  "Goyambokka Beach": { si: "තල් ගස්, රන්වන් වැලි සහ නිල් මුහුද එක්වන ගොයම්බොක්කේ නිවාඩු හැඟීම විඳින්න.", en: "Soak up the holiday atmosphere among palms, golden sand and blue water at Goyambokka." },
  "Paraiwella Beach and Hill Garden": { si: "වෙරළේ සුන්දරත්වයත් කුඩා උද්‍යානමය පරිසරයක නිස්කලංකත්වයත් එකම ගමනකින් විඳින්න.", en: "Combine a seaside visit with a peaceful stroll through the garden surroundings." },
  "Rekawa Turtle Beach": { si: "රාත්‍රී කාලයේ වෙරළට පැමිණෙන මුහුදු කැස්බෑවන් පිළිබඳ වගකීමෙන් දැනගැනීමට ප්‍රසිද්ධ වෙරළකි.", en: "Known for turtle conservation experiences; visit responsibly and follow local guides’ instructions." },
  "Pallikaduwa Beach": { si: "තංගල්ල ආසන්නයේ සුන්දර වෙරළ තීරයක මුහුදු සුළඟත් වැලි වෙරළත් විඳින්න.", en: "Enjoy sea breezes and a lovely sandy shoreline near Tangalle." },
  "Medaketiya Beach": { si: "තංගල්ලේ ජනප්‍රිය වෙරළබඩ පරිසරය, අවන්හල් සහ මුහුදු දර්ශන සමඟ නිවාඩුවක් ගත කරන්න.", en: "Enjoy Tangalle’s lively beach setting, ocean views and nearby places to relax." },
  "Marakolliya Beach": { si: "දිගු වැලි තීරයක් සහිත මාරකොල්ලිය වෙරළේ නිදහස් හා නිස්කලංක පරිසරය සොයා යන්න.", en: "Discover a spacious sandy shoreline and a laid-back atmosphere at Marakolliya." },
  "Unakuruwa Beach": { si: "කුඩා වෙරළ බොක්කක සන්සුන් සුන්දරත්වය සහ රළ අතර විවේකී මොහොතක් ගත කරන්න.", en: "Spend a relaxed moment beside the waves in this picturesque coastal bay." },
  "Beliwaththa Beach": { si: "ජනප්‍රිය සංචාරක වෙරළවලින් මඳක් වෙනස්ව නිහඬ වෙරළබඩ පරිසරයක් විඳින්න.", en: "Enjoy a quieter coastal atmosphere away from the busiest tourist beaches." },
  "Seenimodara Beach": { si: "දකුණු වෙරළ තීරයේ සුන්දර මුහුදු දර්ශන සහ වැලි වෙරළ සමඟ විවේකීව කාලය ගත කරන්න.", en: "Take time to relax beside the sand and ocean scenery of the southern coastline." },
  "Secret Jungle Beach": { si: "හරිත ගස්වැල් අතර සැඟවුණු වෙරළක් සොයා යන කුඩා ගවේෂණයකට එක්වන්න.", en: "Set off on a little adventure to find a secluded beach tucked among coastal greenery." },
  "Pelena Beach": { si: "වැලි වෙරළ, ධීවර ජීවිතය සහ වෙරළබඩ අවන්හල් සමඟ වැලිගම වෙරළේ රසය විඳින්න.", en: "Experience Weligama’s coastal charm with sandy shores, fishing life and seaside cafés." },
  "Taprobane Island": { si: "වෙරළට ඉතා ආසන්න කුඩා දූපතේ සුවිශේෂී පෙනුම සහ ඉතිහාසමය වාතාවරණය නරඹන්න.", en: "Admire the distinctive island setting and historic character of this tiny offshore retreat." },
  "Turtle View Point": { si: "මුහුදු කැස්බෑවන්ගේ ජීවිතය සහ වෙරළබඩ පරිසරය පිළිබඳ දැනගැනීමට සුදුසු නිරීක්ෂණ ස්ථානයකි.", en: "A coastal viewpoint for learning about sea turtles and their natural environment." },
  "Madunagala Hot Springs": { si: "ස්වභාවික උණුදිය උල්පත් අත්විඳිමින් ගම්බද පරිසරයේ වෙනස්ම විවේකයක් ලබාගන්න.", en: "Experience natural hot-water springs in a peaceful rural setting." },
  "Ussangoda National Park": { si: "රතු පැහැති පස, තෘණ භූමි සහ මුහුදු දර්ශන එකට හමුවන අද්විතීය භූදර්ශනයක්.", en: "Discover a remarkable landscape of reddish earth, open grassland and ocean views." },
  "Sinharaja Rainforest": { si: "ලෝක උරුම සිංහරාජ වැසි වනාන්තරයේ සශ්‍රීක හරිත බව, ජෛව විවිධත්වය සහ කුරුලු හඬ විඳින්න.", en: "Explore a UNESCO-listed rainforest rich in biodiversity, lush greenery and birdlife." },
  "Sinharaja Kurulugala Entrance": { si: "සිංහරාජයේ හරිත වනාන්තරයට පිවිසෙන කුරුළුගල පිවිසුමෙන් ස්වභාවික ගවේෂණයක් අරඹන්න.", en: "Begin a rainforest adventure through the Kurulugala access point to Sinharaja." },
  "Sinharaja Pitadeniya Entrance": { si: "සිංහරාජයේ සුන්දර වනාන්තර පරිසරය ගවේෂණය කිරීමට ඇති ප්‍රධාන පිවිසුම් ප්‍රදේශයකි.", en: "A gateway for exploring the rich rainforest environment of Sinharaja." },
  "Patna Sliding Rock": { si: "ස්වභාවික ගල් තලාව සහ ජලය එක්වන පට්නා ප්‍රදේශයේ සුවිශේෂී අත්දැකීම සොයා යන්න.", en: "Discover a distinctive natural rock-and-water landscape in the Patna area." },
  "Sathmahal Ella": { si: "ගස්වැල් අතරින් ගලා හැලෙන දිය දහරාව සහ අවට ස්වභාවික නිස්කලංකත්වය විඳින්න.", en: "Enjoy the flowing water and peaceful natural surroundings of this waterfall spot." },
  "Kekuna Ella": { si: "හරිත පරිසරයක සැඟවුණු දියඇලි සුන්දරත්වය සොයා යන ස්වභාවික චාරිකාවකට එක්වන්න.", en: "Take a nature trip to discover a waterfall setting surrounded by greenery." },
  "Pena Ella": { si: "ගම්බද කඳුකර පරිසරයේ දියඇලි හඬත් සිසිල් වාතයත් සමඟ සොබාදහමට සමීප වන්න.", en: "Get closer to nature amid the cool air and flowing-water sounds of the hill country." },
  "Kiruwana Ella": { si: "කඳුකර හරිත පරිසරය මැද පිහිටි කිරුවාන ඇල්ලේ ජල දහරාව සහ සොබාදහම විඳින්න.", en: "Enjoy the water and greenery around Kiruwana Ella in a scenic rural landscape." },
  "Pusmella Falls": { si: "ස්වභාවික වනාන්තර පරිසරයක දියඇලි දර්ශනයක් සොයා යන නිහඬ ගමනකට සුදුසුය.", en: "A peaceful nature outing for discovering a waterfall amid a forested setting." },
  "Olu Dola": { si: "ගලා යන දිය පහර, ගල් සහ ගස්වැල් අතර ගම්බද ජල පරිසරයක සරල සුන්දරත්වය විඳින්න.", en: "Enjoy the simple beauty of a rural stream surrounded by rocks and greenery." },
  "Kosgahadola Falls": { si: "ස්වභාවික දිය දහරාව සහ වනාන්තර පරිසරය සමඟ නිහඬ විවේකයක් ගත කරන්න.", en: "Spend a quiet moment beside flowing water in a natural green setting." },
  "Biso Ella": { si: "ගස්වැල් අතරින් ගලා හැලෙන දියඇල්ලේ සුන්දරත්වය සහ අවට පරිසරය ගවේෂණය කරන්න.", en: "Explore the waterfall’s natural beauty and its leafy surroundings." },
  "Atha Mala Ella": { si: "දියඇලි හඬ, තෙත් හරිත පරිසරය සහ සිසිල් වාතය සමඟ සොබාදහමේ විවේකයක් ලබන්න.", en: "Find a refreshing nature break among waterfall sounds, greenery and cool air." },
  "Kalu Wala Akuressa": { si: "අකුරැස්ස ගම්බද පරිසරයේ ස්වභාවික ජල තටාකයක් සහ අවට හරිත බව විඳින්න.", en: "Enjoy a natural water setting and surrounding greenery in the Akuressa countryside." },
  "Hulan Wanguwa": { si: "කඳුකර ගම්මාන පරිසරයේ නිස්කලංකත්වය සහ ස්වභාවික දර්ශන සොයා යන්න.", en: "Discover quiet rural scenery and the calm atmosphere of the hill-country villages." },
  "Buluthota Ella": { si: "සූරියකන්ද ආසන්නයේ කඳුකර හරිත පරිසරය මැද දියඇලි සුන්දරත්වය විඳින්න.", en: "Enjoy waterfall scenery amid the green mountain landscapes near Suriyakanda." },
  "Galdola Ella": { si: "ගල් අතරින් ගලා යන දිය දහරාව සහ අවට වනාන්තර පරිසරය ගවේෂණය කරන්න.", en: "Explore flowing water, rocky features and the surrounding natural landscape." },
  "Silver Pot Ereporuwa": { si: "ජලය සහ ගල් පර්වත එක්ව නිර්මාණය කරන ස්වභාවික දර්ශනයක් සොයා යන්න.", en: "Discover a striking natural waterscape shaped by flowing water and rock." },
  "Handapan Ella": { si: "කඳුකරයේ සිසිල් වාතය සහ දියඇලි පරිසරය සමඟ සොබාදහමට සමීප ගමනක් යන්න.", en: "Take a nature-focused trip into a cool hill-country waterfall setting." },
  "Lankaberiya Waterfall": { si: "දකුණු කඳුකරයේ සුන්දර දියඇලි අතරින් එකක් වන ලංකාබේරිය ඇල්ලේ දර්ශනීය ජල දහරාව විඳින්න.", en: "Admire the impressive cascade of Lankaberiya, one of the southern hill country’s scenic waterfalls." },
  "Hummanaya Blow Hole": { si: "මුහුදු රළ ගල් කුහරයකට ඇතුළු වී ඉහළට විහිදෙන හුම්මානයේ විස්මිත ස්වභාවික සංදර්ශනය නරඹන්න.", en: "Witness the spectacular natural blow-hole where waves surge through a rock opening and spray skyward." },
  "Tangalle Lagoon": { si: "කඩොලාන, ජල මාර්ග සහ කුරුල්ලන්ගෙන් හැඩවූ තංගල්ල කලපුවේ නිස්කලංක පරිසරය විඳින්න.", en: "Enjoy the tranquil lagoon landscape of waterways, mangroves and birdlife near Tangalle." },
  "Dandeniya Wewa": { si: "ගම්බද වැවක් අසල සන්සුන්ව කාලය ගත කරමින් ගමේ ස්වභාවික ජීවිතය නරඹන්න.", en: "Spend a peaceful moment by a rural reservoir and observe the rhythms of village life." },
  "Yala National Park": { si: "අලි, දිවියන් සහ විවිධ වන සතුන්ගේ නිජබිමක් වන යාලේ වනජීවී සෆාරි අත්දැකීමක් ලබන්න.", en: "Experience a wildlife safari in Yala, home to elephants, leopards and many other species." },
  "Bundala National Park": { si: "කුරුල්ලන්, කලපු සහ තෙත්බිම් පරිසරය සඳහා ප්‍රසිද්ධ බූන්දලේ කුරුලු නිරීක්ෂණයට එක්වන්න.", en: "Discover lagoons and wetlands renowned for birdlife at Bundala National Park." },
  "Ridiyagama Safari Park": { si: "විවිධ වන සතුන් නිරීක්ෂණය කරමින් පවුලේ සැමට ගැළපෙන සෆාරි අත්දැකීමක් ලබාගන්න.", en: "Enjoy a family-friendly safari experience while observing a variety of wildlife." },
  "Udawalawe National Park": { si: "විශාල අලි රංචු සහ විවෘත තෘණ භූමි දැකගැනීමට ප්‍රසිද්ධ උඩවලවේ සෆාරියකට එක්වන්න.", en: "Join a safari across open grasslands, famous for sightings of large herds of elephants." },
  "Udawalawe Elephant Transit Home": { si: "අනාථ අලි පැටවුන් රැකබලා ගන්නා වැඩසටහන ගැන දැනගනිමින් අලි සංරක්ෂණය සමීපව හඳුනාගන්න.", en: "Learn about elephant conservation and the care of orphaned elephant calves." },
  "Wirawila Bird Sanctuary": { si: "වැව් සහ තෙත්බිම් ආශ්‍රිතව ජීවත් වන විවිධ පක්ෂීන් නිරීක්ෂණය කිරීමට සුදුසු ස්ථානයකි.", en: "A rewarding place to observe birds living around lakes and wetland habitats." },
  "Kalametiya Bird Sanctuary": { si: "කලපු, කඩොලාන සහ සංක්‍රමණික පක්ෂීන්ගෙන් පිරුණු කලමැටිය තෙත්බිම් පරිසරය ගවේෂණය කරන්න.", en: "Explore Kalametiya’s wetlands, lagoons, mangroves and visiting migratory birds." },
  "Kosgoda Turtle Conservation Project": { si: "මුහුදු කැස්බෑ සංරක්ෂණය සහ බිත්තර ආරක්ෂා කිරීමේ කටයුතු පිළිබඳ දැනුවත් වන්න.", en: "Learn about sea turtle conservation and efforts to protect turtle eggs and hatchlings." },
  "Mirissa Whale Watching Harbour": { si: "මිරිස්ස වරායෙන් මුහුදු ගමනක් අරඹා තල්මසුන් සහ ඩොල්ෆින් නිරීක්ෂණ අත්දැකීමක් සොයා යන්න.", en: "Set out from Mirissa harbour for a chance to spot whales and dolphins in the ocean." },
  "Weligama Snake Farm": { si: "ශ්‍රී ලංකාවේ සර්ප විශේෂ සහ ඒවායේ පරිසරමය වැදගත්කම පිළිබඳ දැනගන්න.", en: "Learn about Sri Lanka’s snake species and their important role in the ecosystem." },
  "Rekawa Turtle Lagoon": { si: "කලපු සහ වෙරළබඩ පරිසරය අතර මුහුදු කැස්බෑ සංරක්ෂණය පිළිබඳ දැනගන්න.", en: "Discover the coastal lagoon environment and local sea turtle conservation." },
  "Dry Zone Botanic Gardens - Mirijjawila": { si: "වියළි කලාපයට අනුවර්තනය වූ ශාක, උද්‍යාන සහ ස්වභාවික දර්ශන අතර ඇවිදින්න.", en: "Walk among gardens and plant collections showcasing species suited to Sri Lanka’s dry zone." },
  "Kahandagala Aranya Senasanaya": { si: "වනාන්තර පරිසරයක පිහිටි නිහඬ ආරණ්‍යයක ආධ්‍යාත්මික සන්සුන් බව අත්විඳින්න.", en: "Experience the quiet spiritual atmosphere of a forest hermitage." },
  "Kirinda Raja Maha Vihara": { si: "මුහුදට ඉහළින් පිහිටි ඓතිහාසික විහාරස්ථානයේ ආගමික වටිනාකම සහ වෙරළ දර්ශන විඳින්න.", en: "Visit a historic Buddhist temple set above the coast, with sweeping sea views." },
  "Mulkirigala Raja Maha Vihara": { si: "ගල් පර්වතයක් මත පිහිටි පුරාණ ලෙන් විහාර, බිතුසිතුවම් සහ දර්ශනීය පරිසරය ගවේෂණය කරන්න.", en: "Explore ancient cave shrines, murals and panoramic scenery at this rock temple." },
  "Parevi Duwa Temple": { si: "මාතර වෙරළට ආසන්න දූපතක පිහිටි පරෙවි දූව විහාරයේ සන්සුන් ආගමික පරිසරය විඳින්න.", en: "Visit this peaceful temple set on a small island just off the Matara coast." },
  "Weherahena Temple": { si: "විශාල බුද්ධ ප්‍රතිමාව සහ විශේෂිත විහාර නිර්මාණය නිසා කැපී පෙනෙන වෙහෙරහේන විහාරය නරඹන්න.", en: "Discover Weherahena Temple, known for its striking Buddha statue and distinctive design." },
  "Japanese Peace Pagoda - Rumassala": { si: "රුමස්සල කඳු මුදුනේ පිහිටි සාම චෛත්‍යය සහ අවට සාගර දර්ශන අතර නිහඬ මොහොතක් ගත කරන්න.", en: "Find a moment of peace at the hilltop pagoda overlooking the surrounding ocean." },
  "Wewurukannala Temple": { si: "විශාල බුද්ධ ප්‍රතිමාව සහ විහාරස්ථානයේ කලාත්මක අංග දැකගැනීමට වෙවුරුකන්නලට යන්න.", en: "Visit Wewurukannala to admire its monumental Buddha image and temple artwork." },
  "Sithamgallena Raja Maha Viharaya": { si: "ගල් ලෙන් සහිත පරිසරයක පිහිටි පුරාණ විහාරස්ථානයේ ඉතිහාසය හා නිහඬ බව විඳින්න.", en: "Explore the history and peaceful setting of this ancient temple associated with rock caves." },
  "Katuwana Dutch Fort": { si: "ලන්දේසි යුගයේ ආරක්ෂක ඉතිහාසය සිහිගන්වන කටුවන බලකොටුවේ පැරණි නටබුන් නරඹන්න.", en: "Discover the remains of Katuwana Fort, recalling the island’s Dutch colonial era." },
  "Kataragama Temple": { si: "විවිධ ආගමික සම්ප්‍රදායන් එකට හමුවන කතරගම පූජා භූමියේ භක්තිමත් වාතාවරණය අත්විඳින්න.", en: "Experience the deeply spiritual atmosphere of Kataragama, a sacred place shared by several faiths." },
  "Kiri Vehera - Kataragama": { si: "කතරගම පූජා භූමියේ පිහිටි පුරාණ කිරිවෙහෙර චෛත්‍යය වැඳ පුදාගෙන එහි සන්සුන් බව විඳින්න.", en: "Visit the ancient Kiri Vehera stupa and enjoy the calm of the Kataragama sacred precinct." },
  "Sella Kataragama": { si: "මැණික් ගඟ අසබඩ පිහිටි සෙල්ල කතරගම පූජා භූමියේ ආගමික හා ස්වභාවික පරිසරය විඳින්න.", en: "Discover the sacred atmosphere and natural surroundings of Sella Kataragama by the Menik River." },
  "Wedihitikanda Temple": { si: "කතරගම ආශ්‍රිත පූජනීය කඳුකර පරිසරයක ආධ්‍යාත්මික ගමනක අත්දැකීමක් ලබන්න.", en: "Take a spiritual journey into a revered hill setting associated with Kataragama." },
  "Kebiliththa Devalaya": { si: "ගැඹුරු වනාන්තර පරිසරයක පිහිටි ප්‍රසිද්ධ පූජනීය ස්ථානයක් වන කැබිලිත්තේ ආධ්‍යාත්මික ගමනක් අත්විඳින්න.", en: "Experience a spiritual journey to this revered shrine deep within the forest; access requires careful planning." },
  "Kataragama Museum": { si: "කතරගම ප්‍රදේශයේ ආගමික, සංස්කෘතික සහ ඓතිහාසික උරුමය පිළිබඳ තොරතුරු සොයා බලන්න.", en: "Explore exhibits that offer insight into the religious, cultural and historical heritage of Kataragama." },
  "Tissamaharama Raja Maha Vihara": { si: "විශාල සුදු චෛත්‍යය සහ පැරණි බෞද්ධ උරුමය සමඟ තිස්සමහාරාමයේ පූජනීය පරිසරය විඳින්න.", en: "Discover the sacred heritage of Tissamaharama around its prominent white stupa." },
  "Yatala Stupa": { si: "රුහුණේ පුරාණ බෞද්ධ ඉතිහාසය සිහිගන්වන යටාල වෙහෙරේ නිහඬ ආගමික පරිසරය නරඹන්න.", en: "Visit Yatala Stupa and explore a peaceful site connected with the ancient Buddhist heritage of Ruhuna." },
  "Sandagiri Stupa": { si: "තිස්සමහාරාමයේ පුරාණ බෞද්ධ උරුමය නිරූපණය කරන සඳගිරි සෑයේ ගෞරවනීය පරිසරය විඳින්න.", en: "Experience the serene atmosphere of Sandagiri Stupa, part of the region’s ancient Buddhist heritage." },
  "Maduwanwela Walawwa": { si: "පැරණි වලව් ගෘහ නිර්මාණය, අංගන සහ ඉතිහාසය අතරින් ශ්‍රී ලංකාවේ අතීත ගම්මාන ජීවිතය හඳුනාගන්න.", en: "Step into Sri Lanka’s past through the architecture, courtyards and stories of this historic manor." },
  "Sinharaja Aranya Senasanaya": { si: "සිංහරාජ වනාන්තරය ආසන්නයේ ආධ්‍යාත්මික නිහඬ බව සහ සොබාදහමේ සන්සුන් බව එකට විඳින්න.", en: "Enjoy a peaceful forest-side retreat where spirituality meets the calm of nature." },
  "Agrabodhi Temple - Weligama": { si: "වැලිගම ප්‍රදේශයේ පැරණි බෞද්ධ උරුමය සහ විහාරස්ථානයේ සන්සුන් පරිසරය හඳුනාගන්න.", en: "Discover Weligama’s Buddhist heritage in the calm surroundings of this historic temple." },
  "Sankhapala Temple": { si: "ගල් පර්වතයක් මත පිහිටි සංඛපාල විහාරයේ පුරාණ ලෙන්, ආගමික උරුමය සහ අවට දර්ශන ගවේෂණය කරන්න.", en: "Explore ancient caves, Buddhist heritage and scenic views at this rock temple." },
  "Rambha Viharaya": { si: "ගම්බද පරිසරයක පිහිටි රම්බා විහාරයේ ආගමික උරුමය සහ නිස්කලංක බව අත්විඳින්න.", en: "Experience the quiet religious heritage of Rambha Viharaya in its rural setting." },
  "Sri Bodhiraja Temple": { si: "බෝධි වෘක්ෂය සහ විහාරස්ථාන පරිසරය සමඟ බෞද්ධ ආගමික සන්සුන් බව විඳින්න.", en: "Enjoy the peaceful Buddhist atmosphere around the sacred Bodhi tree and temple grounds." },
  "Panamure Elephant Kraal": { si: "ශ්‍රී ලංකාවේ අලි ඉතිහාසයට සම්බන්ධ පනාමුර ඇත්ගාල පිළිබඳ කතාව සහ උරුමය හඳුනාගන්න.", en: "Learn the story and heritage of Panamure, a place remembered in Sri Lanka’s elephant history." },
  "Weligama Clock Tower": { si: "වැලිගම නගරයේ හඳුනාගත හැකි සලකුණක් වන ඔරලෝසු කණුව අසල නගරයේ දෛනික ජීවිතය නරඹන්න.", en: "Visit a familiar Weligama landmark and take in the everyday rhythm of the town." },
  "Kushtarajagala Statue": { si: "වැලිගම ප්‍රදේශයේ ප්‍රසිද්ධ පුරාණ ගල් කැටයම වන කුෂ්ඨරාජගල ප්‍රතිමාවේ කලාත්මක බව නරඹන්න.", en: "Admire the artistry of the famous ancient rock-carved statue at Kushtarajagala." },
  "Suriyakanda Mini World's End": { si: "කඳු මුදුනකින් විහිදෙන පුළුල් නිම්න දර්ශන සහ මීදුම් සහිත කඳුකර සුන්දරත්වය විඳින්න.", en: "Take in sweeping valley views and misty mountain scenery from this dramatic viewpoint." },
  "Suriyakanda Morning Side": { si: "උදෑසන මීදුම අතරින් විහිදෙන කඳු වැටි සහ හරිත භූදර්ශන නරඹන්න.", en: "Enjoy green ridgelines and layered mountain scenery in the fresh morning air." },
  "Gongala Mountain": { si: "ගොංගල කඳු මුදුනේ සිට කඳු වැටි, වනාන්තර සහ දුර දිග විහිදෙන දර්ශන ගවේෂණය කරන්න.", en: "Explore mountain ridges, forest landscapes and far-reaching views from Gongala." },
  "Rakwana 10 Bends": { si: "රක්වාන මාර්ගයේ වංගු දහය අතරින් ගමන් කරමින් කඳුකර මාර්ග දර්ශන සහ ගමනේ රසය විඳින්න.", en: "Enjoy a memorable mountain drive along the winding bends of the Rakwana route." },
  "Springwood Viewpoint": { si: "ස්ප්‍රිංවුඩ් කඳුකර පරිසරයේ සිට අවට හරිත භූදර්ශන සහ නිම්න දර්ශන නරඹන්න.", en: "Admire green landscapes and valley views from the Springwood highlands." },
  "Nalagama Viewpoint": { si: "නාලගම අවට ගම්බද භූදර්ශන සහ දුර දිග විහිදෙන දර්ශන නරඹා නිදහස් මොහොතක් ගත කරන්න.", en: "Pause to enjoy open rural scenery and distant views around Nalagama." },
  "Ethabendigala": { si: "ගල් පර්වත සහ කඳුකර පරිසරය අතරින් ස්වභාවික භූදර්ශනයක් ගවේෂණය කරන්න.", en: "Explore a distinctive natural landscape of rocky features and surrounding countryside." },
  "Diya Bubula": { si: "ස්වභාවික ජල උල්පතක් සහ අවට ගම්බද පරිසරය සමඟ සිසිල් විවේකයක් ලබාගන්න.", en: "Enjoy a refreshing stop by a natural water source in a peaceful rural setting." },
  "Madu River Boat Safari": { si: "කඩොලාන උමං, කුඩා දූපත් සහ විවිධ පක්ෂීන් අතරින් මදු ගඟේ බෝට්ටු සවාරියක් යන්න.", en: "Cruise through mangrove channels, small islands and bird habitats on the Madu River." },
  "Polwathu Ganga River Safari": { si: "ගඟ දෙපස කඩොලාන, ජලජ ජීවීන් සහ ගම්බද ජීවිතය නරඹමින් බෝට්ටු සවාරියක් විඳින්න.", en: "Take a relaxing boat trip past mangroves, aquatic life and riverside village scenes." },
  "Tissa Lake": { si: "තිස්ස වැව අසල සන්ධ්‍යා සුළඟ, ජලයේ පිළිබිඹු සහ කුරුලු දර්ශන සමඟ නිස්කලංකව කාලය ගත කරන්න.", en: "Relax beside Tissa Lake with evening breezes, reflections and birdlife." },
  "Debarawewa": { si: "වැව් බැම්ම අසල ඇවිදිමින් ජල දර්ශන සහ තිස්සමහාරාම ගම්බද පරිසරයේ සරල සුන්දරත්වය විඳින්න.", en: "Enjoy waterside views and the simple rural charm around Debarawewa." },
  "Detagamuwa Tank": { si: "දෙටගමුව වැව අසල ජල දර්ශන, කුරුල්ලන් සහ නිහඬ ගම්බද පරිසරය අත්විඳින්න.", en: "Take in calm waterside scenery, birdlife and rural surroundings at Detagamuwa Tank." },
  "Minikirula Wewa": { si: "ගම්බද වැවක නිස්කලංකත්වය සහ අවට හරිත පරිසරය සමඟ කෙටි විවේකයක් ගත කරන්න.", en: "Enjoy a quiet break beside a rural lake surrounded by greenery." },
  "Chandrika Lake": { si: "චන්ද්‍රිකා වැව අසල පුළුල් ජල දර්ශන, සුළඟ සහ සන්ධ්‍යා අහස විඳින්න.", en: "Enjoy broad water views, gentle breezes and beautiful evening skies beside Chandrika Lake." },
  "Udawalawe Dam": { si: "උඩවලවේ ජලාශයේ විශාල ජල පරාසය සහ අවට වියළි කලාපීය භූදර්ශන නරඹන්න.", en: "Admire the expansive reservoir and dry-zone landscapes around Udawalawe Dam." },
  "Kiriibban Wewa": { si: "වැව අසල නිහඬ පරිසරයක ජල දර්ශන සහ ගම්බද ජීවිතයේ සරල බව විඳින්න.", en: "Enjoy waterside scenery and the quiet simplicity of rural life beside Kiriibban Wewa." },
  "Kawanthissa Lake": { si: "කාවන්තිස්ස වැව ආශ්‍රිත ජල පරිසරය සහ අවට ගම්බද දර්ශන අතර සන්සුන් මොහොතක් ගත කරන්න.", en: "Spend a peaceful moment among the waterside and rural scenery around Kawanthissa Lake." },
  "Liyangastota Anicut": { si: "වලවේ ගඟේ ජලය හරවා යවන පැරණි ජල කළමනාකරණ ව්‍යුහය සහ ගඟබඩ පරිසරය හඳුනාගන්න.", en: "Discover a historic river-water diversion structure and the surrounding landscape along the Walawe." }
};

const categoryNames = {
  beaches: "Beaches & Coast",
  nature: "Nature & Waterfalls",
  wildlife: "Wildlife & Parks",
  culture: "Temples & History",
  mountains: "Mountains & Views",
  water: "Lakes & Rivers"
};


const placesTranslations = {
  en: {
    nav:["Our Story","Experiences","Discover","Get in Touch"],
    home:"← Home",
    heroLabel:"DISCOVER THE SOUTH",
    heroTitle:"Explore Southern<br><em>Sri Lanka.</em>",
    heroDesc:"From beautiful beaches and hidden waterfalls to ancient temples, wildlife and mountain landscapes — discover the places that make Southern Sri Lanka special.",
    origin:"YOUR JOURNEY STARTS AT THE VILLAGE ISLAND · MODARAWANA",
    routeNote:"Choose any destination to view the driving route, road distance and estimated travel time from The Village Island in Google Maps.",
    introLabel:"A WORLD OF DISCOVERY",
    introTitle:"Find your next<br><em>adventure.</em>",
    introDesc:"Explore destinations across Southern Sri Lanka. Search for a place, choose a category and open Google Maps to see the driving route from The Village Island.",
    searchLabel:"Search destinations",
    placeholder:"Search beaches, waterfalls, temples...",
    filters:["All Places","Beaches & Coast","Nature & Waterfalls","Wildlife & Parks","Temples & History","Mountains & Views","Lakes & Rivers"],
    results:"Places to discover",
    loading:"Loading places...",
    empty:"No destinations found. Try another search.",
    noteLabel:"TRAVEL WITH CONFIDENCE",
    noteTitle:"Explore at your<br><em>own pace.</em>",
    noteDesc:"Driving routes, distances and journey times can change depending on road conditions and your chosen route. Use Google Maps for the latest directions before travelling.",
    mapButton:"Open Google Maps ↗",
    cardDesc:"Explore this destination in Southern Sri Lanka.",
    routeButton:"View Route, Distance & Time ↗",
    categories:["Beaches & Coast","Nature & Waterfalls","Wildlife & Parks","Temples & History","Mountains & Views","Lakes & Rivers"],
    places:"places",
    footer:"The Village Island. Southern Sri Lanka."
  },
  si: {
    nav:["අපේ කතාව","අත්දැකීම්","සංචාරක ස්ථාන","අප හා සම්බන්ධ වන්න"],
    home:"← මුල් පිටුව",
    heroLabel:"දකුණු පළාත ගවේෂණය කරන්න",
    heroTitle:"දකුණු ශ්‍රී ලංකාව<br><em>ගවේෂණය කරන්න.</em>",
    heroDesc:"සුන්දර වෙරළ තීරයන් සහ සැඟවුණු දියඇලිවල සිට පැරණි විහාරස්ථාන, වනජීවී උද්‍යාන සහ කඳුකර දර්ශන දක්වා දකුණු ශ්‍රී ලංකාවේ සුන්දර ස්ථාන සොයා යන්න.",
    origin:"ඔබේ ගමන ඇරඹෙන්නේ THE VILLAGE ISLAND · මොදරවාන වෙතින්",
    routeNote:"ඕනෑම ස්ථානයක් තෝරා The Village Island සිට රිය පැදවීමේ මාර්ගය, දුර සහ ඇස්තමේන්තුගත ගමන් කාලය Google Maps මඟින් බලන්න.",
    introLabel:"ගවේෂණයට අලුත් ලෝකයක්",
    introTitle:"ඔබේ මීළඟ<br><em>සංචාරය සොයාගන්න.</em>",
    introDesc:"දකුණු ශ්‍රී ලංකාවේ සංචාරක ස්ථාන ගවේෂණය කරන්න. ස්ථානයක් සොයන්න, වර්ගයක් තෝරන්න, Google Maps මඟින් මාර්ගය බලන්න.",
    searchLabel:"සංචාරක ස්ථාන සොයන්න",
    placeholder:"වෙරළ, දියඇලි, විහාරස්ථාන සොයන්න...",
    filters:["සියලු ස්ථාන","වෙරළ සහ මුහුදු තීරය","සොබාදහම සහ දියඇලි","වනජීවී සහ උද්‍යාන","විහාරස්ථාන සහ ඉතිහාසය","කඳු සහ දර්ශන","වැව් සහ ගංගා"],
    results:"නැරඹිය හැකි ස්ථාන",
    loading:"ස්ථාන පූරණය වෙමින්...",
    empty:"ස්ථාන හමු නොවීය. වෙනත් වචනයක් සොයන්න.",
    noteLabel:"විශ්වාසයෙන් සංචාරය කරන්න",
    noteTitle:"ඔබේම<br><em>වේගයෙන් ගවේෂණය කරන්න.</em>",
    noteDesc:"මාර්ග තත්ත්වය සහ ඔබ තෝරාගන්නා මාර්ගය අනුව දුර සහ ගමන් කාලය වෙනස් විය හැකිය. ගමනට පෙර නවතම මාර්ග තොරතුරු Google Maps මඟින් පරීක්ෂා කරන්න.",
    mapButton:"Google Maps විවෘත කරන්න ↗",
    cardDesc:"දකුණු ශ්‍රී ලංකාවේ මෙම ස්ථානය ගවේෂණය කරන්න.",
    routeButton:"මාර්ගය, දුර සහ කාලය බලන්න ↗",
    categories:["වෙරළ සහ මුහුදු තීරය","සොබාදහම සහ දියඇලි","වනජීවී සහ උද්‍යාන","විහාරස්ථාන සහ ඉතිහාසය","කඳු සහ දර්ශන","වැව් සහ ගංගා"],
    places:"ස්ථාන",
    footer:"The Village Island. දකුණු ශ්‍රී ලංකාව."
  },
  de: {
    nav:["Unsere Geschichte","Erlebnisse","Entdecken","Kontakt"],
    home:"← Startseite",
    heroLabel:"DEN SÜDEN ENTDECKEN",
    heroTitle:"Südliches Sri Lanka<br><em>entdecken.</em>",
    heroDesc:"Entdecken Sie Strände, Wasserfälle, alte Tempel, Wildtiere und Berglandschaften im Süden Sri Lankas.",
    origin:"IHRE REISE BEGINNT BEI THE VILLAGE ISLAND · MODARAWANA",
    routeNote:"Wählen Sie ein Ziel, um Route, Straßenentfernung und geschätzte Fahrzeit in Google Maps zu sehen.",
    introLabel:"EINE WELT VOLLER ENTDECKUNGEN",
    introTitle:"Finden Sie Ihr nächstes<br><em>Abenteuer.</em>",
    introDesc:"Entdecken Sie Reiseziele im Süden Sri Lankas. Suchen Sie einen Ort und öffnen Sie Google Maps für die Route.",
    searchLabel:"Reiseziele suchen",
    placeholder:"Strände, Wasserfälle, Tempel suchen...",
    filters:["Alle Orte","Strände & Küste","Natur & Wasserfälle","Wildtiere & Parks","Tempel & Geschichte","Berge & Aussicht","Seen & Flüsse"],
    results:"Sehenswürdigkeiten",
    loading:"Orte werden geladen...",
    empty:"Keine Ziele gefunden. Versuchen Sie eine andere Suche.",
    noteLabel:"SICHER REISEN",
    noteTitle:"Entdecken Sie in Ihrem<br><em>eigenen Tempo.</em>",
    noteDesc:"Routen, Entfernungen und Fahrzeiten können sich je nach Straßenbedingungen ändern. Prüfen Sie vor der Fahrt Google Maps.",
    mapButton:"Google Maps öffnen ↗",
    cardDesc:"Entdecken Sie diesen Ort im Süden Sri Lankas.",
    routeButton:"Route, Entfernung & Zeit anzeigen ↗",
    categories:["Strände & Küste","Natur & Wasserfälle","Wildtiere & Parks","Tempel & Geschichte","Berge & Aussicht","Seen & Flüsse"],
    places:"Orte",
    footer:"The Village Island. Südliches Sri Lanka."
  },
  fr: {
    nav:["Notre histoire","Expériences","Découvrir","Contact"],
    home:"← Accueil",
    heroLabel:"DÉCOUVREZ LE SUD",
    heroTitle:"Explorez le sud<br><em>du Sri Lanka.</em>",
    heroDesc:"Des plages magnifiques aux cascades cachées, en passant par les temples anciens, la faune et les montagnes, découvrez le sud du Sri Lanka.",
    origin:"VOTRE VOYAGE COMMENCE À THE VILLAGE ISLAND · MODARAWANA",
    routeNote:"Choisissez une destination pour voir l’itinéraire, la distance routière et la durée estimée dans Google Maps.",
    introLabel:"UN MONDE À DÉCOUVRIR",
    introTitle:"Trouvez votre prochaine<br><em>aventure.</em>",
    introDesc:"Explorez les destinations du sud du Sri Lanka. Recherchez un lieu et ouvrez Google Maps pour voir l’itinéraire.",
    searchLabel:"Rechercher des destinations",
    placeholder:"Rechercher plages, cascades, temples...",
    filters:["Tous les lieux","Plages et côte","Nature et cascades","Faune et parcs","Temples et histoire","Montagnes et vues","Lacs et rivières"],
    results:"Lieux à découvrir",
    loading:"Chargement des lieux...",
    empty:"Aucune destination trouvée. Essayez une autre recherche.",
    noteLabel:"VOYAGEZ EN TOUTE CONFIANCE",
    noteTitle:"Explorez à votre<br><em>propre rythme.</em>",
    noteDesc:"Les itinéraires, distances et durées peuvent varier selon l’état des routes. Consultez Google Maps avant de partir.",
    mapButton:"Ouvrir Google Maps ↗",
    cardDesc:"Découvrez cette destination dans le sud du Sri Lanka.",
    routeButton:"Voir l’itinéraire, la distance et la durée ↗",
    categories:["Plages et côte","Nature et cascades","Faune et parcs","Temples et histoire","Montagnes et vues","Lacs et rivières"],
    places:"lieux",
    footer:"The Village Island. Sud du Sri Lanka."
  },
  ru: {
    nav:["Наша история","Впечатления","Открытия","Связаться"],
    home:"← Главная",
    heroLabel:"ОТКРОЙТЕ ЮГ",
    heroTitle:"Откройте для себя<br><em>юг Шри-Ланки.</em>",
    heroDesc:"Откройте красивые пляжи, скрытые водопады, древние храмы, дикую природу и горные пейзажи юга Шри-Ланки.",
    origin:"ВАШЕ ПУТЕШЕСТВИЕ НАЧИНАЕТСЯ В THE VILLAGE ISLAND · MODARAWANA",
    routeNote:"Выберите место, чтобы увидеть маршрут, расстояние по дорогам и примерное время в пути в Google Maps.",
    introLabel:"МИР ОТКРЫТИЙ",
    introTitle:"Найдите своё следующее<br><em>приключение.</em>",
    introDesc:"Исследуйте достопримечательности юга Шри-Ланки. Найдите место и откройте маршрут в Google Maps.",
    searchLabel:"Поиск мест",
    placeholder:"Поиск пляжей, водопадов, храмов...",
    filters:["Все места","Пляжи и побережье","Природа и водопады","Животный мир и парки","Храмы и история","Горы и виды","Озёра и реки"],
    results:"Интересные места",
    loading:"Загрузка мест...",
    empty:"Места не найдены. Попробуйте другой запрос.",
    noteLabel:"ПУТЕШЕСТВУЙТЕ УВЕРЕННО",
    noteTitle:"Исследуйте в своём<br><em>темпе.</em>",
    noteDesc:"Маршруты, расстояния и время в пути зависят от состояния дорог. Перед поездкой проверьте Google Maps.",
    mapButton:"Открыть Google Maps ↗",
    cardDesc:"Откройте для себя это место на юге Шри-Ланки.",
    routeButton:"Маршрут, расстояние и время ↗",
    categories:["Пляжи и побережье","Природа и водопады","Животный мир и парки","Храмы и история","Горы и виды","Озёра и реки"],
    places:"мест",
    footer:"The Village Island. Южная Шри-Ланка."
  },
  zh: {
    nav:["我们的故事","体验活动","探索周边","联系我们"],
    home:"← 首页",
    heroLabel:"探索斯里兰卡南部",
    heroTitle:"探索斯里兰卡<br><em>南部地区。</em>",
    heroDesc:"从美丽海滩、隐秘瀑布到古老寺庙、野生动物和山地风光，探索斯里兰卡南部的精彩景点。",
    origin:"您的旅程从 THE VILLAGE ISLAND · MODARAWANA 开始",
    routeNote:"选择目的地，即可在 Google 地图中查看驾车路线、道路距离和预计行程时间。",
    introLabel:"探索精彩世界",
    introTitle:"寻找您的下一场<br><em>冒险。</em>",
    introDesc:"探索斯里兰卡南部景点。搜索地点并打开 Google 地图查看从 The Village Island 出发的路线。",
    searchLabel:"搜索目的地",
    placeholder:"搜索海滩、瀑布、寺庙...",
    filters:["所有地点","海滩与海岸","自然与瀑布","野生动物与公园","寺庙与历史","山脉与景观","湖泊与河流"],
    results:"值得探索的地点",
    loading:"正在加载地点...",
    empty:"没有找到目的地，请尝试其他搜索。",
    noteLabel:"安心出行",
    noteTitle:"按照自己的<br><em>节奏探索。</em>",
    noteDesc:"路线、距离和行程时间可能因道路状况而变化。出行前请查看 Google 地图获取最新路线。",
    mapButton:"打开 Google 地图 ↗",
    cardDesc:"探索斯里兰卡南部的这个目的地。",
    routeButton:"查看路线、距离和时间 ↗",
    categories:["海滩与海岸","自然与瀑布","野生动物与公园","寺庙与历史","山脉与景观","湖泊与河流"],
    places:"个地点",
    footer:"The Village Island. 斯里兰卡南部。"
  },
  ja: {
    nav:["私たちの物語","体験","周辺を探す","お問い合わせ"],
    home:"← ホーム",
    heroLabel:"スリランカ南部を発見",
    heroTitle:"スリランカ南部を<br><em>探索しましょう。</em>",
    heroDesc:"美しいビーチや隠れた滝、古代寺院、野生動物、山々の景色など、スリランカ南部の魅力を発見してください。",
    origin:"旅の出発地：THE VILLAGE ISLAND · MODARAWANA",
    routeNote:"目的地を選択すると、Google マップで車のルート、道路距離、予想所要時間を確認できます。",
    introLabel:"発見に満ちた世界",
    introTitle:"次の<br><em>冒険を見つけましょう。</em>",
    introDesc:"スリランカ南部の観光地を探索しましょう。場所を検索して Google マップでルートを確認できます。",
    searchLabel:"観光地を検索",
    placeholder:"ビーチ、滝、寺院を検索...",
    filters:["すべて","ビーチと海岸","自然と滝","野生動物と公園","寺院と歴史","山と景色","湖と川"],
    results:"おすすめの観光地",
    loading:"読み込み中...",
    empty:"観光地が見つかりません。別の言葉で検索してください。",
    noteLabel:"安心して旅を楽しむ",
    noteTitle:"自分の<br><em>ペースで探索。</em>",
    noteDesc:"道路状況や選択したルートによって距離や所要時間は変わります。出発前に Google マップで最新情報を確認してください。",
    mapButton:"Google マップを開く ↗",
    cardDesc:"スリランカ南部のこの場所を探索しましょう。",
    routeButton:"ルート・距離・時間を見る ↗",
    categories:["ビーチと海岸","自然と滝","野生動物と公園","寺院と歴史","山と景色","湖と川"],
    places:"か所",
    footer:"The Village Island. スリランカ南部。"
  },
  it: {
    nav:["La nostra storia","Esperienze","Scoprire","Contatti"],
    home:"← Home",
    heroLabel:"SCOPRI IL SUD",
    heroTitle:"Esplora il sud<br><em>dello Sri Lanka.</em>",
    heroDesc:"Dalle splendide spiagge alle cascate nascoste, dagli antichi templi alla fauna selvatica e ai paesaggi montani: scopri il sud dello Sri Lanka.",
    origin:"IL TUO VIAGGIO INIZIA A THE VILLAGE ISLAND · MODARAWANA",
    routeNote:"Scegli una destinazione per visualizzare percorso in auto, distanza stradale e tempo di percorrenza stimato su Google Maps.",
    introLabel:"UN MONDO DA SCOPRIRE",
    introTitle:"Trova la tua prossima<br><em>avventura.</em>",
    introDesc:"Esplora le destinazioni del sud dello Sri Lanka. Cerca un luogo e apri Google Maps per vedere il percorso.",
    searchLabel:"Cerca destinazioni",
    placeholder:"Cerca spiagge, cascate, templi...",
    filters:["Tutti i luoghi","Spiagge e costa","Natura e cascate","Fauna e parchi","Templi e storia","Montagne e panorami","Laghi e fiumi"],
    results:"Luoghi da scoprire",
    loading:"Caricamento luoghi...",
    empty:"Nessuna destinazione trovata. Prova un'altra ricerca.",
    noteLabel:"VIAGGIA IN SICUREZZA",
    noteTitle:"Esplora al tuo<br><em>ritmo.</em>",
    noteDesc:"Percorsi, distanze e tempi possono variare in base alle condizioni stradali. Controlla Google Maps prima di partire.",
    mapButton:"Apri Google Maps ↗",
    cardDesc:"Esplora questa destinazione nel sud dello Sri Lanka.",
    routeButton:"Visualizza percorso, distanza e tempo ↗",
    categories:["Spiagge e costa","Natura e cascate","Fauna e parchi","Templi e storia","Montagne e panorami","Laghi e fiumi"],
    places:"luoghi",
    footer:"The Village Island. Sri Lanka meridionale."
  },
  hi: {
    nav:["हमारी कहानी","अनुभव","घूमें और जानें","संपर्क करें"],
    home:"← मुख्य पृष्ठ",
    heroLabel:"दक्षिणी श्रीलंका की खोज करें",
    heroTitle:"दक्षिणी श्रीलंका<br><em>की सैर करें।</em>",
    heroDesc:"खूबसूरत समुद्र तटों, छिपे झरनों, प्राचीन मंदिरों, वन्यजीवों और पहाड़ी दृश्यों के साथ दक्षिणी श्रीलंका की सुंदर जगहों को जानें।",
    origin:"आपकी यात्रा THE VILLAGE ISLAND · MODARAWANA से शुरू होती है",
    routeNote:"किसी स्थान को चुनें और Google Maps में ड्राइविंग मार्ग, सड़क की दूरी और अनुमानित समय देखें।",
    introLabel:"खोज की एक नई दुनिया",
    introTitle:"अपना अगला<br><em>रोमांच खोजें।</em>",
    introDesc:"दक्षिणी श्रीलंका के पर्यटन स्थलों को देखें। जगह खोजें और Google Maps में मार्ग खोलें।",
    searchLabel:"पर्यटन स्थल खोजें",
    placeholder:"समुद्र तट, झरने, मंदिर खोजें...",
    filters:["सभी स्थान","समुद्र तट और तटरेखा","प्रकृति और झरने","वन्यजीव और पार्क","मंदिर और इतिहास","पहाड़ और दृश्य","झीलें और नदियाँ"],
    results:"देखने योग्य स्थान",
    loading:"स्थान लोड हो रहे हैं...",
    empty:"कोई स्थान नहीं मिला। दूसरी खोज आज़माएँ।",
    noteLabel:"निश्चिंत होकर यात्रा करें",
    noteTitle:"अपनी<br><em>गति से घूमें।</em>",
    noteDesc:"सड़क की स्थिति और चुने गए मार्ग के अनुसार दूरी और यात्रा का समय बदल सकता है। यात्रा से पहले Google Maps देखें।",
    mapButton:"Google Maps खोलें ↗",
    cardDesc:"दक्षिणी श्रीलंका के इस स्थान को देखें।",
    routeButton:"मार्ग, दूरी और समय देखें ↗",
    categories:["समुद्र तट और तटरेखा","प्रकृति और झरने","वन्यजीव और पार्क","मंदिर और इतिहास","पहाड़ और दृश्य","झीलें और नदियाँ"],
    places:"स्थान",
    footer:"The Village Island. दक्षिणी श्रीलंका।"
  },
  ta: {
    nav:["எங்கள் கதை","அனுபவங்கள்","சுற்றிப் பாருங்கள்","தொடர்பு கொள்ள"],
    home:"← முகப்பு",
    heroLabel:"தென் இலங்கையைக் கண்டறியுங்கள்",
    heroTitle:"தென் இலங்கையை<br><em>ஆராயுங்கள்.</em>",
    heroDesc:"அழகிய கடற்கரைகள், மறைந்த நீர்வீழ்ச்சிகள், பழமையான கோவில்கள், வனவிலங்குகள் மற்றும் மலைக் காட்சிகள் என தென் இலங்கையின் சிறப்பிடங்களைக் கண்டறியுங்கள்.",
    origin:"உங்கள் பயணம் THE VILLAGE ISLAND · MODARAWANA-வில் தொடங்குகிறது",
    routeNote:"ஒரு இடத்தைத் தேர்ந்தெடுத்து Google Maps-இல் வாகனப் பாதை, சாலைத் தூரம் மற்றும் பயண நேரத்தைக் காணுங்கள்.",
    introLabel:"கண்டறிய ஒரு புதிய உலகம்",
    introTitle:"உங்கள் அடுத்த<br><em>சாகசத்தைக் கண்டறியுங்கள்.</em>",
    introDesc:"தென் இலங்கையின் சுற்றுலாத் தலங்களை ஆராயுங்கள். இடத்தைத் தேடி Google Maps-இல் பாதையைத் திறக்கவும்.",
    searchLabel:"சுற்றுலாத் தலங்களைத் தேடுங்கள்",
    placeholder:"கடற்கரைகள், நீர்வீழ்ச்சிகள், கோவில்களைத் தேடுங்கள்...",
    filters:["அனைத்து இடங்களும்","கடற்கரைகள் மற்றும் கரையோரம்","இயற்கை மற்றும் நீர்வீழ்ச்சிகள்","வனவிலங்குகள் மற்றும் பூங்காக்கள்","கோவில்கள் மற்றும் வரலாறு","மலைகள் மற்றும் காட்சிகள்","ஏரிகள் மற்றும் ஆறுகள்"],
    results:"பார்வையிட வேண்டிய இடங்கள்",
    loading:"இடங்கள் ஏற்றப்படுகின்றன...",
    empty:"இடங்கள் எதுவும் கிடைக்கவில்லை. வேறு தேடலை முயற்சிக்கவும்.",
    noteLabel:"நம்பிக்கையுடன் பயணம் செய்யுங்கள்",
    noteTitle:"உங்கள்<br><em>வேகத்தில் ஆராயுங்கள்.</em>",
    noteDesc:"சாலை நிலை மற்றும் தேர்ந்தெடுத்த பாதையைப் பொறுத்து தூரமும் பயண நேரமும் மாறலாம். பயணத்திற்கு முன் Google Maps-ஐப் பார்க்கவும்.",
    mapButton:"Google Maps திறக்கவும் ↗",
    cardDesc:"தென் இலங்கையில் உள்ள இந்த இடத்தை ஆராயுங்கள்.",
    routeButton:"பாதை, தூரம் மற்றும் நேரத்தைக் காண்க ↗",
    categories:["கடற்கரைகள் மற்றும் கரையோரம்","இயற்கை மற்றும் நீர்வீழ்ச்சிகள்","வனவிலங்குகள் மற்றும் பூங்காக்கள்","கோவில்கள் மற்றும் வரலாறு","மலைகள் மற்றும் காட்சிகள்","ஏரிகள் மற்றும் ஆறுகள்"],
    places:"இடங்கள்",
    footer:"The Village Island. தென் இலங்கை."
  },
  bn: {
    nav:["আমাদের গল্প","অভিজ্ঞতা","ঘুরে দেখুন","যোগাযোগ"],
    home:"← হোম",
    heroLabel:"দক্ষিণ শ্রীলঙ্কা আবিষ্কার করুন",
    heroTitle:"দক্ষিণ শ্রীলঙ্কা<br><em>ঘুরে দেখুন।</em>",
    heroDesc:"সুন্দর সমুদ্রসৈকত, লুকানো জলপ্রপাত, প্রাচীন মন্দির, বন্যপ্রাণী ও পাহাড়ি দৃশ্যের মাধ্যমে দক্ষিণ শ্রীলঙ্কার সৌন্দর্য আবিষ্কার করুন।",
    origin:"আপনার যাত্রা শুরু THE VILLAGE ISLAND · MODARAWANA থেকে",
    routeNote:"যেকোনো গন্তব্য বেছে Google Maps-এ গাড়ির পথ, সড়ক দূরত্ব ও আনুমানিক সময় দেখুন।",
    introLabel:"আবিষ্কারের এক নতুন জগৎ",
    introTitle:"আপনার পরবর্তী<br><em>অভিযান খুঁজুন।</em>",
    introDesc:"দক্ষিণ শ্রীলঙ্কার গন্তব্যগুলো ঘুরে দেখুন। স্থান খুঁজুন এবং Google Maps-এ পথ খুলুন।",
    searchLabel:"গন্তব্য খুঁজুন",
    placeholder:"সমুদ্রসৈকত, জলপ্রপাত, মন্দির খুঁজুন...",
    filters:["সব স্থান","সমুদ্রসৈকত ও উপকূল","প্রকৃতি ও জলপ্রপাত","বন্যপ্রাণী ও পার্ক","মন্দির ও ইতিহাস","পাহাড় ও দৃশ্য","হ্রদ ও নদী"],
    results:"দেখার মতো স্থান",
    loading:"স্থান লোড হচ্ছে...",
    empty:"কোনো গন্তব্য পাওয়া যায়নি। অন্যভাবে খুঁজুন।",
    noteLabel:"নিশ্চিন্তে ভ্রমণ করুন",
    noteTitle:"নিজের<br><em>গতিতে ঘুরে দেখুন।</em>",
    noteDesc:"রাস্তার অবস্থা ও নির্বাচিত পথ অনুযায়ী দূরত্ব এবং সময় পরিবর্তিত হতে পারে। যাত্রার আগে Google Maps দেখুন।",
    mapButton:"Google Maps খুলুন ↗",
    cardDesc:"দক্ষিণ শ্রীলঙ্কার এই স্থানটি ঘুরে দেখুন।",
    routeButton:"পথ, দূরত্ব ও সময় দেখুন ↗",
    categories:["সমুদ্রসৈকত ও উপকূল","প্রকৃতি ও জলপ্রপাত","বন্যপ্রাণী ও পার্ক","মন্দির ও ইতিহাস","পাহাড় ও দৃশ্য","হ্রদ ও নদী"],
    places:"টি স্থান",
    footer:"The Village Island. দক্ষিণ শ্রীলঙ্কা।"
  },
  ko: {
    nav:["우리의 이야기","체험","주변 탐방","문의하기"],
    home:"← 홈",
    heroLabel:"스리랑카 남부를 발견하세요",
    heroTitle:"스리랑카 남부를<br><em>탐험하세요.</em>",
    heroDesc:"아름다운 해변과 숨겨진 폭포부터 고대 사원, 야생동물과 산악 풍경까지 스리랑카 남부의 특별한 장소를 만나보세요.",
    origin:"여행은 THE VILLAGE ISLAND · MODARAWANA에서 시작됩니다",
    routeNote:"목적지를 선택하면 Google 지도에서 자동차 경로, 도로 거리와 예상 이동 시간을 확인할 수 있습니다.",
    introLabel:"발견의 세계",
    introTitle:"다음<br><em>모험을 찾아보세요.</em>",
    introDesc:"스리랑카 남부의 여행지를 둘러보세요. 장소를 검색하고 Google 지도에서 경로를 확인하세요.",
    searchLabel:"여행지 검색",
    placeholder:"해변, 폭포, 사원 검색...",
    filters:["전체 장소","해변과 해안","자연과 폭포","야생동물과 공원","사원과 역사","산과 전망","호수와 강"],
    results:"둘러볼 장소",
    loading:"장소를 불러오는 중...",
    empty:"검색 결과가 없습니다. 다른 검색어를 입력해 보세요.",
    noteLabel:"안전하고 즐거운 여행",
    noteTitle:"자신만의<br><em>속도로 탐험하세요.</em>",
    noteDesc:"도로 상황과 선택한 경로에 따라 거리와 이동 시간이 달라질 수 있습니다. 출발 전에 Google 지도를 확인하세요.",
    mapButton:"Google 지도 열기 ↗",
    cardDesc:"스리랑카 남부의 이 여행지를 탐험해 보세요.",
    routeButton:"경로, 거리 및 시간 보기 ↗",
    categories:["해변과 해안","자연과 폭포","야생동물과 공원","사원과 역사","산과 전망","호수와 강"],
    places:"곳",
    footer:"The Village Island. 스리랑카 남부."
  }
};

let currentPlacesLanguage = "en";

function applyPlacesLanguage(lang) {
  const t = placesTranslations[lang] || placesTranslations.en;
  currentPlacesLanguage = placesTranslations[lang] ? lang : "en";
  document.documentElement.lang = currentPlacesLanguage;

  const setText = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  };
  const setHTML = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = value;
  };

  document.querySelectorAll("nav a").forEach((a, i) => {
    if (t.nav[i]) a.textContent = t.nav[i];
  });

  setText(".places-nav-link", t.home);
  setText(".places-hero .section-label", t.heroLabel);
  setHTML(".places-hero h1", t.heroTitle);

  const heroPs = document.querySelectorAll(".places-hero-content > p");
  if (heroPs[1]) heroPs[1].textContent = t.heroDesc;
  if (heroPs[2]) heroPs[2].textContent = t.origin;
  if (heroPs[3]) heroPs[3].textContent = t.routeNote;

  setText(".places-intro .section-label", t.introLabel);
  setHTML(".places-intro h2", t.introTitle);
  const introPs = document.querySelectorAll(".places-intro > p");
  if (introPs[1]) introPs[1].textContent = t.introDesc;

  setText(".places-search-label", t.searchLabel);
  if (search) search.placeholder = t.placeholder;

  const filterButtons = filters.querySelectorAll("button[data-filter]");
  filterButtons.forEach((button, i) => {
    if (t.filters[i]) button.textContent = t.filters[i];
  });

  setText(".places-results-heading h2", t.results);
  setText(".places-empty", t.empty);

  setText(".places-note .section-label", t.noteLabel);
  setHTML(".places-note h2", t.noteTitle);
  const notePs = document.querySelectorAll(".places-note > p");
  if (notePs[1]) notePs[1].textContent = t.noteDesc;

  const mapButton = document.querySelector(".places-note .button");
  if (mapButton) mapButton.textContent = t.mapButton;

  const footer = document.querySelector("footer > span");
  if (footer) footer.textContent = "© " + new Date().getFullYear() + " " + t.footer;

  document.title = t.results + " | The Village Island";

  const selector = document.getElementById("places-language-select");
  if (selector) selector.value = currentPlacesLanguage;

  renderPlaces();
}

const grid = document.getElementById("places-grid");
const search = document.getElementById("place-search");
const count = document.getElementById("places-count");
const empty = document.getElementById("places-empty");
const filters = document.getElementById("places-filters");

let activeFilter = "all";

// Translate each destination introduction into the visitor's selected language.
// Translations are cached on the visitor's device; English/Sinhala use the
// carefully written originals already stored in placeDescriptions.
const placeDescriptionTranslationCache = new Map();
const placeDescriptionLanguageCodes = {
  de: "de", fr: "fr", ru: "ru", zh: "zh-CN", ja: "ja",
  it: "it", hi: "hi", ta: "ta", bn: "bn", ko: "ko"
};

async function translatePlaceDescription(name, targetLanguage) {
  const original = placeDescriptions[name];
  if (!original) return placesTranslations[targetLanguage]?.cardDesc || placesTranslations.en.cardDesc;
  if (targetLanguage === "si" || targetLanguage === "en") {
    return original[targetLanguage] || original.en;
  }

  const cacheKey = "villagePlaceDescription:" + targetLanguage + ":" + name;
  const inMemory = placeDescriptionTranslationCache.get(cacheKey);
  if (inMemory) return inMemory;

  try {
    const saved = localStorage.getItem(cacheKey);
    if (saved) {
      placeDescriptionTranslationCache.set(cacheKey, saved);
      return saved;
    }
  } catch (_) {}

  const target = placeDescriptionLanguageCodes[targetLanguage];
  if (!target) return original.en;

  const endpoint = "https://translate.googleapis.com/translate_a/single?" +
    new URLSearchParams({
      client: "gtx",
      sl: "en",
      tl: target,
      dt: "t",
      q: original.en
    }).toString();

  try {
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error("Translation service unavailable");
    const data = await response.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map(part => part?.[0] || "").join("").trim()
      : "";
    if (!translated) throw new Error("Empty translation");

    placeDescriptionTranslationCache.set(cacheKey, translated);
    try { localStorage.setItem(cacheKey, translated); } catch (_) {}
    return translated;
  } catch (error) {
    console.warn("Could not translate destination description:", name, error);
    return original.en;
  }
}

function observePlaceDescription(description, name, language) {
  const update = async () => {
    const translated = await translatePlaceDescription(name, language);
    if (description.isConnected && currentPlacesLanguage === language) {
      description.textContent = translated;
    }
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        update();
      }
    }, { rootMargin: "160px" });
    observer.observe(description);
  } else {
    update();
  }
}

// Real destination photos are discovered from Wikimedia Commons.
// If the exact place cannot be matched confidently, no unrelated photo is shown.
const placePhotoCache = new Map();

function photoSearchTerms(name) {
  const stop = new Set(["the","and","of","near","sri","lanka","beach","temple","falls","waterfall","national","park","island","lake","river","viewpoint","point","garden","sanctuary","project","entrance","hill","rock","fort","ella"]);
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/)
    .filter(word => word.length > 2 && !stop.has(word));
}

async function findPlacePhoto(name) {
  if (placePhotoCache.has(name)) return placePhotoCache.get(name);
  const cacheKey = "villagePlacePhoto:" + name;
  try {
    const saved = localStorage.getItem(cacheKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      placePhotoCache.set(name, parsed);
      return parsed;
    }
  } catch (_) {}

  const terms = photoSearchTerms(name);
  if (!terms.length) return null;
  const params = new URLSearchParams({
    action: "query", generator: "search",
    gsrsearch: terms.join(" "),
    gsrnamespace: "6", gsrlimit: "30",
    prop: "imageinfo", iiprop: "url|extmetadata",
    iiurlwidth: "480", format: "json", origin: "*"
  });

  try {
    const response = await fetch("https://commons.wikimedia.org/w/api.php?" + params);
    if (!response.ok) throw new Error("Commons request failed");
    const data = await response.json();
    const pages = Object.values(data?.query?.pages || {});
    const ranked = pages.map(page => {
      const title = (page.title || "").toLowerCase();
      return { page, matches: terms.filter(term => title.includes(term)).length };
    }).filter(item => item.matches >= Math.min(2, terms.length))
      .sort((a, b) => b.matches - a.matches);
    if (!ranked.length) {
      placePhotoCache.set(name, null);
      try { localStorage.setItem(cacheKey, "null"); } catch (_) {}
      return null;
    }
    const info = ranked[0].page.imageinfo?.[0];
    if (!info?.thumburl || !info?.descriptionurl) return null;
    const meta = info.extmetadata || {};
    const clean = value => (value || "").replace(/<[^>]*>/g, "").trim();
    const photo = {
      src: info.thumburl, page: info.descriptionurl,
      artist: clean(meta.Artist?.value),
      license: clean(meta.LicenseShortName?.value)
    };
    placePhotoCache.set(name, photo);
    try { localStorage.setItem(cacheKey, JSON.stringify(photo)); } catch (_) {}
    return photo;
  } catch (error) {
    console.warn("Destination photo lookup failed:", name, error);
    return null;
  }
}

function loadPlacePhoto(image, credit, name) {
  const load = async () => {
    const photo = await findPlacePhoto(name);
    if (!image.isConnected) return;
    if (!photo) { image.hidden = true; return; }
    image.src = photo.src;
    image.alt = name + " — destination photograph";
    image.hidden = false;
    credit.href = photo.page;
    credit.textContent = [photo.artist, photo.license].filter(Boolean).join(" · ") || "Photo source";
    credit.hidden = false;
  };
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        load();
      }
    }, { rootMargin: "220px" });
    observer.observe(image);
  } else load();
}

function makeDirectionsUrl(name) {
  return "https://www.google.com/maps/dir/?api=1" +
    "&origin=" + encodeURIComponent(ORIGIN) +
    "&destination=" + encodeURIComponent(name + ", Sri Lanka") +
    "&travelmode=driving";
}

function renderPlaces() {
  const query = search.value.trim().toLowerCase();

  const filtered = places.filter(([name, category]) => {
    const matchesCategory =
      activeFilter === "all" || category === activeFilter;
    const matchesSearch = name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  grid.replaceChildren();

  filtered.forEach(([name, category]) => {
    const card = document.createElement("article");
    card.className = "place-card";

    const info = document.createElement("div");

    const label = document.createElement("span");
    label.className = "place-card-category";
    label.textContent = placesTranslations[currentPlacesLanguage].categories[["beaches","nature","wildlife","culture","mountains","water"].indexOf(category)] || categoryNames[category];

    const headingRow = document.createElement("div");
    headingRow.className = "place-heading-row";

    const photo = document.createElement("img");
    photo.className = "place-card-photo";
    photo.loading = "lazy";
    photo.hidden = false;

    const heading = document.createElement("h3");
    heading.textContent = name;
    const headingText = document.createElement("div");
    headingText.className = "place-heading-text";
    headingText.appendChild(heading);

    const photoCredit = document.createElement("a");
    photoCredit.className = "place-photo-credit";
    photoCredit.target = "_blank";
    photoCredit.rel = "noopener noreferrer";
    photoCredit.hidden = true;
    headingText.appendChild(photoCredit);
    headingRow.append(photo, headingText);

    const description = document.createElement("p");
    const destinationCopy = placeDescriptions[name];
    const selectedLanguage = currentPlacesLanguage;
    description.textContent =
      destinationCopy?.[selectedLanguage] ||
      destinationCopy?.en ||
      placesTranslations[selectedLanguage].cardDesc;
    description.className = "place-card-description";

    const verifiedRoute = verifiedRoadRoutes[name];
    const route = verifiedRoute || approximateRoadRoutes[name];
    if (route) {
      const routeInfo = document.createElement("p");
      routeInfo.className = verifiedRoute
        ? "place-route-info"
        : "place-route-info place-route-approx";
      routeInfo.textContent = `${verifiedRoute ? "" : "Approx. "}${route.distance} · ~${route.duration} drive`;
      routeInfo.setAttribute(
        "aria-label",
        `${verifiedRoute ? "Checked" : "Approximate planning estimate"} driving distance from The Village Island: ${route.distance}, approximately ${route.duration}. Confirm route in Google Maps.`
      );
      info.append(label, headingRow, description, routeInfo);
    } else {
      info.append(label, headingRow, description);
    }

    const link = document.createElement("a");
    link.className = "place-directions";
    link.href = makeDirectionsUrl(name);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = placesTranslations[currentPlacesLanguage].routeButton;
    link.setAttribute("aria-label", "Get driving directions to " + name);

    card.append(info, link);
    grid.appendChild(card);
    loadPlacePhoto(photo, photoCredit, name);

    if (selectedLanguage !== "si" && selectedLanguage !== "en") {
      observePlaceDescription(description, name, selectedLanguage);
    }
  });

  count.textContent = filtered.length + " " + placesTranslations[currentPlacesLanguage].places;
  empty.hidden = filtered.length !== 0;
}

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  filters.querySelectorAll("button").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderPlaces();
});

search.addEventListener("input", renderPlaces);

document.getElementById("year").textContent = new Date().getFullYear();

const placesLanguageSelect = document.getElementById("places-language-select");
const savedPlacesLanguage = localStorage.getItem("villageIslandLanguage") || "en";
applyPlacesLanguage(savedPlacesLanguage);

if (placesLanguageSelect) {
  placesLanguageSelect.addEventListener("change", () => {
    const selected = placesLanguageSelect.value;
    localStorage.setItem("villageIslandLanguage", selected);
    applyPlacesLanguage(selected);
  });
}
