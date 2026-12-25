// Ferry first. Mileages are estimates along the land legs only.
function addClockwise(plans,tt,cue){
 const s=tt.south,lot=s[0],overlook=s.at(-1);
 const ferry='Take the ferry to Fifth Avenue first and ride back to Tidelands. Flagship lists Christmas service. '+ref('Christmas ferry')+' · '+ref('Ferry times')+'.';
 const east=[
  cue('0','Tidelands Park','Tidelands Park',lot,'Save your parking pin. Take the waterfront path northwest toward the Marriott and Ferry Landing, with the bay on your right.','Confirm the entire route before boarding. If the return path is blocked, stay on Coronado. Never ride across the bridge.',16),
  cue('1.0','Coronado Ferry Landing','Ferry Landing',tt.fromferry[0],'Walk to the pier at 1201 First Street. Take the Convention Center ferry to Fifth Avenue Landing. The Broadway Pier boat goes to a different dock.','Departures run every 30 minutes from 9:10 am to 10:40 pm. Allow 20 minutes to board and 15 minutes to cross. Pay $9 one way. Bikes go free if space permits.',16),
  cue('1.0','Fifth Avenue Landing','Fifth Ave',tt.ferry[0],'Walk off at 600 Convention Way behind the Convention Center. Follow signed waterfront connections southeast toward Barrio Logan.','Slow down near pedestrians. Use marked crossings to reach the Harbor Drive bike route.',16),
  cue('~3.2','Barrio Logan','Barrio Logan',tt.barrio[5],'Follow the Harbor Drive corridor southeast toward National City. Watch for trucks near port entrances.','Use the posted bikeway connections toward Civic Center Drive and Tidelands Avenue.',14),
  cue('~6.2','National City','National City',tt.ncity[8],'Follow the signed route to the Sweetwater River crossing and continue south toward Chula Vista.','Street and path connections change around the industrial waterfront. Check signs at each junction.',14),
  cue('~8.9','Chula Vista bayfront','Chula Vista',tt.bay[30],'Follow southbound bikeway signs past J Street toward Bay Boulevard and Main Street.','Rest here before heading to the salt ponds. Follow local detours through any gaps along the bayfront.',14),
  cue('~12','South Bay Salt Works','Salt ponds',tt.bay[0],'Look for shorebirds along the salt ponds. Follow the bikeway west only if the approach to Flamingo Trail is open.','Check the Port closure before continuing. Stay clear of barriers, mud and standing water.',14)
 ];
 const finish=[
  cue('~14.8','South Bay wildlife overlook','Overlook',overlook,'Look for birds on the flats from the viewing deck. Follow the paved bikeway north toward Coronado Cays.','Stay on the main path past the Cays. Skip the Grand Caribe Trail spur.',16),
  cue('~17.5','Silver Strand State Beach','Silver Strand',s[143],'Pause by Crown Cove, then follow the bayside path north past Fiddler’s Cove and Glorietta Bay.','Watch for vehicles at marina entrances. Stay on the public path beside the highway.'),
  cue('~21.6','Five Points & the tennis courts','Five Points',s[87],'Use the marked crossing near 10th and Pomona to reach northbound Glorietta Boulevard. Follow the curve beside the golf course.','This intersection can flood. Stop at water or barriers. Ride with traffic and watch for opening doors.',16),
  cue('~22.6','Golf course bend','Golf course',s[39],'Return to the paved path near the golf course and follow it under the Coronado Bridge.','Stay below the bridge. Look for the Tidelands parking spur just beyond it.',16),
  cue('~23.4','Back at Tidelands','Tidelands Park',lot,'Turn inland to the Mullinex Drive lot and return to your parking pin.','The map marks the main lot. If you used a street space, continue to your block.',16)
 ];
 plans.clockwise={...plans.bay,title:'Clockwise around the bay',tag:'Ferry first · Path closed',distance:'~23.4 mi',
  summary:'<strong>Plan for after reopening.</strong> '+closure+'<br>'+ferry,
  note:'Times beyond Flamingo Trail assume the bikeway has reopened. Recheck the ferry schedule and trail status for your ride date. East bay lines are approximate. '+ref('Regional bike map')+'.',
  lines:['fromferry','ferry','barrio','ncity','bay','east','closed','before','south'],
  priorities:[0,1,2,7,8,6,4,5,3,9,10,11],
  stops:[...east,
   cue('~13.9','Closure at Flamingo Trail','Closure',tt.east[0],'Stop at the closure. The bikeway west from Flamingo Trail to SR-75 is closed until the Port reopens it.','This projection assumes a future open day. After reopening, follow the bikeway west, then north beside the Strand toward the overlook.',16),
   ...finish]};
 plans.north={...plans.clockwise,title:'Clockwise via SR-75',tag:'Ferry first · Highway access unverified',distance:'~24 mi',ride:23.9,
  summary:'<strong>High-speed traffic.</strong> This option would use about 1.1 miles of northbound SR-75. Caltrans lists bicycle access in both directions from the Imperial Beach boundary to Coronado Cays Boulevard. The first 0.2 mile from Rainbow Drive is outside that listing. '+ref('Caltrans bike access')+'.<br>'+ferry,
  note:'No official detour verified. Before boarding, confirm Flamingo Trail access, the entry at Rainbow Drive, a clear shoulder and a safe exit to the path. Skip this route during flooding or if any link is uncertain. '+ref('Port trail closures')+' · '+ref('Marine study area')+' · '+ref('Regional bike map')+'.',
  lines:['fromferry','ferry','barrio','ncity','bay','east','flamingo','nbApproach','nbRoad','south'],
  stops:[...east.slice(0,6),
   {...east[6],extra:'At the junction, take Flamingo Trail south toward Rainbow Drive only if open. Do not continue west into the closed section or pass a barrier.'},
   cue('~14.3','Rainbow Drive & SR-75','Rainbow Drive',tt.flamingo[0],'Stop before entering the highway. Check signs, the northbound connection and shoulder. Proceed only if open, legal and dry.','Stay on the bay side with northbound traffic toward Coronado. Do not cross the median or use a southbound ramp. The first 0.2 mile is unverified.',16),
   {...finish[0],mi:'~15.4',text:'Leave northbound SR-75 at the marine study area pullout. Rejoin the paved path here only if the connection is open. Continue north toward the Cays.'},
   ...finish.slice(1).map((stop,i)=>({...stop,mi:['~18.2','~22.3','~23.3','~24'][i]}))]};
}
