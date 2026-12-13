const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" }, maxHttpBufferSize: 1e6 });
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, "public")));

const baseQuestions = [
{t:"Tarix fani",q:"Tarixchi bir voqea haqida ikki xil yozma ma’lumot topdi. Ularning bir-biridan farq qilishini hisobga olib, eng to‘g‘ri yo‘l qaysi?",o:["Faqat eng qadimgi yozuvga ishonish","Manbalarni solishtirib, boshqa dalillar bilan tekshirish","Ko‘proq yoqqan ma’lumotni tanlash","Ikkala ma’lumotni ham tekshirmasdan birlashtirish"],a:1,e:"Tarixiy xulosa manbalarni tanqidiy solishtirish va dalillarni tekshirish orqali chiqariladi."},
{t:"Tarix va arxeologiya",q:"Yozma manbalar saqlanmagan qadimgi manzilgoh haqida qaysi topilma ko‘proq ma’lumot bera oladi?",o:["Hozirgi zamon xaritasi","Qadimgi mehnat qurollari, sopol buyumlar va turar joy qoldiqlari","Bugungi ob-havo ma’lumoti","Zamonaviy sayohatchining taxmini"],a:1,e:"Moddiy topilmalar yozuv bo‘lmagan davr odamlarining turmushi va mashg‘ulotlarini tiklashga yordam beradi."},
{t:"Eng qadimgi odamlar",q:"Qadimgi manzilgohdan tosh qurollar, hayvon suyaklari va gulxan izlari topildi. Qaysi xulosa eng asosli?",o:["Odamlar faqat dehqonchilik bilan shug‘ullangan","Odamlar ovchilik qilgan va olovdan foydalangan bo‘lishi mumkin","Ular temir eritishni bilgan","Ular yozuv va puldan foydalangan"],a:1,e:"Hayvon suyaklari ovchilikni, gulxan izlari esa olovdan foydalanishni ko‘rsatishi mumkin."},
{t:"Eng qadimgi odamlar",q:"Teshiktosh g‘orining tarix uchun ahamiyati nimada?",o:["U qadimgi dengiz porti bo‘lgan","U yerdan qadimgi odamlar hayotiga oid muhim arxeologik topilmalar topilgan","U Buyuk Ipak yo‘lining eng katta bozori bo‘lgan","U qadimgi Misr ehromlaridan biri bo‘lgan"],a:1,e:"Teshiktosh g‘ori, xususan, neandertal bola qoldiqlari topilgani bilan mashhur."},
{t:"Eng qadimgi odamlar",q:"Bir hududda g‘or, tosh qurollar va ov hayvonlari suyaklari topilsa, bu nimani o‘rganishga yordam beradi?",o:["Qadimgi odamlarning yashash tarzi va mashg‘ulotlarini","Faqat o‘sha hududning bugungi aholisini","Kelajakdagi ob-havoni","Dengiz savdosining aniq narxlarini"],a:0,e:"Manzilgoh va buyumlar majmuasi odamlarning turmushi, mehnati va tabiatga moslashuvini ko‘rsatadi."},
{t:"Avesto",q:"«Avesto»ni tarixiy manba sifatida o‘rganishning eng muhim sababi qaysi?",o:["Unda faqat zamonaviy davlatlar sanab o‘tilgan","Unda qadimgi ajdodlarimizning e’tiqodi, urf-odatlari va hayotiga oid ma’lumotlar bor","U arxeologik qazishma asboblari qo‘llanmasi","U yangi dengiz yo‘llari xaritasi"],a:1,e:"Avesto diniy mazmun bilan birga qadimgi jamiyat va madaniyat haqida ham ma’lumot beradi."},
{t:"Avesto",q:"Avesto qaysi e’tiqod bilan chambarchas bog‘liq?",o:["Zardushtiylik","Buddaviylik","Qadimgi yunon mifologiyasi","Shintoizm"],a:0,e:"Avesto zardushtiylikning muqaddas kitobi hisoblanadi."},
{t:"Avesto",q:"Tarixchi Avestodagi ma’lumotlardan foydalanganda nimani yodda tutishi kerak?",o:["Undagi har bir hikoyani bugungi voqea kabi qabul qilishni","Uni o‘z davri, diniy qarashlari va boshqa tarixiy dalillar bilan bog‘lab tahlil qilishni","Uni arxeologik buyum deb hisoblashni","Boshqa manbalarni butunlay chetga surishni"],a:1,e:"Har qanday yozma manba yaratilgan davri va maqsadi hisobga olinib, boshqa dalillar bilan taqqoslanadi."},
{t:"Muzeylar",q:"Arxeologik qazishmada topilgan sopol idish muzeyga topshirildi. Muzeyning tarix faniga qo‘shgan hissasi qaysi?",o:["Buyumni saqlash, o‘rganish va ommaga tanishtirish","Buyumni kundalik idish sifatida ishlatish","Uni dalilsiz ravishda boshqa davrga mansub deb e’lon qilish","Topilmani yashirib qo‘yish"],a:0,e:"Muzeylar tarixiy merosni asraydi, ilmiy o‘rganadi va tashrif buyuruvchilarga namoyish etadi."},
{t:"Muzeylar",q:"Nima uchun muzey eksponatining topilgan joyi va vaqti haqidagi ma’lumotlar muhim?",o:["Eksponatning rangini o‘zgartirish uchun","Buyumning kelib chiqishi va tarixiy ahamiyatini aniqlash uchun","Uni qimmatroq sotish uchun","Boshqa eksponatlarni hisobdan chiqarish uchun"],a:1,e:"Topilmaning konteksti uning qaysi davrga va qanday vazifaga tegishli ekanini aniqlashda muhim."},
{t:"Qadimgi dunyoning yetti mo‘jizasi",q:"Qadimgi dunyoning yetti mo‘jizasidan hozirgacha saqlanib qolgan inshoot qaysi?",o:["Bobil osma bog‘lari","Rodos haykali","Misr ehromlari — Giza piramidasi","Iskandariya mayog‘i"],a:2,e:"Giza ehromi qadimgi yetti mo‘jizadan bugungacha saqlangan yagona inshootdir."},
{t:"Qadimgi dunyoning yetti mo‘jizasi",q:"Qadimgi dunyoning yetti mo‘jizasi ro‘yxati nimani ko‘rsatadi?",o:["Qadimgi xalqlarning me’morchilik va muhandislikdagi yutuqlarini","Faqat savdo mahsulotlari ro‘yxatini","O‘rta asr hukmdorlarining nasabnomasini","Yangi dengiz yo‘llari xaritasini"],a:0,e:"Mo‘jizalar qadimgi dunyo xalqlarining bunyodkorligi va texnik mahoratini namoyon etadi."},
{t:"Buyuk Ipak yo‘li",q:"Buyuk Ipak yo‘li bitta o‘zgarmas yo‘ldan iborat bo‘lmaganining eng to‘g‘ri izohi qaysi?",o:["Savdo karvonlari turli davrlarda bir nechta quruqlik va tarmoq yo‘llaridan foydalangan","Yo‘l faqat bitta shahar ko‘chasidan iborat bo‘lgan","Undan faqat dengiz kemalari foydalangan","Yo‘l hech qachon yo‘nalishini o‘zgartirmagan"],a:0,e:"Buyuk Ipak yo‘li ko‘plab yo‘nalish va tarmoqlardan tashkil topgan savdo yo‘llari tizimi edi."},
{t:"Buyuk Ipak yo‘li",q:"Ipak yo‘li orqali mahsulotlardan tashqari yana nimalar tarqalgan?",o:["Faqat tangalar","Dinlar, bilimlar, san’at va madaniy an’analar","Faqat harbiy qal’alar","Faqat dehqonchilik asboblari"],a:1,e:"Savdogarlar va sayohatchilar turli xalqlar o‘rtasida g‘oya, din va madaniyat almashinuviga ham sabab bo‘lgan."},
{t:"Buyuk Ipak yo‘li",q:"Karvon yo‘llari bo‘yidagi shaharlarning rivojlanishiga qaysi omil kuchli ta’sir ko‘rsatgan?",o:["Savdo, hunarmandchilik va karvonlarga xizmat ko‘rsatish","Dengiz suvining ko‘payishi","Barcha aholining ko‘chib ketishi","Savdoning butunlay taqiqlanishi"],a:0,e:"Karvonlar kelib-ketishi bozorlarga, hunarmandchilikka va xizmatlarga talab yaratgan."},
{t:"Yangi dengiz savdo yo‘llari",q:"Yevropalik dengizchilar yangi dengiz yo‘llarini izlashining asosiy sabablaridan biri qaysi edi?",o:["Sharq mamlakatlari bilan savdoga yangi va qulay yo‘llar topish","Qadimgi g‘orlarni o‘rganish","Muzeylar sonini ko‘paytirish","Buyuk Ipak yo‘lini xaritada yo‘qotish"],a:0,e:"Sharq mahsulotlariga talab va savdoda yangi yo‘nalish topish istagi dengiz sayohatlarini rag‘batlantirdi."},
{t:"Yangi dengiz savdo yo‘llari",q:"Yangi dengiz yo‘llarining ochilishi jahon savdosiga qanday ta’sir ko‘rsatdi?",o:["Savdo aloqalarining geografiyasini kengaytirdi","Barcha quruqlik savdosini darhol yo‘q qildi","Savdo-sotiqni butunlay to‘xtatdi","Faqat mahalliy bozorlarni qoldirdi"],a:0,e:"Dengiz yo‘llari yangi hududlarni savdo tizimiga bog‘lab, xalqaro aloqalarni kengaytirdi."},
{t:"Yangi dengiz savdo yo‘llari",q:"Buyuk Ipak yo‘li va yangi dengiz savdo yo‘llarini taqqoslaganda qaysi fikr to‘g‘ri?",o:["Ikkalasi ham hududlar o‘rtasidagi savdo aloqalarini rivojlantirgan, lekin yo‘nalish va transport vositalari farq qilgan","Ikkalasi ham faqat havo transportidan foydalangan","Ipak yo‘li faqat dengizda, yangi yo‘llar faqat cho‘lda bo‘lgan","Ularning ikkalasi ham savdoga aloqador bo‘lmagan"],a:0,e:"Ipak yo‘li asosan quruqlikdagi karvon yo‘llari tizimi, yangi dengiz yo‘llari esa kemalar qatnoviga tayangan."},
{t:"Mavzularni bog‘lash",q:"Tarixchi qadimgi manzilgohdan topilgan buyumning davrini aniqlab, uni muzeyda namoyish etmoqchi. Qaysi fan va muassasa bu ishda bevosita yordam beradi?",o:["Arxeologiya va muzey","Astronomiya va teatr","Botanika va stadion","Geografiya va aeroport"],a:0,e:"Arxeologiya topilmalarni o‘rganadi, muzey esa ularni saqlash va namoyish qilishga xizmat qiladi."}
].map(q => ({...q, d:"O‘rta"}));

