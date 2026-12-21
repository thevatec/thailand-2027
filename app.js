"use strict";

const DESTINATIONS = [
{id:"bangkok",name:"Bangkok",flag:"🇹🇭",lat:13.7563,lon:100.5018,from:"01-31",to:"02-04"},
{id:"phuket",name:"Phuket",flag:"🇹🇭",lat:7.8804,lon:98.3923,from:"02-05",to:"02-10"},
{id:"kuala-lumpur",name:"Kuala Lumpur",flag:"🇲🇾",lat:3.1390,lon:101.6869,from:"02-11",to:"02-15"}
];

const DAYS = [
  {date:"2027-01-30",city:"Anreise",area:"reise",travel:true,title:"Start in Genf",morning:"Anreise nach Genf organisieren und Reiseunterlagen prüfen.",afternoon:"Rechtzeitig am Flughafen GVA eintreffen; mit Kind genügend Puffer lassen.",evening:"20:40 Abflug mit Emirates EK084 nach Dubai.",tip:"Kein weiteres Programm einplanen."},
  {date:"2027-01-31",city:"Bangkok",area:"bangkok",travel:true,title:"Ankommen statt Sightseeing",morning:"06:05 Ankunft Dubai, 08:55 Weiterflug EK370.",afternoon:"18:05 Ankunft am Flughafen Bangkok-Suvarnabhumi (BKK).",evening:"Transfer zur gebuchten Jasmine Grande Residence Suite, einchecken und ausruhen.",tip:"Einreise und Gepäckausgabe benötigen Zeit. Hotel-Transfer ab BKK noch organisieren."},
  {date:"2027-02-01",city:"Bangkok",area:"bangkok",title:"Sanft in Bangkok starten",morning:"Gemütlicher Spaziergang im Benjakitti Park, möglichst vor der Mittagshitze.",afternoon:"Hotelpause, Mittagsschlaf und Pool.",evening:"Optional ICONSIAM oder kurzer Spaziergang in der Umgebung.",tip:"Ersten vollen Tag bewusst locker halten.",map:"Benjakitti Park Bangkok"},
  {date:"2027-02-02",city:"Bangkok",area:"bangkok",title:"Tempel & Fluss erleben",morning:"Früh Wat Pho oder Wat Arun besuchen; nur einen Tempel als Hauptziel wählen.",afternoon:"Mittagspause im Hotel.",evening:"Kurze Bootsfahrt auf dem Chao Phraya nur wenn es für das Kind passt.",tip:"Religiöse Stätten erfordern passende Kleidung; Öffnungszeiten prüfen.",map:"Wat Pho Bangkok"},
  {"date":"2027-02-03","city":"Bangkok","area":"bangkok","title":"Grüne Oase oder Aquarium","morning":"Lumphini Park für einen entspannten Spaziergang.","afternoon":"Optional SEA LIFE Bangkok als Regenalternative, danach Hotelpause.","evening":"Gemütlicher Abend ohne Packstress.","tip":"Weiterreise erst am 05.02.","map":"Lumphini Park Bangkok"},
  {"date":"2027-02-04","city":"Bangkok","area":"bangkok","title":"Zusätzlicher Bangkok-Tag","morning":"Chinatown oder Spaziergang am Chao Phraya.","afternoon":"Hotelpause und freie Zeit.","evening":"Für den Flug nach Phuket am Folgetag packen.","tip":"Alle 5 Nächte in der Jasmine Grande Residence Suite gebucht und vollständig bezahlt (CHF 337.30).","map":"Chinatown Bangkok"},
  {"date":"2027-02-05","city":"Phuket","area":"phuket","travel":true,"title":"Bangkok → Phuket · FD3023","morning":"Gemütlicher Vormittag in Bangkok. Hotel-Checkout organisieren und früh genug die Fahrt zum Flughafen Don Mueang (DMK) planen.","afternoon":"Bestätigter Thai-AirAsia-Flug FD3023: Abflug DMK um 17:10 Uhr (lokal).","evening":"18:35 Ankunft Phuket (HKT), Gepäck abholen und Transfer zum gebuchten Wyndham Garden Phuket Kamala, 188 Moo 3, Kamala. Später Check-in.","tip":"Poolzugangs-Suite gebucht. Ankunft erst am Abend: Transfer vorab organisieren und keine Aktivitäten mehr planen."},
  {"date":"2027-02-06","city":"Phuket","area":"phuket","title":"Kamala Beach und Pool-Suite","morning":"Kamala Beach in Hotelnähe gemütlich erkunden.","afternoon":"Poolzugang nutzen und Mittagsschlaf im Hotel.","evening":"Abendessen in Kamala.","tip":"Erster voller Phuket-Tag mit Kleinkind: kurze Wege und Erholung.","map":"Kamala Beach Phuket"},
  {"date":"2027-02-07","city":"Phuket","area":"phuket","title":"Gemütlicher Tag in Kamala","morning":"Früh am Kamala Beach spazieren oder im Hotel entspannen.","afternoon":"Pause und Pool an der gebuchten Suite.","evening":"Optional kurzer Ausflug an der Kamala-Strandpromenade.","tip":"Kein Ortswechsel nötig. Sonne und Badebedingungen beachten.","map":"Kamala Beach Phuket"},
  {"date":"2027-02-08","city":"Phuket","area":"phuket","title":"Surin Beach oder Hotel-Tag","morning":"Optional Surin Beach besuchen, sonst Kamala Beach.","afternoon":"Rückkehr ins Wyndham Garden Phuket Kamala, Pause und Pool.","evening":"Entspanntes Abendessen in Kamala.","tip":"Nur einen Ausflug einplanen und die Fahrzeit vom Hotel berücksichtigen.","map":"Surin Beach Phuket"},
  {"date":"2027-02-09","city":"Phuket","area":"phuket","title":"Optional Phuket Old Town","morning":"Optional die Altstadt von Phuket mit Cafés erkunden; nur bei ausreichender Energie.","afternoon":"Zurück zum Hotel in Kamala, Mittagsschlaf und Pool.","evening":"Freier Abend.","tip":"Die Altstadt liegt nicht direkt bei Kamala. Ausflug ist optional.","map":"Old Phuket Town"},
  {"date":"2027-02-10","city":"Phuket","area":"phuket","title":"Letzter Tag in Kamala","morning":"Kamala Beach oder entspannter Vormittag am Hotelpool.","afternoon":"Koffer packen und lange Pause einplanen.","evening":"Früh essen und schlafen: der AirAsia-Flug startet morgen um 08:15 Uhr ab Phuket.","tip":"Frühen Transfer vom Wyndham Garden Phuket Kamala nach HKT unbedingt am Vortag organisieren.","map":"Kamala Beach Phuket"},
  {"date":"2027-02-11","city":"Kuala Lumpur","area":"kuala-lumpur","travel":true,"title":"Phuket → Kuala Lumpur · AK819","morning":"Sehr früher Check-out aus dem Wyndham Garden Phuket Kamala und Transfer nach HKT. Bestätigter AirAsia-Flug AK819: Abflug um 08:15 Uhr.","afternoon":"Ankunft Kuala Lumpur (KUL) um 10:50 Uhr (Ortszeit). Einreise, Gepäck und Transfer zum bezahlten Dorsett Kuala Lumpur, 172 Jalan Imbi.","evening":"Einchecken im Dorsett Kuala Lumpur und gemütliches Abendessen in Bukit Bintang.","tip":"Transfer vom Hotel in Kamala zum Flughafen HKT sehr früh planen. Check-in- und Gepäckzeiten der Airline beachten."},
  {"date":"2027-02-12","city":"Kuala Lumpur","area":"kuala-lumpur","title":"KLCC & Aquaria","morning":"KLCC Park und Blick auf die Petronas Towers.","afternoon":"Aquaria KLCC optional, anschliessend Mittagsschlaf.","evening":"Kurzer Spaziergang am Abend.","tip":"Öffnungszeiten und Alterseignung prüfen.","map":"KLCC Park Kuala Lumpur"},
  {"date":"2027-02-13","city":"Kuala Lumpur","area":"kuala-lumpur","title":"Botanischer Garten","morning":"Perdana Botanical Gardens oder KL Bird Park.","afternoon":"Hotel- und Mittagspause.","evening":"Abendessen nach Lust und Laune.","tip":"Genügend Wasser und Schatten einplanen.","map":"Perdana Botanical Gardens Kuala Lumpur"},
  {"date":"2027-02-14","city":"Kuala Lumpur","area":"kuala-lumpur","title":"Kuala Lumpur entdecken","morning":"Merdeka Square und Cafés in der Umgebung.","afternoon":"Freier Nachmittag oder Indoor-Ausflug bei Regen.","evening":"Familienabendessen.","tip":"Nur ein Hauptziel pro Tag mit Kleinkind.","map":"Merdeka Square Kuala Lumpur"},
  {date:"2027-02-15",city:"Kuala Lumpur",area:"kuala-lumpur",title:"Letzter entspannter Reisetag",morning:"Gemütliches Frühstück, Einkaufszentrum oder kurzer Stadtrundgang.",afternoon:"Packen und Transfer zum Flughafen für den nächsten Morgen planen.",evening:"Früh schlafen; der Rückflug startet am Folgetag um 10:15.",tip:"Nicht zu weit vom Hotel weggehen. Flughafentransfer fixieren."},
  {date:"2027-02-16",city:"Rückreise",area:"reise",travel:true,title:"Kuala Lumpur → Zürich",morning:"Sehr früher Check-out aus dem Dorsett Kuala Lumpur, 172 Jalan Imbi, und Transfer zum Flughafen KUL. 10:15 EK345 nach Dubai.",afternoon:"13:20 Ankunft DXB, Umstieg 2 h 35 min; 15:55 EK085 nach Zürich.",evening:"19:50 planmässige Ankunft in Zürich.",tip:"Mit Kind und aufgegebenem Gepäck genügend Transfer- und Flughafenpuffer vorsehen."}
];

