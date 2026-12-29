// Encyclopedia links are for orientation. The numbered evidence keys live in sources.js.
const reading = {
  'KC-135': ['Boeing_KC-135_Stratotanker'],
  'KC-46': ['Boeing_KC-46_Pegasus'],
  'F-35A': ['Lockheed_Martin_F-35_Lightning_II'],
  'A-10': ['Fairchild_Republic_A-10_Thunderbolt_II'],
  'F-15E': ['McDonnell_Douglas_F-15E_Strike_Eagle'],
  'GBU-39': ['GBU-39_Small_Diameter_Bomb'],
  trump: ['Donald_Trump'],
  rubio: ['Marco_Rubio'],
  caine: ['Dan_Caine','Daniel_Caine'],
  donovan: ['Francis_Donovan_(general)','Francis_L._Donovan'],
  diaz: ['Miguel_Díaz-Canel'],
  bruno: ['Bruno_Rodríguez_Parrilla','Foreign_relations_of_Cuba'],
  un: ['António_Guterres'],
  'John Ratcliffe': ['John_Ratcliffe'],
  'Nicolás Maduro': ['Nicolás_Maduro'],
  'Bill Cassidy': ['Bill_Cassidy'],
  'Jim Himes': ['Jim_Himes'],
  'Chris Coons': ['Chris_Coons'],
  'Trey Yingst': ['Trey_Yingst']
}
const aircraft=['KC-135','KC-46','F-35A','A-10','F-15E']
const bombs=['GBU-39']
const aircraftPhotos={jet:'F-35A',tanker:'KC-46'}
function readingLinks(key, full=false,index=reading){
  const [wiki,grok=wiki]=index[key]
  return [['Grokipedia',grok,'https://grokipedia.com/page/'],['Wikipedia',wiki,'https://en.wikipedia.org/wiki/']].filter(([,slug])=>slug).map(([publisher,slug,base])=>{
    const name=slug==='casablanca_havana'?'Casablanca, Havana':slug.replaceAll('_',' '), related=key==='bruno'&&publisher==='Grokipedia'
    const label=publisher+' · '+name
    return '<a class="read-link" href="'+base+encodeURIComponent(slug)+'" '+ext+' aria-label="'+label+'" data-publisher="'+publisher+'" data-article="'+name+'"><i aria-hidden="true">'+publisher[0]+'</i>'+(full?(related?'Grokipedia · Cuban foreign relations':publisher)+' ↗':'')+'</a>'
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
  fl:['Florida'],
  caracas:['Caracas'],
  tehran:['Tehran'],
  moron:['Morón,_Cuba',null],
  matanzas:['Matanzas',null],
  haina:['Bajos_de_Haina',null],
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
  Cuba:['Cuba'],Venezuela:['Venezuela'],Iran:['Iran'],
  'United States':['United_States'],Caribbean:['Caribbean']
}
const harborSites=['Casablanca','Havana Bay']
const localTopics={
  hav: [...harborSites,'Old Havana','U.S. embassy in Havana','Cuba'],
  gtmo:['Guantánamo naval base','Cuba'],palm:['Mar-a-Lago','fl'],keys:['fl'],
  ny:['UN headquarters'],dc:['White House','Oval Office','U.S. Capitol'],
  caracas:['Venezuela'],tehran:['Iran']
}
const eventSites={
  march:['Oval Office'],drones:['Guantánamo naval base'],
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
  content=content.replace(/Washington Post|New York Times/g,'')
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
  return equipmentGuide('Aircraft guide',aircraft.filter(k=>content.includes(k)||aircraftPhotos[photo]===k))
}
function bombReading(content){
  return equipmentGuide('Bomb guide',bombs.filter(k=>content.includes(k)))
}
function equipmentGuide(title,keys){
  if(!keys.length)return ''
  return '<div class="reading"><span class="small">'+title+'</span>'+keys.map(k=>'<span class="subject">'+k+readingLinks(k,keys.length===1)+'</span>').join('')+'</div>'
}
function otherReading(content){
  const keys=Object.keys(reading).filter(k=>!people[k]&&!aircraft.includes(k)&&!bombs.includes(k)&&content.includes(k))
  if(!keys.length)return ''
  return '<div class="reading"><span class="small">Background</span>'+keys.map(k=>'<span class="subject">'+k+readingLinks(k)+'</span>').join('')+'</div>'
}
// Match the first mention per profile in each article. Do this before adding
// citations, so titles and link attributes remain plain text.
function lifeLinks(text,seen){
  const names={Trump:'trump',Donovan:'donovan',Caine:'caine',Rubio:'rubio','Díaz-Canel':'diaz',Rodríguez:'bruno',Guterres:'un'}
  return text.replace(/(?:Donald )?Trump|(?:Francis )?Donovan|(?:Dan )?Caine|(?:Marco )?Rubio|(?:Miguel )?Díaz-Canel|(?:Bruno )?Rodríguez|(?:António )?Guterres/g,name=>{
    const id=names[name.split(' ').at(-1)]
    if(seen.has(id))return name
    seen.add(id)
    return '<button class="inline-person" data-person="'+id+'" title="View profile · '+people[id][0]+'">'+name+'</button>'
  })
}
