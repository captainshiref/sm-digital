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
      ar: "مشاهدة على المحتوى اللي عملناه، مجموع اللي كل منصة بتعلنه (فيسبوك وإنستجرام وتيك توك ويوتيوب)، والفترات مختلفة من منصة للتانية.",
      en: "views on the content we produced, as reported by each platform (Facebook, Instagram, TikTok, YouTube). Reporting periods differ per platform."
    },
    images: ["captain-champions.webp", "captain-hands.webp"]
  },
  {
    id: "showroom",
    group: "brand",
    pending: true,
    name: { ar: "[اسم معرض الموتوسيكلات]", en: "[Motorbike showroom name]" },
    field: { ar: "معرض موتوسيكلات", en: "Motorbike showroom" },
    place: { ar: "[المكان]", en: "[Place]" },
    date: { ar: "", en: "" },
    what: { ar: "تصوير · مونتاج · إدارة محتوى", en: "Filming · editing · content management" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    note: { ar: "شغل مستمر حوالي 2 لـ3 شهور", en: "Ongoing work for about 2 to 3 months" },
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
    what: { ar: "تصوير · مونتاج · تغطية", en: "Filming · editing · coverage" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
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
    what: { ar: "تصوير · مونتاج · تغطية", en: "Filming · editing · coverage" },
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
    what: { ar: "تصوير · مونتاج · تغطية", en: "Filming · editing · coverage" },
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
    what: { ar: "تصوير · مونتاج · تغطية", en: "Filming · editing · coverage" },
    problem: { ar: "", en: "" },
    solution: { ar: "", en: "" },
    result: { ar: "", en: "" },
    images: []
  }
];
