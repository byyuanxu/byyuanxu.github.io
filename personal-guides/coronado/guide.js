const $=id=>document.getElementById(id);
const tt=tracks,s=tt.south,lot=s[0],end=a=>a[a.length-1];
const ll=p=>[p[1],p[0]];
const mapPin=p=>'https://www.google.com/maps/search/?api=1&query='+ll(p).join(',');
const link=(url,text)=>'<a href="'+url+'" target="_blank" rel="noopener">'+text+'</a>';
const urls={
'Port trail closures':'https://www.portofsandiego.org/press-releases/general-press-releases/port-san-diego-prepares-high-tide-trail-closures',
'Local flood updates':'https://www.projectcoronado.org/storm-preparedness',
'Sunset':'https://www.timeanddate.com/sun/%40z-us-92118?month=12&year=2026',
'Tidelands hours':'https://www.portofsandiego.org/experiences/where-go/coronado/coronado-tidelands-park',
'Free parking':'https://www.portofsandiego.org/coming-and-going/parking/free-parking-locations',
'Bikeway landmarks':'https://accessca.org/access-california/explore/explore-detail-view/?site_id=612',
'Marine study area':'https://californiacoastaltrail.org/info-point/south-bay-marine-biological-study-area/',
'City bike rules':'https://www.coronado.ca.us/242/Safe-Cycling',
'Village bike routes':'https://www.coronado.ca.us/DocumentCenter/View/907/Full-Document---Final-Active-Transportation-Plan-PDF',
'Library holidays':'https://www.coronado.ca.us/499/Holiday-Hours',
'Rotary Park':'https://www.coronado.ca.us/Facilities/Facility/Details/Rotary-Park-24',
'Star Park':'https://www.coronado.ca.us/Facilities/Facility/Details/Star-Park-26',
'Spreckels Park':'https://www.coronado.ca.us/Facilities/Facility/Details/Spreckels-Center-Bowling-Green-25',
'Bayshore loop':'https://www.sandiego.org/things-to-do/article/the-bayshore-bikeway',
'Regional bike map':'https://www.sandag.org/BikeMap',
'Chula Vista gaps':'https://www.chulavistaca.gov/363/Bayshore-Bikeway',
'Christmas ferry':'https://www.flagshipsd.com/holiday-cruises-christmas',
'Ferry times':'https://www.flagshipsd.com/ferry-routes',
'Bike policy':'https://flagshipsd.com/ferry-faqs',
'Caltrans bike access':'https://services.arcgis.com/KyHocfrV03yGHWhy/ArcGIS/rest/services/D11_BikeOnNearFwy/FeatureServer/0/query?where=OBJECTID%20IN%20%2867%2C69%2C70%29&outFields=*&returnGeometry=false&f=pjson',
'Road layout':'https://documents.coastal.ca.gov/reports/2016/3/w12a-3-2016.pdf#page=36',
'California bike rules':'https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/laws-and-rules-of-the-road-cont1/',
'Route 901':'https://www.sdmts.com/getting-around/departures-and-schedules/schedules/901',
'Bus rack limits':'https://www.sdmts.com/rider-info/how-ride/bikes-and-2-wheeled-scooters',
'Holiday service':'https://www.sdmts.com/getting-around/holiday-services'
};
const ref=key=>link(urls[key],key);
const rideDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Los_Angeles'}).format(new Date());
if(rideDate!=='2026-12-25'){
 const alert=document.querySelector('.alert div');
 if(alert)alert.innerHTML='<strong>Christmas Day guide · Dec 25, 2026.</strong> The times, flood alerts and trail closures below refer to that date. Check '+ref('Port trail closures')+', '+ref('Ferry times')+' and '+link('https://beta.weather.gov/forecast/county/06073/','current weather')+' before riding.';
}
$('sources').innerHTML=Object.keys(urls).map(ref).join('');
const closure='The Port scheduled a Dec 21–26 closure from SR-75 to Flamingo Trail. Reopening depends on conditions. '+ref('Port trail closures')+'.';
const parking={name:'Tidelands Park',address:'2000 Mullinex Dr, Coronado',text:'The Port lists 212 free lot spaces and 55 street spaces on Mullinex Dr. Regular park hours are 6 am–10:30 pm. Check signs and gates. Restrooms are listed, but Christmas access is unconfirmed.'};
function cue(mi,title,short,point,text,extra,zoom=15){return {mi,title,short,point,text,extra,zoom}}
const out=[
 cue('0','Tidelands Park','Tidelands Park',lot,'From the Mullinex Drive lot, take the paved path south toward the bridge.','Save the parking pin before you leave. Bring water, a snack and lights. Skip the waterfront if flood alerts or standing water remain.',16),
 cue('0.3','Under the Coronado Bridge','Coronado Bridge',s[22],'Follow the path under the span. It bends inland toward Glorietta Boulevard.','Look back from the park for a view along the bridge piers. Stay off the bridge deck.',16),
 cue('0.7','Golf course bend','Golf course',s[39],'At the path end, cross carefully to the southbound Glorietta Blvd bike lane. Follow the curve around the golf course.','This is a street section with cars. Walk the crossing if needed. There’s a public bike repair stand near Fourth Street.',16),
 cue('1.8','Five Points & the tennis courts','Five Points',s[87],'Near 10th and Pomona, cross at the marked crossing to the paved Bayshore Bikeway. Head south past Glorietta Bay.','Five Points can flood. Turn back at water or barricades. Stay on the bay side beside SR-75, off the highway itself.',16),
 cue('4.9','Fiddler’s Cove','Fiddler’s Cove',s[128],'Look for sailboat masts across the marina. Continue on the public bike path past the entrance.','A public repair stand is near the cove. Watch for vehicles at driveways and leave the base entrances clear.'),
 cue('5.8','Silver Strand State Beach','Silver Strand',s[143],'Stay on the bayside path by Crown Cove. Follow it past the Coronado Cays turnoff.','The ocean is across the highway. Stay on the main bikeway. Skip the Grand Caribe Trail, also in the Port’s closure notice.')
];
const plans={
strand:{title:'The Silver Strand',tag:'Dry-day plan · No ferry',distance:'21.2 mi',summary:'Head south to a birdwatching overlook, then ride back via the Del and Ocean Boulevard. Finish with the downtown skyline at Ferry Landing, then retrace the waterfront path to the lot.',label:'2½–3 hr with stops',park:parking,gpx:'silver-strand.gpx',ride:20.7,walk:.5,pause:25,start:'10:00',speed:10,lines:['south','walk2','ocean','landing'],priorities:[0,6,8,10,7,4,5,3,1,2],
 note:'The 21.2 miles include about half a mile walking. Going directly back from the overlook cuts the trip to about 17.2 miles. Watch for a headwind on the northbound leg. '+closure,
 stops:[...out,
 cue('8.6','Turn at the wildlife overlook','Turnaround',end(s),'At the South Bay Marine Biological Study Area, pull off by the viewing deck and benches. Turn around here.','Look for shorebirds on the flats. Ride north on the same path, back past the Cays and marina. Do not continue east toward Imperial Beach.',16),
 cue('15.4','Hotel del Coronado','Hotel del',tt.walk2.at(-1),'Leave the path near Glorietta Blvd. Walk northwest along Orange Ave and cross at the signal to R.H. Dana Place.','Look for the red roof at the hotel. Walk the downtown sidewalks and remount on the street beyond the crossing. Skip this spur if conditions are poor.',16),
 cue('16.3','Sunset Park','Sunset Park',end(tt.ocean),'Follow R.H. Dana onto Ocean Blvd to Sunset Park. Turn back on the same streets.','Watch for opening car doors. Walk back across Orange, return to the path and head north to Five Points. Take the Glorietta bike lane back to the path under the bridge.',15),
 cue('19.4','Back through Tidelands','Tidelands',tt.landing[0],'The lot is here if you want to finish early. For the full ride, stay on the waterfront path north toward Ferry Landing.','This last spur adds about 1.7 miles. Keep right and slow down around pedestrians.',16),
 cue('20.3','Coronado Ferry Landing','Ferry Landing',end(tt.landing),'Stop for a skyline view before the pier. No ticket needed. Turn back along the same path.','Walk in the shopping area. Head southeast with the bay on your left. Go past the Marriott toward the bridge.',16),
 cue('21.2','Back at the car','Tidelands Park',lot,'Turn inland at the Tidelands lot spur before going under the bridge again. Return to Mullinex Drive.','Use the map pin for the main parking lot. If you parked along the street, continue on foot to your space.',16)
 ]},
village:{title:'Christmas in the village',tag:'After 3 pm · Only if dry',distance:'3.3 mi',summary:'A short inland ride on shared streets with a walk to Coronado’s Christmas tree. Recheck the advisory first. If the roads or parking area are wet or closed, skip it.',label:'About 45–50 min with stops',
 park:{name:'Sixth Street & D Avenue',address:'Near Coronado Public Library',text:'Look for a legal public curb space near this intersection. Check posted limits and note your block. The library is closed for Christmas. Avoid reserved spaces and private lots.'},gpx:'coronado-village.gpx',ride:2.9,walk:.4,pause:15,start:'15:15',speed:8,lines:['village','walk'],priorities:[0,1,2,4,5,3],
 note:'This 3.3-mile outing includes about 0.4 mile on foot. Stick to public streets, watch for backing cars and walk your bike on commercial sidewalks. '+ref('Local flood updates')+'.',
 stops:[
 cue('0','Library & Spreckels Park','Library',tt.village[0],'Start at Sixth and D by the library. Head west on Sixth, away from Orange Avenue.','The library is closed on Christmas. If you want to see the gazebo in Spreckels Park first, walk across Orange at a marked crossing and return to Sixth and D.',16),
 cue('0.5','Alameda Boulevard','Alameda Blvd',tt.village[1],'Turn left onto Alameda. Follow its southbound bend past the neighborhood houses to 10th Street.','Stay on the road, ride with traffic and keep clear of parked car doors. Remain inland, away from the beach.',16),
 cue('1.0','Tenth Street','10th Street',tt.village[7],'Turn left onto 10th toward Orange Avenue. Stay on 10th until D Avenue.','The route passes the small green at Bandel Park near J Avenue. Watch for cross traffic.',16),
 cue('1.4','D Avenue walking point','D Avenue',end(tt.village),'Stop at D and 10th. Walk the bike the rest of the block toward Orange Avenue.','Stay on the west side of Orange. Use marked crossings and give pedestrians room.',17),
 cue('1.5','Rotary Park Christmas tree','Rotary Park',tt.walk[3],'Find the tree and fountain at Orange and Isabella. Follow the sidewalk to Park Place.','This is the town’s Christmas tree. Continue on foot southwest along Park Place to the circular green.',17),
 cue('1.6','Star Park','Star Park',end(tt.walk),'Turn back here. Walk via Park Place and Rotary Park to D and 10th, then remount.','Ride west along 10th, turn right on Alameda, then right on Sixth. Do not continue down to Ocean Boulevard.',17),
 cue('3.3','Return to Sixth & D','Library',tt.village[0],'Finish at the library side of Sixth at D Avenue. Walk to the curb space you noted.','The map pin marks the intersection. Be back before sunset at 4:49 pm.',16)
 ]},
bay:{title:'Around San Diego Bay',tag:'Ferry last · Bike path closure',distance:'~23.4 mi',summary:'Flagship lists Christmas Day service at $9 one way, with free bikes if space permits. '+ref('Christmas ferry')+' · '+ref('Ferry times')+'.<br><strong>Bike path closure.</strong> '+closure,label:'3–4 hr with stops and ferry',park:parking,ride:23.3,walk:.1,pause:30,start:'09:30',speed:10,lines:['south','before','closed','east','bay','ncity','barrio','ferry','fromferry'],priorities:[0,4,9,10,6,7,8,5,3,2,1],
 note:'This is a corridor overview. Dashed brown sections approximate connections around the east bay. Use posted routing and the '+ref('Regional bike map')+' for street turns. No GPX is provided for this interrupted loop.',
 stops:[out[0],out[2],out[3],out[5],
 cue('~9','Closure near Imperial Beach','Closure',tt.closed[7],'Do not use this section until the Port reopens it. The closure runs from SR-75 to Flamingo Trail.','The nearby shoulder carries traffic in the opposite direction. Follow a signed detour or turn back. After reopening, the route bends east past the wetlands.',15),
 cue('~11','South Bay Salt Works','Salt ponds',end(tt.east),'Follow the signed bikeway past the salt ponds toward Main Street and Bay Boulevard.','The route changes between paths and roads. Check crossing signs and any temporary detours.',14),
 cue('~14','Chula Vista bayfront','Chula Vista',tt.bay[30],'Head north past J Street. Follow signed bike routes and temporary detours toward E Street.','There are gaps near the bayfront. The overview line does not identify the open side of each street.',14),
 cue('~17','National City','National City',tt.ncity[8],'Use the Sweetwater River bike connection. Follow bikeway signs for West 32nd Street and Tidelands Avenue.','Look for the Harbor Drive bikeway near Civic Center Drive. This side of the bay includes industrial traffic.',14),
 cue('~20','Barrio Logan','Barrio Logan',tt.barrio[5],'Continue northwest along the Harbor Drive corridor toward downtown and the Convention Center.','Follow current bike connections to the bayside promenade at Fifth Avenue Landing. Walk through crowds.',14),
 cue('~22','Fifth Avenue Landing','Fifth Ave ferry',end(tt.barrio),'Board the Coronado ferry at 600 Convention Way, behind the Convention Center. It leaves at :25 and :55 from 9:25 am.','Regular Christmas service. Allow 20 minutes to board. The trip is about 15 minutes and costs $9 one way. Bikes ride free if space permits. Check the operator’s schedule for exceptions.',16),
 cue('~22','Coronado Ferry Landing','Ferry Landing',end(tt.ferry),'Walk off the boat. Ride the waterfront path southeast toward the Marriott and the bridge.','Keep the bay to your left. Do not ride on the Coronado Bridge. The park is about a mile along the shore.',16),
 cue('~23.4','Back at Tidelands','Tidelands Park',lot,'Turn inland at the park lot spur before the bridge. Finish at your original Mullinex Drive space.','The parking pin points to the main lot.',16)
 ]}
};

