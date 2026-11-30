// Catholic content for My Daily Journal.
// Prayers are the Church's traditional approved prayers (English and the common Filipino versions).
// Teaching summaries are short and point to the Catechism of the Catholic Church (CCC)
// paragraph numbers, so anything here can be checked against the real text on vatican.va.
// Calendar rules follow the General Roman Calendar and the Philippine (CBCP) norms.

const CCC_URL = "https://www.vatican.va/archive/ENG0015/_INDEX.HTM";

// ---------------- Prayers ----------------
const PRAYERS = {
  sign: { name:{en:"Sign of the Cross",tl:"Tanda ng Krus"},
    en:"In the name of the Father, and of the Son, and of the Holy Spirit. Amen.",
    tl:"Sa ngalan ng Ama, at ng Anak, at ng Espiritu Santo. Amen." },
  ourFather: { name:{en:"Our Father",tl:"Ama Namin"},
    en:`Our Father, who art in heaven,
hallowed be thy name;
thy kingdom come,
thy will be done on earth as it is in heaven.
Give us this day our daily bread,
and forgive us our trespasses,
as we forgive those who trespass against us;
and lead us not into temptation,
but deliver us from evil. Amen.`,
    tl:`Ama namin, sumasalangit Ka,
sambahin ang ngalan Mo.
Mapasaamin ang kaharian Mo.
Sundin ang loob Mo,
dito sa lupa para nang sa langit.
Bigyan Mo kami ngayon ng aming kakanin sa araw-araw.
At patawarin Mo kami sa aming mga sala,
para nang pagpapatawad namin sa nagkakasala sa amin.
At huwag Mo kaming ipahintulot sa tukso,
at iadya Mo kami sa lahat ng masama. Amen.` },
  hailMary: { name:{en:"Hail Mary",tl:"Aba Ginoong Maria"},
    en:`Hail Mary, full of grace, the Lord is with thee.
Blessed art thou among women,
and blessed is the fruit of thy womb, Jesus.
Holy Mary, Mother of God,
pray for us sinners,
now and at the hour of our death. Amen.`,
    tl:`Aba Ginoong Maria, napupuno ka ng grasya,
ang Panginoong Diyos ay sumasaiyo.
Bukod kang pinagpala sa babaeng lahat,
at pinagpala naman ang iyong anak na si Hesus.
Santa Maria, Ina ng Diyos,
ipanalangin mo kaming makasalanan,
ngayon at kung kami ay mamamatay. Amen.` },
  gloryBe: { name:{en:"Glory Be",tl:"Luwalhati"},
    en:`Glory be to the Father, and to the Son, and to the Holy Spirit.
As it was in the beginning, is now, and ever shall be,
world without end. Amen.`,
    tl:`Luwalhati sa Ama, at sa Anak, at sa Espiritu Santo.
Kapara noong unang-una, ngayon at magpakailanman,
at magpasawalang hanggan. Amen.` },
  creed: { name:{en:"Apostles' Creed",tl:"Sumasampalataya"},
    en:`I believe in God, the Father almighty, Creator of heaven and earth,
and in Jesus Christ, his only Son, our Lord,
who was conceived by the Holy Spirit, born of the Virgin Mary,
suffered under Pontius Pilate, was crucified, died and was buried;
he descended into hell; on the third day he rose again from the dead;
he ascended into heaven, and is seated at the right hand of God the Father almighty;
from there he will come to judge the living and the dead.
I believe in the Holy Spirit, the holy catholic Church,
the communion of saints, the forgiveness of sins,
the resurrection of the body, and life everlasting. Amen.`,
    tl:`Sumasampalataya ako sa Diyos Amang makapangyarihan sa lahat, na may gawa ng langit at lupa.
Sumasampalataya naman ako kay Hesukristo, iisang Anak ng Diyos, Panginoon nating lahat.
Nagkatawang-tao Siya lalang ng Espiritu Santo, ipinanganak ni Santa Mariang Birhen.
Pinagpakasakit ni Poncio Pilato, ipinako sa krus, namatay, inilibing.
Nanaog sa kinaroroonan ng mga yumao. Nang may ikatlong araw nabuhay na mag-uli.
Umakyat sa langit. Naluluklok sa kanan ng Diyos Amang makapangyarihan sa lahat.
Doon magmumulang paririto at huhukom sa nangabubuhay at nangamatay na tao.
Sumasampalataya naman ako sa Diyos Espiritu Santo,
sa banal na Simbahang Katolika, sa kasamahan ng mga banal,
sa kapatawaran ng mga kasalanan,
sa pagkabuhay na mag-uli ng nangamatay na tao,
at sa buhay na walang hanggan. Amen.` },
  fatima: { name:{en:"Fatima Prayer",tl:"Panalangin ng Fatima"},
    en:`O my Jesus, forgive us our sins, save us from the fires of hell;
lead all souls to heaven, especially those most in need of thy mercy. Amen.`,
    tl:`O Hesus ko, patawarin Mo kami sa aming mga sala.
Iligtas Mo kami sa apoy ng impiyerno.
Hanguin Mo ang mga kaluluwa sa purgatoryo,
lalo na yaong mga walang nakaaalala. Amen.` },
  hailHolyQueen: { name:{en:"Hail, Holy Queen",tl:"Aba Po, Santa Mariang Hari"},
    en:`Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope.
To thee do we cry, poor banished children of Eve.
To thee do we send up our sighs, mourning and weeping in this valley of tears.
Turn then, most gracious advocate, thine eyes of mercy toward us,
and after this our exile show unto us the blessed fruit of thy womb, Jesus.
O clement, O loving, O sweet Virgin Mary.
V. Pray for us, O holy Mother of God.
R. That we may be made worthy of the promises of Christ. Amen.`,
    tl:`Aba po, Santa Mariang Hari, Ina ng awa,
ikaw ang kabuhayan at katamisan; aba pinananaligan ka namin.
Ikaw nga ang tinatawagan namin, pinapanaw na taong anak ni Eva.
Ikaw rin ang pinagbubuntunghiningahan namin
sa aming pagtangis dini sa lupang bayang kahapis-hapis.
Ay aba, pintakasi ka namin, ilingon mo sa amin ang mga mata mong maawain;
at saka kung matapos yaring pagpanaw sa lupa,
ipakita mo sa amin ang iyong anak na si Hesus.
Santa Maria, Ina ng Diyos, maawain, maalam at matamis na Birhen.
V. Ipanalangin mo kami, O Santang Ina ng Diyos.
R. Nang kami'y maging dapat makinabang sa mga pangako ni Hesukristong Panginoon namin. Amen.` },
  morningOffering: { name:{en:"Morning Offering",tl:"Pag-aalay sa Umaga"},
    en:`O Jesus, through the Immaculate Heart of Mary,
I offer you my prayers, works, joys and sufferings of this day
for all the intentions of your Sacred Heart,
in union with the Holy Sacrifice of the Mass throughout the world,
in reparation for my sins,
and for the intentions of the Holy Father this month. Amen.`,
    tl:`O Hesus, sa pamamagitan ng Kalinis-linisang Puso ni Maria,
iniaalay ko sa Iyo ang aking mga dasal, gawain, kagalakan at pagdurusa sa araw na ito,
para sa lahat ng intensyon ng Iyong Kamahal-mahalang Puso,
kaisa ng Banal na Sakripisyo ng Misa sa buong mundo,
bilang bayad-puri sa aking mga kasalanan,
at para sa mga intensyon ng Santo Papa ngayong buwan. Amen.` },
  angelus: { name:{en:"The Angelus",tl:"Orasyon (Angelus)"},
    en:`V. The Angel of the Lord declared unto Mary,
R. And she conceived of the Holy Spirit.
Hail Mary…

V. Behold the handmaid of the Lord.
R. Be it done unto me according to thy word.
Hail Mary…

V. And the Word was made flesh,
R. And dwelt among us.
Hail Mary…

V. Pray for us, O holy Mother of God.
R. That we may be made worthy of the promises of Christ.

Let us pray: Pour forth, we beseech thee, O Lord, thy grace into our hearts;
that we, to whom the Incarnation of Christ, thy Son, was made known by the message of an angel,
may by his Passion and Cross be brought to the glory of his Resurrection.
Through the same Christ our Lord. Amen.`,
    tl:`V. Binati ng Anghel ng Panginoon si Santa Maria.
R. At siya'y naglihi lalang ng Espiritu Santo.
Aba Ginoong Maria…

V. Narito ang alipin ng Panginoon.
R. Maganap nawa sa akin ang wika Mo.
Aba Ginoong Maria…

V. At ang Verbo ay nagkatawang-tao.
R. At nakipamayan sa amin.
Aba Ginoong Maria…

V. Ipanalangin mo kami, Santang Ina ng Diyos.
R. Nang kami'y maging dapat makinabang sa mga pangako ni Hesukristong Panginoon namin.

Manalangin tayo: Panginoon, hinihiling naming ibuhos Mo ang Iyong grasya sa aming mga kaluluwa;
at kung paanong sa pagbati ng anghel ay nakilala namin ang pagkakatawang-tao ni Kristo na Iyong Anak,
sa pamamagitan ng Kanyang pasakit at krus ay makamtan namin ang kaluwalhatian ng muling pagkabuhay.
Sa pamamagitan din ni Kristong Panginoon namin. Amen.` },
  reginaCaeli: { name:{en:"Regina Caeli (Easter season)",tl:"Reyna ng Langit (Panahon ng Pagkabuhay)"},
    en:`Queen of Heaven, rejoice, alleluia.
For he whom you did merit to bear, alleluia,
has risen, as he said, alleluia.
Pray for us to God, alleluia.

V. Rejoice and be glad, O Virgin Mary, alleluia.
R. For the Lord has truly risen, alleluia.

Let us pray: O God, who gave joy to the world through the Resurrection of your Son,
our Lord Jesus Christ, grant, we pray, that through his Mother, the Virgin Mary,
we may obtain the joys of everlasting life. Through Christ our Lord. Amen.`,
    tl:`Reyna ng Langit, magalak ka, aleluya.
Sapagkat ang iyong ipinaglihi, aleluya,
ay muling nabuhay ayon sa Kanyang sinabi, aleluya.
Ipanalangin mo kami sa Diyos, aleluya.

V. Magalak ka at matuwa, O Birheng Maria, aleluya.
R. Sapagkat tunay na muling nabuhay ang Panginoon, aleluya.

Manalangin tayo: O Diyos, na sa muling pagkabuhay ng Iyong Anak na aming Panginoong Hesukristo
ay pinagkalooban Mo ng kagalakan ang sanlibutan, ipagkaloob Mo, sa pamamagitan ng Kanyang Inang Birheng Maria,
na kamtan namin ang kagalakan ng buhay na walang hanggan. Sa pamamagitan din ni Kristong aming Panginoon. Amen.` },
  contrition: { name:{en:"Act of Contrition",tl:"Pagsisisi (Act of Contrition)"},
    en:`O my God, I am heartily sorry for having offended you,
and I detest all my sins because of your just punishments,
but most of all because they offend you, my God,
who are all good and deserving of all my love.
I firmly resolve, with the help of your grace,
to sin no more and to avoid the near occasion of sin. Amen.`,
    tl:`Diyos ko, buong puso akong nagsisisi sa lahat ng aking mga kasalanan,
sapagkat dahil sa mga ito ay nararapat akong parusahan;
at higit sa lahat, sapagkat nasaktan ko Kayo, aking Diyos,
na lubos na mabuti at karapat-dapat ibigin nang higit sa lahat.
Matibay ang aking pasya, sa tulong ng Inyong grasya,
na hindi na magkasala at iwasan ang mga pagkakataong magdadala sa akin sa kasalanan. Amen.` },
  eternalFather: { name:{en:"Eternal Father",tl:"Amang Walang Hanggan"},
    en:`Eternal Father, I offer you the Body and Blood, Soul and Divinity
of your dearly beloved Son, our Lord Jesus Christ,
in atonement for our sins and those of the whole world.`,
    tl:`Amang Walang Hanggan, iniaalay ko sa Iyo ang Katawan at Dugo, Kaluluwa at Pagka-Diyos
ng Iyong pinakamamahal na Anak, ang aming Panginoong Hesukristo,
bilang pagbabayad-puri sa aming mga kasalanan at sa mga kasalanan ng buong mundo.` },
  sorrowfulPassion: { name:{en:"For the sake of His sorrowful Passion",tl:"Alang-alang sa Kanyang hapis na pagpapakasakit"},
    en:"For the sake of his sorrowful Passion, have mercy on us and on the whole world.",
    tl:"Alang-alang sa Kanyang hapis na pagpapakasakit, kaawaan Mo kami at ang buong mundo." },
  holyGod: { name:{en:"Holy God",tl:"Banal na Diyos"},
    en:"Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.",
    tl:"Banal na Diyos, Banal na Makapangyarihan, Banal na Walang Kamatayan, kaawaan Mo kami at ang buong mundo." },
  trust: { name:{en:"Jesus, I trust in you",tl:"Hesus, ako'y nananalig sa Iyo"},
    en:"Jesus, I trust in you.", tl:"Hesus, ako'y nananalig sa Iyo." },
  comeHolySpirit: { name:{en:"Come, Holy Spirit",tl:"Halina, Espiritu Santo"},
    en:`Come, Holy Spirit, fill the hearts of your faithful
and kindle in them the fire of your love.
V. Send forth your Spirit and they shall be created.
R. And you shall renew the face of the earth.`,
    tl:`Halina, Espiritu Santo, puspusin Mo ang puso ng Iyong mga anak,
at pag-alabin Mo sa kanila ang apoy ng Iyong pag-ibig.
V. Isugo Mo ang Iyong Espiritu at sila'y malilikha.
R. At Iyong babaguhin ang mukha ng sanlibutan.` },
  guardianAngel: { name:{en:"Guardian Angel Prayer",tl:"Panalangin sa Anghel Dela Guardia"},
    en:`Angel of God, my guardian dear,
to whom God's love commits me here,
ever this day be at my side,
to light and guard, to rule and guide. Amen.`,
    tl:`Anghel ng Diyos, aking tagatanod,
na sa akin ay itinalaga ng pag-ibig ng Diyos,
ngayong araw na ito ay samahan mo ako,
liwanagan, ingatan, pamahalaan at patnubayan. Amen.` }
};
const LIBRARY = ["sign","ourFather","hailMary","gloryBe","creed","morningOffering","angelus","reginaCaeli",
  "contrition","hailHolyQueen","fatima","comeHolySpirit","guardianAngel"];

