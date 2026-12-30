// Encyclopedia links are for orientation. Each entry is [Wikipedia, Grokipedia], or one
// slug when both match. null means no article: list it in PENDING-LINKS.md as well.
// The numbered evidence keys live in sources.js.
const reading = {
  'KC-135': ['Boeing_KC-135_Stratotanker'],
  'KC-46': ['Boeing_KC-46_Pegasus'],
  'F-35A': ['Lockheed_Martin_F-35_Lightning_II'],
  'A-10': ['Fairchild_Republic_A-10_Thunderbolt_II'],
  'F-15E': ['McDonnell_Douglas_F-15E_Strike_Eagle'],
  'GBU-39': ['GBU-39_Small_Diameter_Bomb'],
  'Aerial drones': ['Unmanned_aerial_vehicle'],
  'Sea drones': ['Unmanned_surface_vehicle'],
  'Underwater drones': ['Unmanned_underwater_vehicle'],
  'Midget submarines': ['Midget_submarine'],
  trump: ['Donald_Trump'],
  rubio: ['Marco_Rubio'],
  caine: ['Dan_Caine','Daniel_Caine'],
  donovan: ['Francis_Donovan_(general)','Francis_L._Donovan'],
  diaz: ['Miguel_Díaz-Canel'],
  bruno: ['Bruno_Rodríguez_Parrilla'],
  un: ['António_Guterres'],
  ratcliffe: ['John_Ratcliffe'],
  hegseth: ['Pete_Hegseth'],
  waltz: ['Mike_Waltz'],
  himes: ['Jim_Himes'],
  coons: ['Chris_Coons'],
  cassidy: ['Bill_Cassidy'],
  warren: ['Elizabeth_Warren'],
  marrero: ['Manuel_Marrero_Cruz'],
  raul: ['Raúl_Castro'],
  nieto: ['Raúl_Guillermo_Rodríguez_Castro',null],
  mylrea: ['Steven_Mylrea',null],
  tedros: ['Tedros_Adhanom_Ghebreyesus'],
  'Nicolás Maduro': ['Nicolás_Maduro'],
  'Trey Yingst': ['Trey_Yingst']
}
const aircraft=['KC-135','KC-46','F-35A','A-10','F-15E','True Centre Flying Boat']
// Equipment with no encyclopedia article: [name shown, publisher, link].
const otherReference={
  'True Centre Flying Boat':['2020 True Centre Flying Boat (C-ILYU)','Marketplane','https://www.marketplane.ca/registry/C-ILYU']
}
const bombs=['GBU-39']
const drones=['Aerial drones','Sea drones','Underwater drones','Midget submarines']
// Some equipment is described in words rather than by its name in the guide.
const mentions={
  'Aerial drones':/(?<!sea |underwater |surface |ship-sinking )\bdrones?\b(?! boat)/i,
  'Sea drones':/drone boats?|boat hulls|sea drones?|surface drones?|naval hulls/i,
  'Underwater drones':/underwater (craft|systems|vehicle)|torpedo-like/i,'Midget submarines':/midget submarine/i
}
const mentioned=(k,content)=>mentions[k]?mentions[k].test(content):content.includes(k)
const aircraftPhotos={jet:'F-35A',tanker:'KC-46'}
function readingLinks(key, full=false,index=reading){
  if(otherReference[key]){
    const [name,publisher,url]=otherReference[key],label=publisher+' · '+name
    return '<a class="read-link" href="'+url+'" '+ext+' aria-label="'+label+'" data-publisher="'+publisher+'" data-article="'+name+'"><i aria-hidden="true">'+publisher[0]+'</i>'+(full?publisher+' ↗':'')+'</a>'
  }
  if(!index[key])return '' // No article found for some officials.
  const [wiki,grok=wiki]=index[key]
  return [['Grokipedia',grok,'https://grokipedia.com/page/'],['Wikipedia',wiki,'https://en.wikipedia.org/wiki/']].filter(([,slug])=>slug).map(([publisher,slug,base])=>{
    const name=slug==='casablanca_havana'?'Casablanca, Havana':slug==='summerland_key'?'Summerland Key':slug.replaceAll('_',' ')
    const label=publisher+' · '+name
    return '<a class="read-link" href="'+base+encodeURIComponent(slug)+'" '+ext+' aria-label="'+label+'" data-publisher="'+publisher+'" data-article="'+name+'"><i aria-hidden="true">'+publisher[0]+'</i>'+(full?publisher+' ↗':'')+'</a>'
  }).join('')
}
// Article subjects can be more specific than the map. Don't invent an exact
// point for a district, country or building just to make it clickable.
const placeReading={
  hav:['Havana'],
  dc:['Washington,_D.C.'],
  ny:['New_York_City'],
  gtmo:['Guantánamo_Bay'],
  palm:['Palm_Beach,_Florida'],
  keys:['Key_West,_Florida','Key_West'],
  summerland:['Summerland_Key,_Florida','summerland_key'],
  fl:['Florida'],
  caracas:['Caracas'],
  tehran:['Tehran'],
  moron:['Morón,_Cuba',null],
  matanzas:['Matanzas'],
  haina:['Bajos_de_Haina'],
  'Casablanca':['Casablanca,_Havana','casablanca_havana'],
  'Havana Bay':['Havana_Harbor'],
  'Old Havana':['Old_Havana'],
  'U.S. embassy in Havana':['Embassy_of_the_United_States,_Havana'],
  'Guantánamo naval base':['Guantanamo_Bay_Naval_Base'],
  'Mar-a-Lago':['Mar-a-Lago'],
  'White House':['White_House'],
  'Oval Office':['Oval_Office'],
  'UN headquarters':['Headquarters_of_the_United_Nations'],
  'U.S. Capitol':['United_States_Capitol'],
  'Palace of the Revolution':['Palace_of_the_Revolution'],
  Miami:['Miami'],
  'South Korea':['South_Korea'],
  'Santa Clara':['Santa_Clara,_Cuba'],
  'Cabañas':['Cabañas,_Cuba',null],
  Cuba:['Cuba'],Venezuela:['Venezuela'],Iran:['Iran'],
  'United States':['United_States'],Caribbean:['Caribbean']
}
const harborSites=['Casablanca','Havana Bay']
const localTopics={
  hav: [...harborSites,'Old Havana','U.S. embassy in Havana','Cuba'],
  gtmo:['Guantánamo naval base','Cuba'],palm:['Mar-a-Lago','fl'],keys:['fl'],summerland:['fl'],
  ny:['UN headquarters'],dc:['White House','Oval Office','U.S. Capitol'],
  caracas:['Venezuela'],tehran:['Iran']
}
const eventSites={
  council:['UN headquarters'],march:['Oval Office'],drones:['Guantánamo naval base'],
  support:['Guantánamo naval base','U.S. embassy in Havana'],
  order:harborSites,release:harborSites,impact:harborSites,damage:harborSites,
  return:['Guantánamo naval base'],case:['Mar-a-Lago'],un:['UN headquarters'],
  evidence:harborSites
}
const photoSites={
  cia:['hav'],oxygen:['hav'],prices:['hav'],hulls:['Havana Bay','hav'],recon:['Havana Bay','hav'],surface:['Havana Bay','hav'],
  port:['Havana Bay','hav'],harbor:['Havana Bay','hav'],
  base:['Guantánamo naval base','gtmo'],
  capitol:['U.S. Capitol','dc']
}
function placeGuide(keys,allowMap=true){
  const unique=[...new Set(keys)]
  if(!unique.length)return ''
  const subjects=unique.map(key=>{
    const label=locations[key]?.[0]||key
    const link=allowMap&&locations[key]&&view==='Timeline'
      ? '<button class="to-map" data-location="'+key+'" title="Browse '+label+' on the world map">'+label+'</button>'
      : label
    return '<span class="subject">'+link+readingLinks(key,false,placeReading)+'</span>'
  })
  return '<div class="reading geography"><span class="small">Location guide</span>'+subjects.join('')+'</div>'
}
function eventGeography(e,content){
  // Newspaper names are not places in the story.
  content=content.replace(/Washington Post|New York Times|Miami Herald/g,'')
  const keys=[...(eventSites[e.id]||[]),...e.places]
  for(const [k,[name]] of Object.entries(locations)){
    if(content.includes(name))keys.push(k)
  }
  for(const site of Object.keys(placeReading)){
    if(!locations[site]&&content.includes(site))keys.push(site)
  }
  if(content.includes('Washington'))keys.push('dc')
  if(/\bU\.S\./.test(content))keys.push('United States')
  return placeGuide(keys)
}
function aircraftReading(content,photo){
  return equipmentGuide('Aircraft guide',aircraft.filter(k=>mentioned(k,content)||aircraftPhotos[photo]===k))
}
function bombReading(content){
  return equipmentGuide('Bomb guide',bombs.filter(k=>content.includes(k)))
}
function droneReading(content){
  return equipmentGuide('Drone guide',drones.filter(k=>mentioned(k,content)))
}
function equipmentGuide(title,keys){
  if(!keys.length)return ''
  return '<div class="reading"><span class="small">'+title+'</span>'+keys.map(k=>'<span class="subject">'+(otherReference[k]?.[0]||k)+readingLinks(k,keys.length===1)+'</span>').join('')+'</div>'
}
function otherReading(content){
  const keys=Object.keys(reading).filter(k=>!people[k]&&!aircraft.includes(k)&&!bombs.includes(k)&&!drones.includes(k)&&content.includes(k))
  if(!keys.length)return ''
  return '<div class="reading"><span class="small">Background</span>'+keys.map(k=>'<span class="subject">'+k+readingLinks(k)+'</span>').join('')+'</div>'
}
// Match the first mention per profile in each article. Do this before adding
// citations, so titles and link attributes remain plain text.
const nameKeys=Object.fromEntries(Object.entries(nameForms).flatMap(([id,forms])=>forms.map(f=>[f,id])))
const namePattern=new RegExp(Object.keys(nameKeys).sort((a,b)=>b.length-a.length).join('|'),'g')
function lifeLinks(text,seen){
  return text.replace(namePattern,name=>{
    const id=nameKeys[name]
    if(seen.has(id))return name
    seen.add(id)
    return '<button class="inline-person" data-person="'+id+'" title="View profile · '+people[id][0]+'">'+name+'</button>'
  })
}