const extraQuestions = [
{t:"Tarix fani",d:"Oson",q:"Tarixiy manba deb nimaga aytiladi?",o:["O‘tmish haqida ma’lumot beruvchi dalil va ma’lumotlarga","Faqat yangi qurilgan binolarga","Faqat ertaklarga","Kelajak rejalariga"],a:0,e:"Tarixiy manbalar o‘tmishni o‘rganishga yordam beradigan yozma, moddiy va boshqa dalillardir."},
{t:"Tarix fani",d:"Oson",q:"Quyidagilardan qaysi biri yozma tarixiy manba hisoblanadi?",o:["Qadimgi bitik","Tosh bolta","Sopol ko‘za","Uy poydevori"],a:0,e:"Bitik va qo‘lyozmalar yozma manbalardir."},
{t:"Tarix fani",d:"Qiyin",q:"Ikki tarixiy manbada bir voqea turlicha tasvirlangan. Tarixchi qanday xulosa chiqarishi ma’qul?",o:["Manbalarni kelib chiqishi, maqsadi va boshqa dalillar bilan solishtirishi","Faqat uzunroq matnni to‘g‘ri deb olishi","Bir manbani darhol yo‘q deb hisoblashi","Ikkalasidan tasodifiy birini tanlashi"],a:0,e:"Manbaning muallifi, yaratilgan davri, maqsadi va mustaqil dalillar tekshirilishi kerak."},
{t:"Tarix fani",d:"Qiyin",q:"Tarixiy xronologiya nimani anglatadi?",o:["Voqealarni vaqt bo‘yicha tartibga solishni","Buyumlarning og‘irligini o‘lchashni","Qadimgi yozuvlarni tarjimasiz ko‘chirishni","Hududlar iqlimini taqqoslashni"],a:0,e:"Xronologiya tarixiy voqealarning sanasi va ketma-ketligini aniqlashga xizmat qiladi."},

{t:"Tarix va arxeologiya",d:"Oson",q:"Arxeologlar asosan nimani o‘rganadilar?",o:["Qadimgi moddiy yodgorlik va topilmalarni","Faqat zamonaviy kompyuterlarni","Kelajakdagi ob-havoni","Faqat tirik hayvonlarni"],a:0,e:"Arxeologiya qadimgi buyumlar, inshootlar va manzilgoh qoldiqlarini o‘rganadi."},
{t:"Tarix va arxeologiya",d:"Oson",q:"Qadimgi sopol idish qanday topilma turiga kiradi?",o:["Moddiy topilma","Og‘zaki rivoyat","Yozma farmon","Tirik organizm"],a:0,e:"Sopol idish — inson faoliyati natijasida yaratilgan moddiy buyum."},
{t:"Tarix va arxeologiya",d:"Qiyin",q:"Arxeologik qazishmada buyumning aynan qaysi qatlamdan topilgani nega qayd etiladi?",o:["Uning davri va boshqa topilmalar bilan bog‘liqligini aniqlash uchun","Uni chiroyliroq ko‘rsatish uchun","Buyumning rangini o‘zgartirish uchun","Topilmani boshqa joyga ko‘chirish uchun"],a:0,e:"Topilmaning joylashuvi va qatlam konteksti uning sanasi hamda vazifasini talqin qilishda muhim."},
{t:"Tarix va arxeologiya",d:"Qiyin",q:"Bir joydan turli davrlarga oid qatlamlar topilsa, bu nimani anglatishi mumkin?",o:["Hududdan turli davrlarda odamlar foydalanganini","Barcha buyumlar bir kunda yasalganini","Bu joyda hech kim yashamaganini","Topilmalar albatta soxta ekanini"],a:0,e:"Turli qatlamlar hududning uzoq vaqt davomida yoki turli davrlarda egallanganini ko‘rsatishi mumkin."},

{t:"Eng qadimgi odamlar",d:"Oson",q:"Eng qadimgi odamlar dastlabki mehnat qurollarini ko‘pincha nimadan yasagan?",o:["Toshdan","Plastmassadan","Shishadan","Temir-betondan"],a:0,e:"Dastlabki mehnat qurollarining ko‘pi toshdan yasalgan."},
{t:"Eng qadimgi odamlar",d:"Oson",q:"Qadimgi odamlar olovdan foydalanish orqali nimaga erishgan?",o:["Isinish va ovqat pishirish imkoniga","Samolyot yasashga","Yozuv mashinasini yaratishga","Dengiz ostida yashashga"],a:0,e:"Olov issiqlik, yorug‘lik, himoya va ovqat tayyorlash imkonini bergan."},
{t:"Eng qadimgi odamlar",d:"Qiyin",q:"Qadimgi manzilgohda gulxan qoldiqlari, ishlov berilgan toshlar va hayvon suyaklari birga topildi. Ularni birgalikda o‘rganish nima beradi?",o:["Odamlarning yashash muhiti va kundalik faoliyati haqida yaxlitroq tasavvur","Faqat odamlarning bo‘yini aniq hisoblash imkonini","Ularning yozuv tizimini to‘liq tiklashni","Savdo tangalarining qiymatini aniqlashni"],a:0,e:"Turli topilmalarni birgalikda tahlil qilish qadimgi turmush tarzini yaxshiroq tushunishga yordam beradi."},
{t:"Eng qadimgi odamlar",d:"Qiyin",q:"Nega bitta tosh qurolga qarab qadimgi odamlarning butun turmush tarzi haqida qat’iy xulosa chiqarish noto‘g‘ri?",o:["Bitta topilma yetarli bo‘lmasligi, boshqa dalillar ham kerakligi uchun","Tosh qurollar hech qachon ishlatilmaganligi uchun","Arxeologiya faqat yozma manbalarni o‘rganishi uchun","Har bir tosh qurol bir xil ma’noga ega bo‘lgani uchun"],a:0,e:"Tarixiy xulosa ko‘plab mustaqil dalillar va topilmalar majmuasiga tayanishi kerak."},

{t:"Avesto",d:"Oson",q:"Avesto qaysi dinning muqaddas kitobi hisoblanadi?",o:["Zardushtiylik","Buddaviylik","Xristianlik","Hinduizm"],a:0,e:"Avesto zardushtiylik dini bilan bog‘liq muqaddas matndir."},
{t:"Avesto",d:"Oson",q:"Avesto tarixchilar uchun nima sababdan muhim?",o:["Qadimgi e’tiqod va turmush haqida ma’lumot bergani uchun","Unda zamonaviy telefonlar tasvirlangani uchun","U yangi dengiz xaritasi bo‘lgani uchun","U faqat matematik masalalardan iboratligi uchun"],a:0,e:"Avesto qadimgi jamiyatning qarashlari va madaniyatini o‘rganishda muhim manba."},
{t:"Avesto",d:"Qiyin",q:"Avesto ma’lumotlarini arxeologik topilmalar bilan taqqoslash nima uchun foydali?",o:["Yozma manbadagi ma’lumotlarni boshqa turdagi dalillar bilan tekshirish uchun","Avestoni muzeydan olib tashlash uchun","Barcha topilmalarni bir davrga kiritish uchun","Yozma manbalarni o‘rganishni to‘xtatish uchun"],a:0,e:"Turli manbalarni taqqoslash tarixiy xulosaning ishonchliligini oshiradi."},
{t:"Avesto",d:"Qiyin",q:"Avesto kabi diniy manbani tarixiy tadqiqotda ishlatishda qaysi yondashuv to‘g‘ri?",o:["Diniy mazmuni, yaratilish muhiti va tarixiy dalillarni birgalikda hisobga olish","Uni faqat zamonaviy qonun sifatida o‘qish","Undagi barcha ma’lumotni tekshirmasdan aynan qabul qilish","Uni moddiy arxeologik buyum deb hisoblash"],a:0,e:"Manbaning turi va maqsadini hisobga olib, uning ma’lumotlari boshqa dalillar bilan tekshiriladi."},

{t:"Muzeylar",d:"Oson",q:"Muzeyning asosiy vazifalaridan biri qaysi?",o:["Tarixiy buyumlarni saqlash va namoyish etish","Tarixiy buyumlarni yo‘qotish","Barcha eksponatlarni sotib yuborish","Qadimgi manzilgohlarni buzish"],a:0,e:"Muzeylar merosni saqlaydi, o‘rganadi va jamoatchilikka tanishtiradi."},
{t:"Muzeylar",d:"Oson",q:"Muzeyda namoyish etiladigan tarixiy buyum nima deyiladi?",o:["Eksponat","Iqlim","Qit’a","Karvon"],a:0,e:"Muzeyda ko‘rsatiladigan buyum yoki material eksponat deyiladi."},
{t:"Muzeylar",d:"Qiyin",q:"Muzey eksponatiga oid yorliqda uning nomi, davri va topilgan joyi berilishi nima uchun zarur?",o:["Tomoshabin buyumning kelib chiqishi va tarixiy kontekstini tushunishi uchun","Eksponatni yangi buyumga aylantirish uchun","Boshqa muzeylarni yopish uchun","Buyumning og‘irligini yashirish uchun"],a:0,e:"Aniq tavsif eksponat haqidagi ma’lumotni ishonchli va tushunarli qiladi."},
{t:"Muzeylar",d:"Qiyin",q:"Muzey xodimi eksponatni saqlashda eng avvalo nimaga e’tibor beradi?",o:["Buyumning materiali va saqlash sharoitiga","Uni tez-tez quyoshga qo‘yishga","Uni har kuni yuvishga","Unga yangi bezaklar qo‘shishga"],a:0,e:"Har xil materiallar namlik, yorug‘lik va haroratga turlicha ta’sirchan bo‘ladi."},

{t:"Qadimgi dunyoning yetti mo‘jizasi",d:"Oson",q:"Qadimgi dunyoning yetti mo‘jizasidan qaysi biri Misrda joylashgan?",o:["Giza piramidasi","Rodos haykali","Artemida ibodatxonasi","Olimpiyadagi Zevs haykali"],a:0,e:"Giza piramidasi qadimgi Misrda bunyod etilgan."},
{t:"Qadimgi dunyoning yetti mo‘jizasi",d:"Oson",q:"Qadimgi yetti mo‘jizadan bugungacha saqlanib qolgan yagona inshoot qaysi?",o:["Giza piramidasi","Bobil osma bog‘lari","Iskandariya mayog‘i","Rodos haykali"],a:0,e:"Giza piramidasi yetti mo‘jizadan saqlanib qolgan yagona inshootdir."},
{t:"Qadimgi dunyoning yetti mo‘jizasi",d:"Qiyin",q:"Qadimgi yetti mo‘jiza ro‘yxati bugungi dunyoning barcha buyuk inshootlarini qamrab oladimi?",o:["Yo‘q, u qadimgi yunonlar bilgan dunyo tasavvuri va tanlangan yodgorliklarni aks ettiradi","Ha, barcha davr va qit’alardagi inshootlarni qamrab oladi","Ha, u zamonaviy xalqaro tanlov natijasidir","Yo‘q, unda hech qanday tarixiy bino yo‘q"],a:0,e:"Ro‘yxat qadimgi davrda shakllangan bo‘lib, o‘sha davr geografik va madaniy qarashlarini aks ettiradi."},
{t:"Qadimgi dunyoning yetti mo‘jizasi",d:"Qiyin",q:"Giza piramidasining qadimgi mo‘jizalar orasida alohida o‘rni nimada?",o:["U ro‘yxatdagi eng qadimgi inshoot bo‘lib, hozirgacha saqlangan","U eng yangi dengiz porti bo‘lgan","U faqat yog‘ochdan qurilgan","U Buyuk Ipak yo‘li karvonsaroyi bo‘lgan"],a:0,e:"Giza piramidasi qadimgi mo‘jizalarning eng qadimiysi va saqlanib qolgan yagona namunasidir."},

{t:"Buyuk Ipak yo‘li",d:"Oson",q:"Buyuk Ipak yo‘li orqali qaysi mahsulot mashhur bo‘lgan?",o:["Ipak","Kompyuter","Neft mahsulotlari","Plastmassa"],a:0,e:"Ipak bu savdo yo‘llari tizimining nomlanishiga sabab bo‘lgan mashhur mahsulotdir."},
{t:"Buyuk Ipak yo‘li",d:"Oson",q:"Buyuk Ipak yo‘li asosan qaysi transport vositasi bilan bog‘liq?",o:["Karvonlar va tuyalar","Samolyotlar","Poyezdlar","Avtomobillar"],a:0,e:"Quruqlikdagi savdoda yuklar ko‘pincha karvonlar, jumladan tuyalar orqali tashilgan."},
{t:"Buyuk Ipak yo‘li",d:"Qiyin",q:"Buyuk Ipak yo‘li shaharlarining rivojlanishida karvonsaroylar qanday vazifa bajargan?",o:["Savdogar va karvonlar uchun tunash, dam olish va savdo xizmatlarini ta’minlagan","Faqat hukmdorlar toj kiyadigan joy bo‘lgan","Kemalarni ta’mirlash uchun dengiz bandargohi bo‘lgan","Faqat ibodat marosimlari uchun qurilgan"],a:0,e:"Karvonsaroylar uzoq masofali savdo va sayohat uchun muhim infratuzilma edi."},
{t:"Buyuk Ipak yo‘li",d:"Qiyin",q:"Ipak yo‘li orqali madaniy almashinuv sodir bo‘lganini qaysi holat yaxshi ko‘rsatadi?",o:["Turli hududlarda dinlar, san’at uslublari va bilimlarning tarqalishi","Faqat bir xil mahsulotning bir shaharda qolishi","Barcha xalqlarning o‘zaro aloqani to‘xtatishi","Savdogarlarning faqat bitta tilda gaplashishi"],a:0,e:"Savdo yo‘llari nafaqat mahsulot, balki g‘oya va madaniyatlarning ham tarqalishiga yordam bergan."},

{t:"Yangi dengiz savdo yo‘llari",d:"Oson",q:"Yangi dengiz savdo yo‘llari qaysi transport orqali ochilgan?",o:["Kemalar","Tuyalar","Chana va aravalar","Piyoda karvonlar"],a:0,e:"Yangi dengiz yo‘llari kemalar orqali amalga oshirilgan uzoq masofali sayohatlar bilan bog‘liq."},
{t:"Yangi dengiz savdo yo‘llari",d:"Oson",q:"Yevropalik dengizchilar yangi yo‘llarni nima maqsadda izlagan?",o:["Sharq bilan savdoni qulaylashtirish uchun","Muzeylar qurish uchun","Tosh qurollar yasash uchun","Qadimgi g‘orlarni topish uchun"],a:0,e:"Sharq mahsulotlariga talab va savdo yo‘llarini kengaytirish istagi muhim sabab bo‘lgan."},
{t:"Yangi dengiz savdo yo‘llari",d:"Qiyin",q:"Yangi dengiz yo‘llari ochilishi natijasida qaysi o‘zgarish yuz berdi?",o:["Jahon savdo aloqalarining yo‘nalishlari va markazlari o‘zgara boshladi","Barcha savdo yo‘llari birdaniga yo‘qoldi","Dengiz savdosi butunlay to‘xtadi","Quruqlikdagi barcha shaharlar bo‘shab qoldi"],a:0,e:"Dengiz savdosining kengayishi xalqaro savdo geografiyasiga va ayrim savdo markazlarining mavqeiga ta’sir ko‘rsatdi."},
{t:"Yangi dengiz savdo yo‘llari",d:"Qiyin",q:"Yangi dengiz yo‘llari ochilishi bilan quruqlikdagi savdo yo‘llari haqida qaysi fikr to‘g‘ri?",o:["Ular darhol butunlay yo‘qolmagan, ammo ayrim yo‘nalishlarning ahamiyati o‘zgargan","Ular o‘sha zahoti barcha hududlarda taqiqlangan","Ular hech qachon mavjud bo‘lmagan","Ular faqat samolyotlar uchun ishlatilgan"],a:0,e:"Dengiz savdosi kengaygan bo‘lsa-da, quruqlik yo‘llari ham turli davrlarda faoliyatini davom ettirgan."}
];

