(()=>{
"use strict";

const STORAGE_KEY="thailand2027-dashboard-v2";
const DASHBOARD_ACCESS_KEY="thailand2027-access-v1";
const FIXED_PAID=3876.40;
const MONEY=new Intl.NumberFormat("de-CH",{style:"currency",currency:"CHF",minimumFractionDigits:2,maximumFractionDigits:2});


const DESTINATIONS=[
  {
    id:"bangkok",name:"Bangkok",emoji:"🏙️",dates:"31. Januar – 5. Februar",hotel:"Jasmine Grande Residence Suite",
    intro:"Goldene Tempel, bunte Märkte und der Chao-Phraya-Fluss. Zwischen der pulsierenden Stadt gibt es überraschend ruhige Parks – ideal für eure Pausen.",
    character:"Kultur & Stadtleben",family:"Frühmorgens zu Tempeln, mittags Hotelpause. Leichte Kleidung, Sonnenschutz und für Tempel bedeckte Schultern und Knie einplanen.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Wat_Arun_on_the_sunset.jpg?width=960",
    bbox:[100.465,13.722,100.558,13.794],center:[13.7563,100.5018],
    weather:{lat:13.7563,lon:100.5018,from:"01-31",to:"02-04",start:"2027-01-31",end:"2027-02-04",timezone:"Asia/Bangkok"},
    sights:[
      {name:"Grosser Palast & Wat Phra Kaeo",icon:"🏯",label:"Bangkok-Klassiker",description:"Das bekannteste Königsareal der Stadt. Sehr sehenswert, aber oft heiss und voll – plant einen kurzen, frühen Besuch.",family:"Mit Buggy nicht überall bequem. Kleiderregeln beachten.",query:"The Grand Palace Bangkok Thailand",url:"https://www.royalgrandpalace.th/en/home"},
      {name:"Wat Arun & Flussufer",icon:"🌅",label:"Am Wasser",description:"Der berühmte Tempel direkt am Chao Phraya. Besonders schön vom gegenüberliegenden Ufer.",family:"Für steile Stufen und Bootsstege Trage statt Buggy erwägen.",query:"Wat Arun Bangkok Thailand"},
      {name:"Lumphini Park",icon:"🌳",label:"Grüne Pause",description:"Grosszügiger Stadtpark zum Spazieren, Beobachten und Durchatmen nach dem Trubel.",family:"Für Kinderwagen und eine entspannte Vormittagsrunde geeignet.",query:"Lumphini Park Bangkok Thailand"},
      {name:"ICONSIAM",icon:"🍜",label:"Essen & Fluss",description:"Grosse Einkaufswelt am Fluss mit verschiedenen Essensangeboten und klimatisierten Bereichen.",family:"Praktisch für Mittagspause, Wickeln und wettergeschützte Zeit.",query:"ICONSIAM Bangkok Thailand",url:"https://www.iconsiam.com/en"},
      {name:"Benjakitti Forest Park",icon:"🌿",label:"Natur in der Stadt",description:"Spazierwege, Grünflächen und Ausblicke auf die Skyline – angenehmer Kontrast zum Stadtzentrum.",family:"Früh am Morgen oder am Abend statt in der Mittagshitze.",query:"Benjakitti Forest Park Bangkok Thailand"}
    ]
  },
  {
    id:"phuket",name:"Phuket · Kamala",emoji:"🏝️",dates:"5. – 11. Februar",hotel:"Wyndham Garden Phuket Kamala",
    intro:"Hier wird es ruhiger: Strandtage in Kamala, Sonnenuntergänge, ein Ausflug in die farbige Altstadt und viel Poolzeit.",
    character:"Strand & Erholung",family:"Nicht jeden Tag einen grossen Ausflug buchen. Auf Sonnenschutz, Wasserbedingungen und sichere Poolzugänge achten.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Kamala_Beach.jpg?width=960",
    bbox:[98.235,7.912,98.352,8.012],center:[7.956,98.283],
    weather:{lat:7.956,lon:98.283,from:"02-05",to:"02-10",start:"2027-02-05",end:"2027-02-10",timezone:"Asia/Bangkok"},
    sights:[
      {name:"Kamala Beach",icon:"🏖️",label:"Direkt in der Nähe",description:"Langer Sandstrand mit Restaurants – perfekt für einen Strandvormittag ohne grossen Ausflug.",family:"Strand und Pool nie unbeaufsichtigt; Wasserbedingungen vor Ort prüfen.",query:"Kamala Beach Phuket Thailand"},
      {name:"Phuket Old Town",icon:"🎨",label:"Bunte Altstadt",description:"Pastellfarbene Häuser, Cafés und alte Handelsstrassen. Der Sonntagsmarkt ist am 7. Februar eine Option.",family:"Tagsüber kinderfreundlicher; abends am Markt kann es sehr voll werden.",query:"Thalang Road Phuket Old Town Thailand",url:"https://www.tourismthailand.org/Attraction/phuket-old-town"},
      {name:"Surin Beach",icon:"🌊",label:"Strandausflug",description:"Schöne Bucht nördlich von Kamala, als kleiner Tapetenwechsel.",family:"Kurzer Ausflug mit Rückkehr zur Mittagspause.",query:"Surin Beach Phuket Thailand"},
      {name:"Bang Tao Beach",icon:"🌴",label:"Langer Strand",description:"Weitläufiger Sandstrand mit Platz zum Spielen und für einen entspannten Spaziergang.",family:"Schatten suchen und Wellen vor dem Baden einschätzen.",query:"Bang Tao Beach Phuket Thailand"},
      {name:"Phuket Aquarium",icon:"🐠",label:"Schlechtwetteridee",description:"Indoor-Alternative mit Meereswelt. Bei Schlechtwetter oder starker Hitze interessant.",family:"Längere Anfahrt aus Kamala; nicht zusammen mit einem vollen Strandtag planen.",query:"Phuket Aquarium Cape Panwa Thailand"}
    ]
  },
  {
    id:"kuala-lumpur",name:"Kuala Lumpur",emoji:"🌆",dates:"11. – 16. Februar",hotel:"Dorsett Kuala Lumpur",
    intro:"Petronas Towers, Streetfood, indische Kultur und ruhige Parks. Die Stadt lässt sich gut in überschaubare Viertel aufteilen.",
    character:"Skyline & Kulturen",family:"Grab für grössere Strecken einplanen; das Zentrum ist nicht überall buggyfreundlich. Bei Regen sind Indoor-Ziele praktisch.",
    image:"https://commons.wikimedia.org/wiki/Special:FilePath/Kuala_Lumpur_skyline_at_night_(2019).jpg?width=960",
    bbox:[101.662,3.118,101.748,3.185],center:[3.149,101.705],
    weather:{lat:3.149,lon:101.705,from:"02-11",to:"02-15",start:"2027-02-11",end:"2027-02-15",timezone:"Asia/Kuala_Lumpur"},
    sights:[
      {name:"Petronas Towers & KLCC Park",icon:"🏙️",label:"Wahrzeichen",description:"Die bekannten Zwillingstürme mit Park, Spazierwegen und Spielmöglichkeiten direkt daneben.",family:"Park am Morgen, bei Hitze in die Suria KLCC Mall ausweichen.",query:"KLCC Park Petronas Twin Towers Kuala Lumpur Malaysia",url:"https://www.malaysia.travel/explore/top-places-to-visit-in-kuala-lumpur"},
      {name:"Aquaria KLCC",icon:"🐟",label:"Indoor mit Kind",description:"Unterwasserwelt nahe KLCC, gut für einen gemütlichen und wetterunabhängigen Ausflug.",family:"Angenehm bei Regen und Hitze; aktuelle Tickets und Öffnungszeiten prüfen.",query:"Aquaria KLCC Kuala Lumpur Malaysia",url:"https://aquariaklcc.com/"},
      {name:"Central Market & Chinatown",icon:"🏮",label:"Essen & Märkte",description:"Souvenirs und lokale Küche rund um den Central Market und Petaling Street.",family:"Am Morgen weniger gedrängt; auf unebene Trottoirs achten.",query:"Central Market Petaling Street Kuala Lumpur Malaysia"},
      {name:"Little India · Brickfields",icon:"🪷",label:"Indisches Viertel",description:"Gewürze, farbige Läden und südindische Restaurants rund um Jalan Tun Sambanthan.",family:"Mit Grab ab Dorsett gut als kurzer Halbtagesausflug möglich.",query:"Little India Brickfields Jalan Tun Sambanthan Kuala Lumpur Malaysia"},
      {name:"Perdana Botanical Gardens",icon:"🌺",label:"Natur & Ruhe",description:"Schöne Parkanlage zum Flanieren, kombiniert mit einem Kaffee oder kurzen Besuch im Umfeld.",family:"Vormittag wählen, Wasser und Sonnenschutz mitnehmen.",query:"Perdana Botanical Gardens Kuala Lumpur Malaysia",url:"https://www.malaysia.travel/explore/top-places-to-visit-in-kuala-lumpur"}
    ]
  }
];

const DAYS=[
 {date:"2027-01-30",city:"travel",badge:"✈️ Reisetag",title:"Abflug ab Genf",morning:"Koffer, Reisedokumente und Kinderwagen bereitmachen.",afternoon:"Rechtzeitig nach Genf reisen und Check-in-Puffer einplanen.",evening:"Emirates EK084 ab Genf um 20:40 nach Dubai.",tip:"Keine weiteren Termine vor dem Langstreckenflug.",place:"Geneva Airport Switzerland"},
 {date:"2027-01-31",city:"bangkok",badge:"✈️ Ankunft",title:"Willkommen in Bangkok",morning:"Umstieg in Dubai: EK370 um 08:55 nach Bangkok.",afternoon:"Ankunft Bangkok BKK um 18:05, Einreise und Gepäck abholen.",evening:"Transfer zur Jasmine Grande Residence Suite, einchecken und früh schlafen.",tip:"Nach dem langen Flug bewusst kein Sightseeing.",place:"Jasmine Grande Residence Suite Bangkok Thailand"},
 {date:"2027-02-01",city:"bangkok",badge:"🌳 Sanfter Start",title:"Bangkok in Ruhe entdecken",morning:"Spaziergang im Benjakitti Forest Park, ohne Zeitdruck.",afternoon:"Mittagsschlaf im Hotel und eine kleine Essenspause.",evening:"Abendessen in Hotelnähe oder in einem klimatisierten Einkaufszentrum.",tip:"Der erste volle Tag gehört dem Ankommen.",place:"Benjakitti Forest Park Bangkok Thailand"},
 {date:"2027-02-02",city:"bangkok",badge:"🏯 Kultur",title:"Paläste und Tempel",morning:"Früh zum Grossen Palast und Wat Phra Kaeo. Kleiderregeln beachten.",afternoon:"Optional Wat Pho; ansonsten zurück ins Hotel zum Ausruhen.",evening:"Gemütlich essen und Bilder sortieren.",tip:"Nur ein grosses Tempelziel fest einplanen. Für das Kind eine Trage mitnehmen.",place:"The Grand Palace Bangkok Thailand"},
 {date:"2027-02-03",city:"bangkok",badge:"⛴️ Fluss",title:"Wat Arun und Chao Phraya",morning:"Flussufer und Wat Arun entdecken, eventuell kurze Flussüberfahrt.",afternoon:"Hotelpause; danach ICONSIAM für Essen oder eine klimatisierte Pause.",evening:"Blick auf den beleuchteten Fluss, wenn alle noch Energie haben.",tip:"Bei Bootsstegen Kind gut sichern; längere Bootstouren optional.",place:"Wat Arun Bangkok Thailand"},
 {date:"2027-02-04",city:"bangkok",badge:"🌿 Entspannt",title:"Park, Shopping und Koffer",morning:"Lumphini Park und gemütlicher Brunch.",afternoon:"Letzte Einkäufe oder Hotelpool, danach für Phuket packen.",evening:"Ruhiges Abendessen und früher schlafen.",tip:"Am nächsten Tag startet der Flug ab DMK – nicht BKK.",place:"Lumphini Park Bangkok Thailand"},
 {date:"2027-02-05",city:"phuket",badge:"✈️ Reisetag",title:"Von Bangkok nach Phuket",morning:"Letztes Frühstück, Check-out und Transfer nach Don Mueang (DMK).",afternoon:"Thai AirAsia FD3023, Abflug 17:10 ab DMK.",evening:"Ankunft HKT um 18:35, Transfer nach Kamala und Check-in im Wyndham Garden.",tip:"Für den Transfer durch Bangkok genügend Zeit einplanen.",place:"Phuket International Airport Thailand"},
 {date:"2027-02-06",city:"phuket",badge:"🏖️ Strand",title:"Der erste richtige Strandtag",morning:"Kamala Beach kennenlernen und kurz am Meer spielen.",afternoon:"Mittagsschlaf, Pool und Zeit im Hotel.",evening:"Sonnenuntergang in Kamala und Abendessen in Strandnähe.",tip:"Nicht zu lange an der Sonne bleiben; wegen direktem Poolzugang besonders aufmerksam sein.",place:"Kamala Beach Phuket Thailand"},
 {date:"2027-02-07",city:"phuket",badge:"🎨 Altstadt",title:"Phuket Old Town",morning:"Langsam starten: Kamala, Frühstück, Pool und Mittagsschlaf.",afternoon:"Ausflug in die historische Altstadt von Phuket und Cafés entdecken.",evening:"Optional Sonntagsmarkt auf der Thalang Road, nur wenn es für das Kind passt.",tip:"Der Sonntagsmarkt ist ein Vorschlag, keine bestätigte Veranstaltung für 2027.",place:"Thalang Road Phuket Old Town Thailand"},
 {date:"2027-02-08",city:"phuket",badge:"🌊 Strand",title:"Surin Beach und Erholung",morning:"Kleiner Strandausflug nach Surin Beach.",afternoon:"Zurück ins Hotel und Poolpause.",evening:"Freier Abend in Kamala.",tip:"Wassertemperatur und Wellengang vor Ort prüfen.",place:"Surin Beach Phuket Thailand"},
 {date:"2027-02-09",city:"phuket",badge:"🐠 Optional",title:"Strand oder Meerestiere",morning:"Entweder ein weiterer Kamala-Strandtag oder ein Besuch im Phuket Aquarium.",afternoon:"Viel Ruhe und ein Mittagsschlaf.",evening:"Ein gemütliches Essen nahe dem Hotel.",tip:"Aquarium bedeutet längere Fahrt; nur bei schlechtem Wetter oder Interesse.",place:"Phuket Aquarium Cape Panwa Thailand"},
 {date:"2027-02-10",city:"phuket",badge:"🌴 Letzter Strandtag",title:"Noch einmal Meer geniessen",morning:"Bang Tao Beach oder einfach noch einmal Kamala Beach.",afternoon:"Pool, packen und Gepäck für den Morgenflug vorbereiten.",evening:"Früh essen und sehr früh schlafen.",tip:"Morgen fliegt ihr um 08:15 ab HKT. Abholzeit mit Fahrer rechtzeitig bestätigen.",place:"Bang Tao Beach Phuket Thailand"},
 {date:"2027-02-11",city:"kuala-lumpur",badge:"✈️ Reisetag",title:"Auf nach Kuala Lumpur",morning:"Sehr früher Transfer zum Flughafen HKT. AirAsia AK819 startet um 08:15.",afternoon:"Ankunft KUL um 10:50, Einreise, Gepäck, Fahrt zum Dorsett Kuala Lumpur.",evening:"Erster Spaziergang rund um Bukit Bintang oder frühes Abendessen.",tip:"Malaysia ist Thailand um eine Stunde voraus. Vor Einreise MDAC/Health Declaration erledigen.",place:"Dorsett Kuala Lumpur 172 Jalan Imbi Malaysia"},
 {date:"2027-02-12",city:"kuala-lumpur",badge:"🏙️ Skyline",title:"Petronas Towers und KLCC",morning:"Petronas Towers von aussen bestaunen und im KLCC Park spazieren.",afternoon:"Aquaria KLCC als kinderfreundliche Indoor-Option, danach Pause.",evening:"Suria KLCC oder gemütliches Abendessen.",tip:"Die Aussichtsplattform benötigt gegebenenfalls separate Tickets; nicht vorausgesetzt.",place:"KLCC Park Kuala Lumpur Malaysia"},
 {date:"2027-02-13",city:"kuala-lumpur",badge:"🏮 Kultur",title:"Chinatown & Central Market",morning:"Central Market und Petaling Street in Chinatown erkunden.",afternoon:"Kaffee, Hotelpause und vielleicht ein kleiner Einkaufsbummel.",evening:"Streetfood oder Restaurant in der Nähe des Dorsett.",tip:"Am Morgen ist es für das Kind meist angenehmer als im dichtesten Abendtrubel.",place:"Central Market Kuala Lumpur Malaysia"},
 {date:"2027-02-14",city:"kuala-lumpur",badge:"🪷 Little India",title:"Farben und Gewürze in Brickfields",morning:"Mit Grab nach Little India / Jalan Tun Sambanthan und südindisch frühstücken.",afternoon:"Zurück ins Hotel; optional ein kurzer Besuch am Thean Hou Temple.",evening:"Ruhiger Abend in Bukit Bintang.",tip:"Im Viertel sind manche Gehwege uneben – Trage kann helfen.",place:"Little India Brickfields Kuala Lumpur Malaysia"},
 {date:"2027-02-15",city:"kuala-lumpur",badge:"🌺 Natur",title:"Ein letzter Tag in Kuala Lumpur",morning:"Perdana Botanical Gardens zum Spazieren.",afternoon:"Letzte Einkäufe, Hotelpause und Koffer packen.",evening:"Früh essen und Transfer zum Flughafen für morgen bestätigen.",tip:"Rückflug am 16.02. um 10:15 – Abholung vom Dorsett frühzeitig vereinbaren.",place:"Perdana Botanical Gardens Kuala Lumpur Malaysia"},
 {date:"2027-02-16",city:"travel",badge:"✈️ Heimreise",title:"Kuala Lumpur → Zürich",morning:"Sehr früher Checkout, Transfer nach KUL. Emirates EK345 startet um 10:15.",afternoon:"Ankunft DXB 13:20, Umstieg und EK085 nach Zürich um 15:55.",evening:"Planmässige Ankunft Zürich um 19:50.",tip:"Mit Kind und Gepäck rechtzeitig am Flughafen sein. Zeitangaben lokal.",place:"Kuala Lumpur International Airport Malaysia"}
];

const FLIGHTS=[
  {date:"Sa 30.01. → So 31.01.",code:"EK084",route:"Genf (GVA) → Dubai (DXB)",depart:"20:40",arrive:"06:05 (+1)",airline:"Emirates"},
  {date:"So 31.01.",code:"EK370",route:"Dubai (DXB) → Bangkok (BKK)",depart:"08:55",arrive:"18:05",airline:"Emirates"},
  {date:"Fr 05.02.",code:"FD3023",route:"Bangkok (DMK) → Phuket (HKT)",depart:"17:10",arrive:"18:35",airline:"Thai AirAsia"},
  {date:"Do 11.02.",code:"AK819",route:"Phuket (HKT) → Kuala Lumpur (KUL)",depart:"08:15",arrive:"10:50",airline:"AirAsia"},
  {date:"Di 16.02.",code:"EK345",route:"Kuala Lumpur (KUL) → Dubai (DXB)",depart:"10:15",arrive:"13:20",airline:"Emirates"},
  {date:"Di 16.02.",code:"EK085",route:"Dubai (DXB) → Zürich (ZRH)",depart:"15:55",arrive:"19:50",airline:"Emirates"}
];

const HOTELS=[
  {city:"Bangkok",name:"Jasmine Grande Residence Suite",dates:"31.01.–05.02.2027 · 5 Nächte",room:"Junior-Suite mit Stadtblick",address:"4338 Rama IV Road, Bangkok, Thailand",price:337.30},
  {city:"Phuket · Kamala",name:"Wyndham Garden Phuket Kamala",dates:"05.02.–11.02.2027 · 6 Nächte",room:"Suite, King-Bett, Schlafsofa und Poolzugang",address:"188 Moo 3, Kamala, Phuket 83150, Thailand",price:1237.15},
  {city:"Kuala Lumpur",name:"Dorsett Kuala Lumpur",dates:"11.02.–16.02.2027 · 5 Nächte",room:"Standard-Doppel- oder Zweibettzimmer",address:"172 Jalan Imbi, Kuala Lumpur 55100, Malaysia",price:505.51}
];

const TRANSFERS=[
  {id:"transfer-bkk",date:"31.01.",route:"Flughafen BKK → Hotel Bangkok",context:"Ankunft Emirates EK370 um 18:05. Nach Passkontrolle und Gepäckausgabe.",origin:"Suvarnabhumi Airport Bangkok Thailand",destination:"Jasmine Grande Residence Suite Bangkok Thailand",important:""},
  {id:"transfer-bkk-out",date:"05.02.",route:"Hotel Bangkok → Flughafen DMK",context:"Thai AirAsia FD3023 startet um 17:10. Nicht versehentlich zum Flughafen BKK fahren.",origin:"Jasmine Grande Residence Suite Bangkok Thailand",destination:"Don Mueang Airport Bangkok Thailand",important:"Mit Gepäck und Kind genügend Zeit für Bangkoks Verkehr vorsehen."},
  {id:"transfer-hkt-arr",date:"05.02.",route:"Flughafen HKT → Hotel Kamala",context:"Ankunft FD3023 um 18:35. Fahrt zum Wyndham Garden Phuket Kamala.",origin:"Phuket International Airport Thailand",destination:"Wyndham Garden Phuket Kamala Thailand",important:"Abendliche Abholung und Kindersitz vorab bestätigen."},
  {id:"transfer-hkt-out",date:"11.02.",route:"Hotel Kamala → Flughafen HKT",context:"AirAsia AK819 nach Kuala Lumpur startet bereits um 08:15 (international).",origin:"Wyndham Garden Phuket Kamala Thailand",destination:"Phuket International Airport Thailand",important:"Sehr früh starten; Zielankunft am Flughafen etwa 05:15 Uhr. Konkrete Abholzeit mit Fahrer festlegen."},
  {id:"transfer-kul-arr",date:"11.02.",route:"Flughafen KUL → Dorsett",context:"Ankunft AK819 um 10:50. Einreise Malaysia und Gepäckausgabe berücksichtigen.",origin:"Kuala Lumpur International Airport Malaysia",destination:"Dorsett Kuala Lumpur Jalan Imbi Malaysia",important:""},
  {id:"transfer-kul",date:"16.02.",route:"Dorsett → Flughafen KUL",context:"Emirates EK345 startet um 10:15 (international).",origin:"Dorsett Kuala Lumpur Jalan Imbi Malaysia",destination:"Kuala Lumpur International Airport Malaysia",important:"Sehr früh starten; Zielankunft am Flughafen etwa 07:15 Uhr. Konkrete Abholzeit mit Fahrer festlegen."}
];

const TASKS=[
  {id:"doc-passports-2027",text:"Reisepässe für alle 3 Personen auf Gültigkeit und Einreisevoraussetzungen prüfen.",important:true},
  {id:"doc-tdac-2027",text:"Thailand TDAC für die Einreise am 31.01. ausfüllen (29.–31.01.2027).",important:true},
  {id:"doc-mdac-2027",text:"Malaysia MDAC für die Einreise am 11.02. ausfüllen, falls erforderlich (09.–11.02.2027).",important:true},
  {id:"seat-transfers-2027",text:"Bei sämtlichen Transfers passenden Kleinkind-Autositz und genügend Kofferraum bestätigen.",important:true},
  {id:"hotel-rooms-2027",text:"Babybett, Zimmerbelegung und Frühstück der Hotels klären; beim Dorsett Doppel- oder Twin-Betten bestätigen."},
  {id:"flight-documents-2027",text:"Emirates-Freigepäck, Kinderwagenregeln und benötigte Reisedokumente für alle Flüge kontrollieren."},
  {id:"flight-checkin-2027",text:"Online-Check-in für Emirates und AirAsia rechtzeitig erledigen."},
  {id:"insurance-health-2027",text:"Auslandskrankenversicherung inklusive Kind, Reiseapotheke und notwendige Impfberatung prüfen."},
  {id:"tickets-offline-2027",text:"Boardingpässe, Hotelbestätigungen, Versicherungsnummer und Adressen offline verfügbar machen."},
  {id:"connectivity-2027",text:"Roaming oder eSIM und Zahlungsmittel für Thailand und Malaysia vorbereiten."}
];

const ADDITIONAL_COSTS=[
  {id:"ground",name:"Flughafentransfers"},
  {id:"food",name:"Essen & Nahverkehr"},
  {id:"activities",name:"Ausflüge & Eintritte"},
  {id:"other",name:"Reserve & Sonstiges"}
];

const FIXED_COSTS=[
  {label:"Emirates",detail:"4 internationale Flugsegmente",price:1388.49},
  {label:"AirAsia",detail:"FD3023 + AK819 mit 2 × 25 kg Gepäck je Flug",price:407.95},
  {label:"Jasmine Grande Residence Suite",detail:"Bangkok · 5 Nächte",price:337.30},
  {label:"Wyndham Garden Phuket Kamala",detail:"Phuket · 6 Nächte",price:1237.15},
  {label:"Dorsett Kuala Lumpur",detail:"Kuala Lumpur · 5 Nächte",price:505.51}
];

const TRANSFER_STATUSES=["Offen","Angefragt","Bestätigung ausstehend","Reserviert","Gebucht","Bezahlt"];

function safe(value){
  return String(value??"").replace(/[&<>"']/g,function(char){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char];
  });
}

function decimal(value){
  if(value===null||value===undefined||value==="")return null;
  const parsed=Number(String(value).replace(",","."));
  return Number.isFinite(parsed)&&parsed>=0&&parsed<=10000000?Math.round(parsed*100)/100:null;
}

function sanitise(source){
  if(!source||typeof source!=="object"||source.version!==2)throw new Error("Ungültiges Backup-Format.");
  const data={version:2,costs:{},bookings:{},checks:{},notes:{},generalNotes:""};
  if(source.notes&&typeof source.notes==="object"){
    for(const [id,note] of Object.entries(source.notes)){
      if(typeof note==="string"&&id.length<=30)data.notes[id]=note.slice(0,2000);
    }
  }
  if(typeof source.generalNotes==="string")data.generalNotes=source.generalNotes.slice(0,5000);
  if(source.costs&&typeof source.costs==="object"){
    for(const item of ADDITIONAL_COSTS){
      const cost=source.costs[item.id]||{};
      data.costs[item.id]={planned:decimal(cost.planned),paid:decimal(cost.paid)};
    }
  }
  for(const item of ADDITIONAL_COSTS){
    if(!data.costs[item.id])data.costs[item.id]={planned:null,paid:null};
  }
  if(source.checks&&typeof source.checks==="object"){
    for(const item of TASKS)data.checks[item.id]=source.checks[item.id]===true;
  }
  for(const item of TASKS){
    if(typeof data.checks[item.id]!=="boolean")data.checks[item.id]=false;
  }
  for(const item of TRANSFERS){
    const stored=source.bookings?.[item.id]||{};
    data.bookings[item.id]={
      name:typeof stored.name==="string"?stored.name.slice(0,180):"",
      status:TRANSFER_STATUSES.includes(stored.status)?stored.status:"Offen"
    };
  }
  return data;
}

function loadState(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(raw)return sanitise(JSON.parse(raw));
  }catch(error){}
  return sanitise({version:2});
}

let state=loadState();

function persist(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch(error){}
}

function mapsUrl(origin,destination){
  return "https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(destination)+"&travelmode=driving";
}

function hotelMapUrl(address){
  return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(address);
}

function flightHtml(item){
  return '<div class="flight-row">'+
    '<div class="flight-code">'+safe(item.code)+'</div>'+
    '<div class="flight-detail"><div class="flight-route">'+safe(item.route)+'</div><div class="flight-meta">'+safe(item.date)+' · '+safe(item.airline)+'</div></div>'+
    '<div class="flight-time">'+safe(item.depart)+' → '+safe(item.arrive)+'</div>'+
    '</div>';
}

function hotelHtml(item){
  return '<article class="hotel-row">'+
    '<div class="hotel-header"><span class="hotel-name">'+safe(item.name)+'</span><span class="hotel-amount">'+safe(MONEY.format(item.price))+'</span></div>'+
    '<p class="hotel-dates">'+safe(item.city)+' · '+safe(item.dates)+' · bezahlt</p>'+
    '<p class="hotel-detail">'+safe(item.room)+'</p>'+
    '<a href="'+safe(hotelMapUrl(item.address))+'" target="_blank" rel="noopener noreferrer">Hoteladresse & Karte ↗</a>'+
    '</article>';
}

function transferStatus(item){
  return state.bookings[item.id]?.status||"Offen";
}

function transferIsConfirmed(item){
  return ["Gebucht","Bezahlt"].includes(transferStatus(item));
}

function renderOverview(){
  document.querySelector("#flightList").innerHTML=FLIGHTS.map(flightHtml).join("");
  document.querySelector("#hotelList").innerHTML=HOTELS.map(hotelHtml).join("");
  const openTransfers=TRANSFERS.filter(item=>!transferIsConfirmed(item)).length;
  const completed=TASKS.filter(item=>state.checks[item.id]).length;
  document.querySelector("#prioritySummary").innerHTML=
    '<strong>Als Nächstes:</strong> '+openTransfers+' von 6 Flughafentransfers noch nicht als gebucht markiert. '+(TASKS.length-completed)+' Vorbereitungspunkte offen.<br><span class="critical-hint">Besonders wichtig: 11.02. Abflug Phuket um 08:15 und 16.02. Abflug Kuala Lumpur um 10:15 – sehr frühe Hotelabholung organisieren.</span>'+
    '<div class="banner-actions"><button type="button" data-go="transfers">Transfers bearbeiten ↗</button><button type="button" data-go="vorbereitung">Checkliste öffnen ↗</button></div>';
}

function transferHtml(item){
  const entry=state.bookings[item.id]||{name:"",status:"Offen"};
  const stateClass=transferIsConfirmed(item)?"success":entry.status==="Offen"?"warning":"";
  const select=TRANSFER_STATUSES.map(value=>'<option value="'+safe(value)+'"'+(value===entry.status?' selected':'')+'>'+safe(value)+'</option>').join("");
  return '<article class="transfer-card">'+
    '<div class="transfer-top"><span class="transfer-date">'+safe(item.date)+'2027</span><span class="pill '+stateClass+'">'+safe(entry.status)+'</span></div>'+
    '<h3>'+safe(item.route)+'</h3>'+
    '<p class="transfer-note">'+safe(item.context)+'</p>'+
    (item.important?'<p class="transfer-critical">⚠ '+safe(item.important)+'</p>':"")+
    '<a class="link-action" href="'+safe(mapsUrl(item.origin,item.destination))+'" target="_blank" rel="noopener noreferrer">Route in Google Maps ↗</a>'+
    '<div class="transfer-fields">'+
    '<label class="field-wrap">Anbieter / Abholzeit / Notiz<input class="field-input" type="text" maxlength="180" data-transfer-note="'+safe(item.id)+'" value="'+safe(entry.name)+'" placeholder="Noch offen"></label>'+
    '<label class="field-wrap">Buchungsstatus<select class="field-input" data-transfer-status="'+safe(item.id)+'">'+select+'</select></label>'+
    '</div></article>';
}

function renderTransfers(){
  const booked=TRANSFERS.filter(transferIsConfirmed).length;
  document.querySelector("#transferSummary").textContent=booked+" von 6 Transfers gebucht oder bezahlt";
  document.querySelector("#transferList").innerHTML=TRANSFERS.map(transferHtml).join("");
  renderOverview();
}

function renderTasks(){
  const done=TASKS.filter(item=>state.checks[item.id]).length;
  document.querySelector("#taskProgress").textContent=done+" von "+TASKS.length+" erledigt";
  document.querySelector("#taskList").innerHTML=TASKS.map(item=>
    '<label class="task-row'+(state.checks[item.id]?' is-done':'')+'">'+
    '<input type="checkbox" data-task-id="'+safe(item.id)+'"'+(state.checks[item.id]?' checked':'')+'>'+
    '<span class="task-label">'+safe(item.text)+'</span>'+
    (item.important&&!state.checks[item.id]?'<span class="pill warning">Wichtig</span>':'')+
    '</label>'
  ).join("");
  renderOverview();
}

function renderFixedCosts(){
  document.querySelector("#fixedCostList").innerHTML=FIXED_COSTS.map(item=>
    '<div class="fixed-cost-row"><div><strong>'+safe(item.label)+'</strong><small>'+safe(item.detail)+'</small></div><strong>'+safe(MONEY.format(item.price))+'</strong></div>'
  ).join("");
}

function renderAdditionalCosts(){
  document.querySelector("#additionalCostList").innerHTML=ADDITIONAL_COSTS.map(item=>{
    const entry=state.costs[item.id];
    return '<div class="cost-row"><strong>'+safe(item.name)+'</strong>'+
      '<label class="field-wrap">Budget CHF<input class="field-input" data-cost-id="'+safe(item.id)+'" data-kind="planned" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Offen" value="'+safe(entry.planned??"")+'"></label>'+
      '<label class="field-wrap">Bezahlt CHF<input class="field-input" data-cost-id="'+safe(item.id)+'" data-kind="paid" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Offen" value="'+safe(entry.paid??"")+'"></label></div>';
  }).join("");
  updateCosts();
}

function updateCosts(){
  let paid=FIXED_PAID,planned=FIXED_PAID,missing=0;
  for(const item of ADDITIONAL_COSTS){
    const entry=state.costs[item.id]||{};
    const budget=decimal(entry.planned);
    const actual=decimal(entry.paid);
    if(actual!==null)paid+=actual;
    if(budget!==null||actual!==null)planned+=Math.max(budget??0,actual??0);
    else missing++;
  }
  document.querySelector("#paidTotal").textContent=MONEY.format(paid);
  document.querySelector("#plannedTotal").textContent=MONEY.format(planned);
  document.querySelector("#missingPrices").textContent=missing?missing+" weitere Ausgabenkategorien offen":"Alle zusätzlichen Kategorien erfasst";
}


let selectedCity="bangkok";
let weatherLoading=false;
let weatherLoaded=false;
let weatherResults={};

function mapsSearch(query){
  return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);
}
function prettyDate(value){
  const date=new Date(value+"T12:00:00Z");
  return new Intl.DateTimeFormat("de-CH",{weekday:"short",day:"numeric",month:"long",timeZone:"UTC"}).format(date);
}
function localDayKey(){
  const value=new Date();
  return [value.getFullYear(),String(value.getMonth()+1).padStart(2,"0"),String(value.getDate()).padStart(2,"0")].join("-");
}
function dayIsFlight(day){
  return ["2027-01-30","2027-01-31","2027-02-05","2027-02-11","2027-02-16"].includes(day.date);
}
function renderDayPlan(){
  const value=document.querySelector("#dayFilter").value||"all";
  const selected=DAYS.filter(day=>value==="all"||(value==="travel"?dayIsFlight(day):day.city===value));
  const today=localDayKey();
  const next=selected.find(day=>day.date>=today)||selected[0];
  document.querySelector("#dayPlan").innerHTML=selected.map(day=>{
    const city=DESTINATIONS.find(item=>item.id===day.city);
    return '<details class="day-card" id="day-'+safe(day.date)+'"'+(day.date===next?.date?' open':'')+'>'+
      '<summary class="day-summary"><span class="day-date-chip"><strong>'+safe(day.date.slice(8))+'</strong><small>'+safe(day.date.slice(5,7))+'.</small></span>'+
      '<span class="day-summary-title"><strong>'+safe(day.title)+'</strong><small>'+safe(prettyDate(day.date))+' · '+safe(city?.name||"Reisetag")+'</small></span>'+
      '<span class="day-badge">'+safe(day.badge)+'</span><span class="day-chevron" aria-hidden="true">⌄</span></summary>'+
      '<div class="day-body">'+
      '<div class="day-period"><span>☀️ Vormittag</span><p>'+safe(day.morning)+'</p></div>'+
      '<div class="day-period"><span>🍹 Nachmittag</span><p>'+safe(day.afternoon)+'</p></div>'+
      '<div class="day-period"><span>🌙 Abend</span><p>'+safe(day.evening)+'</p></div>'+
      '<div class="day-suggestion">💡 '+safe(day.tip)+'</div>'+
      '<a class="link-action" href="'+safe(mapsSearch(day.place))+'" target="_blank" rel="noopener noreferrer">📍 Ziel auf der Karte öffnen ↗</a>'+
      '<label class="day-personal-note">Eigene Notiz für diesen Tag<textarea rows="2" data-day-note="'+safe(day.date)+'" placeholder="Was möchtet ihr noch ergänzen?">'+safe(state.notes[day.date]||"")+'</textarea></label>'+
      '</div></details>';
  }).join("");
}
function showNextDay(){
  document.querySelector("#dayFilter").value="all";
  renderDayPlan();
  const today=localDayKey();
  const next=DAYS.find(day=>day.date>=today)||DAYS[DAYS.length-1];
  const target=document.querySelector("#day-"+next.date);
  if(target){
    target.open=true;
    target.scrollIntoView({block:"start",behavior:"smooth"});
  }
}
function selectCity(cityId){
  if(!DESTINATIONS.some(item=>item.id===cityId))return;
  selectedCity=cityId;
  renderDestination();
}
function renderDestination(){
  document.querySelector("#citySelector").innerHTML=DESTINATIONS.map(item=>
    '<button type="button" class="city-choice'+(item.id===selectedCity?' active':'')+'" data-city="'+safe(item.id)+'" aria-pressed="'+String(item.id===selectedCity)+'">'+safe(item.emoji)+' '+safe(item.name)+'</button>'
  ).join("");
  const city=DESTINATIONS.find(item=>item.id===selectedCity)||DESTINATIONS[0];
  const facts={
    bangkok:["🇹🇭 Thai Baht (THB)","🕒 +6 Stunden zur Schweiz im Februar","🚇 BTS/MRT oder Grab"],
    phuket:["🇹🇭 Thai Baht (THB)","🕒 +6 Stunden zur Schweiz im Februar","🚕 Grab oder gebuchter Fahrer"],
    "kuala-lumpur":["🇲🇾 Malaysischer Ringgit (MYR)","🕒 +7 Stunden zur Schweiz im Februar","🚆 MRT/LRT oder Grab"]
  };
  const osm="https://www.openstreetmap.org/export/embed.html?bbox="+encodeURIComponent(city.bbox.join(","))+"&layer=mapnik&marker="+encodeURIComponent(city.center.join(","));
  const sights=city.sights.map(place=>
    '<article class="place-card"><div class="place-head"><span class="place-emoji">'+safe(place.icon)+'</span><div><span class="place-category">'+safe(place.label)+'</span><h4>'+safe(place.name)+'</h4></div></div>'+
    '<p>'+safe(place.description)+'</p>'+
    '<div class="place-kid">👶 '+safe(place.family)+'</div>'+
    '<div class="place-links"><a href="'+safe(mapsSearch(place.query))+'" target="_blank" rel="noopener noreferrer">📍 Karte ↗</a>'+
    (place.url?'<a href="'+safe(place.url)+'" target="_blank" rel="noopener noreferrer">ℹ️ Mehr erfahren ↗</a>':'')+'</div></article>'
  ).join("");
  document.querySelector("#destinationDetail").innerHTML=
    '<section class="city-feature"><div class="city-feature-photo"><img src="'+safe(city.image)+'" alt="'+safe(city.name)+'" loading="lazy" decoding="async"></div>'+
    '<div class="city-feature-copy"><span class="city-feature-tag">'+safe(city.dates)+' · '+safe(city.character)+'</span><h3>'+safe(city.name)+'</h3><p>'+safe(city.intro)+'</p>'+
    '<div class="city-family"><strong>Mit Kleinkind</strong><span>'+safe(city.family)+'</span></div>'+
    '<div class="city-hotel">🏨 Eure Unterkunft: <strong>'+safe(city.hotel)+'</strong></div>'+
    '<div class="city-facts">'+(facts[city.id]||[]).map(item=>'<span>'+safe(item)+'</span>').join("")+'</div></div></section>'+
    '<div class="section-heading-small"><h3>Das lohnt sich vor Ort</h3><p>Die wichtigsten Orte nach Erlebniswert und Familientauglichkeit.</p></div>'+
    '<div class="places-grid">'+sights+'</div>'+
    '<details class="city-map-details"><summary>🗺️ Interaktive Stadtkarte einblenden <span>⌄</span></summary>'+
    '<div class="city-map-body"><iframe title="Stadtkarte '+safe(city.name)+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="'+safe(osm)+'"></iframe>'+
    '<p>© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap-Mitwirkende</a>. Kartenansicht zeigt die Region, nicht den genauen Hotelstandort.</p>'+
    '<a class="link-action" target="_blank" rel="noopener noreferrer" href="'+safe(mapsSearch(city.hotel+" "+city.name))+'">🏨 Euer Hotel auf Google Maps ↗</a></div></details>';
}
function weatherSymbol(code){
  if(code===0)return "☀️";
  if(code<=3)return "⛅";
  if(code<=48)return "🌫️";
  if(code<=67)return "🌧️";
  if(code<=82)return "🌦️";
  return "⛈️";
}
function average(values){
  return values.length?Math.round(values.reduce((sum,n)=>sum+n,0)/values.length):null;
}
function historicalSummary(data,city){
  const daily=data?.daily;
  if(!Array.isArray(daily?.time))return null;
  const highs=[],lows=[],rain=[];
  for(let i=0;i<daily.time.length;i++){
    const ym=String(daily.time[i]||"");
    const year=Number(ym.slice(0,4));
    const md=ym.slice(5);
    if(year>=2024&&year<=2026&&md>=city.weather.from&&md<=city.weather.to){
      const hi=daily.temperature_2m_max?.[i],lo=daily.temperature_2m_min?.[i],p=daily.precipitation_sum?.[i];
      if(Number.isFinite(hi)&&Number.isFinite(lo)){highs.push(hi);lows.push(lo)}
      if(Number.isFinite(p))rain.push(p>=1?1:0);
    }
  }
  if(!highs.length)return null;
  return {high:average(highs),low:average(lows),rain:rain.length?Math.round(100*rain.reduce((a,b)=>a+b,0)/rain.length):null,n:highs.length};
}
function forecastSummary(data,city){
  const daily=data?.daily;
  if(!Array.isArray(daily?.time))return [];
  return daily.time.flatMap((date,i)=>{
    if(date<city.weather.start||date>city.weather.end)return [];
    const high=daily.temperature_2m_max?.[i],low=daily.temperature_2m_min?.[i];
    if(!Number.isFinite(high)||!Number.isFinite(low))return [];
    return [{date,high:Math.round(high),low:Math.round(low),rain:daily.precipitation_probability_max?.[i],symbol:weatherSymbol(daily.weather_code?.[i]??2)}];
  });
}
function renderWeather(){
  document.querySelector("#weatherCards").innerHTML=DESTINATIONS.map(city=>{
    const result=weatherResults[city.id];
    let content;
    if(!result){
      content='<p class="weather-muted">Noch keine Daten geladen.</p>';
    }else{
      const h=result.historical;
      content=h?'<div class="weather-temperatures"><strong>'+safe(h.high)+'°</strong><span>Tageshöchst im Mittel</span><strong>'+safe(h.low)+'°</strong><span>Tagestiefst im Mittel</span></div>'+
        '<p class="weather-muted">Anteil Tage mit ≥ 1 mm Regen: '+(h.rain===null?'nicht verfügbar':safe(h.rain)+' %')+' · historischer Vergleich 2024–2026, '+safe(h.n)+' Tage.</p>':
        '<p class="weather-muted">Historische Werte derzeit nicht verfügbar.</p>';
      content+=result.forecast.length?'<div class="forecast-list"><strong>📅 Tatsächliche Reiseprognose (soweit verfügbar):</strong>'+
        result.forecast.map(d=>'<div class="forecast-row"><span>'+safe(d.symbol)+' '+safe(prettyDate(d.date))+'</span><strong>'+safe(d.low)+'–'+safe(d.high)+'°C</strong><span>Regen '+(Number.isFinite(d.rain)?safe(d.rain)+' %':'–')+'</span></div>').join("")+'</div>':
        '<p class="forecast-not-ready">Noch keine Vorhersage für eure Reisetage verfügbar (max. 16 Tage im Voraus).</p>';
    }
    return '<article class="weather-city-card"><h4>'+safe(city.emoji)+' '+safe(city.name)+'</h4><p class="weather-period">'+safe(city.dates)+'</p>'+content+'</article>';
  }).join("");
}
async function loadWeather(force=false){
  if(weatherLoading||weatherLoaded&&!force)return;
  weatherLoading=true;
  document.querySelector("#refreshWeather").disabled=true;
  if(!weatherLoaded)document.querySelector("#weatherCards").innerHTML='<p class="hintline">Historische Temperaturen und Vorhersagefenster werden geprüft …</p>';
  const next={};
  await Promise.all(DESTINATIONS.map(async city=>{
    const q=city.weather;
    const historicUrl="https://archive-api.open-meteo.com/v1/archive?latitude="+q.lat+"&longitude="+q.lon+
      "&start_date=2024-01-29&end_date=2026-02-16&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto";
    const forecastUrl="https://api.open-meteo.com/v1/forecast?latitude="+q.lat+"&longitude="+q.lon+
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&forecast_days=16&timezone="+encodeURIComponent(q.timezone);
    const [historic,forecast]=await Promise.allSettled([
      fetch(historicUrl).then(r=>{if(!r.ok)throw Error("Historische Daten nicht erreichbar");return r.json()}),
      fetch(forecastUrl).then(r=>{if(!r.ok)throw Error("Prognose nicht erreichbar");return r.json()})
    ]);
    next[city.id]={
      historical:historic.status==="fulfilled"?historicalSummary(historic.value,city):null,
      forecast:forecast.status==="fulfilled"?forecastSummary(forecast.value,city):[]
    };
  }));
  weatherResults=next;
  weatherLoading=false;
  weatherLoaded=true;
  document.querySelector("#refreshWeather").disabled=false;
  renderWeather();
}