plans.road={...plans.bay,distance:'~24.1 mi',title:'Bay loop via SR-75',tag:'High-speed road · Conditions unverified',
 summary:'Caltrans lists bike access on the Coronado Cays Blvd southbound ramp and SR-75 to Imperial Beach. Expect about 2.8 miles in highway traffic or on its shoulder. The last 0.2 mile to Rainbow Dr falls outside that listing. Check signs, shoulder and crossing access before committing. '+ref('Caltrans bike access')+'.<br>Flagship lists regular Christmas service. '+ref('Ferry times')+'.',
 lines:['north','cays','hwy','approach','signal','flamingo','east','bay','ncity','barrio','ferry','fromferry'],
 priorities:[0,4,5,9,10,6,7,8,3,2,1],
 note:'The mapped option is an estimate. No signed Port detour was verified. The red section is excluded. Confirm the road, final connector and eastern trail access locally. No GPX for this option. '+ref('Regional bike map')+'.',
 stops:[...plans.bay.stops.slice(0,3),
  cue('5.8','Silver Strand State Beach','Silver Strand',s[143],'Stay on the bike path until the Coronado Cays Boulevard junction. Decide there whether to turn back.','This option includes highway riding. Skip it under flood alerts or if you are uncomfortable with high-speed traffic.'),
  cue('6.7','Coronado Cays Boulevard','Cays junction',end(tt.north),'Use the public crossing at the interchange to reach the southbound SR-75 ramp toward Imperial Beach. Follow current signs.','Only proceed if the route is dry and open. Stay with southbound traffic. The shoulder beside the bike trail farther south is northbound. Never cross the median.',16),
  cue('~10','Rainbow Drive & Flamingo Trail','Flamingo Trail',end(tt.flamingo),'At the Rainbow Drive signal, dismount. Use the marked crossings over Rainbow and then SR-75 to reach Flamingo Trail. Rejoin the bikeway east toward the salt ponds only if open.','Check the last 0.2 mile, crossing and junction before committing. The Port notice ends at Flamingo Trail. Never go through a barrier or ride through water.',15),
  ...plans.bay.stops.slice(6).map((stop,i)=>({...stop,mi:['~15.2','~18','~20.9','~23.2','~23.2','~24.1'][i]}))
 ]};