const questionBank = [...baseQuestions, ...extraQuestions];
const rooms = new Map();
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const allowedDifficulties = ["Oson", "O‘rta", "Qiyin"];
const allowedTopics = [...new Set(questionBank.map(q=>q.t))];
function makeCode() {
  let code;
  do { code = Array.from({length:6},()=>alphabet[Math.floor(Math.random()*alphabet.length)]).join(""); }
  while(rooms.has(code));
  return code;
}
function shuffle(list) {
  const a=[...list];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function safePlayers(room) {
  return [...room.players.values()].map(p=>({id:p.id,name:p.name,score:p.score,ready:p.ready,answered:!!p.answers[room.questionIndex]}));
}
function roomState(room) {
  return {code:room.code,players:safePlayers(room),status:room.status,maxPlayers:room.maxPlayers,
    difficulty:room.difficulty,topics:room.topics,questionSeconds:room.questionSeconds,questionIndex:room.questionIndex,total:room.questions.length,hostId:room.host};
}
function broadcast(room){io.to(room.code).emit("room-update",roomState(room));}
function clearRoundTimer(room){
  if(room.timerHandle){clearInterval(room.timerHandle);room.timerHandle=null;}
}
function completeRound(room){
  if(room.roundCompleted)return;
  room.roundCompleted=true;
  clearRoundTimer(room);
  const q=room.questions[room.questionIndex];
  const players=[...room.players.values()];
  io.to(room.code).emit("round-complete",{correctIndex:q.a,explanation:q.e,scores:players.map(x=>({id:x.id,name:x.name,score:x.score})).sort((a,b)=>b.score-a.score),timedOut:players.filter(x=>x.answers[room.questionIndex]?.choice===null).length});
}
function startRoundTimer(room){
  clearRoundTimer(room);
  room.roundCompleted=false;
  room.deadline=Date.now()+room.questionSeconds*1000;
  const tick=()=>{
    const remaining=Math.max(0,Math.ceil((room.deadline-Date.now())/1000));
    io.to(room.code).emit("timer-tick",{remaining,total:room.questionSeconds});
    if(remaining<=0){
      for(const p of room.players.values()){
        if(p.answers[room.questionIndex]===undefined)p.answers[room.questionIndex]={choice:null,correct:false};
      }
      const players=[...room.players.values()];
      io.to(room.code).emit("answer-progress",{answered:players.filter(x=>x.answers[room.questionIndex]!==undefined).length,total:players.length});
      completeRound(room);
    }
  };
  tick();
  room.timerHandle=setInterval(tick,1000);
}
function sendQuestion(room){
  const q=room.questions[room.questionIndex];
  io.to(room.code).emit("question",{index:room.questionIndex,total:room.questions.length,topic:q.t,difficulty:q.d||room.difficulty,question:q.q,options:q.o,seconds:room.questionSeconds});
  startRoundTimer(room);
}
function finish(room){
  clearRoundTimer(room);
  room.status="finished";
  const results=[...room.players.values()].map(p=>({id:p.id,name:p.name,score:p.score,correct:p.correct,answers:p.answers}))
    .sort((a,b)=>b.score-a.score);
  io.to(room.code).emit("game-finished",{results,total:room.questions.length});
  broadcast(room);
}
io.on("connection",socket=>{
  socket.on("create-room",({name,maxPlayers,difficulty,topics,questionSeconds},cb)=>{
    name=String(name||"").trim().slice(0,24);
    if(!name)return cb?.({error:"Ismingizni kiriting."});
    maxPlayers=Math.max(2,Math.min(500,Number(maxPlayers)||100));
    difficulty=allowedDifficulties.includes(difficulty)?difficulty:"O‘rta";
    topics=Array.isArray(topics)?topics.filter(t=>allowedTopics.includes(t)):[];
    if(!topics.length)topics=[...allowedTopics];
    let selected=shuffle(questionBank.filter(q=>(!q.d||q.d===difficulty)&&topics.includes(q.t)));
    if(!selected.length)selected=shuffle(questionBank.filter(q=>topics.includes(q.t)));
    if(!selected.length)return cb?.({error:"Tanlangan mavzular uchun savollar topilmadi. Boshqa mavzuni tanlang."});
    const code=makeCode();
    questionSeconds=[10,15,20,30,45,60].includes(Number(questionSeconds))?Number(questionSeconds):20;
    const room={code,host:socket.id,players:new Map(),status:"waiting",questionIndex:0,maxPlayers,difficulty,topics,questions:selected,questionSeconds,timerHandle:null,roundCompleted:false,createdAt:Date.now()};
    room.players.set(socket.id,{id:socket.id,name,score:0,correct:0,ready:false,answers:[]});
    rooms.set(code,room);socket.join(code);socket.data.room=code;cb?.({code});broadcast(room);
  });
  socket.on("join-room",({name,code},cb)=>{
    name=String(name||"").trim().slice(0,24);code=String(code||"").trim().toUpperCase();
    const room=rooms.get(code);
    if(!name)return cb?.({error:"Ismingizni kiriting."});
    if(!room)return cb?.({error:"Bunday xona kodi topilmadi."});
    if(room.status!=="waiting")return cb?.({error:"Bu o‘yin allaqachon boshlangan."});
    if(room.players.size>=room.maxPlayers)return cb?.({error:"Xona to‘la."});
    if([...room.players.values()].some(p=>p.name.toLowerCase()===name.toLowerCase()))return cb?.({error:"Bu ism band. Boshqa ism tanlang."});
    room.players.set(socket.id,{id:socket.id,name,score:0,correct:0,ready:false,answers:[]});
    socket.join(code);socket.data.room=code;cb?.({code});broadcast(room);
  });
  socket.on("ready",cb=>{
    const room=rooms.get(socket.data.room);if(!room||room.status!=="waiting")return;
    const p=room.players.get(socket.id);if(!p)return;p.ready=true;broadcast(room);cb?.({ok:true});
  });
  socket.on("start-game",cb=>{
    const room=rooms.get(socket.data.room);
    if(!room||room.status!=="waiting"||socket.id!==room.host)return cb?.({error:"Faqat xona egasi boshlashi mumkin."});
    if(room.players.size<2)return cb?.({error:"Boshlash uchun kamida 2 kishi kerak."});
    room.status="playing";room.questionIndex=0;broadcast(room);sendQuestion(room);cb?.({ok:true});
  });
  socket.on("submit-answer",({choice},cb)=>{
    const room=rooms.get(socket.data.room);if(!room||room.status!=="playing")return;
    const p=room.players.get(socket.id);if(!p||p.answers[room.questionIndex]!==undefined)return cb?.({error:"Javobingiz allaqachon qabul qilingan."});
    const q=room.questions[room.questionIndex];
    if(!Number.isInteger(choice)||choice<0||choice>3)return cb?.({error:"Javob varianti noto‘g‘ri."});
    const correct=choice===q.a;p.answers[room.questionIndex]={choice,correct};
    if(correct){p.score++;p.correct++;}
    cb?.({accepted:true,correct});
    const players=[...room.players.values()];
    io.to(room.code).emit("answer-progress",{answered:players.filter(x=>x.answers[room.questionIndex]!==undefined).length,total:players.length});
    if(players.every(x=>x.answers[room.questionIndex]!==undefined))completeRound(room);
  });
  socket.on("next-question",cb=>{
    const room=rooms.get(socket.data.room);
    if(!room||room.status!=="playing"||socket.id!==room.host)return cb?.({error:"Faqat xona egasi davom ettirishi mumkin."});
    if(![...room.players.values()].every(x=>x.answers[room.questionIndex]!==undefined))return cb?.({error:"Hamma javob berishini kuting."});
    room.questionIndex++;
    if(room.questionIndex>=room.questions.length)finish(room);
    else{broadcast(room);sendQuestion(room);}
    cb?.({ok:true});
  });
  socket.on("disconnect",()=>{
    const code=socket.data.room,room=rooms.get(code);if(!room)return;
    room.players.delete(socket.id);
    if(room.players.size===0){clearRoundTimer(room);rooms.delete(code);return;}
    if(room.host===socket.id){room.host=[...room.players.keys()][0];io.to(code).emit("host-changed",room.host);}
    broadcast(room);
    if(room.status==="playing"){io.to(code).emit("player-left",{count:room.players.size});if([...room.players.values()].every(x=>x.answers[room.questionIndex]!==undefined))completeRound(room);}
  });
});
server.listen(PORT,()=>console.log(`Double Ta'lim running on ${PORT}`));