const BOOKING_ROWS = [
{id:"hotel-bkk-extra",date:"31.01.–05.02.",label:"Jasmine Grande Residence Suite · 5 Nächte",placeholder:"Hotel",seed:"Junior-Suite · Stadtblick · 5 Nächte bezahlt",defaultStatus:"Bezahlt",confirmed:true,paid:true},
{id:"hotel-kul",date:"11.02.–16.02.",label:"Dorsett Kuala Lumpur · 5 Nächte",placeholder:"Hotelname",seed:"Standard-Doppel- oder Zweibettzimmer (Dorsett) · CHF 505.51 bezahlt",defaultStatus:"Bezahlt",confirmed:true,paid:true},
{id:"flight-bkk-hkt",date:"05.02.",label:"FD3023 · Bangkok DMK → Phuket HKT",placeholder:"Flugnummer / Airline",seed:"Thai AirAsia · 17:10–18:35 · Direkt",defaultStatus:"Bezahlt",confirmed:true,paid:true},
{id:"flight-hkt-kul",date:"11.02.",label:"AK819 · Phuket HKT → Kuala Lumpur KUL",placeholder:"Flugnummer / Airline",seed:"AirAsia · 08:15–10:50 · Direkt",defaultStatus:"Bezahlt",confirmed:true,paid:true},
{id:"transfer-bkk",date:"31.01.",label:"BKK → Hotel Bangkok",placeholder:"Transferart"},
{id:"transfer-bkk-out",date:"05.02.",label:"Bangkok Hotel → Flughafen",placeholder:"Transferart"},
{id:"transfer-hkt-arr",date:"05.02.",label:"HKT → Hotel Phuket",placeholder:"Transferart"},
{id:"transfer-hkt-out",date:"11.02.",label:"Phuket Hotel → HKT",placeholder:"Transferart"},
{id:"transfer-kul-arr",date:"11.02.",label:"KUL → Hotel Kuala Lumpur",placeholder:"Transferart"},
{id:"transfer-kul",date:"16.02.",label:"Hotel Kuala Lumpur → KUL",placeholder:"Transferart"}
];