// ---------------- Rosary ----------------
// Days follow St. John Paul II, Rosarium Virginis Mariae 38.
const MYSTERIES = {
  joyful:   { name:{en:"Joyful Mysteries",tl:"Mga Misteryo ng Tuwa"}, list:[
    {en:"The Annunciation",tl:"Ang Pagbati ng Anghel kay Maria"},
    {en:"The Visitation",tl:"Ang Pagdalaw ni Maria kay Elisabet"},
    {en:"The Nativity of Jesus",tl:"Ang Pagsilang kay Hesus"},
    {en:"The Presentation in the Temple",tl:"Ang Paghahain kay Hesus sa Templo"},
    {en:"The Finding of Jesus in the Temple",tl:"Ang Pagkatagpo kay Hesus sa Templo"}]},
  luminous: { name:{en:"Luminous Mysteries",tl:"Mga Misteryo ng Liwanag"}, list:[
    {en:"The Baptism of Jesus in the Jordan",tl:"Ang Pagbibinyag kay Hesus sa Ilog Jordan"},
    {en:"The Wedding at Cana",tl:"Ang Kasalan sa Cana"},
    {en:"The Proclamation of the Kingdom",tl:"Ang Pagpapahayag ng Kaharian ng Diyos"},
    {en:"The Transfiguration",tl:"Ang Pagbabagong-anyo ni Hesus"},
    {en:"The Institution of the Eucharist",tl:"Ang Pagtatatag ng Eukaristiya"}]},
  sorrowful: { name:{en:"Sorrowful Mysteries",tl:"Mga Misteryo ng Hapis"}, list:[
    {en:"The Agony in the Garden",tl:"Ang Pananalangin ni Hesus sa Halamanan"},
    {en:"The Scourging at the Pillar",tl:"Ang Paghampas kay Hesus na Nakagapos sa Haligi"},
    {en:"The Crowning with Thorns",tl:"Ang Pagpuputong ng Koronang Tinik"},
    {en:"The Carrying of the Cross",tl:"Ang Pagpapasan ng Krus"},
    {en:"The Crucifixion and Death of Jesus",tl:"Ang Pagpapako at Pagkamatay ni Hesus sa Krus"}]},
  glorious: { name:{en:"Glorious Mysteries",tl:"Mga Misteryo ng Luwalhati"}, list:[
    {en:"The Resurrection",tl:"Ang Muling Pagkabuhay ni Hesus"},
    {en:"The Ascension",tl:"Ang Pag-akyat ni Hesus sa Langit"},
    {en:"The Descent of the Holy Spirit",tl:"Ang Pagpanaog ng Espiritu Santo"},
    {en:"The Assumption of Mary",tl:"Ang Pag-akyat kay Maria sa Langit"},
    {en:"The Coronation of Mary",tl:"Ang Pagpuputong kay Maria bilang Reyna ng Langit at Lupa"}]}
};
// Sunday=0 … Saturday=6
const ROSARY_DAYS = ["glorious","joyful","sorrowful","glorious","luminous","sorrowful","joyful"];

