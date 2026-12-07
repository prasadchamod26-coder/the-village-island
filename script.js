document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  });
});

// Website translations
const translations = {
  en: {
    nav:["Our Story","Experiences","Discover","Get in Touch"],
    eyebrow:"A LITTLE CORNER OF SRI LANKA’S SOUTHERN PROVINCE",
    hero:["Slow down.<br><em>Feel the village.</em>","Find the beauty of simple village life, open paddy fields and the warmth of Sri Lankan hospitality.","Discover our story","A different kind of escape"],
    story:["WELCOME TO OUR VILLAGE","Not just a place to visit.<br><em>A place to feel.</em>","The Village Island is a small rural tourism idea growing in the heart of Modarawana, in Sri Lanka’s Southern Province.","Surrounded by paddy fields and the calm rhythms of village life, we hope to welcome travellers who want to experience a more local, thoughtful side of Sri Lanka — its nature, food, traditions and people.","We are preparing our first experiences. Follow our journey as we bring this little village escape to life."],
    experiences:["WHAT WE ARE DREAMING OF","Simple moments.<br><em>Real experiences.</em>","Our planned experiences are inspired by the land and everyday life around us.",["Paddy Field Life","Traditional Sri Lankan Food","Farm & Nature","Village Walks"],["Take in the open fields, changing skies and peaceful village surroundings.","Discover the flavours and stories behind home-style village cooking.","Get closer to local plants, simple farming and the natural world.","Explore the quiet lanes and everyday scenes of rural life in Sri Lanka’s Southern Province."],"These are planned experiences and are not yet open for booking."],
    discover:["EXPLORE THE SOUTH","A village base<br><em>for discovering more.</em>","Use Modarawana as a starting point to discover the landscapes, culture and coastal attractions of Sri Lanka’s Southern Province.","Nearby places of interest may include Mulkirigala, Rekawa, Hummanaya and the coastline of the Southern Province. Travel times and routes will be added after local checks.","THE SOUTHERN PROVINCE","Discover at your own pace."],
    coming:["A NEW STORY IS GROWING","We’re getting<br><em>ready to welcome you.</em>","We are currently developing The Village Island. More details, photographs and experience updates will be shared soon.","Stay connected"],
    contact:["SAY HELLO","Interested in<br><em>village life?</em>","Send us a message to express your interest or ask about our future experiences. This is an enquiry only — bookings are not open yet.","Use the email or WhatsApp links below to contact us.","Send an email enquiry"],
    footer:"The Village Island. A rural tourism project in the making."
  },
  si: {
    nav:["අපේ කතාව","අත්දැකීම්","සංචාරක ස්ථාන","අප හා සම්බන්ධ වන්න"],
    eyebrow:"ශ්‍රී ලංකාවේ දකුණු පළාතේ සුන්දර ගම්මානයක්",
    hero:["කලබලයෙන් මිදී,<br><em>ගමේ සොඳුරු බව විඳින්න.</em>","සරල ගැමි ජීවිතයේ සුන්දරත්වය, විවෘත කුඹුරු යායවල් සහ ශ්‍රී ලාංකික ආගන්තුක සත්කාරයේ උණුසුම අත්විඳින්න.","අපේ කතාව දැනගන්න","වෙනස්ම ආකාරයක නිවාඩුවක්"],
    story:["අපේ ගමට සාදරයෙන් පිළිගනිමු","සංචාරය කරන්නට පමණක් නොවෙයි.<br><em>හදවතින්ම අත්විඳින්නට තැනක්.</em>","The Village Island යනු ශ්‍රී ලංකාවේ දකුණු පළාතේ මොදරවාන ප්‍රදේශය කේන්ද්‍ර කරගෙන ආරම්භ කරන කුඩා ග්‍රාමීය සංචාරක ව්‍යාපෘතියකි.","කුඹුරු යායවල් සහ නිස්කලංක ගැමි ජීවිතය මැද, ශ්‍රී ලංකාවේ සොබාදහම, ආහාර, සම්ප්‍රදායන් සහ මිනිසුන් වඩාත් සමීපව අත්විඳීමට කැමති සංචාරකයන් පිළිගැනීමට අපි බලාපොරොත්තු වෙමු.","අපගේ පළමු අත්දැකීම් සූදානම් කරමින් සිටිමු. මේ පුංචි ගම්මානීය සංචාරක අත්දැකීම ගොඩනැගෙන ගමන සමඟ එක්වන්න."],
    experiences:["අපි සැලසුම් කරමින් සිටින දේ","සරල මොහොතක්.<br><em>සැබෑ අත්දැකීමක්.</em>","අපගේ අනාගත අත්දැකීම් ගම සහ එදිනෙදා ගැමි ජීවිතය ඇසුරින් සැලසුම් කර ඇත.",["කුඹුරු යායේ ජීවිතය","සාම්ප්‍රදායික ශ්‍රී ලාංකික ආහාර","ගොවිපළ සහ සොබාදහම","ගම්මාන සංචාර"],["විවෘත කුඹුරු යායවල්, වෙනස් වන අහස සහ නිස්කලංක ගැමි පරිසරය විඳින්න.","ගෙදර පිසින ගැමි ආහාරවල රස සහ ඒවායේ කතා හඳුනාගන්න.","දේශීය පැළෑටි, සරල ගොවිතැන සහ සොබාදහමට සමීප වන්න.","දකුණු පළාතේ ගැමි මංමාවත් සහ දෛනික ජීවිතය ගවේෂණය කරන්න."],"මේවා ඉදිරියේදී පැවැත්වීමට සැලසුම් කරන අත්දැකීම් වන අතර තවමත් වෙන්කරවා ගැනීම් ආරම්භ කර නැත."],
    discover:["දකුණු පළාතේ සුන්දරත්වය සොයා යන්න","දකුණු පළාතේ තවත් අත්දැකීම්<br><em>මොදරවානෙන් ගමන අරඹන්න.</em>","මොදරවානේ නිස්කලංක ගම්මාන පරිසරයේ සිට දකුණු පළාතේ සුන්දර වෙරළ තීර, දිය ඇලි, වනගත පරිසර සහ ඓතිහාසික ස්ථාන සොයා යන්න.","මුල්කිරිගල, රැකව වෙරළ සහ හුම්මානය ඇතුළු දකුණු පළාතේ ආකර්ෂණීය ස්ථාන ඔබේ ගමන් සැලසුමට එක් කරගන්න. ස්ථාන 117ක තොරතුරු සහ මොදරවානේ සිට මාර්ග දුර හා ඇස්තමේන්තුගත ගමන් කාලය දැනගන්න.","දකුණු පළාත","දකුණු පළාතේ සුන්දරත්වය අත්විඳින්න."],
    coming:["අලුත් කතාවක් ඇරඹෙමින් පවතී","ඔබව පිළිගැනීමට<br><em>අපි සූදානම් වෙමින් සිටිමු.</em>","The Village Island ව්‍යාපෘතිය මේ වන විට සංවර්ධනය කරමින් පවතී. වැඩි විස්තර, ඡායාරූප සහ අත්දැකීම් පිළිබඳ තොරතුරු ඉදිරියේදී බෙදාගන්නෙමු.","අප සමඟ රැඳී සිටින්න"],
    contact:["අපට කතා කරන්න","ගැමි ජීවිතය ගැන<br><em>උනන්දුවක් තිබෙනවාද?</em>","ඔබගේ කැමැත්ත දැනුම් දීමට හෝ ඉදිරි අත්දැකීම් පිළිබඳ විමසීමට අපට පණිවිඩයක් එවන්න. මෙය විමසීමක් පමණි — තවමත් වෙන්කරවා ගැනීම් ආරම්භ කර නැත.","විමසීම් සඳහා අප හා සම්බන්ධ වන්න.","විද්‍යුත් තැපෑලක් යවන්න"],
    footer:"The Village Island. නිර්මාණය වෙමින් පවතින ග්‍රාමීය සංචාරක ව්‍යාපෘතියක්."
  }
  ,
  de: {
    nav:["Unsere Geschichte","Erlebnisse","Entdecken","Kontakt"],
    eyebrow:"EIN KLEINER ORT IN SRI LANKAS SÜDPROVINZ",
    hero:["Entschleunigen.<br><em>Das Dorf erleben.</em>","Entdecken Sie die Schönheit des einfachen Dorflebens, offene Reisfelder und die herzliche Gastfreundschaft Sri Lankas.","Unsere Geschichte entdecken","Eine ganz andere Art der Auszeit"],
    story:["WILLKOMMEN IN UNSEREM DORF","Nicht nur ein Ort zum Besuchen.<br><em>Ein Ort zum Erleben.</em>","The Village Island ist ein kleines ländliches Tourismusprojekt, das in Modarawana in der Südprovinz Sri Lankas entsteht.","Umgeben von Reisfeldern und dem ruhigen Rhythmus des Dorflebens möchten wir Reisende willkommen heißen, die die Natur, das Essen, die Traditionen und die Menschen Sri Lankas aus nächster Nähe kennenlernen möchten.","Wir bereiten unsere ersten Erlebnisse vor. Begleiten Sie uns auf unserem Weg, diesen kleinen Rückzugsort auf dem Land zu verwirklichen."],
    experiences:["WAS WIR PLANEN","Einfache Momente.<br><em>Echte Erlebnisse.</em>","Unsere geplanten Erlebnisse sind vom Land und dem Alltag unseres Dorfes inspiriert.",["Leben zwischen Reisfeldern","Traditionelle Küche Sri Lankas","Landwirtschaft und Natur","Spaziergänge durchs Dorf"],["Genießen Sie die weiten Reisfelder, den wechselnden Himmel und die friedliche Dorfumgebung.","Entdecken Sie die Aromen und Geschichten der hausgemachten Dorfküche.","Lernen Sie heimische Pflanzen, einfache Landwirtschaft und die Natur kennen.","Erkunden Sie die ruhigen Wege und den Alltag in der ländlichen Südprovinz Sri Lankas."],"Diese Erlebnisse sind in Planung. Buchungen sind derzeit noch nicht möglich."],
    discover:["DEN SÜDEN ENTDECKEN","Ein Dorf als Ausgangspunkt<br><em>für neue Entdeckungen.</em>","Nutzen Sie Modarawana als Ausgangspunkt, um die Landschaften, Kultur und Küstenattraktionen der Südprovinz Sri Lankas zu entdecken.","Zu den möglichen Ausflugszielen in der Umgebung gehören Mulkirigala, Rekawa, Hummanaya und die Südküste. Informationen zu Routen und Fahrzeiten werden nach örtlicher Prüfung ergänzt.","DIE SÜDPROVINZ","Entdecken Sie die Region in Ihrem eigenen Tempo."],
    coming:["EINE NEUE GESCHICHTE ENTSTEHT","Wir bereiten uns darauf vor,<br><em>Sie willkommen zu heißen.</em>","The Village Island befindet sich derzeit im Aufbau. Weitere Informationen, Fotos und Neuigkeiten zu unseren Erlebnissen werden bald veröffentlicht.","Bleiben Sie mit uns in Kontakt"],
    contact:["SAGEN SIE HALLO","Interessieren Sie sich<br><em>für das Dorfleben?</em>","Senden Sie uns eine Nachricht, um Ihr Interesse mitzuteilen oder Fragen zu zukünftigen Erlebnissen zu stellen. Dies ist nur eine Anfrage — Buchungen sind noch nicht möglich.","Nutzen Sie die untenstehenden E-Mail- oder WhatsApp-Links, um uns zu kontaktieren.","Eine Anfrage per E-Mail senden"],
    footer:"The Village Island. Ein ländliches Tourismusprojekt im Aufbau."
  },
  fr: {
    nav:["Notre histoire","Expériences","Découvrir","Contact"],
    eyebrow:"UN PETIT COIN DANS LA PROVINCE DU SUD DU SRI LANKA",
    hero:["Prenez le temps.<br><em>Vivez le village.</em>","Découvrez la beauté de la vie villageoise, les rizières ouvertes et la chaleur de l’hospitalité sri-lankaise.","Découvrir notre histoire","Une escapade différente"],
    story:["BIENVENUE DANS NOTRE VILLAGE","Pas seulement un lieu à visiter.<br><em>Un lieu à vivre.</em>","The Village Island est un petit projet de tourisme rural en développement à Modarawana, dans la province du Sud du Sri Lanka.","Entourés de rizières et bercés par le rythme paisible de la vie villageoise, nous souhaitons accueillir des voyageurs qui veulent découvrir de plus près la nature, la cuisine, les traditions et les habitants du Sri Lanka.","Nous préparons nos premières expériences. Suivez notre parcours tandis que nous donnons vie à cette petite escapade à la campagne."],
    experiences:["CE QUE NOUS PRÉPARONS","Des moments simples.<br><em>Des expériences authentiques.</em>","Nos expériences futures s’inspirent de la terre et de la vie quotidienne de notre village.",["La vie au milieu des rizières","Cuisine traditionnelle sri-lankaise","Ferme et nature","Promenades dans le village"],["Profitez des vastes rizières, du ciel changeant et du calme de la campagne.","Découvrez les saveurs et les histoires de la cuisine familiale du village.","Approchez-vous des plantes locales, de l’agriculture traditionnelle et de la nature.","Explorez les chemins tranquilles et la vie quotidienne du sud rural du Sri Lanka."],"Ces expériences sont en préparation. Les réservations ne sont pas encore ouvertes."],
    discover:["DÉCOUVRIR LE SUD","Un village comme point de départ<br><em>pour explorer davantage.</em>","Faites de Modarawana votre point de départ pour découvrir les paysages, la culture et les attractions côtières de la province du Sud du Sri Lanka.","Les lieux à découvrir dans les environs peuvent inclure Mulkirigala, Rekawa, Hummanaya et la côte sud. Les informations sur les itinéraires et les temps de trajet seront ajoutées après vérification locale.","LA PROVINCE DU SUD","Explorez à votre propre rythme."],
    coming:["UNE NOUVELLE HISTOIRE PREND FORME","Nous nous préparons<br><em>à vous accueillir.</em>","The Village Island est actuellement en cours de développement. De plus amples informations, des photos et des nouvelles sur les expériences seront bientôt publiées.","Restez en contact"],
    contact:["DITES-NOUS BONJOUR","La vie au village<br><em>vous intéresse ?</em>","Envoyez-nous un message pour nous faire part de votre intérêt ou poser des questions sur nos futures expériences. Il s’agit uniquement d’une demande d’information — les réservations ne sont pas encore ouvertes.","Contactez-nous via les liens e-mail ou WhatsApp ci-dessous.","Envoyer une demande par e-mail"],
    footer:"The Village Island. Un projet de tourisme rural en cours de création."
  }

  ,
  ru: {
    nav:["Наша история","Впечатления","Открытия","Контакты"],
    eyebrow:"УЮТНЫЙ УГОЛОК НА ЮГЕ ШРИ-ЛАНКИ",
    hero:["Замедлите темп.<br><em>Почувствуйте жизнь деревни.</em>","Откройте для себя простую деревенскую жизнь, рисовые поля и тёплое гостеприимство Шри-Ланки.","Узнать нашу историю","Совершенно другой отдых"],
    story:["ДОБРО ПОЖАЛОВАТЬ В НАШУ ДЕРЕВНЮ","Не просто место для посещения.<br><em>Место, которое можно почувствовать.</em>","The Village Island — небольшой проект сельского туризма, который развивается в Модараване, Южная провинция Шри-Ланки.","Среди рисовых полей и спокойного деревенского ритма мы надеемся принимать путешественников, желающих ближе познакомиться с природой, едой, традициями и людьми Шри-Ланки.","Мы готовим наши первые впечатления. Следите за нашим путешествием, пока мы создаём этот уютный уголок сельской жизни."],
    experiences:["ЧТО МЫ ПЛАНИРУЕМ","Простые моменты.<br><em>Настоящие впечатления.</em>","Наши будущие впечатления вдохновлены природой и повседневной жизнью деревни.",["Жизнь среди рисовых полей","Традиционная кухня Шри-Ланки","Ферма и природа","Прогулки по деревне"],["Насладитесь открытыми рисовыми полями, меняющимся небом и спокойной деревенской атмосферой.","Откройте для себя вкусы и истории домашней деревенской кухни.","Познакомьтесь с местными растениями, простым сельским хозяйством и природой.","Исследуйте тихие дороги и повседневную жизнь сельского юга Шри-Ланки."],"Эти впечатления находятся на стадии планирования. Бронирование пока не открыто."],
    discover:["ОТКРОЙТЕ ДЛЯ СЕБЯ ЮГ","Деревня как отправная точка<br><em>для новых открытий.</em>","Используйте Модаравану как отправную точку для знакомства с природой, культурой и прибрежными достопримечательностями юга Шри-Ланки.","Среди близлежащих интересных мест могут быть Мулкиригала, Рекава, Хумманая и южное побережье. Информация о маршрутах и времени в пути будет добавлена после местной проверки.","ЮЖНАЯ ПРОВИНЦИЯ","Исследуйте в своём собственном темпе."],
    coming:["НАЧИНАЕТСЯ НОВАЯ ИСТОРИЯ","Мы готовимся<br><em>встретить вас.</em>","Проект The Village Island находится в стадии разработки. Скоро мы поделимся дополнительной информацией, фотографиями и новостями о впечатлениях.","Оставайтесь на связи"],
    contact:["БУДЕМ РАДЫ ОБЩЕНИЮ","Интересуетесь<br><em>деревенской жизнью?</em>","Отправьте нам сообщение, чтобы выразить интерес или задать вопросы о будущих впечатлениях. Это только запрос информации — бронирование пока не открыто.","Свяжитесь с нами по электронной почте или через WhatsApp по ссылкам ниже.","Отправить запрос по электронной почте"],
    footer:"The Village Island. Проект сельского туризма в разработке."
  },
  zh: {
    nav:["我们的故事","体验活动","探索周边","联系我们"],
    eyebrow:"斯里兰卡南部的一处宁静乡村",
    hero:["放慢脚步。<br><em>感受乡村生活。</em>","体验简单纯朴的乡村生活、开阔的稻田，以及斯里兰卡热情好客的待客之道。","了解我们的故事","一种不一样的度假方式"],
    story:["欢迎来到我们的村庄","这里不只是一个旅游目的地。<br><em>更是一个值得亲身体验的地方。</em>","The Village Island 是一个正在斯里兰卡南部省莫达拉瓦纳发展的乡村旅游小项目。","这里四周环绕着稻田，生活节奏宁静。我们希望欢迎那些想近距离体验斯里兰卡自然、饮食、传统文化和当地居民生活的旅行者。","我们正在准备第一批体验活动。欢迎关注我们的旅程，一起见证这个乡村度假小天地逐渐实现。"],
    experiences:["我们正在规划的体验","简单的时刻。<br><em>真实的体验。</em>","未来的体验活动将以当地土地和日常乡村生活为灵感。",["稻田乡村生活","斯里兰卡传统美食","农场与自然","乡村漫步"],["欣赏开阔的稻田、变幻的天空和宁静的乡村环境。","探索家常乡村美食的味道及其背后的故事。","亲近当地植物、简单农业和自然世界。","探索斯里兰卡南部乡村宁静的小路和日常生活。"],"这些体验活动仍在筹备中，目前尚未开放预订。"],
    discover:["探索斯里兰卡南部","从村庄出发<br><em>发现更多美好。</em>","以莫达拉瓦纳为起点，探索斯里兰卡南部的自然风光、文化和海岸景点。","附近值得探索的地方可能包括穆尔基里加拉、雷卡瓦、胡马纳亚和南部海岸。路线和行程时间将在当地核实后补充。","南部省","按照自己的节奏探索。"],
    coming:["一个新的故事正在展开","我们正在准备<br><em>迎接您的到来。</em>","The Village Island 项目目前仍在建设中。更多详情、照片和体验活动消息将于近期分享。","保持联系"],
    contact:["欢迎与我们联系","对<br><em>乡村生活感兴趣吗？</em>","欢迎发送消息表达您的兴趣，或询问未来的体验活动。目前仅接受咨询，尚未开放预订。","请通过下方的电子邮件或 WhatsApp 链接与我们联系。","发送电子邮件咨询"],
    footer:"The Village Island。一个正在筹备中的乡村旅游项目。"
  },
  ja: {
    nav:["私たちの物語","体験","周辺を探索","お問い合わせ"],
    eyebrow:"スリランカ南部の小さな村",
    hero:["ゆっくりと過ごす。<br><em>村の暮らしを感じる。</em>","素朴な村の暮らし、広がる田園風景、そしてスリランカの温かいおもてなしを体験してください。","私たちの物語を見る","いつもとは違う旅へ"],
    story:["私たちの村へようこそ","訪れるだけの場所ではありません。<br><em>心で感じる場所です。</em>","The Village Island は、スリランカ南部州のモダラワナで準備を進めている小さな農村観光プロジェクトです。","水田と穏やかな村の暮らしに囲まれたこの場所で、スリランカの自然、食、伝統、人々をより身近に感じたい旅行者をお迎えしたいと考えています。","最初の体験プログラムを準備しています。この小さな田舎の旅が形になるまで、ぜひ私たちの歩みを見守ってください。"],
    experiences:["私たちが計画していること","何気ないひととき。<br><em>本物の体験。</em>","これからの体験は、この土地と村の日常生活から着想を得ています。",["水田のある暮らし","スリランカの伝統料理","農場と自然","村の散策"],["広がる水田、移り変わる空、穏やかな村の風景をお楽しみください。","家庭的な村の料理の味と、その背景にある物語を発見してください。","地元の植物、素朴な農業、自然に親しんでください。","スリランカ南部の静かな小道と村の日常を散策してください。"],"これらの体験は現在準備中です。予約受付はまだ開始していません。"],
    discover:["南部を探索する","村を拠点に<br><em>新しい発見へ。</em>","モダラワナを拠点に、スリランカ南部の風景、文化、海岸の見どころを探索しましょう。","周辺の見どころには、ムルキリガラ、レカワ、フンマナヤ、南部の海岸などがあります。ルートと所要時間は現地確認後に追加します。","南部州","自分のペースで探索してください。"],
    coming:["新しい物語が始まります","皆さまをお迎えする準備を<br><em>進めています。</em>","The Village Island は現在開発中です。詳細、写真、体験プログラムの最新情報を近日中にお知らせします。","ぜひつながっていてください"],
    contact:["お気軽にお問い合わせください","村の暮らしに<br><em>興味がありますか？</em>","興味をお知らせいただくか、今後の体験について質問するためにメッセージをお送りください。現在はお問い合わせのみで、予約はまだ受け付けていません。","メールと WhatsApp の連絡先は後日追加します。","メールで問い合わせる"],
    footer:"The Village Island。準備中の農村観光プロジェクト。"
  },
  it: {
    nav:["La nostra storia","Esperienze","Scopri","Contatti"],
    eyebrow:"UN PICCOLO ANGOLO NELLA PROVINCIA MERIDIONALE DELLO SRI LANKA",
    hero:["Rallenta.<br><em>Vivi il villaggio.</em>","Scopri la bellezza della semplice vita di villaggio, le distese di risaie e il calore dell’ospitalità dello Sri Lanka.","Scopri la nostra storia","Una vacanza diversa dal solito"],
    story:["BENVENUTI NEL NOSTRO VILLAGGIO","Non solo un luogo da visitare.<br><em>Un luogo da vivere.</em>","The Village Island è un piccolo progetto di turismo rurale in fase di sviluppo a Modarawana, nella Provincia Meridionale dello Sri Lanka.","Circondati da risaie e dai ritmi tranquilli della vita di villaggio, speriamo di accogliere viaggiatori che desiderano conoscere più da vicino la natura, il cibo, le tradizioni e le persone dello Sri Lanka.","Stiamo preparando le nostre prime esperienze. Segui il nostro percorso mentre diamo vita a questa piccola fuga nella campagna."],
    experiences:["COSA STIAMO PROGETTANDO","Momenti semplici.<br><em>Esperienze autentiche.</em>","Le nostre future esperienze si ispirano alla terra e alla vita quotidiana del villaggio.",["La vita tra le risaie","Cucina tradizionale dello Sri Lanka","Fattoria e natura","Passeggiate nel villaggio"],["Goditi le risaie aperte, il cielo che cambia e la tranquillità dell'ambiente rurale.","Scopri i sapori e le storie della cucina casalinga del villaggio.","Avvicinati alle piante locali, all'agricoltura semplice e alla natura.","Esplora le stradine tranquille e la vita quotidiana del sud rurale dello Sri Lanka."],"Queste esperienze sono in fase di preparazione. Le prenotazioni non sono ancora aperte."],
    discover:["ESPLORA IL SUD","Un villaggio come punto di partenza<br><em>per nuove scoperte.</em>","Usa Modarawana come punto di partenza per scoprire i paesaggi, la cultura e le attrazioni costiere del Provincia Meridionale dello Sri Lanka.","Tra i luoghi di interesse nelle vicinanze potrebbero esserci Mulkirigala, Rekawa, Hummanaya e la costa meridionale. Le informazioni su percorsi e tempi di viaggio saranno aggiunte dopo verifiche locali.","PROVINCIA MERIDIONALE","Esplora con i tuoi ritmi."],
    coming:["UNA NUOVA STORIA STA NASCENDO","Ci stiamo preparando<br><em>ad accoglierti.</em>","The Village Island è attualmente in fase di sviluppo. Presto condivideremo maggiori dettagli, fotografie e aggiornamenti sulle esperienze.","Resta in contatto"],
    contact:["SALUTACI","Ti interessa<br><em>la vita di villaggio?</em>","Inviaci un messaggio per esprimere il tuo interesse o chiedere informazioni sulle future esperienze. Si tratta solo di una richiesta di informazioni: le prenotazioni non sono ancora aperte.","I contatti e-mail e WhatsApp saranno aggiunti in seguito.","Invia una richiesta via e-mail"],
    footer:"The Village Island. Un progetto di turismo rurale in fase di sviluppo."
  }

  ,
  hi: {
    nav:["हमारी कहानी","अनुभव","घूमें और जानें","संपर्क करें"],
    eyebrow:"श्रीलंका के दक्षिण में एक सुंदर गाँव",
    hero:["धीरे चलें।<br><em>गाँव को महसूस करें।</em>","सादगी भरे ग्रामीण जीवन, खुले धान के खेतों और श्रीलंका के गर्मजोशी भरे आतिथ्य का अनुभव करें।","हमारी कहानी जानें","एक अलग तरह की छुट्टी"],
    story:["हमारे गाँव में आपका स्वागत है","सिर्फ घूमने की जगह नहीं।<br><em>महसूस करने की जगह।</em>","The Village Island श्रीलंका के दक्षिणी प्रांत के मोदरावाना में विकसित हो रही एक छोटी ग्रामीण पर्यटन परियोजना है।","धान के खेतों और शांत ग्रामीण जीवन के बीच, हम उन यात्रियों का स्वागत करना चाहते हैं जो श्रीलंका की प्रकृति, भोजन, परंपराओं और लोगों को करीब से अनुभव करना चाहते हैं।","हम अपने पहले अनुभवों की तैयारी कर रहे हैं। इस छोटे ग्रामीण पर्यटन स्थल की यात्रा में हमारे साथ जुड़े रहें।"],
    experiences:["हम क्या योजना बना रहे हैं","सरल पल।<br><em>वास्तविक अनुभव।</em>","हमारे भविष्य के अनुभव गाँव की भूमि और रोज़मर्रा के जीवन से प्रेरित हैं।",["धान के खेतों का जीवन","पारंपरिक श्रीलंकाई भोजन","खेत और प्रकृति","गाँव की सैर"],["खुले धान के खेतों, बदलते आसमान और शांत ग्रामीण वातावरण का आनंद लें।","घर के बने ग्रामीण भोजन के स्वाद और उनसे जुड़ी कहानियों को जानें।","स्थानीय पौधों, सरल खेती और प्रकृति के करीब आएँ।","श्रीलंका के दक्षिणी ग्रामीण इलाकों की शांत गलियों और दैनिक जीवन को देखें।"],"ये अनुभव अभी योजना के चरण में हैं। बुकिंग अभी शुरू नहीं हुई है।"],
    discover:["दक्षिणी श्रीलंका की खोज करें","नई खोजों के लिए<br><em>गाँव से शुरुआत करें।</em>","दक्षिणी श्रीलंका के प्राकृतिक दृश्यों, संस्कृति और तटीय आकर्षणों को देखने के लिए मोदरावाना को अपना शुरुआती स्थान बनाएँ।","आस-पास घूमने योग्य स्थानों में मुल्किरिगला, रेकावा, हुम्मनाया और दक्षिणी तट शामिल हो सकते हैं। रास्तों और यात्रा के समय की जानकारी स्थानीय जाँच के बाद जोड़ी जाएगी।","दक्षिणी प्रांत","अपनी गति से खोज करें।"],
    coming:["एक नई कहानी शुरू हो रही है","हम आपका स्वागत करने<br><em>की तैयारी कर रहे हैं।</em>","The Village Island परियोजना अभी विकसित की जा रही है। अधिक जानकारी, तस्वीरें और अनुभवों से जुड़ी खबरें जल्द साझा की जाएँगी।","हमारे साथ जुड़े रहें"],
    contact:["नमस्कार कहें","क्या आपको<br><em>ग्रामीण जीवन में रुचि है?</em>","अपनी रुचि बताने या भविष्य के अनुभवों के बारे में पूछने के लिए हमें संदेश भेजें। यह केवल जानकारी के लिए संपर्क है — बुकिंग अभी शुरू नहीं हुई है।","ईमेल और WhatsApp संपर्क विवरण बाद में जोड़े जाएँगे।","ईमेल से पूछताछ भेजें"],
    footer:"The Village Island. विकास के चरण में एक ग्रामीण पर्यटन परियोजना।"
  },
  ta: {
    nav:["எங்கள் கதை","அனுபவங்கள்","சுற்றிப் பாருங்கள்","தொடர்பு கொள்ள"],
    eyebrow:"இலங்கையின் தெற்கில் உள்ள அழகிய கிராமம்",
    hero:["மெதுவாக வாழுங்கள்.<br><em>கிராமத்தை உணருங்கள்.</em>","எளிய கிராம வாழ்க்கை, பரந்த நெல்வயல்கள் மற்றும் இலங்கையின் அன்பான விருந்தோம்பலை அனுபவியுங்கள்.","எங்கள் கதையை அறியுங்கள்","வித்தியாசமான விடுமுறை அனுபவம்"],
    story:["எங்கள் கிராமத்திற்கு வரவேற்கிறோம்","பார்வையிடும் இடம் மட்டுமல்ல.<br><em>மனதார அனுபவிக்கும் இடம்.</em>","The Village Island என்பது இலங்கையின் தென் மாகாணத்தில் மொடரவான பகுதியில் உருவாகி வரும் சிறிய கிராமப்புற சுற்றுலாத் திட்டமாகும்.","நெல்வயல்களும் அமைதியான கிராம வாழ்க்கையும் சூழ்ந்த இந்த இடத்தில், இலங்கையின் இயற்கை, உணவு, பாரம்பரியம் மற்றும் மக்களை நெருக்கமாக அறிய விரும்பும் பயணிகளை வரவேற்க விரும்புகிறோம்.","எங்களின் முதல் அனுபவங்களைத் தயாரித்து வருகிறோம். இந்தச் சிறிய கிராமப்புற சுற்றுலா முயற்சி உருவாகும் பயணத்தில் எங்களுடன் இணைந்திருங்கள்."],
    experiences:["நாங்கள் திட்டமிடுவது","எளிய தருணங்கள்.<br><em>உண்மையான அனுபவங்கள்.</em>","எதிர்கால அனுபவங்கள் எங்கள் நிலத்தையும் அன்றாட கிராம வாழ்க்கையையும் அடிப்படையாகக் கொண்டவை.",["நெல்வயல் வாழ்க்கை","பாரம்பரிய இலங்கை உணவு","பண்ணையும் இயற்கையும்","கிராம நடைப்பயணம்"],["விரிந்த நெல்வயல்கள், மாறும் வானம் மற்றும் அமைதியான கிராமச் சூழலை ரசிக்கவும்.","வீட்டுச் சமையல் கிராம உணவுகளின் சுவைகளையும் கதைகளையும் அறியுங்கள்.","உள்ளூர் தாவரங்கள், எளிய விவசாயம் மற்றும் இயற்கையுடன் நெருங்கிப் பழகுங்கள்.","இலங்கையின் தெற்குப் பகுதி கிராமங்களின் அமைதியான பாதைகளையும் அன்றாட வாழ்க்கையையும் ஆராயுங்கள்."],"இந்த அனுபவங்கள் தற்போது திட்டமிடப்பட்டு வருகின்றன. முன்பதிவு இன்னும் தொடங்கவில்லை."],
    discover:["தென் மாகாணத்தை ஆராயுங்கள்","மேலும் பலவற்றைக் காண<br><em>கிராமத்திலிருந்து தொடங்குங்கள்.</em>","இலங்கையின் தெற்குப் பகுதியின் இயற்கைக் காட்சிகள், கலாசாரம் மற்றும் கடற்கரை இடங்களை ஆராய மொடரவானாவைத் தொடக்க இடமாகக் கொள்ளுங்கள்.","அருகிலுள்ள இடங்களில் முல்கிரிகல, ரெகாவ, ஹும்மனாய மற்றும் தெற்குக் கடற்கரை ஆகியவை இடம்பெறலாம். பயணப் பாதைகள் மற்றும் நேரங்கள் உள்ளூரில் சரிபார்த்த பின்னர் சேர்க்கப்படும்.","தென் மாகாணம்","உங்கள் சொந்த வேகத்தில் ஆராயுங்கள்."],
    coming:["ஒரு புதிய கதை உருவாகிறது","உங்களை வரவேற்க<br><em>நாங்கள் தயாராகி வருகிறோம்.</em>","The Village Island திட்டம் தற்போது உருவாக்கப்பட்டு வருகிறது. மேலதிக தகவல்கள், புகைப்படங்கள் மற்றும் அனுபவங்கள் பற்றிய செய்திகள் விரைவில் பகிரப்படும்.","எங்களுடன் இணைந்திருங்கள்"],
    contact:["வணக்கம் சொல்லுங்கள்","கிராம வாழ்க்கையில்<br><em>ஆர்வம் உள்ளதா?</em>","உங்கள் ஆர்வத்தைத் தெரிவிக்க அல்லது எதிர்கால அனுபவங்கள் பற்றிக் கேட்க எங்களுக்கு செய்தி அனுப்புங்கள். இது தகவல் விசாரணை மட்டுமே — முன்பதிவு இன்னும் தொடங்கவில்லை.","கீழே உள்ள மின்னஞ்சல் அல்லது WhatsApp இணைப்புகள் மூலம் எங்களைத் தொடர்புகொள்ளுங்கள்.","மின்னஞ்சல் மூலம் விசாரிக்கவும்"],
    footer:"The Village Island. உருவாக்கத்தில் உள்ள கிராமப்புற சுற்றுலாத் திட்டம்."
  },
  bn: {
    nav:["আমাদের গল্প","অভিজ্ঞতা","ঘুরে দেখুন","যোগাযোগ"],
    eyebrow:"শ্রীলঙ্কার দক্ষিণের এক সুন্দর গ্রাম",
    hero:["ধীরে চলুন।<br><em>গ্রামকে অনুভব করুন।</em>","সাধারণ গ্রামীণ জীবন, বিস্তৃত ধানক্ষেত এবং শ্রীলঙ্কার আন্তরিক আতিথেয়তা উপভোগ করুন।","আমাদের গল্প জানুন","এক ভিন্ন ধরনের অবকাশ"],
    story:["আমাদের গ্রামে স্বাগতম","শুধু ঘুরে দেখার জায়গা নয়।<br><em>অনুভব করার একটি জায়গা।</em>","The Village Island শ্রীলঙ্কার দক্ষিণ প্রদেশের মোদারাওয়ানা এলাকায় গড়ে উঠতে থাকা একটি ছোট গ্রামীণ পর্যটন প্রকল্প।","ধানক্ষেত এবং শান্ত গ্রামীণ জীবনের মাঝে আমরা এমন ভ্রমণকারীদের স্বাগত জানাতে চাই, যারা শ্রীলঙ্কার প্রকৃতি, খাবার, ঐতিহ্য এবং মানুষকে কাছ থেকে জানতে চান।","আমরা আমাদের প্রথম অভিজ্ঞতাগুলো প্রস্তুত করছি। এই ছোট গ্রামীণ ভ্রমণস্থল গড়ে ওঠার যাত্রায় আমাদের সঙ্গে থাকুন।"],
    experiences:["আমরা যা পরিকল্পনা করছি","সাধারণ মুহূর্ত।<br><em>বাস্তব অভিজ্ঞতা।</em>","আমাদের ভবিষ্যৎ অভিজ্ঞতাগুলো এই এলাকার প্রকৃতি ও দৈনন্দিন গ্রামীণ জীবন থেকে অনুপ্রাণিত।",["ধানক্ষেতের জীবন","ঐতিহ্যবাহী শ্রীলঙ্কান খাবার","খামার ও প্রকৃতি","গ্রাম ভ্রমণ"],["বিস্তৃত ধানক্ষেত, পরিবর্তনশীল আকাশ এবং শান্ত গ্রামীণ পরিবেশ উপভোগ করুন।","ঘরোয়া গ্রামীণ রান্নার স্বাদ ও তার পেছনের গল্প জানুন।","স্থানীয় গাছপালা, সহজ কৃষিকাজ এবং প্রকৃতির কাছাকাছি আসুন।","শ্রীলঙ্কার দক্ষিণের গ্রামের শান্ত পথ ও দৈনন্দিন জীবন ঘুরে দেখুন।"],"এই অভিজ্ঞতাগুলো এখনো পরিকল্পনার পর্যায়ে রয়েছে। বুকিং এখনো শুরু হয়নি।"],
    discover:["দক্ষিণাঞ্চল ঘুরে দেখুন","আরও কিছু আবিষ্কারের জন্য<br><em>গ্রাম থেকেই শুরু করুন।</em>","শ্রীলঙ্কার দক্ষিণাঞ্চলের প্রাকৃতিক দৃশ্য, সংস্কৃতি এবং উপকূলীয় আকর্ষণগুলো ঘুরে দেখতে মোদারাওয়ানাকে সূচনাস্থল হিসেবে ব্যবহার করুন।","কাছাকাছি দর্শনীয় স্থানের মধ্যে মুলকিরিগালা, রেকাওয়া, হুম্মানায়া এবং দক্ষিণ উপকূল থাকতে পারে। স্থানীয়ভাবে যাচাই করার পর যাতায়াতের পথ ও সময় যোগ করা হবে।","দক্ষিণ প্রদেশ","নিজের গতিতে ঘুরে দেখুন।"],
    coming:["একটি নতুন গল্পের শুরু","আপনাদের স্বাগত জানাতে<br><em>আমরা প্রস্তুতি নিচ্ছি।</em>","The Village Island প্রকল্পটি বর্তমানে গড়ে তোলা হচ্ছে। আরও তথ্য, ছবি এবং অভিজ্ঞতার খবর শিগগিরই প্রকাশ করা হবে।","আমাদের সঙ্গে যুক্ত থাকুন"],
    contact:["যোগাযোগ করুন","গ্রামীণ জীবন নিয়ে<br><em>আগ্রহী কি?</em>","আপনার আগ্রহ জানাতে অথবা ভবিষ্যতের অভিজ্ঞতা সম্পর্কে জানতে আমাদের বার্তা পাঠান। এটি শুধু তথ্যের জন্য যোগাযোগ — বুকিং এখনো শুরু হয়নি।","নিচের ইমেইল বা WhatsApp লিংকের মাধ্যমে আমাদের সঙ্গে যোগাযোগ করুন।","ইমেইলে জিজ্ঞাসা পাঠান"],
    footer:"The Village Island. গড়ে ওঠা একটি গ্রামীণ পর্যটন প্রকল্প।"
  },
  ko: {
    nav:["우리의 이야기","체험","주변 탐방","문의하기"],
    eyebrow:"스리랑카 남부의 아름다운 작은 마을",
    hero:["천천히 쉬어 가세요.<br><em>마을의 삶을 느껴보세요.</em>","소박한 시골 생활과 드넓은 논, 스리랑카의 따뜻한 환대를 경험해 보세요.","우리의 이야기 보기","색다른 휴식 여행"],
    story:["우리 마을에 오신 것을 환영합니다","단순히 방문하는 곳이 아닙니다.<br><em>마음으로 경험하는 곳입니다.</em>","The Village Island는 스리랑카 남부 주 모다라와나에서 준비 중인 작은 농촌 관광 프로젝트입니다.","논과 평화로운 마을 생활에 둘러싸인 이곳에서 스리랑카의 자연, 음식, 전통과 사람들을 가까이에서 경험하고 싶은 여행객을 맞이하고자 합니다.","첫 번째 체험 프로그램을 준비하고 있습니다. 이 작은 시골 여행지가 만들어지는 여정에 함께해 주세요."],
    experiences:["우리가 준비하는 것","소박한 순간.<br><em>진정한 경험.</em>","앞으로 선보일 체험은 이 땅과 마을의 일상에서 영감을 얻었습니다.",["논에서 만나는 마을 생활","스리랑카 전통 음식","농장과 자연","마을 산책"],["드넓은 논과 변화하는 하늘, 평화로운 시골 풍경을 즐겨보세요.","가정식 마을 음식의 맛과 그 안에 담긴 이야기를 만나보세요.","현지 식물과 소박한 농업, 자연을 가까이에서 경험해 보세요.","스리랑카 남부 시골의 조용한 길과 일상을 둘러보세요."],"이 체험들은 현재 준비 중이며 예약은 아직 시작되지 않았습니다."],
    discover:["남부 지역 탐방","마을에서 시작하는<br><em>새로운 발견.</em>","모다라와나를 출발점으로 삼아 스리랑카 남부의 풍경과 문화, 해안 명소를 둘러보세요.","주변 명소로는 물키리갈라, 레카와, 훔마나야와 남부 해안 등이 있습니다. 이동 경로와 소요 시간은 현지 확인 후 추가할 예정입니다.","남부 주","자신만의 속도로 둘러보세요."],
    coming:["새로운 이야기가 시작됩니다","여러분을 맞이할 준비를<br><em>하고 있습니다.</em>","The Village Island 프로젝트는 현재 개발 중입니다. 자세한 정보와 사진, 체험 소식을 곧 공유하겠습니다.","계속 함께해 주세요"],
    contact:["인사 나누기","마을 생활에<br><em>관심이 있으신가요?</em>","관심을 전하거나 앞으로의 체험에 대해 문의하려면 메시지를 보내주세요. 현재는 문의만 가능하며 예약은 아직 시작되지 않았습니다.","아래 이메일 또는 WhatsApp 링크를 통해 문의해 주세요.","이메일로 문의하기"],
    footer:"The Village Island. 준비 중인 농촌 관광 프로젝트."
  }

};

function applyLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  const set = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.innerHTML = value;
  };

  document.documentElement.lang = lang;

  t.nav.forEach((v,i) => set(`nav a:nth-child(${i+1})`,v));
  set(".eyebrow",t.eyebrow);
  set(".hero h1",t.hero[0]);
  set(".hero-copy",t.hero[1]);
  set(".hero-content .button",t.hero[2] + " <span>→</span>");
  set(".hero-note span:last-child",t.hero[3]);

  set("#story .section-label",t.story[0]);
  set("#story h2",t.story[1]);
  set("#story .lead",t.story[2]);
  set("#story .intro-grid div p:nth-child(2)",t.story[3]);
  set("#story .intro-grid div p:nth-child(3)",t.story[4]);

  set("#experiences .section-label",t.experiences[0]);
  set("#experiences h2",t.experiences[1]);
  set("#experiences .section-heading > p",t.experiences[2]);
  document.querySelectorAll(".experience-card").forEach((card,i) => {
    card.querySelector("h3").textContent = t.experiences[3][i];
    card.querySelector("p").textContent = t.experiences[4][i];
  });
  set(".small-note",t.experiences[5]);

  set("#discover .section-label",t.discover[0]);
  set("#discover h2",t.discover[1]);
  set("#discover .discover-copy p:nth-of-type(1)",t.discover[2]);
  set("#discover .discover-copy p:nth-of-type(2)",t.discover[3]);
  set(".panel-caption span",t.discover[4]);
  set(".panel-caption strong",t.discover[5]);
  const tourismButton = document.querySelector(".tourism-button");
  if (tourismButton) tourismButton.innerHTML = ({en:"Tourist Places to Explore from Our Location",si:"අපේ ස්ථානයේ සිට නැරඹිය හැකි සංචාරක ස්ථාන",de:"Sehenswürdigkeiten in unserer Umgebung",fr:"Sites touristiques à découvrir depuis notre lieu",ru:"Достопримечательности рядом с нами",zh:"从我们这里出发可游览的景点",ja:"当施設から訪れることができる観光地",it:"Luoghi turistici da visitare dalla nostra struttura",hi:"हमारे स्थान से घूमने योग्य पर्यटन स्थल",ta:"எங்கள் இடத்திலிருந்து பார்வையிடக்கூடிய சுற்றுலாத் தலங்கள்",bn:"আমাদের স্থান থেকে ঘুরে দেখার পর্যটন স্থান",ko:"우리 위치에서 방문할 수 있는 관광 명소"}[lang] || "Tourist Places") + " <span>→</span>";

  set(".coming .section-label",t.coming[0]);
  set(".coming h2",t.coming[1]);
  set(".coming p",t.coming[2]);
  set(".coming .button",t.coming[3] + " <span>→</span>");

  set("#contact .section-label",t.contact[0]);
  set("#contact h2",t.contact[1]);
  set("#contact > div:first-child > p",t.contact[2]);
  const contactInfo = {
    en:"Use the email or WhatsApp links below to contact us.",
    si:"පහත විද්‍යුත් තැපෑල හෝ WhatsApp සබැඳි ඔස්සේ අප හා සම්බන්ධ වන්න.",
    de:"Kontaktieren Sie uns über die E-Mail- oder WhatsApp-Links unten.",
    fr:"Contactez-nous via les liens e-mail ou WhatsApp ci-dessous.",
    ru:"Свяжитесь с нами по электронной почте или через WhatsApp по ссылкам ниже.",
    zh:"请通过下方的电子邮件或 WhatsApp 链接与我们联系。",
    ja:"以下のメールまたはWhatsAppのリンクからお問い合わせください。",
    it:"Contattaci tramite i link e-mail o WhatsApp qui sotto.",
    hi:"नीचे दिए गए ईमेल या WhatsApp लिंक से हमसे संपर्क करें।",
    ta:"கீழே உள்ள மின்னஞ்சல் அல்லது WhatsApp இணைப்புகள் மூலம் எங்களைத் தொடர்புகொள்ளுங்கள்.",
    bn:"নিচের ইমেইল বা WhatsApp লিংকের মাধ্যমে আমাদের সঙ্গে যোগাযোগ করুন।",
    ko:"아래 이메일 또는 WhatsApp 링크를 통해 문의해 주세요."
  };
  set(".contact-card .muted",contactInfo[lang] || contactInfo.en);
  const emailLink = document.querySelector('.contact-card a[href^="mailto:"]');
  if (emailLink) emailLink.innerHTML = t.contact[4] + " <span>↗</span>";

  const footer = document.querySelector("footer > span");
  if (footer) footer.innerHTML = "© " + new Date().getFullYear() + " " + t.footer;

  document.title = lang === "si"
    ? "The Village Island | සැබෑ ශ්‍රී ලංකාව අත්විඳින්න"
    : "The Village Island | Live the Real Sri Lanka";

  localStorage.setItem("villageIslandLanguage",lang);
}

const languageSelect = document.getElementById("language-select");

if (languageSelect) {
  const saved = localStorage.getItem("villageIslandLanguage");
  const browserLang = (navigator.language || "en").slice(0,2);
  const initial = saved || (translations[browserLang] ? browserLang : "en");

  languageSelect.value = initial;
  applyLanguage(initial);

  languageSelect.addEventListener("change", () => {
    if (translations[languageSelect.value]) {
      applyLanguage(languageSelect.value);
    } else {
      alert("This language translation is coming soon. Please choose English or Sinhala for now.");
      languageSelect.value = localStorage.getItem("villageIslandLanguage") || "en";
    }
  });
}