function refresh(){
  renderOverview();
  renderTransfers();
  renderTasks();
  renderFixedCosts();
  renderAdditionalCosts();
  renderDayPlan();
  renderDestination();
  renderWeather();
  document.querySelector("#generalNotes").value=state.generalNotes;
}

const TABS=["reise","tage","orte","transfers","vorbereitung","kosten"];

function activateTab(tab,scroll=true){
  if(!TABS.includes(tab))return;
  document.querySelectorAll("[role=tab]").forEach(button=>{
    const active=button.dataset.tab===tab;
    button.setAttribute("aria-selected",String(active));
    button.tabIndex=active?0:-1;
  });
  document.querySelectorAll("[role=tabpanel]").forEach(panel=>{panel.hidden=panel.id!==tab});
  try{history.replaceState(null,"","#"+tab)}catch(error){}
  if(tab==="orte")loadWeather();
  if(scroll)window.scrollTo({top:0,behavior:"auto"});
}

function downloadBackup(){
  const content=JSON.stringify(state,null,2);
  const url=URL.createObjectURL(new Blob([content],{type:"application/json"}));
  const a=document.createElement("a");
  a.href=url;
  a.download="reisedossier-2027-backup.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

async function importBackup(file){
  if(!file||file.size>1048576)throw new Error("Eine JSON-Datei bis 1 MB auswählen.");
  const content=await file.text();
  const imported=sanitise(JSON.parse(content));
  if(!confirm("Alle lokalen Eingaben durch das Backup ersetzen?"))return;
  state=imported;
  persist();
  refresh();
  document.querySelector("#importResult").textContent="Backup erfolgreich importiert.";
}

function readExpiry(){
  try{
    const raw=localStorage.getItem(DASHBOARD_ACCESS_KEY);
    if(!raw)return null;
    const record=JSON.parse(raw);
    if(typeof record.code==="string"&&record.code.length>0&&Number.isFinite(record.expiresAt))return record.expiresAt;
  }catch(error){}
  return null;
}

function lockPage(){
  try{localStorage.removeItem(DASHBOARD_ACCESS_KEY)}catch(error){}
  window.location.reload();
}

const sessionExpiry=readExpiry();

function checkExpiry(){
  if(sessionExpiry===null)return;
  const current=readExpiry();
  if(current===null||current!==sessionExpiry||current<=Date.now())lockPage();
}

if(sessionExpiry!==null){
  setTimeout(checkExpiry,Math.max(0,sessionExpiry-Date.now()+100));
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkExpiry()});
  window.addEventListener("pageshow",checkExpiry);
}