function rosarySteps(set, onlyDecade){
  const S = [];
  const add = (key, n = 1, note) => S.push({ key, n, note });
  const decades = onlyDecade == null ? [0,1,2,3,4] : [onlyDecade];
  if (onlyDecade == null) {
    add("sign"); add("creed"); add("ourFather");
    add("hailMary", 3, {en:"For an increase of faith, hope and charity",tl:"Para sa paglago ng pananampalataya, pag-asa at pag-ibig"});
    add("gloryBe");
  } else add("sign");
  decades.forEach(i => {
    S.push({ mystery: true, set, i });
    add("ourFather"); add("hailMary", 10); add("gloryBe"); add("fatima");
  });
  if (onlyDecade == null) add("hailHolyQueen");
  add("sign");
  return S;
}
function chapletSteps(){
  const S = [];
  const add = (key, n = 1) => S.push({ key, n });
  add("sign"); add("ourFather"); add("hailMary"); add("creed");
  for (let i = 0; i < 5; i++) { add("eternalFather"); add("sorrowfulPassion", 10); }
  add("holyGod", 3); add("trust"); add("sign");
  return S;
}

// ---------------- Liturgical calendar ----------------
function easterOf(y){ // Anonymous Gregorian algorithm
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),
    g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,
    l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
    mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  return new Date(y,mo-1,da);
}
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const sameDay = (a,b) => a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate();
const dayNum = d => Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
function adventStart(y){ const xmas = new Date(y,11,25); const dow = xmas.getDay() || 7; return addDays(xmas, -dow-21); }
function baptismOfLord(y){ // Philippines: Epiphany on the Sunday between Jan 2 and Jan 8
  let ep = new Date(y,0,2); while (ep.getDay() !== 0) ep = addDays(ep,1);
  return ep.getDate() >= 7 ? addDays(ep,1) : addDays(ep,7);
}

const SEASON_TEXT = {
  advent:{ name:{en:"Advent",tl:"Adbiyento"}, color:"violet",
    en:"Prepare a place for Jesus in your heart: He came at Christmas, comes to us now, and will come again in glory (CCC 524).",
    tl:"Ihanda ang puso para kay Hesus: dumating Siya noong Pasko, dumarating Siya ngayon, at muling darating sa kaluwalhatian (CCC 524)." },
  christmas:{ name:{en:"Christmas Season",tl:"Panahon ng Pasko"}, color:"white",
    en:"God became one of us. The Word was made flesh so that we might share in God's own life (CCC 456–460).",
    tl:"Ang Diyos ay naging isa sa atin. Nagkatawang-tao ang Salita upang tayo'y makibahagi sa buhay ng Diyos (CCC 456–460)." },
  lent:{ name:{en:"Lent",tl:"Kuwaresma"}, color:"violet",
    en:"Forty days of prayer, fasting and almsgiving, turning back to God with all your heart (CCC 540, 1434–1438).",
    tl:"Apatnapung araw ng panalangin, pag-aayuno at pagkakawanggawa, bumabalik sa Diyos nang buong puso (CCC 540, 1434–1438)." },
  triduum:{ name:{en:"Easter Triduum",tl:"Banal na Tatlong Araw"}, color:"red",
    en:"The holiest days of the year: Jesus' Last Supper, Passion, death and Resurrection (CCC 1168).",
    tl:"Ang pinakabanal na mga araw ng taon: ang Huling Hapunan, Pagpapakasakit, Kamatayan at Muling Pagkabuhay ni Hesus (CCC 1168)." },
  easter:{ name:{en:"Easter Season",tl:"Panahon ng Pagkabuhay"}, color:"white",
    en:"Christ is risen! Fifty days of joy, ending with the coming of the Holy Spirit at Pentecost (CCC 638, 1169).",
    tl:"Si Kristo ay nabuhay! Limampung araw ng kagalakan hanggang sa pagdating ng Espiritu Santo sa Pentekostes (CCC 638, 1169)." },
  ordinary:{ name:{en:"Ordinary Time",tl:"Karaniwang Panahon"}, color:"green",
    en:"Growing day by day as a disciple, walking with Jesus in ordinary life (CCC 1163–1173).",
    tl:"Paglago araw-araw bilang alagad, kasama si Hesus sa karaniwang buhay (CCC 1163–1173)." }
};
const COLORS = { violet:"#6b4a9e", white:"#d9c27a", green:"#4f8a5b", red:"#b8382f", rose:"#d97a9a" };
const COLOR_NAME = { violet:{en:"Violet",tl:"Lila"}, white:{en:"White",tl:"Puti"}, green:{en:"Green",tl:"Berde"},
  red:{en:"Red",tl:"Pula"}, rose:{en:"Rose",tl:"Rosas"} };

