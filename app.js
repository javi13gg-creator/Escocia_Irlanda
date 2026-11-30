
const $=s=>document.querySelector(s), E=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const routes={2:"https://maps.app.goo.gl/TbkU6EtXYjo7PCp1A",3:"https://maps.app.goo.gl/baNaVgrKXhwuUD77A",4:"https://maps.app.goo.gl/uHeYRaWF6vK9txpw8"};
const mapURLs={sc:"https://maps.app.goo.gl/ikaiLmfufVqFAnNk8",ie:"https://maps.app.goo.gl/Hyjw6oKTqr22TbBK7?g_st=ac"};
const links={2:[["Tren Jacobite","https://westcoastrailways.co.uk/jacobite/steam-train-trip"]],5:[["Castillo de Edimburgo","https://www.edinburghcastle.scot/"]],7:[["Paddywagon · Moher","https://www.paddywagontours.com/CLIFFS-OF-MOHER-Day-Tour-From-DUBLIN"]],8:[["Irish Rail","https://www.irishrail.ie/enterprise"],["Allen's Tours","https://allensbelfastbustours.com/products/giants-causeway-tour-itinerary"],["Paddywagon Belfast","https://www.paddywagontours.com/GIANTS-CAUSEWAY-Day-Tour-From-BELFAST"],["Finn McCools · Titanic","https://www.finnmccoolstours.com/book-now/"]],9:[["Kilmainham Gaol · oficial","https://www.kilmainhamgaolmuseum.ie/plan-a-visit/"],["Guinness · oficial","https://www.guinness-storehouse.com/en/booking/date"],["Panda Sushi · mapa","https://maps.app.goo.gl/aRAPhesaQX7CD8q78"],["Book of Kells","https://www.visittrinity.ie/book-now/"],["LUAS","https://www.luas.ie/"],["Dublin Bus","https://www.dublinbus.ie/"]]};
const hotels=[["19–20 marzo","Stirling · Holiday Inn Express","392,94 € · grupo","sc",true],["20–21 marzo","Fort William · Glenlochy Nevis Bridge","338 € · grupo","sc",true],["21–22 marzo","Inverness · Alban and Abbey House","375 € · grupo","sc",true],["22–24 marzo","Edimburgo · Richmond Residence","102 € por persona (estimación del documento)","sc",true],["24–28 marzo","Dublín · por elegir","260 € por persona (estimación)","ie",false]];
const pending={sc:["Confirmar alquiler de furgoneta de 9 plazas y capacidad de maletero","Reservar castillo de Edimburgo a las 09:30","Comprobar calendario del Jacobite","Confirmar devolución del alquiler","Tramitar ETA británica"],ie:["Reservar alojamiento en Dublín","Elegir y reservar excursión a Moher","Elegir y reservar excursión Belfast / costa de Antrim","Confirmar trenes de Viernes Santo si se elige Belfast","Reservar Kilmainham Gaol: 27 febrero, 01:00 hora española (previsión)","Reservar Guinness Storehouse a las 12:15","Reservar Panda Sushi a las 14:35","Confirmar horarios de catedrales y Book of Kells","Cerrar visitas del domingo y traslado al aeropuerto"]};
const packing=["Pasaporte vigente","ETA británica","Tarjetas de embarque","Impermeable cortavientos","Calzado impermeable","Ropa por capas","Gorro y guantes","Adaptador enchufe tipo G","Powerbank y cargadores","Mochila de excursión","Tarjeta bancaria sin comisión"];
const flights=[["19 marzo · Madrid → Edimburgo","18:45 → 20:45","sc"],["24 marzo · Edimburgo → Dublín","09:30 → 10:50","both"],["24 marzo · Madrid → Dublín","10:25 → 12:10 (confirmar llegada: el itinerario indica 12:50)","ie"],["25 marzo · Edimburgo → España","Horario pendiente · 2 viajeros","sc"],["28 marzo · Dublín → Madrid","19:30 → 23:10","ie"]];
const places={sc:[["Stirling",1,2],["Fort William",2,3],["Inverness y lago Ness",3,4],["St Andrews y Falkland",4],["Edimburgo",4,5]],ie:[["Dublín",6,9,10],["Costa atlántica",7],["Belfast y Antrim",8]]};
const sections=[["day","📅 Por día"],["city","📍 Por zona"],["guide","📖 Guía"],["food","🍽️ Comer"],["book","🎟️ Reservas"],["map","🗺️ Mapa"],["travel","✈️ Transporte"],["budget","💶 Presupuesto"],["tips","ℹ️ Consejos"],["pack","🎒 Maleta"],["todo","✅ Pendientes"]];
let country="",tab="day",day=1,query="";
function get(k){try{return JSON.parse(localStorage.getItem("ei-"+k)||"{}")}catch{return {}}}function save(k,v){try{localStorage.setItem("ei-"+k,JSON.stringify(v))}catch{}}
function a(label,url){return '<a class="btn" target="_blank" rel="noopener noreferrer" href="'+E(url)+'">'+E(label)+' ↗</a>'}
function card(title,body){return '<section class="card"><h2>'+E(title)+'</h2>'+body+'</section>'}
function status(ok){return '<span class="status '+(ok?"confirmed":"pending")+'">'+(ok?"Reservado":"Pendiente")+'</span>'}
function select(c,n){country=c;tab="day";day=n||(c==="sc"?1:6);query="";sync();render();window.scrollTo(0,0)}
function sync(){location.hash=country?country+"/"+tab+"/"+day:"inicio"}
function go(t,n){tab=t;if(n)day=n;query="";sync();render();window.scrollTo(0,0)}
function fromHash(){const [c,t,n]=location.hash.slice(1).split("/");country=["sc","ie"].includes(c)?c:"";tab=sections.some(x=>x[0]===t)?t:"day";day=Number(n)|| (country==="ie"?6:1);if(country==="sc"&&(day<1||day>5))day=1;if(country==="ie"&&(day<6||day>10))day=6;query="";render()}
function flag(c){return c==="sc"?'<svg class="flag-svg" role="img" aria-label="Bandera de Escocia" viewBox="0 0 60 40"><rect width="60" height="40" fill="#005eb8"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/></svg>':'<svg class="flag-svg" role="img" aria-label="Bandera de Irlanda" viewBox="0 0 60 40"><rect width="60" height="40" fill="#fff"/><rect width="20" height="40" fill="#169b62"/><rect x="40" width="20" height="40" fill="#ff883e"/></svg>'}
function render(){document.body.dataset.country=country||"home";$("#head").innerHTML=country?'<div class="flag">'+flag(country)+'</div><div class="eyebrow">'+(country==="sc"?"Primera parte · 8 viajeros":"Segunda parte · 9 viajeros")+'</div><h1>'+(country==="sc"?"Escocia":"Irlanda")+' 2027</h1><p>'+(country==="sc"?"19–24 marzo · Highlands y Edimburgo":"24–28 marzo · Dublín y excursiones")+'</p><div class="clocks"><div>España<b id="es"></b></div><div>Hora local<b id="local"></b></div><div>Cuenta atrás<b id="count"></b></div></div>':'<div class="eyebrow">Semana Santa · 19–28 marzo</div><h1>Escocia & Irlanda 2027</h1><p>Dos países. Un viaje. Diez días de aventura.</p><p class="burgos-motto"><img class="burgos-flag" src="https://upload.wikimedia.org/wikipedia/commons/7/77/Bandera_de_la_ciudad_de_Burgos_%28Espa%C3%B1a%29.svg" width="32" height="22" alt="Bandera de Burgos"><span>Nunca olvides de donde vienes.</span><img class="burgos-flag" src="https://upload.wikimedia.org/wikipedia/commons/7/77/Bandera_de_la_ciudad_de_Burgos_%28Espa%C3%B1a%29.svg" width="32" height="22" alt="Bandera de Burgos"></p><div class="clocks"><div>Nos vamos en<b id="count"></b></div></div>';
$("#nav").innerHTML=country?'<button onclick="select(\'\')">🏠 Inicio</button><button onclick="select(country===\'sc\'?\'ie\':\'sc\')">'+(country==="sc"?flag("ie")+" Irlanda":flag("sc")+" Escocia")+'</button>'+sections.map(([t,l])=>'<button class="'+(tab===t?"on":"")+'" onclick="go(\''+t+'\')">'+l+'</button>').join(""):"";
if(!country){$("#app").innerHTML='<div class="choices"><button class="country sc" onclick="select(\'sc\')"><div class="content"><div class="eyebrow">Primera parte · 19–24 marzo</div><h2>'+flag("sc")+' Escocia</h2><p>Highlands, castillos, lago Ness y Edimburgo.</p><strong>Explorar Escocia →</strong></div></button><button class="country ie" onclick="select(\'ie\')"><div class="content"><div class="eyebrow">Segunda parte · 24–28 marzo</div><h2>'+flag("ie")+' Irlanda</h2><p>Moher, Belfast, Guinness y Dublín.</p><strong>Explorar Irlanda →</strong></div></button></div>'+card("Nuestro viaje",'<p>19–28 de marzo de 2027 · 8 viajeros en Escocia y 9 en Irlanda.</p><div class="actions">'+a("Mapa de Escocia",mapURLs.sc)+a("Mapa de Irlanda",mapURLs.ie)+'</div><p class="muted">Los horarios y precios pendientes son orientativos. El documento sigue siendo la referencia de planificación.</p><details class="credits"><summary>Créditos de las fotografías</summary><p><a href="https://commons.wikimedia.org/wiki/File:Eilean_Donan_castle.jpg" target="_blank" rel="noopener noreferrer">Eilean Donan</a> · Eusebius · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a><br><a href="https://commons.wikimedia.org/wiki/File:Cliffs_of_Moher.jpg" target="_blank" rel="noopener noreferrer">Acantilados de Moher</a> · François Rejeté · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a><br>Imágenes con recorte, desenfoque y superposición de color mediante CSS.</p><p><a href="https://commons.wikimedia.org/wiki/File:Bandera_de_la_ciudad_de_Burgos_(Espa%C3%B1a).svg" target="_blank" rel="noopener noreferrer">Bandera de la ciudad de Burgos</a> · Ulaidh (escudo de Miguillen) · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.</p></details>');tick();return}
let h="";const ds=DAYS.filter(d=>country==="sc"?d.n<=5:d.n>=6);
if(tab==="day"){h='<input type="search" placeholder="Buscar lugares, visitas, horarios…" oninput="query=this.value;renderDays()" aria-label="Buscar itinerario"><div id="daylist"></div>';$("#app").innerHTML=h;renderDays();tick();return}
if(tab==="city")h=places[country].map(([p,...ns])=>card(p,ns.map(n=>'<button onclick="go(\'day\','+n+')">Día '+n+' · '+E(DAYS[n-1].title.split("→")[1])+'</button>').join(" "))).join("");
if(tab==="guide")h=ds.map(d=>card("Día "+d.n+" · "+d.title,d.lines.filter(x=>/^\d{1,2}:\d{2}.*·.*:/.test(x)).map(x=>'<p>'+E(x)+'</p>').join("")||'<p>Plan pendiente de cerrar.</p>')).join("");
if(tab==="food")h=card("Qué probar",country==="sc"?"<p>Cullen skink, haggis con neeps and tatties, fish & chips y whisky escocés.</p>":"<p>Irish stew, seafood chowder, salmón ahumado, fish & chips y Guinness.</p><p>Panda Sushi · sábado 27, 14:35 (pendiente de reservar).</p>"+a("Mapa del restaurante","https://maps.app.goo.gl/aRAPhesaQX7CD8q78")+"<p>Temple Bar, O’Reilly’s y música tradicional irlandesa.</p>")+card("Mis apuntes",'<textarea id="notes" placeholder="Restaurantes, compras, recomendaciones…" oninput="save(\'notes-'+country+'\',{text:this.value})">'+E(get("notes-"+country).text||"")+'</textarea><p class="muted">Guardados en este dispositivo.</p>');
if(tab==="book")h=card("Alojamientos",hotels.filter(x=>x[3]===country).map(x=>'<div class="row"><div><b>'+E(x[1])+'</b><div class="muted">'+E(x[0]+" · "+x[2])+'</div></div>'+status(x[4])+'</div>').join(""))+card("Actividades y enlaces",ds.filter(d=>links[d.n]).map(d=>'<h3>Día '+d.n+'</h3><div class="actions">'+links[d.n].map(x=>a(...x)).join("")+'</div>').join("")+'<p class="muted">Los enlaces no implican reserva realizada.</p>');
if(tab==="map")h=card("Mapa del viaje",a(country==="sc"?"Abrir mapa de Escocia":"Abrir mapa de Irlanda",mapURLs[country])+ds.filter(d=>routes[d.n]).map(d=>'<p>'+a("Ruta día "+d.n,routes[d.n])+'</p>').join("")+places[country].map(([p])=>'<p>'+a(p,"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p+(country==="sc"?", Scotland":", Ireland")))+'</p>').join(""));
if(tab==="travel")h=card("Vuelos",flights.filter(x=>x[2]===country||x[2]==="both").map(x=>'<div class="row"><div><b>'+E(x[0])+'</b><div class="muted">'+E(x[1])+'</div></div>'+status(true)+'</div>').join(""))+card("Transporte terrestre",country==="sc"?"<p>Furgoneta para 8: confirmar modelo, espacio y seguro. Recogida el día 19 y devolución el 22. Conducir por la izquierda.</p>":"<p>Traslado privado desde Edimburgo el 24. En Dublín, LUAS o autobús: efectivo exacto en monedas o Leap Card. Tren Enterprise para Belfast si se elige esa alternativa.</p>"+a("Irish Rail","https://www.irishrail.ie/enterprise"));
if(tab==="budget")h=card("Estimación por persona · viaje completo",'<table><tr><td>Transportes</td><td>639 €</td></tr><tr><td>Alojamientos</td><td>500 €</td></tr><tr><td>Actividades y otros</td><td>620 €</td></tr><tr><td>Total orientativo del documento</td><td>1.800 €</td></tr></table><p class="muted">Presupuesto inicial redondeado, pendiente de actualizar con excursiones y alojamiento de Irlanda. Las partidas suman 1.759 €.</p>')+card("Alojamientos · "+(country==="sc"?"Escocia":"Irlanda"),hotels.filter(x=>x[3]===country).map(x=>'<div class="row"><span>'+E(x[1])+'</span><b>'+E(x[2])+'</b></div>').join(""));
if(tab==="tips")h=card("Clima y consejos",country==="sc"?"<p>Edimburgo: 3–10 °C; Highlands: 1–9 °C. Posible nieve en montaña. Circular por la izquierda y respetar los passing places de Glen Etive.</p><p>Pasaporte y ETA británica. Moneda: libra esterlina.</p>":"<p>Dublín: 4–11 °C. Viento fuerte en los acantilados. Viernes Santo el 26 y Pascua el 28: comprobar horarios.</p><p>El 28 se adelanta una hora el reloj. Irlanda usa euros; Irlanda del Norte, libras y requiere documentación británica aplicable.</p><div class='notice'><b>Kilmainham:</b> entradas muy limitadas; llegar 30 minutos antes. Autobús: importe exacto en monedas.</div>")+"";
if(tab==="pack"||tab==="todo"){let k=tab==="pack"?"packing":"todo-"+country;let arr=tab==="pack"?packing:pending[country],s=get(k);h=card(tab==="pack"?"Checklist de maleta":"Pendientes por cerrar",'<p class="muted">Marcadores personales, guardados únicamente en este dispositivo.</p>'+arr.map((x,i)=>'<label class="'+(s[i]?"done":"")+'"><input type="checkbox" '+(s[i]?"checked":"")+' onchange="mark(\''+k+'\','+i+',this.checked)"> '+E(x)+'</label>').join(""))}
$("#app").innerHTML=h;tick()}
function mark(k,i,v){let s=get(k);s[i]=v;save(k,s);render()}

// Continuaciones del documento agrupadas bajo la actividad correspondiente.
// Cada rango es [primera línea, última línea]; no altera el itinerario original.
const itineraryGroups={
  1:[[3,4]],
  2:[[8,10],[18,19],[23,26]],
  3:[[5,7],[8,9],[10,12],[15,16],[19,20],[23,28]],
  4:[[15,17],[18,19],[26,32]],
  5:[[3,13],[15,16],[21,22],[32,34],[37,38],[40,42],[43,45],[46,48]],
  6:[[10,11],[19,20]],
  7:[[1,2],[10,11],[14,20],[22,30],[32,35]],
  8:[],
  9:[[0,5],[8,11],[13,23],[25,26],[33,35]],
  10:[]
};
const itineraryBullets={2:[24,25,26],3:[25,26,27,28],4:[29,30,31,32],5:[5,6,7,8,9,10,11],7:[17,18,19,20],9:[1,2,3,4,5]};
function planningText(x){
  const k=x.indexOf(": ");
  if(k>0&&k<80&&!/https?:/.test(x.slice(0,k+1)))return '<strong>'+E(x.slice(0,k+1))+'</strong> '+E(x.slice(k+2));
  return E(x);
}
function planningDetails(d,first,last){
  let h="",bullets=false;
  for(let i=first;i<=last;i++){
    const x=d.lines[i];
    if(!x)continue;
    const bullet=(itineraryBullets[d.n]||[]).includes(i);
    if(bullet){if(!bullets){h+='<ul class="plan-bullets">';bullets=true}h+='<li>'+planningText(x)+'</li>';continue}
    if(bullets){h+="</ul>";bullets=false}
    const m=x.match(/^(\d{1,2}:\d{2}(?:\s*[–-]\s*\d{1,2}:\d{2})?)\s*[·:]?\s*(.*)$/);
    if(m){h+='<div class="plan-substep"><span class="subtime">'+E(m[1])+'</span><span>'+planningText(m[2])+'</span></div>';continue}
    const label=/^(?:Durante la visita podremos conocer:|Lugares interesantes para el paseo:|Algunas opciones interesantes para tomar algo:|Algunos platos típicos recomendados para comer en esta zona:|Recorrido recomendado por los acantilados)$/.test(x);
    const warning=/^(?:¡OJO|Pendiente:|Las entradas salen)/i.test(x);
    h+='<p class="'+(label?"plan-label":warning?"plan-warning":"plan-detail")+'">'+planningText(x)+'</p>';
  }
  if(bullets)h+="</ul>";
  return h;
}
function planningHTML(d){
  let h="",open=false;const groups=new Map((itineraryGroups[d.n]||[]).map(([a,b])=>[a,b]));
  for(let i=0;i<d.lines.length;i++){
    const x=d.lines[i];if(!x)continue;
    if(/^(🌅|🌇|🌄|🌙|✈️|📸)\s/.test(x)&&x.length<85){
      if(open){h+="</ul>";open=false}
      h+='<h3 class="section">'+E(x)+'</h3>';continue;
    }
    if(!open){h+='<ul class="timeline">';open=true}
    const last=groups.get(i)??i;
    const m=x.match(/^((?:🚗|🚶|🚌)\s*)?(\d{1,2}:\d{2}(?:\s*[–-]\s*\d{1,2}:\d{2})?)\s*[·:]?\s*(.*)$/);
    const optional=d.n===5&&[40,43,46].includes(i);
    const prep=d.n===9&&i===0;
    const body=m?m[3]:x;
    h+='<li class="plan-entry '+(m?"timed":"untimed")+(m&&m[1]?" transfer":"")+'">'+(m?'<span class="time">'+E((m[1]||"")+m[2])+'</span>':"")+'<div class="plan-body"><div class="plan-main">'+(optional||prep?'<strong>'+E(body)+'</strong>':planningText(body))+'</div>'+planningDetails(d,i+1,last)+'</div></li>';
    i=last;
  }
  if(open)h+="</ul>";
  return h;
}

function dayCard(d){let h='<div class="muted">Día '+d.n+' · marzo 2027</div><h2>'+E(d.title)+'</h2>';if(d.n===7)h+='<div class="notice">Excursión pendiente de reserva. Itinerario de referencia: Paddywagon clásico, no visita Galway ciudad.</div>';if(d.n===8)h+='<div class="notice"><b>Excursión pendiente de elegir.</b> Alternativas: tren a Belfast + Allen’s (09:30–18:00), Paddywagon (09:45–16:00) o tour desde Dublín con Titanic. Confirmar trenes festivos antes de reservar.</div>';if(d.n===9)h+='<div class="notice"><b>¡Puntualidad absoluta en la cárcel!</b> Llegar 30 min antes. Entradas salen 28 días antes; objetivo 27 febrero a la 01:00 en España, por confirmar. Guinness incluye degustación pequeña y una pinta en Gravity Bar.</div>';if(d.n===10)h+='<div class="notice">Mañana pendiente de cerrar: Docklands, memorial de la hambruna, Phoenix Park o visitas pendientes. Salida hacia aeropuerto prevista a las 16:00.</div>';h+=planningHTML(d);h+='<div class="actions">'+(routes[d.n]?a("Abrir ruta",routes[d.n]):"")+(links[d.n]||[]).map(x=>a(...x)).join("")+'</div>';return '<article class="card">'+h+'</article>'}
function renderDays(){const ds=DAYS.filter(d=>country==="sc"?d.n<=5:d.n>=6),el=$("#daylist");if(!el)return;if(query.trim()){el.innerHTML=ds.filter(d=>JSON.stringify(d).toLowerCase().includes(query.toLowerCase())).map(dayCard).join("")||"<p>No hay resultados.</p>";return}const d=ds.find(x=>x.n===day)||ds[0];el.innerHTML='<div class="chips">'+ds.map(x=>'<button class="'+(x.n===d.n?"on":"")+'" onclick="go(\'day\','+x.n+')">Día '+x.n+'<br><small>'+String(x.n+18)+' mar</small></button>').join("")+'</div>'+dayCard(d)+'<div class="pager">'+(d.n>1?'<button onclick="select(\''+(d.n===6?"sc":country)+'\','+(d.n-1)+')">← '+(d.n===6?"Volver a Escocia":"Anterior")+'</button>':"<span></span>")+(d.n<10?'<button class="on" onclick="select(\''+(d.n===5?"ie":country)+'\','+(d.n+1)+')">'+(d.n===5?"Continuar a Irlanda 🇮🇪":"Siguiente")+" →</button>":"")+'</div>'}
function tick(){let now=new Date(),format=z=>new Intl.DateTimeFormat("es-ES",{timeZone:z,hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(now);if($("#es"))$("#es").textContent=format("Europe/Madrid");if($("#local"))$("#local").textContent=format(country==="ie"?"Europe/Dublin":"Europe/London");let ms=new Date("2027-03-19T18:45:00+01:00")-now;if($("#count"))$("#count").textContent=ms>0?Math.floor(ms/86400000)+" d "+Math.floor(ms/3600000)%24+" h":"¡En marcha!";}
window.addEventListener("hashchange",fromHash);fromHash();setInterval(tick,1000);