document.querySelector("#lockDashboard").addEventListener("click",lockPage);
document.querySelectorAll("[role=tab]").forEach(button=>{
  button.addEventListener("click",()=>activateTab(button.dataset.tab));
  button.addEventListener("keydown",event=>{
    if(!["ArrowRight","ArrowLeft","Home","End"].includes(event.key))return;
    event.preventDefault();
    const list=[...document.querySelectorAll("[role=tab]")];
    const index=list.indexOf(button);
    const next=event.key==="Home"?0:event.key==="End"?list.length-1:(index+(event.key==="ArrowRight"?1:-1)+list.length)%list.length;
    activateTab(list[next].dataset.tab);
    list[next].focus();
  });
});

document.addEventListener("click",event=>{
  const button=event.target.closest("[data-go]");
  if(button)activateTab(button.dataset.go);
  const city=event.target.closest("[data-city-open]");
  if(city){
    selectCity(city.dataset.cityOpen);
    activateTab("orte");
  }
});
document.querySelector("#dayFilter").addEventListener("change",renderDayPlan);
document.querySelector("#showNextDay").addEventListener("click",()=>{
  activateTab("tage");
  showNextDay();
});
document.querySelector("#dayPlan").addEventListener("input",event=>{
  const date=event.target.dataset.dayNote;
  if(!date||!DAYS.some(item=>item.date===date))return;
  state.notes[date]=event.target.value.slice(0,2000);
  persist();
});
document.querySelector("#citySelector").addEventListener("click",event=>{
  const city=event.target.closest("[data-city]");
  if(city)selectCity(city.dataset.city);
});
document.querySelector("#refreshWeather").addEventListener("click",()=>loadWeather(true));