const COST_ITEMS = [
{id:"ground",group:"Transfers",name:"Flughafen- & Hoteltransfers"},
{id:"food",group:"Alltag",name:"Essen und Getränke"},
{id:"activities",group:"Alltag",name:"Eintritte & Aktivitäten"},
{id:"other",group:"Reserve",name:"Sonstige Kosten / Puffer"}
];

const TASKS = [
{id:"baggage",text:"Emirates-Freigepäck und Kleinkind-Regeln prüfen",priority:true},
{id:"bkk-hkt",text:"AirAsia FD3023 vom 05.02.: Check-in und Kinderwagen-/Kleinkind-Regeln klären (2 × 25 kg Aufgabegepäck bereits gebucht)",priority:true},
{id:"hkt-kul",text:"AirAsia AK819 vom 11.02.: frühen Transfer und Check-in organisieren (2 × 25 kg Aufgabegepäck gebucht)",priority:true},
{id:"hotel-kul-details",text:"Dorsett Kuala Lumpur: Standardzimmer-Bettenaufteilung, Babybett und Frühstück klären"},
{id:"phuket-payment",text:"Wyndham Garden Phuket Kamala: Stornierungsbedingungen, Babybett, Frühstück und Kinderbelegung prüfen"},
{id:"children",text:"Babybett, Kinderstuhl, Verpflegung und Kinderwagen pro Hotel klären"},
{id:"transfers",text:"Flughafentransfers und Kindersitz-Optionen abklären"},
{id:"departure",text:"Frühen KUL-Transfer für den 16.02. sicherstellen",priority:true},
{id:"entry",text:"Einreisebestimmungen und Passgültigkeit offiziell prüfen"},
{id:"health",text:"Reiseapotheke, Sonnenschutz und Reisegesundheit organisieren"},
{id:"insurance",text:"Reise- und Krankenversicherungsdeckung prüfen"},
{id:"money",text:"Budget für Verpflegung, Transporte, Eintritte und Reserve festlegen"},
{id:"offline",text:"Offline-Karten, eSIM/SIM und Notfallkontakte vorbereiten"},
{id:"reconfirm",text:"Flugzeiten, Hotels und Transfers kurz vor Abreise prüfen"}
];

const EUROPE_FLIGHT_COST=1388.49;
const BANGKOK_FIVE_NIGHT_COST=337.30;
const AIRASIA_BOTH_FLIGHTS_COST=407.95;
const PHUKET_HOTEL_BOOKED_PRICE=1237.15;
const DORSETT_KUALA_LUMPUR_COST=505.51;
const CONFIRMED_FIXED_COSTS=EUROPE_FLIGHT_COST+BANGKOK_FIVE_NIGHT_COST+AIRASIA_BOTH_FLIGHTS_COST+PHUKET_HOTEL_BOOKED_PRICE+DORSETT_KUALA_LUMPUR_COST;
const STORAGE_KEY="thailand2027-dashboard-v2";
const oldCostNames={Phuket:"hkt","Kuala Lumpur":"kul","BKK-HKT":"bkk-hkt","HKT-KUL":"hkt-kul",Weitere:"other"};
const WEATHER_CODE={0:["☀️","Sonnig"],1:["🌤️","Überwiegend klar"],2:["⛅","Teilweise bewölkt"],3:["☁️","Bewölkt"],45:["🌫️","Neblig"],48:["🌫️","Nebel"],51:["🌦️","Leichter Nieselregen"],53:["🌦️","Nieselregen"],55:["🌧️","Stärkerer Nieselregen"],61:["🌧️","Leichter Regen"],63:["🌧️","Regen"],65:["🌧️","Starker Regen"],80:["🌦️","Regenschauer"],81:["🌧️","Schauer"],82:["⛈️","Starke Schauer"],95:["⛈️","Gewitter"],96:["⛈️","Gewitter"],99:["⛈️","Gewitter"]};

