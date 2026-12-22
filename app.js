(()=>{
"use strict";

const STORAGE_KEY="thailand2027-dashboard-v2";
const DASHBOARD_ACCESS_KEY="thailand2027-access-v1";
const FIXED_PAID=3876.40;
const MONEY=new Intl.NumberFormat("de-CH",{style:"currency",currency:"CHF",minimumFractionDigits:2,maximumFractionDigits:2});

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

function refresh(){
  renderOverview();
  renderTransfers();
  renderTasks();
  renderFixedCosts();
  renderAdditionalCosts();
  document.querySelector("#generalNotes").value=state.generalNotes;
}

const TABS=["reise","transfers","vorbereitung","kosten"];

function activateTab(tab,scroll=true){
  if(!TABS.includes(tab))return;
  document.querySelectorAll("[role=tab]").forEach(button=>{
    const active=button.dataset.tab===tab;
    button.setAttribute("aria-selected",String(active));
    button.tabIndex=active?0:-1;
  });
  document.querySelectorAll("[role=tabpanel]").forEach(panel=>{panel.hidden=panel.id!==tab});
  try{history.replaceState(null,"","#"+tab)}catch(error){}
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
});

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