document.querySelector("#transferList").addEventListener("input",event=>{
  const id=event.target.dataset.transferNote;
  if(!id||!TRANSFERS.some(item=>item.id===id))return;
  state.bookings[id].name=event.target.value.slice(0,180);
  persist();
});

document.querySelector("#transferList").addEventListener("change",event=>{
  const id=event.target.dataset.transferStatus;
  if(!id||!TRANSFERS.some(item=>item.id===id)||!TRANSFER_STATUSES.includes(event.target.value))return;
  state.bookings[id].status=event.target.value;
  persist();
  renderTransfers();
});

document.querySelector("#taskList").addEventListener("change",event=>{
  const id=event.target.dataset.taskId;
  if(!id||!TASKS.some(item=>item.id===id))return;
  state.checks[id]=event.target.checked;
  persist();
  renderTasks();
});

document.querySelector("#additionalCostList").addEventListener("input",event=>{
  const id=event.target.dataset.costId;
  const kind=event.target.dataset.kind;
  if(!id||!ADDITIONAL_COSTS.some(item=>item.id===id)||!["planned","paid"].includes(kind))return;
  state.costs[id][kind]=decimal(event.target.value);
  persist();
  updateCosts();
});

document.querySelector("#generalNotes").addEventListener("input",event=>{
  state.generalNotes=event.target.value.slice(0,5000);
  persist();
});

