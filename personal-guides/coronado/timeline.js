// The ordered trace includes every return leg. Distances exclude the boat crossing.
function projectRide(key,plan,t,start,speed,breaks){
 const segments=[],arrivals=[],pauses=[],reverse=a=>a.slice().reverse();
 let elapsed=0,miles=0,ferry=null,missed=false,last=t.south[0];
 if(key==='village')last=t.village[0];
 const startPoint=last;
 function distance(a,b){
  const rad=Math.PI/180;
  const q=Math.sin((b[1]-a[1])*rad/2)**2+Math.cos(a[1]*rad)*Math.cos(b[1]*rad)*Math.sin((b[0]-a[0])*rad/2)**2;
  return 7917.52*Math.asin(Math.sqrt(q));
 }
 function segment(to,minutes,dm,action,label){
  if(minutes>1e-9)segments.push({from:last,to,start:elapsed,finish:elapsed+minutes,d0:miles,d1:miles+dm,action,label,step:arrivals.length-1});
  miles+=dm;elapsed+=minutes;last=to;
 }
 function move(points,action='Ride',label=''){
  const total=action==='Ferry'?points.reduce((sum,p,i)=>sum+distance(i?points[i-1]:last,p),0):0;
  const goal=label||plan.stops[arrivals.length].short;
  for(const point of points){
   const dm=distance(last,point);
   if(action==='Ferry')segment(point,15*dm/total,0,action,goal);
   else segment(point,60*dm/(action==='Walk'?2.5:speed),dm,action,goal);
  }
 }
 function arrive(weight=0){
  const i=arrivals.length,stop=plan.stops[i];
  if(distance(last,stop.point)>.001)throw Error('Route mismatch at '+stop.title);
  arrivals.push(elapsed);
  const pause=weight*breaks/plan.pause;
  pauses.push(pause);
  if(pause)segment(last,pause,0,'Break',stop.short);
 }
 arrive();
 if(key==='village'){
  const v=t.village,w=t.walk;
  move(v.slice(0,2));arrive();
  move(v.slice(1,8));arrive();
  move(v.slice(7));arrive();
  move(w.slice(0,4),'Walk');arrive(10);
  move(w.slice(3),'Walk');arrive(5);
  move(reverse(w),'Walk','D Avenue');
  move(reverse(v.slice(7)),'Ride','Alameda Blvd');
  move(reverse(v.slice(1,8)),'Ride','6th Street');
  move(reverse(v.slice(0,2)));arrive();
 }else if(key==='strand'){
  const s=t.south;
  move(s.slice(0,23));arrive();
  move(s.slice(22,40));arrive();
  move(s.slice(39,88));arrive();
  move(s.slice(87,129));arrive(4);
  move(s.slice(128,144));arrive();
  move(s.slice(143));arrive(6);
  move(reverse(s.slice(99)),'Ride','Coronado');
  move(t.walk2,'Walk');arrive(5);
  move(t.ocean);arrive(5);
  move(reverse(t.ocean),'Ride','Hotel del');
  move(reverse(t.walk2),'Walk','Bayshore Bikeway');
  move(reverse(s.slice(8,100)));arrive();
  move(t.landing);arrive(5);
  move(reverse(t.landing));move(reverse(t.park));arrive();
 }else if(key==='clockwise'||key==='north'){
  // From the lot, ride to the landing and walk the last section to the pier.
  move(reverse(t.fromferry.slice(3)));
  move(reverse(t.fromferry.slice(0,4)),'Walk');arrive();
  // Coronado to Fifth Avenue, 9:10 am–10:40 pm. Save 20 minutes for boarding.
  const ready=start+elapsed+20;
  ferry=550+30*Math.max(0,Math.ceil((ready-550)/30));
  if(ferry>1360){missed=true;ferry=null}
  else{
   segment(last,ferry-start-elapsed,0,'Wait','Coronado ferry');
   move(reverse(t.ferry),'Ferry','Fifth Ave');arrive();
   move(reverse(t.barrio.slice(5)));arrive();
   move(reverse(t.barrio.slice(0,6)));move(reverse(t.ncity.slice(8)));arrive();
   move(reverse(t.ncity.slice(0,9)));move(reverse(t.bay.slice(30)));arrive(10);
   move(reverse(t.bay.slice(0,31)));arrive(10);
   move(reverse(t.east));
   if(key==='north'){
    move(reverse(t.flamingo));arrive();
    move(t.nbHighway,'Ride','Northbound SR-75');
   }else{
    arrive();
    move(reverse(t.closed),'Ride','Closed · after reopening only');
    move(reverse(t.before));
   }
   arrive();
   move(reverse(t.south.slice(143)));arrive(10);
   move(reverse(t.south.slice(87,144)));arrive();
   move(reverse(t.south.slice(39,88)));arrive();
   move(reverse(t.south.slice(0,40)));arrive();
  }
 }else{
  move(t.south.slice(0,40));arrive();
  move(t.south.slice(39,88));arrive();
  move(t.south.slice(87,144));arrive(10);
  if(key==='road'){
   move(t.north.slice(143));arrive();
   move(t.cays,'Walk','Southbound ramp');
   move(t.hwy,'Ride','Imperial Beach');
   move(t.approach,'Ride','Rainbow Drive');
   move(t.signal,'Walk','Flamingo Trail');
   move(t.flamingo,'Ride','Bikeway junction');arrive();
   move(t.east,'Ride','Salt ponds');move(t.bay.slice(0,31));arrive(20);
  }else{
   move(t.south.slice(143));move(t.before);
   move(t.closed.slice(0,8),'Ride','Closure zone');arrive();
   move(t.closed.slice(7),'Ride','Closure zone');move(t.east);arrive(10);
   move(t.bay.slice(0,31));arrive(10);
  }
  move(t.bay.slice(30));move(t.ncity.slice(0,9));arrive();
  move(t.ncity.slice(8));move(t.barrio.slice(0,6));arrive();
  move(t.barrio.slice(5));arrive();
  // Fifth Avenue Landing, Friday timetable. Include at least 20 min to board.
  const ready=start+elapsed+20;
  ferry=Math.max(565,565+Math.ceil((ready-565)/30)*30);
  if(ferry>1375){missed=true;ferry=null}
  else{
   segment(last,ferry-start-elapsed,0,'Wait','Fifth Ave ferry');
   move(t.ferry,'Ferry','Coronado');arrive();
   move(t.fromferry.slice(0,4),'Walk','Waterfront path');
   move(t.fromferry.slice(3));arrive();
  }
 }
 function position(minutes){
  if(minutes<=0)return {point:startPoint,miles:0,step:0,action:'Start',label:plan.stops[0].short};
  if(minutes>=elapsed-1e-6)return {point:last,miles,step:arrivals.length-1,action:missed?'No sailing':'Finish',label:plan.stops[arrivals.length-1].short};
  const a=segments.find(v=>v.finish>minutes);
  const f=Math.max(0,Math.min(1,(minutes-a.start)/(a.finish-a.start)));
  return {point:a.from.map((v,i)=>v+(a.to[i]-v)*f),miles:a.d0+f*(a.d1-a.d0),step:a.step,action:a.action,label:a.label};
 }
 return {segments,arrivals,pauses,start,total:elapsed,miles,ferry,missed,position};
}