const money=new Intl.NumberFormat("de-CH",{style:"currency",currency:"CHF",minimumFractionDigits:2,maximumFractionDigits:2});
const dateLabel=new Intl.DateTimeFormat("de-CH",{weekday:"short",day:"2-digit",month:"short",timeZone:"UTC"});
const weatherCurrent={};
const weatherHistoric={};
const forecastByDate={};
let weatherLoading=false;
let historicLoading=false;
let forecastLoaded=false;

function safeText(value){
  return String(value??"").replace(/[&<>"']/g,function(char){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]});
}
function decimal(value){
  if(value===""||value===null||value===undefined)return null;
  const n=Number(value);
  return Number.isFinite(n)&&n>=0&&n<=100000000?n:null;
}
function freshState(){
  return {version:2,costs:{},bookings:{},checks:{},notes:{},generalNotes:""};
}
function sanitise(source){
  const result=freshState();
  if(!source||typeof source!=="object"||source.version!==2)throw new Error("Unbekanntes Datenformat.");
  for(const item of COST_ITEMS){
    const src=source.costs?.[item.id]||{};
    result.costs[item.id]={planned:decimal(src.planned),paid:decimal(src.paid)};
  }
  const allowed=["Offen","Angefragt","Bestätigung ausstehend","Reserviert","Gebucht","Bezahlt"];
  for(const item of BOOKING_ROWS){
    const src=source.bookings?.[item.id]||{};
    result.bookings[item.id]={
      name:item.paid?item.seed:typeof src.name==="string"&&src.name.length?src.name.slice(0,180):(item.seed||""),
      status:item.paid?"Bezahlt":item.confirmed&&src.status!=="Bezahlt"?"Gebucht":allowed.includes(src.status)&&!(item.defaultStatus&&src.status==="Offen"&&!src.name)?src.status:(item.defaultStatus||"Offen")
    };
  }
  for(const item of TASKS)result.checks[item.id]=source.checks?.[item.id]===true;
  for(const item of DAYS)result.notes[item.date]=typeof source.notes?.[item.date]==="string"?source.notes[item.date].slice(0,2000):"";
  result.generalNotes=typeof source.generalNotes==="string"?source.generalNotes.slice(0,5000):"";
  return result;
}
function loadState(){
  try{
    const old=localStorage.getItem(STORAGE_KEY);
    if(old)return sanitise(JSON.parse(old));
    const legacy=localStorage.getItem("thailand2027-costs");
    if(legacy){
      const migrated=freshState();
      const parsed=JSON.parse(legacy);
      for(const key of Object.keys(oldCostNames)){
        const amount=decimal(parsed[key]);
        if(amount!==null)migrated.costs[oldCostNames[key]]={planned:amount,paid:null};
      }
      return sanitise(migrated);
    }
  }catch(err){}
  return sanitise(freshState());
}
let state=loadState();
function persist(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}catch(err){}
}
function placeName(area){
  if(area==="reise")return "Reisetag";
  return DESTINATIONS.find(d=>d.id===area)?.name||area;
}
function weatherTag(area,date){
  const forecast=forecastByDate[area+"|"+date];
  if(forecast)return forecast.symbol+" Prognose: "+forecast.low+"–"+forecast.high+" °C, Regenrisiko "+forecast.rain+" %";
  const hist=weatherHistoric[area];
  if(hist)return "🌤️ Historisch in dieser Reiseperiode: Ø "+hist.low+"–"+hist.high+" °C, "+hist.rain+" % Regentage";
  return "Wetterdaten folgen bei Verfügbarkeit";
}
function renderDays(){
  const filter=document.querySelector("#dayFilter").value;
  const list=document.querySelector("#dayList");
  const selected=DAYS.filter(d=>filter==="all"||d.area===filter);
  list.innerHTML=selected.map(function(day){
    const dat=new Date(day.date+"T12:00:00Z");
    const date=day.date.slice(-2);
    const label=dateLabel.format(dat);
    const badge=day.travel?'<span class="status info">✈️ Reisetag</span>':'<span class="status neutral">📍 '+safeText(day.city)+'</span>';
    const map=day.map?'<a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(day.map)+'">🗺 In Google Maps ansehen ↗</a>':"";
    return '<article class="day-card"><div class="day-date"><b>'+date+'</b><span>'+safeText(label.slice(0,-4))+'</span><span>'+safeText(day.date.slice(5,7))+'/2027</span></div>'+
      '<div class="day-details"><div class="day-top"><h3>'+safeText(day.title)+'</h3>'+badge+'</div>'+
      '<p class="day-weather" data-weather-for="'+safeText(day.date)+'">'+safeText(weatherTag(day.area,day.date))+'</p>'+
      '<div class="day-line"><b>MORGEN</b><span>'+safeText(day.morning)+'</span></div>'+
      '<div class="day-line"><b>MITTAG</b><span>'+safeText(day.afternoon)+'</span></div>'+
      '<div class="day-line"><b>ABEND</b><span>'+safeText(day.evening)+'</span></div>'+
      '<p class="hintline">💡 '+safeText(day.tip)+(map?" · "+map:"")+'</p>'+
      '<div class="day-note"><label for="note-'+day.date+'">Eigene Notizen für diesen Tag</label><textarea id="note-'+day.date+'" data-day-note="'+day.date+'" placeholder="Plan ergänzen, Verschiebungen notieren …" maxlength="2000"></textarea></div></div></article>';
  }).join("");
  list.querySelectorAll("[data-day-note]").forEach(function(input){input.value=state.notes[input.dataset.dayNote]||""});
}
function renderBookings(){
  const html=BOOKING_ROWS.map(function(item){
    const s=state.bookings[item.id]||{name:item.seed||"",status:item.defaultStatus||"Offen"};
    return '<tr><td>'+safeText(item.date)+'</td><td><strong>'+safeText(item.label)+'</strong></td><td><input class="field book" type="text" data-book-name="'+safeText(item.id)+'" maxlength="180" placeholder="'+safeText(item.placeholder)+'" value="'+safeText(s.name)+'" '+(item.paid?'readonly title="Gebucht und bezahlt" ':'')+'aria-label="Name '+safeText(item.label)+'"></td><td><select class="booking-status" data-book-status="'+safeText(item.id)+'" '+(item.paid?'disabled title="Gebucht und bezahlt" ':'')+'aria-label="Status '+safeText(item.label)+'">'+["Offen","Angefragt","Bestätigung ausstehend","Reserviert","Gebucht","Bezahlt"].map(function(opt){return '<option value="'+opt+'"'+(opt===s.status?" selected":"")+'>'+opt+'</option>'}).join("")+'</select></td></tr>';
  }).join("");
  document.querySelector("#bookingsBody").innerHTML=html;
}
function renderCosts(){
  document.querySelector("#costRows").innerHTML=COST_ITEMS.map(function(item){
    return '<tr><td>'+safeText(item.group)+'</td><td>'+safeText(item.name)+'</td>'+
      '<td class="right"><input type="number" inputmode="decimal" min="0" max="100000000" step="0.01" placeholder="Offen" class="field money" data-amount="'+item.id+'" data-kind="planned" '+(item.id==="hkt"?'readonly title="Preis aus bestätigter Hotelbuchung"':"")+' aria-label="Budget CHF '+safeText(item.name)+'"></td>'+
      '<td class="right"><input type="number" inputmode="decimal" min="0" max="100000000" step="0.01" placeholder="Offen" class="field money" data-amount="'+item.id+'" data-kind="paid" aria-label="Bezahlt CHF '+safeText(item.name)+'"></td></tr>';
  }).join("");
  document.querySelectorAll("[data-amount]").forEach(function(input){
    const cost=state.costs[input.dataset.amount];
    const value=cost?.[input.dataset.kind];
    input.value=value===null||value===undefined?"":String(value);
  });
  updateCosts();
}
function updateCosts(){
  let paid=CONFIRMED_FIXED_COSTS,planned=CONFIRMED_FIXED_COSTS,missing=0,withEstimate=0;
  for(const item of COST_ITEMS){
    const cost=state.costs[item.id]||{};
    const plan=decimal(cost.planned),actual=decimal(cost.paid);
    if(actual!==null)paid+=actual;
    if(plan!==null){planned+=plan;withEstimate++}
    else if(actual!==null){planned+=actual;withEstimate++}
    else missing++;
  }
  document.querySelector("#budgetPaid").textContent=money.format(paid);
  document.querySelector("#budgetPlanned").textContent=money.format(planned);
  document.querySelector("#budgetPerPerson").textContent=money.format(paid/3);
  document.querySelector("#overviewPaid").textContent=money.format(paid);
  document.querySelector("#budgetOpen").textContent=missing?missing+" Positionen offen":"Alle Positionen erfasst";
  document.querySelector("#costCoverage").style.width=Math.round(withEstimate/COST_ITEMS.length*100)+"%";
  document.querySelector("#costHint").textContent=missing?
    "Für "+missing+" von "+COST_ITEMS.length+" Kategorien ist noch kein Preis vorhanden. Planungsbetrag ist daher keine vollständige Reiseprognose.":
    "Alle Kategorien haben einen Betrag. Prüfe trotzdem, ob weitere Ausgaben hinzugekommen sind.";
}
function renderTasks(){
  const done=TASKS.filter(item=>state.checks[item.id]).length;
  const open=TASKS.length-done;
  document.querySelector("#taskProgress").textContent=done+" von "+TASKS.length+" erledigt";
  document.querySelector("#taskProgressBar").style.width=Math.round(done/TASKS.length*100)+"%";
  document.querySelector("#overviewTasks").textContent=open+" offen";
  document.querySelector("#taskList").innerHTML=TASKS.map(function(item){
    return '<div class="checkitem"><input type="checkbox" data-check="'+safeText(item.id)+'" id="check-'+safeText(item.id)+'"'+(state.checks[item.id]?" checked":"")+'><label for="check-'+safeText(item.id)+'">'+safeText(item.text)+(item.priority?' <span class="status open">Priorität</span>':"")+'</label></div>';
  }).join("");
  const urgent=TASKS.filter(item=>item.priority&&!state.checks[item.id]).slice(0,4);
  document.querySelector("#overviewNext").innerHTML=urgent.length?
    urgent.map(item=>'<div class="checkitem" style="border:0;padding:8px 0"><span>◯</span><span class="small">'+safeText(item.text)+'</span></div>').join(""):
    '<p class="small muted">Alle dringenden Aufgaben abgehakt 🎉</p>';
}
function activateTab(id,focus,scroll=true){
  if(!document.getElementById(id))return;
  document.querySelectorAll("[role=tab]").forEach(function(tab){
    const active=tab.dataset.tab===id;
    tab.setAttribute("aria-selected",active?"true":"false");
    tab.tabIndex=active?0:-1;
    if(active&&focus)tab.focus();
  });
  document.querySelectorAll("[role=tabpanel]").forEach(function(panel){panel.hidden=panel.id!==id});
  try{history.replaceState(null,"","#"+id)}catch(err){}
  if(id==="days"){renderDays();loadHistorical();loadForecast()}
  if(id==="weather"){loadHistorical();loadForecast()}
  if(scroll){
    requestAnimationFrame(function(){
      const content=document.querySelector(".content");
      if(!content)return;
      const offset=window.matchMedia("(max-width:620px)").matches?12:82;
      window.scrollTo({top:Math.max(0,content.getBoundingClientRect().top+window.scrollY-offset),behavior:"auto"});
    });
  }
}
function downloadJson(){
  const data=JSON.stringify(state,null,2);
  const url=URL.createObjectURL(new Blob([data],{type:"application/json"}));
  const link=document.createElement("a");link.href=url;link.download="thailand-2027-reiseplanung.json";
  document.body.append(link);link.click();link.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},1000);
}
function enhanceTables(){
  document.querySelectorAll(".tbl").forEach(function(table){
    const headers=[...table.querySelectorAll("thead th")].map(th=>th.textContent.trim());
    table.querySelectorAll("tbody tr").forEach(function(row){
      [...row.querySelectorAll(":scope > td")].forEach(function(cell,index){
        cell.setAttribute("data-label",headers[index]||"");
      });
    });
  });
}
function refreshAll(){
  renderDays();renderBookings();renderCosts();renderTasks();
  enhanceTables();
  document.querySelector("#generalNotes").value=state.generalNotes;
}
async function importJson(file){
  if(!file||file.size>1024*1024)throw new Error("Bitte eine JSON-Datei unter 1 MB wählen.");
  const content=await file.text();
  const parsed=sanitise(JSON.parse(content));
  if(!confirm("Alle aktuellen lokalen Eingaben durch die importierten Daten ersetzen?"))return;
  state=parsed;persist();refreshAll();
  document.querySelector("#importResult").textContent="Daten erfolgreich importiert.";
}
function weatherDescription(code){return WEATHER_CODE[code]||["🌤️","Wetterlage gemäss Open-Meteo"]}
function niceNum(num){return Number.isFinite(num)?Math.round(num):"–"}
function api(url){return fetch(url).then(function(res){if(!res.ok)throw new Error("API nicht erreichbar");return res.json()})}
function historicUrl(dest){
  const params=new URLSearchParams({latitude:String(dest.lat),longitude:String(dest.lon),start_date:"2023-01-01",end_date:"2026-02-28",daily:"temperature_2m_max,temperature_2m_min,precipitation_sum",timezone:"auto"});
  return "https://archive-api.open-meteo.com/v1/archive?"+params.toString();
}
function forecastUrl(dest){
  const params=new URLSearchParams({latitude:String(dest.lat),longitude:String(dest.lon),current:"temperature_2m,relative_humidity_2m,weather_code",daily:"temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max",timezone:"auto",forecast_days:"16"});
  return "https://api.open-meteo.com/v1/forecast?"+params.toString();
}
function computeHistorical(dest,data){
  if(!data.daily||!Array.isArray(data.daily.time))throw new Error("Keine Daten");
  const day=data.daily;
  const high=[],low=[],rain=[];
  day.time.forEach(function(value,i){
    const md=value.slice(5);
    if(md>=dest.from&&md<=dest.to){
      const hi=day.temperature_2m_max?.[i],lo=day.temperature_2m_min?.[i],p=day.precipitation_sum?.[i];
      if(Number.isFinite(hi)&&Number.isFinite(lo)&&Number.isFinite(p)){
        high.push(hi);low.push(lo);rain.push(p>=1?1:0);
      }
    }
  });
  if(!high.length)throw new Error("Keine Vergleichsdaten");
  const avg=arr=>arr.reduce((a,b)=>a+b,0)/arr.length;
  return {high:niceNum(avg(high)),low:niceNum(avg(low)),rain:niceNum(avg(rain)*100),samples:high.length};
}
function renderHistorical(){
  document.querySelector("#historicalWeather").innerHTML=DESTINATIONS.map(function(d){
    const v=weatherHistoric[d.id];
    if(!v)return '<div class="weather-city"><h3>'+d.flag+" "+d.name+'</h3><p class="muted small">Historische Daten aktuell nicht verfügbar.</p></div>';
    return '<div class="weather-city"><div class="kind">HISTORISCH · 2023–2026</div><h3>'+d.flag+" "+d.name+'</h3><div class="temp">'+v.low+'–'+v.high+' °C</div><p>🌧️ '+v.rain+' % der Vergleichstage mit mindestens 1 mm Regen</p><p class="long">'+v.samples+' Tage aus früheren Jahren ausgewertet</p></div>';
  }).join("");
}
async function loadHistorical(force){
  if(historicLoading||(!force&&Object.keys(weatherHistoric).length===DESTINATIONS.length))return;
  historicLoading=true;
  const el=document.querySelector("#historicalWeather");
  el.innerHTML='<p class="muted small">Historische Wetterdaten werden von Open-Meteo geladen …</p>';
  const results=await Promise.allSettled(DESTINATIONS.map(async function(dest){
    const data=await api(historicUrl(dest));
    return {id:dest.id,value:computeHistorical(dest,data)};
  }));
  results.forEach(function(result){if(result.status==="fulfilled")weatherHistoric[result.value.id]=result.value});
  historicLoading=false;renderHistorical();
  if(!document.querySelector("#days").hidden)renderDays();
}
function renderLiveWeather(){
  document.querySelector("#currentWeather").innerHTML=DESTINATIONS.map(function(dest){
    const data=weatherCurrent[dest.id];
    if(!data||!data.current||!Number.isFinite(data.current.temperature_2m))return '<div class="weather-city"><h3>'+dest.flag+" "+dest.name+'</h3><p class="muted small">Aktuelles Wetter nicht verfügbar.</p></div>';
    const current=data.current,desc=weatherDescription(current.weather_code);
    return '<div class="weather-city"><div class="kind">AKTUELL VOR ORT</div><h3>'+dest.flag+" "+dest.name+'</h3><div class="temp">'+desc[0]+' '+niceNum(current.temperature_2m)+' °C</div><p>'+safeText(desc[1])+' · Feuchtigkeit '+niceNum(current.relative_humidity_2m)+' %</p><p class="long">Ortszeit: '+safeText(current.time?.replace("T"," ")||"–")+'</p></div>';
  }).join("");
}
function renderTravelForecast(){
  const els=DAYS.filter(day=>day.area!=="reise"&&forecastByDate[day.area+"|"+day.date]);
  const box=document.querySelector("#travelWeather");
  if(!els.length){
    box.innerHTML='<div class="empty">Für die geplanten Reisetage ist noch keine Open-Meteo-Tagesprognose verfügbar. Die Daten werden automatisch eingeblendet, sobald die Reisedaten in den Prognosezeitraum fallen (maximal ungefähr 16 Tage im Voraus).</div>';
    return;
  }
  box.innerHTML='<div class="table-scroll"><table class="tbl"><thead><tr><th>Tag</th><th>Ort</th><th>Wetter</th><th>Temperatur</th><th>Regenrisiko</th></tr></thead><tbody>'+
    els.map(function(day){const w=forecastByDate[day.area+"|"+day.date];return '<tr><td>'+safeText(dateLabel.format(new Date(day.date+"T12:00:00Z")))+'</td><td>'+safeText(day.city)+'</td><td>'+safeText(w.symbol+" "+w.description)+'</td><td>'+w.low+'–'+w.high+' °C</td><td>'+w.rain+' %</td></tr>'}).join("")+'</tbody></table></div><p class="hintline">Dies ist eine Modellprognose, keine Garantie. Kurz vor dem Tagesausflug erneut prüfen.</p>';
}
async function loadForecast(force){
  if(weatherLoading||(forecastLoaded&&!force))return;
  weatherLoading=true;
  document.querySelector("#currentWeather").innerHTML='<p class="muted small">Aktuelle Wetterdaten werden geladen …</p>';
  const results=await Promise.allSettled(DESTINATIONS.map(async function(dest){
    return {dest,data:await api(forecastUrl(dest))};
  }));
  results.forEach(function(result){
    if(result.status!=="fulfilled")return;
    const dest=result.value.dest,data=result.value.data;
    weatherCurrent[dest.id]=data;
    const daily=data.daily;
    if(!daily||!Array.isArray(daily.time))return;
    daily.time.forEach(function(date,i){
      if(!DAYS.some(day=>day.date===date&&day.area===dest.id))return;
      const desc=weatherDescription(daily.weather_code[i]);
      forecastByDate[dest.id+"|"+date]={low:niceNum(daily.temperature_2m_min[i]),high:niceNum(daily.temperature_2m_max[i]),rain:niceNum(daily.precipitation_probability_max[i]),symbol:desc[0],description:desc[1]};
    });
  });
  weatherLoading=false;forecastLoaded=true;
  renderLiveWeather();renderTravelForecast();
  if(!document.querySelector("#days").hidden)renderDays();
}
document.querySelectorAll("[role=tab]").forEach(function(tab){
  tab.addEventListener("click",()=>activateTab(tab.dataset.tab,false));
  tab.addEventListener("keydown",function(event){
    if(!["ArrowRight","ArrowLeft","Home","End"].includes(event.key))return;
    event.preventDefault();
    const tabs=[...document.querySelectorAll("[role=tab]")];let index=tabs.indexOf(tab);
    if(event.key==="Home")index=0;
    else if(event.key==="End")index=tabs.length-1;
    else index=(index+(event.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
    activateTab(tabs[index].dataset.tab,true);
  });
});
document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>activateTab(button.dataset.go,false)));
document.querySelector("#dayFilter").addEventListener("change",renderDays);
document.querySelector("#dayList").addEventListener("input",function(ev){
  const day=ev.target.dataset?.dayNote;
  if(day&&DAYS.some(item=>item.date===day)){state.notes[day]=ev.target.value.slice(0,2000);persist()}
});
document.querySelector("#bookingsBody").addEventListener("input",function(ev){
  const id=ev.target.dataset?.bookName;
  if(id&&BOOKING_ROWS.some(item=>item.id===id)){state.bookings[id].name=ev.target.value.slice(0,180);persist()}
});
document.querySelector("#bookingsBody").addEventListener("change",function(ev){
  const id=ev.target.dataset?.bookStatus;
  if(id&&BOOKING_ROWS.some(item=>item.id===id)&&["Offen","Angefragt","Bestätigung ausstehend","Reserviert","Gebucht","Bezahlt"].includes(ev.target.value)){state.bookings[id].status=ev.target.value;persist()}
});
document.querySelector("#costRows").addEventListener("input",function(ev){
  const id=ev.target.dataset?.amount,kind=ev.target.dataset?.kind;
  if(!id||!["planned","paid"].includes(kind)||!COST_ITEMS.some(item=>item.id===id))return;
  state.costs[id]=state.costs[id]||{planned:null,paid:null};
  if(id==="hkt"&&kind==="planned")return;
  state.costs[id][kind]=decimal(ev.target.value);
  persist();updateCosts();
});
document.querySelector("#taskList").addEventListener("change",function(ev){
  const id=ev.target.dataset?.check;
  if(!id||!TASKS.some(item=>item.id===id))return;
  state.checks[id]=ev.target.checked;persist();renderTasks();
});
document.querySelector("#generalNotes").addEventListener("input",function(ev){state.generalNotes=ev.target.value.slice(0,5000);persist()});
document.querySelector("#exportData").addEventListener("click",downloadJson);
document.querySelector("#importTrigger").addEventListener("click",()=>document.querySelector("#importFile").click());
document.querySelector("#importFile").addEventListener("change",async function(ev){
  try{await importJson(ev.target.files?.[0])}catch(err){document.querySelector("#importResult").textContent="Import nicht möglich: "+err.message}
  ev.target.value="";
});
document.querySelector("#clearData").addEventListener("click",function(){
  if(!confirm("Alle lokal gespeicherten Kosten, Buchungen, Checklisten und Notizen wirklich löschen?"))return;
  state=sanitise(freshState());persist();refreshAll();
  document.querySelector("#importResult").textContent="Lokale Daten wurden zurückgesetzt.";
});
const ACCESS_STORAGE_KEY="thailand2027-access-v1";
function expireAccess(){
  try{localStorage.removeItem(ACCESS_STORAGE_KEY)}catch(error){}
  window.location.reload();
}
function readAccessExpiration(){
  try{
    const raw=localStorage.getItem(ACCESS_STORAGE_KEY);
    if(!raw)return null;
    const record=JSON.parse(raw);
    if(typeof record?.code==="string"&&record.code.length>0&&Number.isFinite(record.expiresAt))return record.expiresAt;
  }catch(error){}
  return null;
}
const accessExpiration=readAccessExpiration();
function verifyAccessExpiration(){
  if(accessExpiration!==null){
    const current=readAccessExpiration();
    if(current===null||current<=Date.now()||current!==accessExpiration)expireAccess();
  }
}
if(accessExpiration!==null){
  window.setTimeout(verifyAccessExpiration,Math.max(0,accessExpiration-Date.now()+100));
  document.addEventListener("visibilitychange",function(){if(!document.hidden)verifyAccessExpiration()});
  window.addEventListener("pageshow",verifyAccessExpiration);
}
document.querySelector("#lockDashboard").addEventListener("click",expireAccess);
document.addEventListener("focusin",function(event){
  if(event.target.matches("input:not([type=checkbox]):not([type=radio]), textarea, select"))document.body.classList.add("keyboard-open");
});
document.addEventListener("focusout",function(){
  window.setTimeout(function(){
    if(!document.activeElement?.matches("input:not([type=checkbox]):not([type=radio]), textarea, select"))document.body.classList.remove("keyboard-open");
  },120);
});
document.querySelector("#printPlan").addEventListener("click",()=>window.print());
document.querySelector("#reloadWeather").addEventListener("click",()=>{loadHistorical(true);loadForecast(true)});
refreshAll();
renderTravelForecast();
const initial=location.hash.slice(1);
activateTab(["overview","days","bookings","budget","weather","tasks"].includes(initial)?initial:"overview",false,false);