// litTitle: the day's title from the readings feed (e.g. "Saint Andrew, apostle - Feast"), if known
function liturgicalDay(d, litTitle = ""){
  const y = d.getFullYear();
  const easter = easterOf(y), ash = addDays(easter,-46), palm = addDays(easter,-7),
        holyThu = addDays(easter,-3), goodFri = addDays(easter,-2), holySat = addDays(easter,-1),
        pentecost = addDays(easter,49), adv = adventStart(y), bapt = baptismOfLord(y);
  const n = dayNum(d);
  let season;
  if (n >= dayNum(adv) && n < dayNum(new Date(y,11,25))) season = "advent";
  else if (n >= dayNum(new Date(y,11,25)) || n <= dayNum(bapt)) season = "christmas";
  else if (n >= dayNum(ash) && n < dayNum(holyThu)) season = "lent";
  else if (n >= dayNum(holyThu) && n < dayNum(easter)) season = "triduum";
  else if (n >= dayNum(easter) && n <= dayNum(pentecost)) season = "easter";
  else season = "ordinary";

  let color = SEASON_TEXT[season].color;
  if (season === "triduum") color = sameDay(d,holyThu) ? "white" : sameDay(d,goodFri) ? "red" : "violet";
  if (sameDay(d, addDays(adv,14)) || sameDay(d, addDays(easter,-21))) color = "rose"; // Gaudete & Laetare Sundays
  if (sameDay(d,palm) || sameDay(d,pentecost)) color = "red";
  // Saints' days and feasts take their own color (in Lent only solemnities and feasts do)
  const t = litTitle.toLowerCase();
  const ranked = /solemnity|feast|memorial/.test(t);
  if (ranked && !(season === "lent" && /memorial/.test(t) && !/solemnity|feast/.test(t)) && season !== "triduum") {
    const red = /martyr|apostle|evangelist|passion|exaltation|holy cross|innocents|beheading|pentecost/.test(t)
             && !/john, apostle|conversion|chair of|thomas aquinas/.test(t);
    color = red ? "red" : "white";
  }

  // Philippine holy days of obligation (CBCP): all Sundays, Jan 1, Dec 8, Dec 25
  const m = d.getMonth()+1, day = d.getDate(), dow = d.getDay();
  const obligation = dow === 0 || (m===1&&day===1) || (m===12&&day===8) || (m===12&&day===25);

  const notes = [];
  if (obligation) notes.push({ icon:"⛪", en:"Day of obligation: go to Mass today (CCC 2180–2181).",
    tl:"Araw ng obligasyon: magsimba ngayon (CCC 2180–2181)." });
  if (sameDay(d,ash) || sameDay(d,goodFri)) notes.push({ icon:"🍞",
    en:"Day of fasting and abstinence. Ages 18–59: one full meal and two small ones that together are less than a full meal. Ages 14 and up: no meat (Canons 1251–1252).",
    tl:"Araw ng pag-aayuno at abstinensya. Edad 18–59: isang buong kain at dalawang maliit na kain na pinagsama ay mas kaunti sa isang buong kain. Edad 14 pataas: walang karne (Canons 1251–1252)." });
  else if (dow === 5) notes.push(season === "lent"
    ? { icon:"🐟", en:"Friday of Lent: abstain from meat (age 14 and up), in memory of Jesus' death (Canon 1251).",
        tl:"Biyernes ng Kuwaresma: huwag kumain ng karne (edad 14 pataas), bilang pag-alala sa pagkamatay ni Hesus (Canon 1251)." }
    : (!(/solemnity/.test(t) || (obligation && dow !== 0) || (n > dayNum(easter) && n < dayNum(easter) + 7)) ? { icon:"✝️", en:"Friday is a day of penance (Canon 1250). Make a small sacrifice for Jesus: skip meat, a snack, or social media, or do an act of charity. Ask your parish for local norms.",
        tl:"Ang Biyernes ay araw ng pagpepenitensya (Canon 1250). Mag-alay ng maliit na sakripisyo kay Hesus: huwag kumain ng karne o meryenda, magbawas ng social media, o gumawa ng kabutihan. Alamin sa parokya ang lokal na alituntunin." } : null));
  if (m === 12 && day >= 16 && day <= 24) notes.push({ icon:"🏮",
    en:`Simbang Gabi, Mass ${day-15} of 9: the novena of dawn (or evening) Masses preparing for Christmas.`,
    tl:`Simbang Gabi, ika-${day-15} sa 9 na Misa: nobena ng mga Misa sa madaling-araw (o gabi) bilang paghahanda sa Pasko.` });
  if (dow === 5 && day <= 7) notes.push({ icon:"❤️", en:"First Friday: a beloved devotion to the Sacred Heart. Go to Mass and receive Communion if you can.",
    tl:"Unang Biyernes: debosyon sa Kamahal-mahalang Puso ni Hesus. Magsimba at mangumunyon kung kaya." });
  if (dow === 6 && day <= 7) notes.push({ icon:"🌹", en:"First Saturday: a devotion to the Immaculate Heart of Mary. Pray the Rosary today.",
    tl:"Unang Sabado: debosyon sa Kalinis-linisang Puso ni Maria. Magdasal ng Rosaryo ngayon." });
  if (season === "easter" && sameDay(d,easter)) notes.push({ icon:"🕊️",
    en:"Receive Holy Communion at least once during the Easter season (Canon 920).",
    tl:"Tumanggap ng Banal na Komunyon kahit minsan sa Panahon ng Pagkabuhay (Canon 920)." });
  return { season, color, obligation, notes: notes.filter(Boolean),
    isEaster: season === "easter", seasonText: SEASON_TEXT[season] };
}