document.querySelector("#exportData").addEventListener("click",downloadBackup);
document.querySelector("#importTrigger").addEventListener("click",()=>document.querySelector("#importFile").click());
document.querySelector("#importFile").addEventListener("change",async event=>{
  try{await importBackup(event.target.files?.[0])}catch(error){document.querySelector("#importResult").textContent="Import fehlgeschlagen: "+error.message}
  event.target.value="";
});

document.querySelector("#clearData").addEventListener("click",()=>{
  if(!confirm("Lokale Transferdetails, Kosten, Häkchen und Notizen löschen? Die bezahlten Reisebuchungen bleiben bestehen."))return;
  state=sanitise({version:2});
  persist();
  refresh();
  document.querySelector("#importResult").textContent="Lokale Eingaben zurückgesetzt.";
});

document.addEventListener("focusin",event=>{
  if(event.target.matches("input:not([type=checkbox]),textarea,select"))document.body.classList.add("keyboard-open");
});
document.addEventListener("focusout",()=>{
  setTimeout(()=>{
    if(!document.activeElement?.matches("input:not([type=checkbox]),textarea,select"))document.body.classList.remove("keyboard-open");
  },120);
});
window.addEventListener("hashchange",()=>{
  const id=location.hash.slice(1);
  if(TABS.includes(id))activateTab(id,false);
});

refresh();
activateTab(TABS.includes(location.hash.slice(1))?location.hash.slice(1):"reise",false);

document.documentElement.dataset.dashboardReady="true";
})();