addClockwise(plans,tt,cue);
const isClockwise=()=>key==='clockwise'||key==='north';
const isHighway=()=>key==='road'||key==='north';
const isBay=()=>key==='bay'||key==='road'||isClockwise();
const closureStop=i=>(key==='bay'&&i===4)||(key==='clockwise'&&i===7);
const boardingStop=i=>isBay()&&i===(isClockwise()?1:9);
let bayChoice='clockwise';
// Local vector basemap. Coordinates are Web Mercator pixels at z19 with a fixed origin.
const map=L.map('map',{zoomSnap:.1,zoomDelta:.75,scrollWheelZoom:false,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false,minZoom:11,maxZoom:17,maxBounds:[[32.53,-117.32],[32.77,-116.99]],maxBoundsViscosity:1,attributionControl:false});
L.control.attribution({prefix:false}).addAttribution('<a href="https://openfreemap.org">OpenFreeMap</a> · <a href="https://openmaptiles.org">OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>').addTo(map);
L.control.scale({metric:false,maxWidth:85}).addTo(map);
const geometry={};
for(const [k,features] of Object.entries(atlas)){
 geometry[k]=features.map(rings=>{
  let path=new Path2D(),left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
  for(const ring of rings){
   for(let i=0;i<ring.length;i++){
    let [x,y]=ring[i];
    if(!i)path.moveTo(x,y);else path.lineTo(x,y);
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   }
   if(['water','sand','greens'].includes(k))path.closePath();
  }
  return {path,left,right,top,bottom};
 });
}
const Base=L.GridLayer.extend({
 createTile(coords){
  const tile=document.createElement('canvas'),size=this.getTileSize().x;
  let dpr=Math.min(2,window.devicePixelRatio||1),ratio=2**(coords.z-19);
  tile.width=tile.height=size*dpr;
  const c=tile.getContext('2d'),x=coords.x*size/ratio-182000*128,y=coords.y*size/ratio-422000*128;
  c.fillStyle='#ecebe2';c.fillRect(0,0,tile.width,tile.height);
  c.setTransform(dpr*ratio,0,0,dpr*ratio,-x*dpr*ratio,-y*dpr*ratio);
  c.lineCap=c.lineJoin='round';
  function paint(key,fill,stroke,width=1){
   const p=new Path2D();
   for(const f of geometry[key]){
    if(f.right<x-14/ratio||f.bottom<y-14/ratio||f.left>x+(size+14)/ratio||f.top>y+(size+14)/ratio)continue;
    p.addPath(f.path);
   }
   if(stroke){c.lineWidth=width/ratio;c.strokeStyle=stroke;c.stroke(p)}
   if(fill){c.fillStyle=fill;c.fill(p,'evenodd')}
  }
  const w=Math.pow(1.45,coords.z-13);
  paint('greens','#c2dfc4');paint('sand','#f8dca2');
  paint('water','#a5dbdf','#fdf9da',4);
  if(coords.z>=12)paint('pier',null,'#f7f5ef',w*.72);
  if(coords.z>=12)paint('lane',null,'#ffffff',w*1.18);
  paint('street',null,'#fffef8',w*1.65);
  paint('arteries',null,'#c6c9bd',w*3.1);
  paint('arteries',null,'#fffef7',w*2.4);
  return tile;
 }
});
new Base({tileSize:512,noWrap:true,keepBuffer:1}).addTo(map);
const canvas=document.createElement('canvas');
canvas.className='mapText';canvas.setAttribute('aria-hidden','true');$('map').append(canvas);
const sym=L.layerGroup().addTo(map),route=L.layerGroup().addTo(map);
const types={nbRoad:'highway',nbApproach:'partial',hwy:'highway',approach:'partial',signal:'foot',cays:'foot',ferry:'waterline',closed:'closed',walk:'foot',walk2:'foot',bay:'partial',ncity:'partial',barrio:'partial'};
const styles={highway:['#a22b69',6,null],waterline:['#1667ae',4,'7 6'],closed:['#b41432',6,'2 6'],foot:['#68459a',5,'1 7'],partial:['#8b5235',4,'7 6'],ride:['#dc4626',5,null]};
let key,plan,active=0,dot,locCircle,noticeTimer,pinned=false;
function project(point){return map.latLngToContainerPoint(ll(point))}
function fit(){
 pinned=false;
 const w=map.getSize().x,small=w<480;
 const b=L.latLngBounds(plan.lines.flatMap(k=>tt[k].map(ll)));
 map.fitBounds(b,{paddingTopLeft:[small?34:70,small?67:72],paddingBottomRight:[small?37:65,small?91:97],animate:false});
}
function drawRoute(){
 const legends={ride:'Bike',highway:'SR-75',foot:'Walk',partial:'Approx.',waterline:'Ferry',closed:'Closure'};
 const used=new Set();
 route.clearLayers();
 if(isHighway()){L.polyline(tt.closed.map(ll),{color:'#b41432',weight:5,dashArray:'2 6',interactive:false}).addTo(route);used.add('closed')}
 for(const edge of [true,false])for(const k of plan.lines){
  const t=types[k]||'ride', [color,weight,dashArray]=styles[t];
  used.add(t);
  L.polyline(tt[k].map(ll),{color:edge?'#fffefc':color,weight:edge?weight+4:weight,dashArray:edge?null:dashArray,interactive:false,opacity:edge?.95:1,smoothFactor:.3}).addTo(route);
 }
 $('legend').innerHTML=Object.keys(legends).filter(t=>used.has(t)).map(t=>'<span><i class="'+t+'"></i>'+legends[t]+'</span>').join('');
}
const names=[
 ['Pacific Ocean',-117.181,32.63,10,'sea',0],['San Diego Bay',-117.117,32.663,10,'sea',0],
 ['CORONADO',-117.181,32.6938,11,'town',0],['SAN DIEGO',-117.16,32.713,11,'town',0],
 ['IMPERIAL BEACH',-117.119,32.5825,11,'town',0],['CHULA VISTA',-117.0745,32.634,11,'town',0],
 ['NATIONAL CITY',-117.096,32.672,11,'town',0],['Coronado Cays',-117.1316,32.624,13,'area',0],['Rainbow Dr',-117.1206,32.58605,13,'area',0],['SR-75',-117.12937,32.60596,13,'road',30],
 ['Spreckels Park',-117.1763,32.69065,15,'area',0],['Glorietta Bay',-117.171,32.6798,14,'sea',0],
 ['Central Beach',-117.1864,32.6829,14,'area',0],['North Island',-117.201,32.701,13,'area',0],
 ['Ferry Landing',-117.17035,32.698,15,'area',0],['Silver Strand Blvd',-117.15204,32.6527,14,'road',65],
 ['Ocean Blvd',-117.18647,32.68516,15,'road',30],['Orange Ave',-117.17824,32.6886,14,'road',-64],
 ['Glorietta Blvd',-117.16847,32.68569,15,'road',81],['6th St',-117.18186,32.69386,14,'road',26],
 ['Alameda Blvd',-117.18721,32.69243,14,'road',-64],['10th St',-117.18463,32.6879,14,'road',26],
 ['D Ave',-117.17955,32.689,15,'road',-64],['H Ave',-117.18283,32.69274,16,'road',-64],
 ['7th St',-117.18259,32.69237,16,'road',26],['9th St',-117.18411,32.68946,16,'road',26],
 ['Palm Ave',-117.17957,32.6969,16,'road',-63],['1st St',-117.1747,32.69978,16,'road',26],
 ['Mullinex Dr',-117.16676,32.69271,16,'road',26],['Pomona Ave',-117.17255,32.68597,16,'road',-60],
 ['Coronado Golf Course',-117.16545,32.68483,15,'area',0],['State Beach',-117.14376,32.63543,14,'area',0],
 ['San Diego Bay',-117.1485,32.69,13,'sea',0],['Pacific Ocean',-117.199,32.679,13,'sea',0]
];
function labelMap(){
 if(!plan)return;
 const {x:w,y:h}=map.getSize(),d=Math.min(devicePixelRatio||1,2),z=map.getZoom();
 canvas.width=w*d;canvas.height=h*d;canvas.style.width=w+'px';canvas.style.height=h+'px';
 const c=canvas.getContext('2d'); c.scale(d,d); c.textBaseline='middle';c.lineJoin='round';
 let taken=[[4,4,60,104],[w-175,4,w-2,60],[4,h-38-$('legend').offsetHeight,$('legend').offsetWidth+18,h-2],[0,h-24,w,h]];
 function accept(x,y,dx,dy,pad=1){
  const r=[x-dx-pad,y-dy-pad,x+dx+pad,y+dy+pad];
  if(x-dx<3||x+dx>w-3||y-dy<4||y+dy>h-4||taken.some(b=>b[0]<r[2]&&r[0]<b[2]&&b[1]<r[3]&&r[1]<b[3]))return false;
  taken.push(r);return true;
 }
 sym.clearLayers();
 const marks=[];
 for(const i of new Set([active,...plan.priorities])){
  const step=plan.stops[i],pos=project(step.point);
  let shifts=[[0,0]];
  if(z<14&&key==='strand'){
   if(i===10)shifts.push([-18,-23],[-38,0],[-36,18]);
   if(i===7)shifts.push([0,25],[-6,36]);
   if(i===5)shifts.push([12,12],[8,28]);
  }
  if(isHighway()&&i===(isClockwise()?7:5)&&z<15)shifts=[[28,-13],[29,4],[-28,-11],[0,0]];
  if(closureStop(i))shifts.push([19,-14],[5,-29],[-16,-24]);
  if(z<14&&boardingStop(i))shifts.push([27,-18],[33,-10],[-30,-16],[-35,0]);
  if(key==='village'&&i===5)shifts.push([-28,14],[-32,7],[30,10]);
  const shift=shifts.find(([dx,dy])=>accept(pos.x+dx,pos.y+dy,16,16,5));
  if(!shift)continue;
  const [dx,dy]=shift,x=pos.x+dx,y=pos.y+dy;
  if(dx||dy){
   const shrink=14/Math.hypot(dx,dy);
   c.beginPath();c.moveTo(pos.x,pos.y);c.lineTo(x-dx*shrink,y-dy*shrink);
   c.lineWidth=4;c.strokeStyle='#ffffff';c.stroke();c.lineWidth=1.7;c.strokeStyle='#123841';c.stroke();
   c.beginPath();c.arc(pos.x,pos.y,3,0,2*Math.PI);c.fillStyle='#123841';c.fill();
  }
  let park=i===0||i===plan.stops.length-1;
  let glyph=park?'P':i;
  if(closureStop(i))glyph='!';
  const html='<span class="mark '+(park?'parking ':'')+(i===active?'active ':'')+(glyph==='!'?'shut':'')+'">'+glyph+'</span>';
  const icon=L.divIcon({iconSize:[42,42],iconAnchor:[21-dx,21-dy],html});
  const p=L.marker(ll(step.point),{icon,title:step.title,alt:step.title,riseOnHover:true,keyboard:false}).addTo(sym);
  p.on('click',()=>selectStep(i,true));p.getElement()?.setAttribute('aria-hidden','true');
  marks.push([step.short,x,y,i]);
 }
 function label(txt,x,y,color,font,halo,angle=0,offset=0){
  c.save(); c.translate(x,y);c.rotate(angle*Math.PI/180);c.textAlign='center';c.font=font;c.lineWidth=3.6;c.strokeStyle=halo;c.fillStyle=color;
  c.strokeText(txt,0,offset);c.fillText(txt,0,offset);c.restore();
 }
 for(const [txt,x,y,i] of marks){
  let font='750 '+(w<465?'12.5':'14')+'px DM, sans-serif';c.font=font;
  let size=c.measureText(txt).width/2;
  const dirs=x<w*.55?[1,-1]:[-1,1];
  const options=[...dirs.map(m=>[x+m*(size+23),y]),[x,y-32],[x,y+32]];
  for(const [xx,yy] of options){
   if(!accept(xx,yy,size+1,9,1))continue;
   label(txt,xx,yy,'#123841',font,'#fffff6');break;
  }
 }
 for(const [txt,lng,lat,min,kind,a] of names){
  if(z<min||kind==='road'&&z>=14.5||kind==='town'&&z>13.8)continue;
  let {x,y}=project([lng,lat]),water=kind==='sea',road=kind==='road';
  const font=water?'italic '+(w<490?15:18)+'px Georgia':(kind==='town'?'800 12px':'600 12.5px')+' DM, sans-serif';
  c.font=font;let dx=c.measureText(txt).width/2;
  const rad=a*Math.PI/180,offset=road?11:0;
  if(accept(x-offset*Math.sin(rad),y+offset*Math.cos(rad),Math.abs(dx*Math.cos(rad))+6,Math.abs(dx*Math.sin(rad))+8,3)){
   label(txt,x,y,water?'#286979':road?'#4c665e':'#456a66',font,water?'#b5e1e4':'#fffdf3',a,offset);
  }
 }
 if(z>=14.5){
  const seen=new Set(),font='650 12px DM, sans-serif';c.font=font;
  for(const [name,line] of streets){
   if(seen.has(name))continue;
   let l=c.measureText(name).width,pts=line.map(project);
   for(let j=1;j<pts.length;j++){
    const a=pts[j-1],b=pts[j],vx=b.x-a.x,vy=b.y-a.y;
    if(Math.hypot(vx,vy)<l+14||Math.min(a.x,b.x)>w||Math.max(a.x,b.x)<0||Math.min(a.y,b.y)>h||Math.max(a.y,b.y)<0)continue;
    let angle=Math.atan2(vy,vx);
    if(angle>Math.PI/2)angle-=Math.PI;else if(angle< -Math.PI/2)angle+=Math.PI;
    const near=Math.min(1,Math.max(0,((w/2-a.x)*vx+(h/2-a.y)*vy)/(vx*vx+vy*vy)));
    const off=11;
    for(let f of [.5,.3,.7,near,.15,.85]){
     const x=a.x+f*vx-Math.sin(angle)*off,y=a.y+f*vy+Math.cos(angle)*off;
     if(!accept(x,y,l/2*Math.abs(Math.cos(angle))+6,l/2*Math.abs(Math.sin(angle))+7,5))continue;
     label(name,x,y,'#456164',font,'#fffef7',angle*180/Math.PI);seen.add(name);break;
    }
    if(seen.has(name))break;
   }
  }
 }
}
map.on('moveend',labelMap);
map.on('movestart',()=>{canvas.style.opacity=0});map.on('moveend',()=>{canvas.style.opacity=1});
function selectStep(i,focus=false,drag=false){
 active=i;
 const stop=plan.stops[i],n=plan.stops.length;
 $('cueBody').innerHTML='<div class="eyebrow">'+(i===0?'START':i===n-1?'FINISH':'STOP '+i+' OF '+(n-2))+' &nbsp; / &nbsp; MILE '+stop.mi+'<span id="cueArrival">'+(timeAt(i)?' · '+timeAt(i):'')+'</span></div><h3>'+stop.title+'</h3><p>'+stop.text+' '+stop.extra+'</p>';
 $('pinLink').href=mapPin(stop.point);
 $('prev').disabled=i===0;$('next').textContent=i===n-1?'Start again':'Next stop';
 document.querySelectorAll('#stops button').forEach((btn,j)=>{if(i===j)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current')});
 if(focus){
  pinned=true;
  map.setView(ll(stop.point),Math.min(stop.zoom,isBay()&&(isClockwise()?i>2&&i<7:i>4&&i<9)?14:17),{animate:false});
 }
 if(!drag&&schedule){
  showPrediction(schedule.arrivals[i]??schedule.total);
 }
 labelMap();
}
function changeRide(k){
 key=k;plan=plans[k];active=0;
 if(isBay())bayChoice=k;
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.route===(isBay()?'bay':key)));
 $('intro').innerHTML='<div class="eyebrow">'+plan.tag.toUpperCase()+'</div><h2>'+plan.title+'</h2><div class="topline">'+plan.distance+' &nbsp;·&nbsp; '+plan.label+'</div><p>'+plan.summary+'</p>';
 $('variants').hidden=!isBay();
 document.querySelectorAll('[data-variant]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.variant===(isHighway()?'road':'bay')));
 document.querySelectorAll('[data-direction]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.direction===(isClockwise()?'first':'last')));
 $('ramp').textContent=isClockwise()?'Overlook exit':'Cays ramp';
 if(isHighway())$('intro').insertAdjacentHTML('beforeend','<p class="fine">The red dotted line marks the scheduled closure on the original bike path. The purple highway route avoids it only if the connecting streets and trail junction are open.</p>');
 if(k!=='village')$('intro').insertAdjacentHTML('beforeend','<details class="detour"><summary>Can I ride around the closure?</summary><p>The Grand Caribe and La Playa closures are off these routes. The third closure affects the bay loop at Pond 10A in Imperial Beach. The 21.2-mile ride turns around before it.</p><p>Caltrans permits bikes on the southbound ramp at Coronado Cays Blvd and the highway to Imperial Beach. Select Bay loop, then SR-75 to compare. The adjacent shoulder runs north toward Coronado. To compare that direction, choose Ferry first. Access from Rainbow Drive and the exit at the overlook are unverified. Never ride against traffic or cross the median.  '+ref('Road layout')+' · '+ref('California bike rules')+'</p><p>Transit fallback if access is open and dry. Check '+ref('Route 901')+' toward Iris Transit Center from Coronado Cays Blvd to 7th Street. Walk north on 7th to the bikeway only if it’s open. '+ref('Holiday service')+' follows Sunday hours on Christmas. '+ref('Bus rack limits')+' apply. This option is outside the map and time estimates.</p></details>');
 const park=plan.park;
 $('park').innerHTML='<h2>Park at '+park.name+'</h2><p><strong>'+park.address+'</strong><br>'+park.text+'</p><a class="button" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+ll(plan.stops[0].point).join(',')+'"><svg><use href="#car"/></svg>Drive to parking</a>';
 $('phoneNotice').innerHTML='<span>'+({strand:'No ferry · Save for a dry day',village:'After 3 pm · Only if dry',bay:'Ferry runs · Bike path closure',road:'Highway · Check access first',clockwise:'Ferry first · Path closed',north:'Highway · Check access first'})[key]+'</span><a href="'+$('park').querySelector('a').href+'" target="_blank" rel="noopener"><svg><use href="#car"/></svg>Parking</a>';
 $('stops').replaceChildren();
 plan.stops.forEach((v,i)=>{
  let item=document.createElement('li'),b=document.createElement('button');
  b.type='button';b.innerHTML='<span class="num">'+(i===0||i===plan.stops.length-1?'P':(closureStop(i)?'!':i))+'</span><span class="word"><b><span class="distance">'+v.mi+' mi</span>'+v.title+'</b><span class="arrival"></span><span class="copy">'+v.text+'</span></span>';
  b.addEventListener('click',()=>{selectStep(i,true);reveal()});
  item.append(b);$('stops').append(item);
 });
 $('note').innerHTML=plan.note+(isBay()?' '+ref('Ferry times')+' · '+ref('Bike policy'):'');
 $('gpx').hidden=!plan.gpx;if(plan.gpx)$('gpx').href=plan.gpx;else $('gpx').removeAttribute('href');
 $('start').value=manualStart||plan.start;$('speed').value=manualPace||plan.speed;
 $('breaks').value=manualBreaks||plan.pause;
 drawRoute();fit();calc(true);selectStep(0);
}
function reveal(){
 const el=$('viewer'),b=el.getBoundingClientRect();
 if(b.top<0||b.top>window.innerHeight*.28||b.bottom>window.innerHeight+20)el.scrollIntoView({block:'start',behavior:'instant'});
}
function clock(min){
 const t=Math.round(min)%1440,h=Math.floor(t/60);
 return (h%12||12)+':'+String(t%60).padStart(2,'0')+(h<12?' am':' pm')+(min>=1440?' next day':'');
}
let schedule=null,clockDot=null,scrubTime=0;
let manualStart='',manualPace='',manualBreaks='';
const slider=$('scrub');
const smallScreen=matchMedia('(max-width:760px)');
function moveControls(){
 const form=document.querySelector('.inputs');
 if(smallScreen.matches)$('phoneNotice').after(form);
 else $('timeResult').before(form);
}
moveControls();
smallScreen.addEventListener('change',moveControls);
function duration(t){
 const n=Math.round(t),h=Math.floor(n/60),m=n%60;
 return h?h+'h '+String(m).padStart(2,'0')+'m':m+' min';
}
function showPrediction(value,drag=false){
 if(!schedule)return;
 const m=schedule;
 scrubTime=Math.max(0,Math.min(value,m.total));
 const f=scrubTime/m.total,pt=m.position(scrubTime);
 const time=clock(m.start+scrubTime);
 slider.value=Math.round(scrubTime*60);
 const prefix=pt.action==='Ride'?'Riding to ':pt.action==='Walk'?'Walking to ':pt.action==='Wait'?'Waiting at ':pt.action==='Break'?'Break at ':pt.action==='Ferry'?'On ferry to ':pt.action+' · ';
 const details=prefix+pt.label+' · '+pt.miles.toFixed(1)+' mi';
 $('bubble').textContent=time;
 $('elapsed').textContent=duration(scrubTime)+' / '+duration(m.total);
 $('activity').textContent=details;
 slider.setAttribute('aria-valuetext',time+', '+duration(scrubTime)+' elapsed. '+details);
 const offset=f*100+'%';
 $('rail').style.setProperty('--tip','calc('+offset+' + '+(10-20*f)+'px)');
 $('rail').style.setProperty('--progress',offset);
 $('bubble').classList.toggle('tomorrow',m.start+scrubTime>=1440);
 if(drag&&active!==pt.step)selectStep(pt.step,false,true);
 const pos=ll(pt.point);
 if(!clockDot){
  if(!map.getPane('projection'))map.createPane('projection').style.zIndex=645;
  clockDot=L.marker(pos,{icon:L.divIcon({className:'where',html:'<span></span>',iconSize:[22,22],iconAnchor:[11,11]}),interactive:false,keyboard:false,pane:'projection'}).addTo(map);
 }else clockDot.setLatLng(pos);
 const near=map.distance(pos,ll(plan.stops[active].point))<6&&pt.action!=='Ferry';
 clockDot.getElement()?.classList.toggle('halo',near);
 if($('cueArrival'))$('cueArrival').textContent=' · '+(timeAt(active)||'No sailing');
 if(drag){
  const p=map.latLngToContainerPoint(pos),s=map.getSize();
  if(p.x<20||p.y<52||p.x>s.x-20||p.y>s.y-70||(p.x<65&&p.y<108)||(p.x>s.x-180&&p.y<66)){
   map.panTo(pos,{animate:false});
  }
 }
}
function timeAt(i){
 if(!schedule||schedule.arrivals[i]===undefined)return '';
 return clock(schedule.start+schedule.arrivals[i]);
}
function calc(reset=false){
 const start=$('start').valueAsNumber/60000,speed=+$('speed').value,breaks=+$('breaks').value;
 const fraction=reset||!schedule?0:scrubTime/schedule.total;
 const atStop=schedule&&!reset&&Math.abs(scrubTime-schedule.arrivals[active])<.001;
 const rows=document.querySelectorAll('#stops .arrival');
 if(!Number.isFinite(start)){
  schedule=null;slider.disabled=true;$('timeResult').textContent='Enter a start time to project arrivals.';
  rows.forEach(el=>el.textContent='—');
  for(const id of ['begin','endTime','elapsed','bubble','cueArrival'])if($(id))$(id).textContent='';
  $('activity').textContent='Choose a start time.';
  if(clockDot){clockDot.remove();clockDot=null}
  return
 }
 slider.disabled=false;
 const m=projectRide(key,plan,tt,start,speed,breaks);schedule=m;
 const finish=start+m.total;
 let suffix=breaks+' min of breaks'+(breaks?' distributed among scenic stops':'')+'. Walking pace is 2.5 mph.';
 if(isBay())suffix=m.missed?'No sailing leaves 20 minutes for boarding. Timeline ends at '+(isClockwise()?'Coronado Ferry Landing.':'Fifth Avenue Landing.'):('Target the '+clock(m.ferry)+' sailing. Includes '+breaks+' min of breaks, at least 20 min to board and 15 min aboard.');
 let warn='',sunset=1009;
 if(isBay()&&!isHighway())warn='For use after the bike path reopens. ';
 else if(isHighway())warn='Highway option. Avoid during flood alerts. ';
 else if(key==='strand')warn='Save this ride for a day without flood alerts. ';
 else if(start<900)warn='Wait for the 3 pm warning to end and recheck conditions. ';
 else warn='Only if the streets are dry and open. ';
 if(finish>sunset-20)warn+='Too close to or past the 4:49 pm sunset. ';
 if(start<409)warn+='Before sunrise. ';
 $('timeResult').className=(key==='village'&&start>=900&&finish<=sunset-20)?'':'warning';
 $('timeResult').innerHTML='<strong>'+(m.missed?'No remaining ferry for this plan':'Back at the car around '+clock(finish))+'</strong>'+warn+'<p class="fine">'+suffix+'</p>';
 $('begin').textContent=clock(start);
 $('endTime').textContent=(m.missed?'Dock · ':'')+clock(finish);
 slider.max=Math.round(m.total*60);
 rows.forEach((row,i)=>{
  const pause=m.pauses[i];
  row.textContent=(timeAt(i)||'No sailing')+(pause>0?' · '+(Number.isInteger(pause)?pause:pause.toFixed(1))+' min break':'');
  if(boardingStop(i)&&m.ferry)row.textContent+=' · sails '+clock(m.ferry);
 });
 if($('cueArrival'))$('cueArrival').textContent=timeAt(active)?' · '+timeAt(active):' · No sailing';
 const v=atStop&&m.arrivals[active]!==undefined?m.arrivals[active]:fraction*m.total;
 showPrediction(v,!reset);
}
$('start').oninput=()=>{manualStart=$('start').value;calc()};
$('speed').onchange=()=>{manualPace=$('speed').value;calc()};
$('breaks').onchange=()=>{manualBreaks=$('breaks').value;calc()};
slider.oninput=()=>{
 if(!schedule)return;
 const sec=+slider.value;
 showPrediction(sec===+slider.max?schedule.total:sec/60,true);
};
slider.onkeydown=e=>{
 if(!schedule||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();showPrediction(scrubTime+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1),true);
};
$('next').onclick=()=>{if(active+1===plan.stops.length){fit();selectStep(0)}else selectStep(active+1,true)};
$('prev').onclick=()=>selectStep(Math.max(0,active-1),true);
$('fit').onclick=()=>{fit();labelMap();if(schedule)showPrediction(scrubTime)};
function notice(t){clearTimeout(noticeTimer);$('msg').hidden=false;$('msg').textContent=t;noticeTimer=setTimeout(()=>$('msg').hidden=true,5500)}
$('hereBtn').onclick=()=>{
 if(!navigator.geolocation){notice('Location unavailable. Use a stop’s map pin.');return}
 notice('Finding your position…');
 navigator.geolocation.getCurrentPosition(pos=>{
  const p=[pos.coords.latitude,pos.coords.longitude];
  if(!L.latLngBounds(map.options.maxBounds).contains(p))return notice('You’re outside the guide area. Use Drive to parking.');
  if(dot){dot.remove();locCircle.remove()}
  locCircle=L.circle(p,{radius:pos.coords.accuracy,color:'#1a72c8',weight:1,fillOpacity:.1}).addTo(map);
  dot=L.circleMarker(p,{radius:8,fillColor:'#2073ce',color:'white',weight:3,fillOpacity:1}).addTo(map);
  pinned=true;map.setView(p,15,{animate:false});notice('Blue dot updated once. Accuracy about '+Math.round(pos.coords.accuracy)+' m.');
 },()=>notice('Position unavailable. Use a stop’s map pin instead.'),{timeout:9000,enableHighAccuracy:true});
};
function pickRide(k){
 changeRide(k);
 history.replaceState(null,'','#'+key);
}
function pickLoop(first,highway){
 pickRide(first?(highway?'north':'clockwise'):(highway?'road':'bay'));
}
document.querySelectorAll('[data-direction]').forEach(btn=>btn.onclick=()=>pickLoop(btn.dataset.direction==='first',isHighway()));
document.querySelectorAll('[data-variant]').forEach(btn=>btn.onclick=()=>pickLoop(isClockwise(),btn.dataset.variant==='road'));
$('ramp').onclick=()=>{pinned=true;map.setView(ll(isClockwise()?end(tt.south):tt.cays[4]),16,{animate:false});reveal()};
$('compare').onclick=()=>{
 pinned=true;
 map.fitBounds(L.latLngBounds([...tt.approach,...tt.flamingo,...tt.closed].map(ll)),{paddingTopLeft:[42,81],paddingBottomRight:[42,118],animate:false});reveal();
};
document.querySelectorAll('nav button').forEach(btn=>btn.onclick=()=>pickRide(btn.dataset.route==='bay'?bayChoice:btn.dataset.route));
map.setView([32.65,-117.155],12,{animate:false});
const initial=location.hash.slice(1);
changeRide(Object.hasOwn(plans,initial)?initial:'strand');
window.addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(Object.hasOwn(plans,k)&&key!==k)changeRide(k)});
document.fonts.ready.then(labelMap);
new ResizeObserver(()=>{map.invalidateSize({animate:false});if(!pinned)fit();labelMap()}).observe($('map'));