// ---------------- Virtue of the day ----------------
const VIRTUES = [
  {en:"Humility",tl:"Kababaang-loob",p:{en:"Let someone else have the credit today, and thank God for your gifts.",tl:"Hayaang iba ang mapuri ngayon, at magpasalamat sa Diyos sa iyong mga biyaya."}},
  {en:"Patience",tl:"Pagtitiyaga",p:{en:"When something annoys you, pause, breathe, and offer it to Jesus.",tl:"Kapag may nakakainis, huminto, huminga, at ialay ito kay Hesus."}},
  {en:"Charity",tl:"Pag-ibig sa kapwa",p:{en:"Do one kind thing today that nobody will thank you for.",tl:"Gumawa ng isang kabutihan ngayon na walang magpapasalamat sa iyo."}},
  {en:"Gratitude",tl:"Pasasalamat",p:{en:"Say \"thank you, Lord\" for three small things before you sleep.",tl:"Magsabi ng \"Salamat, Panginoon\" para sa tatlong maliliit na bagay bago matulog."}},
  {en:"Forgiveness",tl:"Pagpapatawad",p:{en:"Pray by name for someone who hurt you.",tl:"Ipagdasal sa pangalan ang taong nakasakit sa iyo."}},
  {en:"Temperance",tl:"Pagpipigil",p:{en:"Say no to one small extra: a snack, a scroll, a purchase.",tl:"Tumanggi sa isang maliit na sobra: meryenda, pag-scroll, o pagbili."}},
  {en:"Prudence",tl:"Kahinahunan",p:{en:"Before a decision today, ask: what would Jesus want here?",tl:"Bago magpasya ngayon, itanong: ano ang nais ni Hesus dito?"}},
  {en:"Justice",tl:"Katarungan",p:{en:"Give each person what is due: honest work, fair words, kept promises.",tl:"Ibigay sa bawat isa ang nararapat: tapat na trabaho, makatarungang salita, tinutupad na pangako."}},
  {en:"Fortitude",tl:"Katatagan",p:{en:"Do the hard thing you've been avoiding, and ask God for strength.",tl:"Gawin ang mahirap na bagay na iniiwasan mo, at humingi ng lakas sa Diyos."}},
  {en:"Faith",tl:"Pananampalataya",p:{en:"In a worry today, whisper: \"Jesus, I trust in you.\"",tl:"Sa gitna ng alalahanin, ibulong: \"Hesus, ako'y nananalig sa Iyo.\""}},
  {en:"Hope",tl:"Pag-asa",p:{en:"Remember: God is not finished with you. Encourage someone who is down.",tl:"Tandaan: hindi pa tapos ang Diyos sa iyo. Palakasin ang loob ng taong nalulungkot."}},
  {en:"Kindness",tl:"Kabaitan",p:{en:"Speak gently, especially at home.",tl:"Magsalita nang malumanay, lalo na sa bahay."}},
  {en:"Chastity",tl:"Kalinisan",p:{en:"Guard your eyes and thoughts. Choose what is pure and good.",tl:"Ingatan ang mga mata at isip. Piliin ang malinis at mabuti."}},
  {en:"Generosity",tl:"Kagandahang-loob",p:{en:"Share something today: time, food, money, or attention.",tl:"Magbahagi ngayon: oras, pagkain, pera, o atensyon."}},
  {en:"Obedience",tl:"Pagsunod",p:{en:"Do what is asked of you cheerfully, without complaining.",tl:"Gawin nang masaya ang ipinagagawa sa iyo, nang hindi nagrereklamo."}},
  {en:"Honesty",tl:"Katapatan",p:{en:"Tell the truth today, even in small things.",tl:"Magsabi ng totoo ngayon, kahit sa maliliit na bagay."}},
  {en:"Diligence",tl:"Kasipagan",p:{en:"Do your work well, as an offering to God (Col 3:23).",tl:"Gawin nang mabuti ang trabaho bilang alay sa Diyos (Col 3:23)."}},
  {en:"Meekness",tl:"Kaamuan",p:{en:"Don't argue to win. Listen first.",tl:"Huwag makipagtalo para lang manalo. Makinig muna."}},
  {en:"Silence",tl:"Katahimikan",p:{en:"Take two minutes of quiet with God, phone away.",tl:"Maglaan ng dalawang minutong katahimikan kasama ang Diyos, nakatabi ang cellphone."}},
  {en:"Joy",tl:"Kagalakan",p:{en:"Smile at someone today. Joy is a fruit of the Holy Spirit (Gal 5:22).",tl:"Ngumiti sa isang tao ngayon. Ang kagalakan ay bunga ng Espiritu Santo (Gal 5:22)."}}
];
const virtueFor = d => VIRTUES[((dayNum(d) % VIRTUES.length) + VIRTUES.length) % VIRTUES.length];

// ---------------- Know your faith: one Catechism topic per day ----------------
const PILLARS = { creed:{en:"The Creed · What we believe",tl:"Ang Kredo · Ang ating pinananampalatayanan"},
  sacr:{en:"The Sacraments · How we receive grace",tl:"Ang mga Sakramento · Paano tayo tumatanggap ng grasya"},
  life:{en:"Life in Christ · How we live",tl:"Buhay kay Kristo · Paano tayo namumuhay"},
  prayer:{en:"Prayer · How we pray",tl:"Panalangin · Paano tayo nananalangin"} };
