/* SM Digital Marketing — work data
   لإضافة شغل جديد: زوّد عنصر واحد في المصفوفة تحت وخلاص.
   To add a new job: append one object to the array below.
   الصور: حطّها في assets/img/ بنفس الاسم اللي في images[]
   Images: upload to assets/img/ with the same file names listed in images[]
   pending:true  = بلوكهولدر مستني بيانات من الكابتن (بيظهر بين قوسين)
*/
window.SM_WORKS = [
  {
    id: "sabaya",
    group: "brand",
    pending: false,
    name: { ar: "أكاديمية صبايا الرياضية", en: "Sabaya Sports Academy" },
    field: { ar: "رياضة · كيك بوكسينج", en: "Sports · kickboxing" },
    place: { ar: "عين شمس، القاهرة", en: "Ain Shams, Cairo" },
    date: { ar: "", en: "" },
    what: { ar: "تصوير · مونتاج · إدارة محتوى", en: "Filming · editing · content management" },
    problem: {
      ar: "أكاديمية عندها فريق ولاعبين ونتايج في البطولات، ومحتواها على الصفحة مش منظم: صور متفرقة، ومفيش حاجة بتتغطى أول بأول.",
      en: "An academy with a team, fighters and championship results, but the page content was scattered: separate photos, and nothing covered as it happened."
    },
    solution: {
      ar: "مسكنا المحتوى كله: تغطية البطولات والفعاليات تصوير ومونتاج، محتوى أسبوعي للفريق على الصفحة، وتصميم بوسترات ومنشورات البطولات بشكل واحد ثابت.",
      en: "We took over the content: championship and event coverage filmed and edited, weekly team content, and posters and championship posts in one consistent look."
    },
    result: { ar: "", en: "" },
    note: { ar: "الكابتن بدأ لها الدعاية من الصفر.", en: "The captain started its promotion from zero." },
    viewsTotal: { value: { ar: "+423 ألف", en: "423k+" }, label: { ar: "مشاهدة", en: "views" },
      note: { ar: "مجموع مشاهدات المحتوى على فيسبوك وإنستجرام وتيك توك، بنفس طريقة عد فيسبوك", en: "Total content views across Facebook, Instagram and TikTok, counted the way Facebook counts" } },
    stats: [
      { label: { ar: "تيك توك", en: "TikTok" }, value: "3,329", sub: { ar: "متابع · 2,869 لايك", en: "followers · 2,869 likes" } },
      { label: { ar: "فيسبوك", en: "Facebook" }, value: "3,000", sub: { ar: "متابع · 100% recommend من 36 تقييم", en: "followers · 100% recommend from 36 reviews" } },
      { label: { ar: "مشاهدات فيسبوك", en: "Facebook views" }, value: "حوالي 271 ألف", sub: { ar: "مجموع مشاهدات البوستات · حوالي 195 بوست", en: "total post views · about 195 posts" } },
      { label: { ar: "مشاهدات إنستجرام", en: "Instagram views" }, value: "حوالي 107 ألف", sub: { ar: "مشاهدة على الريلز", en: "views on reels" } },
      { label: { ar: "مشاهدات تيك توك", en: "TikTok views" }, value: "حوالي 44.6 ألف", sub: { ar: "مشاهدة في آخر 365 يوم · 2.1 ألف لايك", en: "views in the last 365 days · 2.1k likes" } }
    ],
    total: { label: { ar: "إجمالي المتابعين", en: "Total followers" }, value: "6,329" },
    images: ["academy-banner.webp", "academy-kids.webp", "academy-coach.webp"]
  },
  {
    id: "captain",
    group: "brand",
    pending: false,
    name: { ar: "كابتن شريف تامر", en: "Captain Shiref Tamer" },
    field: { ar: "براند شخصي · تدريب كيك بوكسينج", en: "Personal brand · kickboxing coaching" },
    place: { ar: "القاهرة", en: "Cairo" },
    date: { ar: "", en: "" },
    what: { ar: "تصوير · ريلز · مونتاج · إدارة محتوى", en: "Filming · reels · editing · content management" },
    problem: {
      ar: "براند شخصي بيبدأ من الصفر: صفحة فاضية، مفيش متابعين ولا أرشيف محتوى، ومفيش شكل ثابت للصفحة.",
      en: "A personal brand starting from zero: an empty page, no followers, no content archive, and no consistent look."
    },
    solution: {
      ar: "بنينا البراند من الأول: ريلز ومونتاج للمحتوى التدريبي، تصوير البطولات والمعسكرات، وإدارة المحتوى والنشر كل أسبوع.",
      en: "We built the brand from the start: reels and editing for training content, filming championships and camps, and managing content and publishing every week."
    },
    result: { ar: "1,074,243", en: "1,074,243" },
    resultNote: {
      ar: "إجمالي المشاهدات على المحتوى اللي عملناه من الصفر، مجموع اللي كل منصة بتعلنه (فيسبوك وإنستجرام وتيك توك ويوتيوب). المتابعين وعدد البوسترات والفيديوهات وأرقام كل منصة: [مستنية من الكابتن].",
      en: "total views on content we built from zero, as reported by each platform (Facebook, Instagram, TikTok, YouTube). Followers, poster and video counts, and per-platform numbers: [waiting on the captain]."
    },
    images: ["captain-champions.webp", "captain-hands.webp"]
  },
  {
    id: "showroom",
    group: "brand",
    pending: false,
    name: { ar: "معرض الجوكر لتجارة الموتوسيكلات", en: "Al Joker Motorcycle Trading" },
    field: { ar: "معرض موتوسيكلات", en: "Motorbike showroom" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "", en: "" },
    what: { ar: "تصوير · مونتاج · إدارة محتوى", en: "Filming · editing · content management" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    note: { ar: "في 3 شهور: زيادة حوالي 2,000–2,500 متابع على صفحة المعرض، وفيديوهين على تيك توك (100 ألف و58 ألف مشاهدة). الشغل: تصوير، مونتاج، وإدارة المحتوى.", en: "In 3 months: about 2,000–2,500 new followers on the showroom page, and two TikTok videos (100k and 58k views). The work: filming, editing and content management." },
    videos: [
      { label: { ar: "فيديو تيك توك", en: "TikTok video" }, url: "https://www.tiktok.com/@eljokermotorcycle/video/7632632521464745237" },
      { label: { ar: "فيديو تيك توك", en: "TikTok video" }, url: "https://www.tiktok.com/@eljokermotorcycle/video/7633781554384293141" }
    ],
    images: []
  },
  {
    id: "rma",
    group: "event",
    pending: false,
    name: { ar: "الدورة التأسيسية لفن القتال الواقعي (RMA)", en: "Inaugural Course for Real Martial Art (RMA)" },
    field: { ar: "دورة تدريبية · تصميم", en: "Training course · design" },
    place: { ar: "شبرا مصر", en: "Shubra, Cairo" },
    date: { ar: "4–5 ديسمبر 2026", en: "4–5 December 2026" },
    what: { ar: "تصميم كوفرات الصور", en: "Photo cover design" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    note: { ar: "كوفرات مصممة على صور الدورة، والتسليم كان لكابتن طارق فاندوم مسؤول الدورة.", en: "Covers designed on the course photos, delivered to Captain Tarek Fandom, who ran the course." },
    images: ["rma-1.webp", "rma-2.webp", "rma-3.webp", "rma-4.webp", "rma-5.webp"]
  },
  {
    id: "jjf",
    group: "event",
    pending: false,
    detailsPending: true,
    name: { ar: "الاتحاد المصري للجيت كوني دو", en: "Jeet Kune Do Egyptian Federation" },
    field: { ar: "اتحاد رياضي", en: "Sports federation" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "[التاريخ]", en: "[Date]" },
    what: { ar: "تصوير وتصميم", en: "Filming and design" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    note: { ar: "حدثين اتصوروا واتصمموا. اسم الحدثين والتواريخ والصور مستنيين من الكابتن.", en: "Two events filmed and designed. Event names, dates and photos are waiting on the captain." },
    images: []
  },
  {
    id: "events",
    group: "event",
    pending: false,
    name: { ar: "بطولات الكيك بوكسينج", en: "Kickboxing championships" },
    field: { ar: "تغطية فعاليات · تصوير ميداني", en: "Event coverage · on-site filming" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "[التاريخ]", en: "[Date]" },
    what: { ar: "تصوير · تغطية · مونتاج", en: "Filming · coverage · editing" },
    problem: {
      ar: "البطولة بتخلص، والمحتوى بيطلع بعدها بأسبوع، فالناس بتنساها. والتغطية من زاوية واحدة مش بتوري الحدث كله.",
      en: "The event ends and the content lands a week later, so people have moved on. And one camera angle never shows the whole event."
    },
    solution: {
      ar: "بنقعد اليوم كله من التصفيات للنهائي، بنصور من أكتر من زاوية للفريق وللجمهور، وبنروح نسلّم بسرعة عشان المحتوى ينزل والبطولة لسه سخنة.",
      en: "We stay the whole day, from prelims to the final, shoot from several angles for the team and the crowd, and deliver fast while the event is still hot."
    },
    result: { ar: "", en: "" },
    images: ["event-stadium.webp", "event-team.webp", "band-1.webp", "band-2.webp"]
  },
  {
    id: "ahmed-esmat",
    group: "event",
    pending: false,
    detailsPending: true,
    name: { ar: "مركز شباب أحمد عصمت", en: "Ahmed Esmat Youth Centre" },
    field: { ar: "مركز شباب", en: "Youth centre" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "[التاريخ]", en: "[Date]" },
    what: { ar: "مونتاج", en: "Editing" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    note: { ar: "الجهة سلّمت الميديا، إحنا عملنا المونتاج والتسليم.", en: "The client supplied the media, we did the editing and delivery." },
    images: []
  },
  {
    id: "nahda",
    group: "event",
    pending: false,
    detailsPending: true,
    name: { ar: "مركز شباب النهضة", en: "Al Nahda Youth Centre" },
    field: { ar: "مركز شباب", en: "Youth centre" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "[التاريخ]", en: "[Date]" },
    what: { ar: "مونتاج", en: "Editing" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    images: []
  },
  {
    id: "sahel-tiger",
    group: "event",
    pending: false,
    detailsPending: true,
    name: { ar: "مركز شباب الساحل وأكاديمية تايجر", en: "Al Sahel Youth Centre & Tiger Academy" },
    field: { ar: "مركز شباب · أكاديمية", en: "Youth centre · academy" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "[التاريخ]", en: "[Date]" },
    what: { ar: "مونتاج", en: "Editing" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    images: []
  },
  {
    id: "golden-eagle",
    group: "event",
    pending: false,
    detailsPending: true,
    name: { ar: "أكاديمية النسر الذهبي", en: "Golden Eagle Academy" },
    field: { ar: "أكاديمية", en: "Academy" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "[التاريخ]", en: "[Date]" },
    what: { ar: "مونتاج", en: "Editing" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    images: []
  }
];