const TOPICS = [
  ["creed","Made for God","Nilikha para sa Diyos","27–30","The desire for God is written in every human heart, because we were created by God and for God. Only in Him do we find the truth and happiness we keep looking for.","Nakasulat sa puso ng bawat tao ang pagnanais sa Diyos, sapagkat nilikha tayo ng Diyos at para sa Diyos. Sa Kanya lamang natin matatagpuan ang katotohanan at kaligayahang lagi nating hinahanap."],
  ["creed","God reveals Himself","Ipinakikilala ng Diyos ang Sarili","50–53, 65","Out of love, God made Himself known to us step by step, and fully in Jesus Christ, His Word made flesh. In Jesus, God has said everything.","Dahil sa pag-ibig, ipinakilala ng Diyos ang Kanyang sarili nang paunti-unti, at lubos kay Hesukristo, ang Salitang nagkatawang-tao. Kay Hesus, nasabi na ng Diyos ang lahat."],
  ["creed","Scripture and Tradition","Banal na Kasulatan at Tradisyon","80–87","God's Word comes to us through Sacred Scripture and Sacred Tradition, one deposit of faith. The Magisterium, the Pope and the bishops in communion with him, serves that Word by interpreting it faithfully.","Dumarating sa atin ang Salita ng Diyos sa pamamagitan ng Banal na Kasulatan at Banal na Tradisyon, iisang kayamanan ng pananampalataya. Ang Magisterium, ang Santo Papa at mga obispong kaisa niya, ay naglilingkod sa Salitang ito sa tapat na pagpapaliwanag."],
  ["creed","The Holy Trinity","Ang Banal na Santatlo","232–237, 253–256","There is one God in three Persons: Father, Son and Holy Spirit. This is the central mystery of our faith, and every Christian life begins with it in Baptism.","Iisa ang Diyos sa tatlong Persona: Ama, Anak at Espiritu Santo. Ito ang pinakaubod na misteryo ng ating pananampalataya, at dito nagsisimula ang buhay Kristiyano sa Binyag."],
  ["creed","Jesus, true God and true man","Si Hesus, tunay na Diyos at tunay na tao","464–469","Jesus Christ is one divine Person with two natures. He is fully God and fully human, like us in all things but sin.","Si Hesukristo ay iisang banal na Persona na may dalawang kalikasan. Siya ay lubos na Diyos at lubos na tao, katulad natin sa lahat maliban sa kasalanan."],
  ["creed","The Cross and the Resurrection","Ang Krus at ang Muling Pagkabuhay","599–605, 638–655","Jesus freely gave His life on the Cross to save us from sin, and He truly rose from the dead. His Resurrection is the crowning truth of our faith.","Kusang-loob na inialay ni Hesus ang Kanyang buhay sa Krus upang iligtas tayo sa kasalanan, at Siya ay tunay na nabuhay na mag-uli. Ang Kanyang Muling Pagkabuhay ang pinakarurok na katotohanan ng ating pananampalataya."],
  ["creed","The Holy Spirit","Ang Espiritu Santo","683–747","The Holy Spirit is God, the Lord and giver of life. He lives in us from Baptism, helps us pray, and makes us holy.","Ang Espiritu Santo ay Diyos, ang Panginoon at nagbibigay-buhay. Nananahan Siya sa atin mula sa Binyag, tumutulong sa ating manalangin, at nagpapabanal sa atin."],
  ["creed","The Church","Ang Simbahan","748–870","The Church is the Body of Christ and the People of God. She is one, holy, catholic and apostolic, founded by Jesus on Peter and the Apostles.","Ang Simbahan ay ang Katawan ni Kristo at Bayan ng Diyos. Siya ay iisa, banal, katolika at apostolika, itinatag ni Hesus kay Pedro at sa mga Apostol."],
  ["creed","Mary, Mother of God","Si Maria, Ina ng Diyos","484–511, 963–975","Mary is truly the Mother of God, ever-virgin, conceived without sin, and assumed into heaven. She is our Mother too, and always leads us to her Son.","Si Maria ay tunay na Ina ng Diyos, laging birhen, ipinaglihi nang walang kasalanan, at iniakyat sa langit. Siya rin ay ating Ina, at lagi tayong inaakay sa kanyang Anak."],
  ["creed","Heaven, purgatory, hell","Langit, purgatoryo, impiyerno","1020–1037","After death each person is judged. Heaven is perfect communion with God. Purgatory purifies those who die in God's friendship. Hell is freely choosing to be separated from Him forever.","Pagkamatay, hinuhusgahan ang bawat tao. Ang langit ay ganap na pakikiisa sa Diyos. Ang purgatoryo ay paglilinis sa mga namatay na kaibigan ng Diyos. Ang impiyerno ay malayang pagpili na mahiwalay sa Kanya magpakailanman."],
  ["sacr","Why sacraments?","Bakit may mga sakramento?","1113–1131","The seven sacraments are signs instituted by Christ that truly give the grace they signify. Through them Jesus touches our lives today.","Ang pitong sakramento ay mga tandang itinatag ni Kristo na tunay na nagbibigay ng grasyang isinasagisag nito. Sa pamamagitan nila, hinihipo ni Hesus ang ating buhay ngayon."],
  ["sacr","Baptism","Binyag","1213–1284","Baptism frees us from sin, makes us children of God and members of the Church, and leaves a permanent mark on the soul.","Pinalalaya tayo ng Binyag mula sa kasalanan, ginagawa tayong mga anak ng Diyos at kasapi ng Simbahan, at nag-iiwan ng permanenteng tatak sa kaluluwa."],
  ["sacr","Confirmation","Kumpil","1285–1321","Confirmation completes Baptism, strengthening us with the gifts of the Holy Spirit to live and witness to our faith.","Ginaganap ng Kumpil ang Binyag, pinalalakas tayo ng mga kaloob ng Espiritu Santo upang isabuhay at saksihan ang pananampalataya."],
  ["sacr","The Eucharist","Ang Eukaristiya","1322–1419","The Eucharist is the source and summit of Christian life. Under the appearance of bread and wine, Jesus is truly present: Body, Blood, Soul and Divinity.","Ang Eukaristiya ang bukal at rurok ng buhay Kristiyano. Sa anyo ng tinapay at alak, tunay na naroroon si Hesus: Katawan, Dugo, Kaluluwa at Pagka-Diyos."],
  ["sacr","Sunday Mass","Ang Misa tuwing Linggo","2174–2183","Sunday is the Lord's Day, the day of the Resurrection. The faithful are obliged to take part in Mass on Sundays and holy days of obligation.","Ang Linggo ay Araw ng Panginoon, araw ng Muling Pagkabuhay. Obligasyon ng mga mananampalataya ang makibahagi sa Misa tuwing Linggo at mga pistang pangilin."],
  ["sacr","Confession","Kumpisal","1422–1498","In the Sacrament of Reconciliation, Jesus forgives our sins through the priest and restores us to grace. Mortal sins must be confessed, and confessing everyday faults is strongly recommended.","Sa Sakramento ng Pakikipagkasundo, pinatatawad ni Hesus ang ating mga kasalanan sa pamamagitan ng pari at ibinabalik tayo sa grasya. Dapat ikumpisal ang mabibigat na kasalanan, at lubos ding iminumungkahi ang pagkumpisal ng maliliit na pagkukulang."],
  ["sacr","Anointing of the Sick","Pagpapahid ng Langis sa Maysakit","1499–1532","Those who are seriously ill or elderly can receive this sacrament for strength, peace, forgiveness, and sometimes healing.","Ang mga may malubhang sakit o matatanda ay maaaring tumanggap ng sakramentong ito para sa lakas, kapayapaan, kapatawaran, at kung minsan ay kagalingan."],
  ["sacr","Holy Orders","Banal na Orden","1536–1600","Through Holy Orders, bishops, priests and deacons are consecrated to serve the Church in the name of Christ.","Sa pamamagitan ng Banal na Orden, ang mga obispo, pari at diyakono ay itinatalaga upang maglingkod sa Simbahan sa ngalan ni Kristo."],
  ["sacr","Matrimony","Kasal","1601–1666","Christian marriage is a lifelong covenant between a man and a woman, open to children, and a living sign of Christ's love for His Church.","Ang Kristiyanong kasal ay panghabambuhay na tipan ng isang lalaki at isang babae, bukas sa pagkakaroon ng anak, at buhay na tanda ng pag-ibig ni Kristo sa Kanyang Simbahan."],
  ["sacr","Sacramentals and devotions","Mga sakramental at debosyon","1667–1679","Blessings, holy water, rosaries and popular devotions prepare us to receive grace. They are good when they lead us to Christ and the sacraments.","Ang mga bendisyon, agua bendita, rosaryo at mga debosyon ay naghahanda sa atin na tumanggap ng grasya. Mabuti ang mga ito kapag inaakay tayo kay Kristo at sa mga sakramento."],
  ["life","Your dignity","Ang iyong dangal","1700–1709","You are made in the image of God, with a soul, a mind and free will. Your life is called to holiness and to everlasting happiness with God.","Ikaw ay nilikha sa larawan ng Diyos, may kaluluwa, isip at malayang kalooban. Ang iyong buhay ay tinatawag sa kabanalan at sa walang hanggang kaligayahan kasama ang Diyos."],
  ["life","The Beatitudes","Ang mga Mapapalad","1716–1729","Jesus' Beatitudes describe the heart of a true disciple and the happiness God promises: the poor in spirit, the meek, the merciful, the pure of heart.","Inilalarawan ng mga Mapapalad ni Hesus ang puso ng tunay na alagad at ang kaligayahang ipinangako ng Diyos: ang mga dukha sa espiritu, maamo, maawain, at malinis ang puso."],
  ["life","Conscience","Budhi","1776–1802","Conscience is the voice of God in your heart. We must form it well with Scripture, the Church's teaching and prayer, and then follow it.","Ang budhi ay tinig ng Diyos sa iyong puso. Dapat itong hubugin nang mabuti sa tulong ng Kasulatan, turo ng Simbahan at panalangin, at saka ito sundin."],
  ["life","Virtues","Mga Birtud","1803–1845","Virtues are good habits. The theological virtues are faith, hope and charity. The cardinal virtues are prudence, justice, fortitude and temperance.","Ang mga birtud ay mabubuting gawi. Ang mga teolohikal na birtud ay pananampalataya, pag-asa at pag-ibig. Ang mga kardinal na birtud ay kahinahunan, katarungan, katatagan at pagpipigil."],
  ["life","Sin and mercy","Kasalanan at awa","1846–1876","Sin is an offense against God and wounds our love. Mortal sin breaks our friendship with God and venial sin weakens it, but God's mercy is always greater.","Ang kasalanan ay pagsuway sa Diyos at sumusugat sa ating pag-ibig. Sinisira ng mortal na kasalanan ang pakikipagkaibigan sa Diyos at pinahihina ito ng benyal na kasalanan, ngunit mas dakila palagi ang awa ng Diyos."],
  ["life","Grace","Grasya","1996–2005","Grace is God's free gift, His own life poured into our soul. We cannot save ourselves; we cooperate with His grace.","Ang grasya ay libreng kaloob ng Diyos, ang Kanyang sariling buhay na ibinuhos sa ating kaluluwa. Hindi natin kayang iligtas ang sarili; nakikipagtulungan tayo sa Kanyang grasya."],
  ["life","Love God above all","Ibigin ang Diyos nang higit sa lahat","2083–2141","The first commandments call us to adore God alone, trust Him, and keep His name holy, avoiding superstition and anything we put in His place.","Tinatawag tayo ng mga unang utos na sambahin ang Diyos lamang, manalig sa Kanya, at igalang ang Kanyang pangalan, iniiwasan ang pamahiin at anumang ipinapalit natin sa Kanya."],
  ["life","Family","Pamilya","2197–2233","Honor your father and mother. The family is a domestic church where we first learn to love, forgive and pray.","Igalang ang iyong ama at ina. Ang pamilya ay munting simbahan kung saan una tayong natutong umibig, magpatawad at manalangin."],
  ["life","Respect for life","Paggalang sa buhay","2258–2283","Human life is sacred from conception to natural death. We protect it, care for our own health, and reject violence and hatred.","Banal ang buhay ng tao mula paglilihi hanggang natural na kamatayan. Pinangangalagaan natin ito, inaalagaan ang sariling kalusugan, at tinatanggihan ang karahasan at pagkapoot."],
  ["life","Chastity","Kalinisan","2331–2359","Chastity is the virtue that integrates our sexuality with love. Every person is called to it according to their state in life.","Ang kalinisan ay ang birtud na nag-uugnay ng ating sekswalidad sa tunay na pag-ibig. Bawat tao ay tinatawag dito ayon sa kanyang kalagayan sa buhay."],
  ["life","Truth","Katotohanan","2464–2492","We are called to live in the truth: no lies, gossip or damaging someone's good name. Jesus is the Truth.","Tinatawag tayong mamuhay sa katotohanan: walang pagsisinungaling, tsismis, o paninira sa mabuting pangalan ng iba. Si Hesus ang Katotohanan."],
  ["life","Love for the poor","Pagmamahal sa dukha","2443–2449","God has a special love for the poor. Works of mercy, like feeding the hungry, visiting the sick and comforting the sad, are love in action.","May natatanging pag-ibig ang Diyos sa mga dukha. Ang mga gawa ng awa, tulad ng pagpapakain sa nagugutom, pagdalaw sa maysakit at pag-aliw sa nalulungkot, ay pag-ibig na isinasabuhay."],
  ["prayer","What is prayer?","Ano ang panalangin?","2558–2565","Prayer is raising the heart and mind to God. It is a living, personal relationship with the Father, through Jesus, in the Holy Spirit.","Ang panalangin ay pag-angat ng puso at isip sa Diyos. Ito ay buhay at personal na ugnayan sa Ama, sa pamamagitan ni Hesus, sa Espiritu Santo."],
  ["prayer","Jesus prays","Nananalangin si Hesus","2598–2615","Jesus often went off alone to pray to His Father. He teaches us to pray with trust, perseverance and a humble heart.","Madalas mag-isang nananalangin si Hesus sa Kanyang Ama. Tinuturuan Niya tayong manalangin nang may tiwala, tiyaga at mapagpakumbabang puso."],
  ["prayer","Praying with Mary","Pananalangin kasama si Maria","2617–2619, 2673–2679","Mary's \"yes\" is the model of prayer. When we pray the Hail Mary and the Rosary, we look at Jesus through her eyes.","Ang \"oo\" ni Maria ang huwaran ng panalangin. Kapag dinarasal natin ang Aba Ginoong Maria at ang Rosaryo, tinitingnan natin si Hesus sa kanyang mga mata."],
  ["prayer","Kinds of prayer","Mga uri ng panalangin","2626–2649","We pray in blessing and adoration, petition, intercession for others, thanksgiving, and praise.","Nananalangin tayo sa pagpupuri at pagsamba, paghiling, pamamagitan para sa iba, pasasalamat, at papuri."],
  ["prayer","Meditation and contemplation","Pagninilay at pagmumuni","2705–2724","Meditation is thinking and praying over God's Word. Contemplation is simply looking at Jesus with love, in silence.","Ang pagninilay ay pag-iisip at pananalangin sa Salita ng Diyos. Ang pagmumuni ay simpleng pagtingin kay Hesus nang may pag-ibig, sa katahimikan."],
  ["prayer","When prayer is hard","Kapag mahirap manalangin","2725–2745","Distractions and dryness happen to everyone. Don't give up: turning back to God again and again is itself prayer.","Nangyayari sa lahat ang pagkagambala at pagkatuyo. Huwag sumuko: ang paulit-ulit na pagbabalik sa Diyos ay panalangin na rin."],
  ["prayer","The Our Father","Ang Ama Namin","2759–2865","The Lord's Prayer is the summary of the whole Gospel. Jesus Himself gave it to us, and it teaches us to call God \"Father\".","Ang Ama Namin ang buod ng buong Ebanghelyo. Si Hesus mismo ang nagbigay nito sa atin, at itinuturo nitong tawagin ang Diyos na \"Ama\"."]
].map(([pillar,en,tl,ccc,sen,stl]) => ({ pillar, title:{en,tl}, ccc, text:{en:sen,tl:stl} }));
const topicFor = d => TOPICS[((dayNum(d) % TOPICS.length) + TOPICS.length) % TOPICS.length];

// ---------------- Lectio Divina (CCC 2708; Verbum Domini 87) ----------------
const LECTIO = [
  {en:"Read",tl:"Basahin",d:{en:"Read the Gospel slowly. Notice a word or phrase that catches your heart.",tl:"Basahin nang dahan-dahan ang Ebanghelyo. Pansinin ang salita o pangungusap na tumatama sa iyong puso."}},
  {en:"Meditate",tl:"Pagnilayan",d:{en:"Think about it: what is God telling me through these words today?",tl:"Pag-isipan: ano ang sinasabi ng Diyos sa akin sa mga salitang ito ngayon?"}},
  {en:"Pray",tl:"Manalangin",d:{en:"Talk to Jesus about it, as a friend.",tl:"Kausapin si Hesus tungkol dito, gaya ng isang kaibigan."}},
  {en:"Rest",tl:"Manahimik",d:{en:"Stay quietly in His presence for a minute. Just be with Him.",tl:"Manatiling tahimik sa Kanyang presensya nang isang minuto. Samahan lang Siya."}},
  {en:"Act",tl:"Kumilos",d:{en:"Choose one small way to live this Word today.",tl:"Pumili ng isang maliit na paraan upang isabuhay ang Salitang ito ngayon."}}
];

// ---------------- Confession ----------------
const EXAMEN_CONSCIENCE = [
  {c:{en:"1. I am the Lord your God; you shall not have strange gods before me.",tl:"1. Ako ang Panginoon mong Diyos; huwag kang magkakaroon ng ibang diyos maliban sa Akin."},
   q:{en:["Did I put anything before God: money, phone, popularity, a person?","Did I neglect daily prayer?","Did I believe in fortune-telling, horoscopes or superstition?"],
      tl:["May inuna ba ako kaysa sa Diyos: pera, cellphone, kasikatan, isang tao?","Napabayaan ko ba ang araw-araw na pagdarasal?","Naniwala ba ako sa hula, horoscope o pamahiin?"]}},
  {c:{en:"2. You shall not take the name of the Lord your God in vain.",tl:"2. Huwag mong babanggitin sa walang kabuluhan ang pangalan ng Panginoon mong Diyos."},
   q:{en:["Did I use God's name carelessly or in anger?","Did I swear an oath falsely, or break a promise made to God?"],
      tl:["Ginamit ko ba ang pangalan ng Diyos nang walang paggalang o sa galit?","Nanumpa ba ako nang hindi totoo, o sinira ang pangakong ginawa ko sa Diyos?"]}},
  {c:{en:"3. Remember to keep holy the Lord's Day.",tl:"3. Ipangilin mo ang araw ng Panginoon."},
   q:{en:["Did I miss Mass on a Sunday or holy day of obligation without a serious reason?","Was I deliberately late or inattentive at Mass?","Did I make Sunday a day of rest and family?"],
      tl:["Hindi ba ako nagsimba tuwing Linggo o pistang pangilin nang walang mabigat na dahilan?","Sinadya ko bang mahuli o hindi makinig sa Misa?","Ginawa ko bang araw ng pahinga at pamilya ang Linggo?"]}},
  {c:{en:"4. Honor your father and your mother.",tl:"4. Igalang mo ang iyong ama at ina."},
   q:{en:["Did I disrespect, disobey or neglect my parents or elders?","Did I fail to care for my family's needs?"],
      tl:["Hindi ko ba iginalang, sinuway, o pinabayaan ang aking mga magulang o nakatatanda?","Napabayaan ko ba ang mga pangangailangan ng aking pamilya?"]}},
  {c:{en:"5. You shall not kill.",tl:"5. Huwag kang papatay."},
   q:{en:["Did I hold anger, hatred or refuse to forgive?","Did I hurt someone with my hands or my words?","Did I harm my own body: drunkenness, drugs, recklessness?","Did I have, or help someone have, an abortion?"],
      tl:["Nagkimkim ba ako ng galit o poot, o tumangging magpatawad?","Nakasakit ba ako ng kapwa sa gawa o salita?","Sinaktan ko ba ang sariling katawan: paglalasing, droga, kapabayaan?","Nagpalaglag ba ako, o tumulong sa iba na magpalaglag?"]}},
  {c:{en:"6 & 9. You shall not commit adultery; you shall not covet your neighbor's wife.",tl:"6 at 9. Huwag kang makikiapid; huwag mong pagnasaan ang asawa ng iyong kapwa."},
   q:{en:["Did I deliberately entertain impure thoughts?","Did I look at pornography or impure content?","Did I commit impure acts alone or with another?","Was I unfaithful to my spouse in thought or deed?"],
      tl:["Sinadya ko bang magpatuloy sa mahahalay na pag-iisip?","Tumingin ba ako sa pornograpiya o mahahalay na nilalaman?","Gumawa ba ako ng mahalay na gawain nang mag-isa o kasama ang iba?","Hindi ba ako naging tapat sa aking asawa sa isip o gawa?"]}},
  {c:{en:"7 & 10. You shall not steal; you shall not covet your neighbor's goods.",tl:"7 at 10. Huwag kang magnanakaw; huwag mong pagnasaan ang ari-arian ng iyong kapwa."},
   q:{en:["Did I steal, cheat, or fail to pay what I owe?","Did I waste time or resources at work or school?","Was I envious of others' things?","Did I fail to share with the poor?"],
      tl:["Nagnakaw ba ako, nandaya, o hindi nagbayad ng utang?","Nag-aksaya ba ako ng oras o gamit sa trabaho o paaralan?","Nainggit ba ako sa ari-arian ng iba?","Hindi ba ako nagbahagi sa mga dukha?"]}},
  {c:{en:"8. You shall not bear false witness against your neighbor.",tl:"8. Huwag kang magsisinungaling at magbibintang sa iyong kapwa."},
   q:{en:["Did I lie?","Did I gossip (tsismis) or damage someone's reputation?","Did I judge others rashly?"],
      tl:["Nagsinungaling ba ako?","Nakipagtsismisan ba ako o sinira ang pangalan ng iba?","Hinusgahan ko ba ang iba nang padalos-dalos?"]}},
  {c:{en:"Precepts of the Church (CCC 2041–2043)",tl:"Mga Utos ng Simbahan (CCC 2041–2043)"},
   q:{en:["Did I go to Confession at least once a year?","Did I receive Holy Communion during the Easter season?","Did I keep the days of fasting and abstinence?","Do I help support the Church?"],
      tl:["Nangumpisal ba ako kahit minsan sa isang taon?","Tumanggap ba ako ng Banal na Komunyon sa Panahon ng Pagkabuhay?","Sinunod ko ba ang mga araw ng pag-aayuno at abstinensya?","Tumutulong ba ako sa pangangailangan ng Simbahan?"]}}
];
const HOW_TO_CONFESS = {
  en:[
    "Pray to the Holy Spirit and examine your conscience.",
    "Go to the priest. Make the Sign of the Cross and say: \"Bless me, Father, for I have sinned. It has been ___ since my last confession.\"",
    "Tell your sins simply and honestly. Serious (mortal) sins should be named with their kind and about how many times.",
    "Listen to the priest's advice and accept your penance.",
    "Pray the Act of Contrition.",
    "The priest gives absolution. God truly forgives you.",
    "Thank God, and do your penance soon."],
  tl:[
    "Manalangin sa Espiritu Santo at suriin ang iyong budhi.",
    "Lumapit sa pari. Mag-Tanda ng Krus at sabihin: \"Basbasan Mo po ako, Padre, sapagkat ako'y nagkasala. ___ na po mula nang huli akong mangumpisal.\"",
    "Sabihin ang iyong mga kasalanan nang simple at tapat. Ang mabibigat (mortal) na kasalanan ay sabihin kung anong uri at humigit-kumulang ilang beses.",
    "Makinig sa payo ng pari at tanggapin ang penitensya.",
    "Dasalin ang Pagsisisi (Act of Contrition).",
    "Ibibigay ng pari ang absolusyon. Tunay kang pinatatawad ng Diyos.",
    "Magpasalamat sa Diyos, at gawin agad ang penitensya."]
};
