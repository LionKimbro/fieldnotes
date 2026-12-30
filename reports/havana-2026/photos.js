// key:[caption, credit, license, note, focal point]. A blank license means public
// domain, cc0 is CC0, gov is an official release with no confirmed author, anything else is a Creative Commons path. The note says what
// the photo does and does not show. An entry without a fitting photo has none.
const photos = {
jet:['F-35A Lightning II in flight · 2013','Donald R. Allen / U.S. Air Force'],
base:['Guantánamo Bay naval station · 2010','Bill Mesta / U.S. Navy'],
tanker:['KC-46 Pegasus tanker · 2016','Christopher Okula / U.S. Air Force'],
port:['Havana Bay · NASA archive','NASA / U.S. government'],
harbor:['Havana port · 2018','kuhnmi','by/2.0'],
capitol:['U.S. Capitol · 2013','Martin Falbisoner','by-sa/3.0'],
caine:['Dan Caine · 2026','Benjamin D. Applebaum / U.S. DoD'],
donovan:['Francis Donovan · 2026','U.S. Marine Corps'],
trump:['Donald Trump · 2025','Daniel Torok / White House'],
rubio:['Marco Rubio · 2025','U.S. Department of State'],
un:['António Guterres · 2025','Österreichisches Außenministerium','by/2.0'],
diaz:['Miguel Díaz-Canel · 2025','El divo de placetas','by-sa/4.0'],
bruno:['Bruno Rodríguez · 2013','MRECIC ARG','by-sa/2.0'],
mylrea:['Steven Edwin Mylrea after landing in Florida · 4 December 2026','Monroe County Sheriff’s Office','','A frame from sheriff’s video, taken shortly after he returned from Havana.','50% 22%'],
nieto:['Raúl Guillermo Rodríguez Castro · 2015','Presidencia de la República Mexicana','by/2.0','Taken during Raúl Castro’s state visit to Mexico, eleven years before the reported call.','50% 20%'],
raul:['Raúl Castro · 2015','Presidential Executive Office of Russia','by/4.0'],
ratcliffe:['John Ratcliffe · official portrait, 2025','CIA'],
hegseth:['Pete Hegseth · 2025','U.S. Department of Defense'],
waltz:['Mike Waltz · 2025','U.S. Mission to the United Nations','','Official portrait. It was not taken at the December 29 meeting.','50% 20%'],
marrero:['Manuel Marrero Cruz · 2022','Cabinet Public Affairs Office, Japan','by/4.0'],
himes:['Jim Himes · official portrait','U.S. House of Representatives'],
coons:['Chris Coons · 2024','U.S. Embassy in the Philippines'],
cassidy:['Bill Cassidy · official portrait, 2015','United States Congress'],
warren:['Elizabeth Warren · 2020','Gage Skidmore','by-sa/2.0'],
tedros:['Tedros Adhanom Ghebreyesus · 2025','Derek French / European Commission','by/4.0'],
topple:['Trump answers a Cuba question at Mar-a-Lago · 18 December 2026','The White House','','Still from the official White House video, about 11 minutes 35 seconds in, as Trump says “there are some that are going to topple.” Marco Rubio is second from right. We cropped out the banner at the bottom.','50% 25%'],
warroom:['Ratcliffe, Trump and Rubio follow the Caracas raid from Mar-a-Lago · 3 January 2026','Molly Riley / White House','','Official White House photograph taken during the operation. It shows the U.S. side only.','50% 38%'],
cia:['CIA director John Ratcliffe with Cuban intelligence chief Ramón Romero Curbelo · Havana, May 2026','CIA','','Published by the CIA after the May 14 meeting. Ratcliffe is on the left.','50% 22%'],
night:['City lights in central Cuba · 15 February and 17 March 2026','CSU/CIRA & NOAA/NESDIS','','Two satellite images placed side by side, with dates added. The right-hand image was taken in the early hours after the March 16 grid failure. Clouds and other conditions can also affect how bright lights appear.','50% 45%'],
nighttwo:['Cuba’s city lights · 19 February and 22 March 2026','CSU/CIRA & NOAA/NESDIS','','Two satellite images placed side by side, with dates added. The right-hand image was taken in the early hours after the March 21 grid failure. Clouds and other conditions can also affect how bright lights appear.','50% 40%'],
oxygen:['Oxygen delivery at the Borrás-Marfán children’s hospital, Havana · 16 November 2026','Marcel601','cc0','Taken eight days before the WHO statement. This is not the hospital the WHO director-general visited, and the photo does not show how well supplied it was.','50% 80%'],
prices:['Onions at 850 pesos a pound, peppers at 550 · Havana market, 17 November 2026','Marcel601','cc0','One farmers’ market in the Vedado district, a month before this report. It does not show conditions across the country.','50% 55%'],
bombs:['GBU-39 training bombs under an F-15E in England · August 2006','Lance Cheung / U.S. Air Force','','The same type of bomb, on a different aircraft. These were ground-training versions, not the weapons used in Havana.','50% 38%'],
drones:["Three small winged drones on workshop tables · photo released December 2026","Posted by Donald Trump and Pete Hegseth","","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 52%"],
orange:["An orange drone, identified as a hobby model · photo released December 2026","Posted by Donald Trump, Marco Rubio and Pete Hegseth","","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 60%"],
scale:["A gray drone on a scale reading 6.834 · photo released December 2026","Posted by Donald Trump and Marco Rubio","gov","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 45%"],
launcher:["A drone on a hand-cranked launch rail · photo released December 2026","Posted by Donald Trump","gov","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 72%"],
torpedo:["An underwater craft on a trailer, from the side · photo released December 2026","Posted by Donald Trump, Marco Rubio and Pete Hegseth","","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 45%"],
mast:["The underwater craft from behind, with two masts · photo released December 2026","Posted by Donald Trump and Marco Rubio","gov","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 47%"],
hulls:["Dozens of small boat hulls laid out in rows · photo released December 2026","Posted by Donald Trump and Pete Hegseth","","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 70%"],
hullrack:["Hulls stacked on racks, with several on the floor · photo released December 2026","Posted by Donald Trump","gov","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 62%"],
hullrows:["Fifteen open hulls, with a person at the right edge · photo released December 2026","Posted by Donald Trump","gov","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 62%"],
surface:["Overhead view labeled “Unmanned Surface Vessel” · released December 2026","Posted by Donald Trump","gov","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 55%"],
recon:["Overhead view labeled “Unmanned underwater vehicle” · released December 2026","Posted by Donald Trump","","Released by U.S. officials on December 28. It has not been confirmed who took it.","50% 48%"]
};
const photoURLs = {
  "mylrea": "https://commons.wikimedia.org/wiki/File:Steven_Edwin_Mylrea_2026.jpg",
  "nieto": "https://commons.wikimedia.org/wiki/File:Ra%C3%BAl_Guillermo_Rodr%C3%ADguez_Castro_in_2015.jpg",
  "raul": "https://commons.wikimedia.org/wiki/File:Raul-castro-2015_%28cropped%29%282%29.jpg",
  "ratcliffe": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_CIA_Director_John_Ratcliffe.webp",
  "hegseth": "https://commons.wikimedia.org/wiki/File:Pete_Hegseth_Official_Portrait.jpg",
  "waltz": "https://commons.wikimedia.org/wiki/File:Official_Portrait_of_UN_Ambassador_Mike_Waltz_%28cropped%29.jpg",
  "marrero": "https://commons.wikimedia.org/wiki/File:Manuel_Marrero_Cruz_before_the_funeral_of_Shinzo_Abe.jpg",
  "himes": "https://commons.wikimedia.org/wiki/File:Jim_Himes_Official_Portrait%2C_117th_Congress.jpg",
  "coons": "https://commons.wikimedia.org/wiki/File:Chris_Coons_2024.jpg",
  "cassidy": "https://commons.wikimedia.org/wiki/File:Bill_Cassidy_official_Senate_photo.jpg",
  "warren": "https://commons.wikimedia.org/wiki/File:Elizabeth_Warren_%2849375200863%29_%28cropped%29.jpg",
  "tedros": "https://commons.wikimedia.org/wiki/File:Tedros_Adhanom_Ghebreyesus_September_2025.jpg",
  "tanker": "https://commons.wikimedia.org/wiki/File:KC-46_Pegasus_prepares_to_refuel_C-17_%28cropped%29.jpg",
  "base": "https://commons.wikimedia.org/wiki/File:US_Navy_100506-N-8241M-191_An_aerial_view_of_Bulkeley_Hall_at_Naval_Station_Guantanamo_Bay%2C_Cuba._Bulkeley_Hall_is_the_naval_station_headquarters_and_administration_building.jpg",
  "un": "https://commons.wikimedia.org/wiki/File:Beate_Meinl-Reisinger_New-York_visit_-_March_2025_-_MGR8622_%28cropped_1%29.jpg",
  "capitol": "https://commons.wikimedia.org/wiki/File:US_Capitol_east_side.JPG",
  "trump": "https://commons.wikimedia.org/wiki/File:Official_Presidential_Portrait_of_President_Donald_J._Trump_%282025%29.jpg",
  "rubio": "https://commons.wikimedia.org/wiki/File:Official_portrait_of_Secretary_Marco_Rubio_%28cropped%29%282%29.jpg",
  "caine": "https://commons.wikimedia.org/wiki/File:Gen_J._Daniel_Caine_%282%29.jpg",
  "donovan": "https://commons.wikimedia.org/wiki/File:Gen_Francis_L._Donovan.jpg",
  "diaz": "https://commons.wikimedia.org/wiki/File:Miguel_Diaz-Canel_on_July_7%2C_2025_%28cropped%29.jpg",
  "bruno": "https://commons.wikimedia.org/wiki/File:Bruno_Rodriguez_Parrilla_%288592488549%29_%28cropped%29.jpg",
  "jet": "https://commons.wikimedia.org/wiki/File:F-35A_flight_%28cropped%29.jpg",
  "port": "https://commons.wikimedia.org/wiki/File:La_Habana_Nasa.jpg",
  "harbor": "https://commons.wikimedia.org/wiki/File:Havana_Port_%2840389777970%29.jpg",
  "topple": "https://commons.wikimedia.org/wiki/File:President_Trump_Participates_in_a_Working_Visit_with_the_President_of_the_Republic_of_Korea.webm",
  "warroom": "https://commons.wikimedia.org/wiki/File:P20260103MR-0139_President_Donald_Trump,_CIA_Director_John_Ratcliffe_and_Secretary_of_State_Marco_Rubio_monitor_U.S._military_operations_in_Venezuela.jpg",
  "cia": "https://commons.wikimedia.org/wiki/File:Ram%C3%B3n_Romero_mit_John_Ratcliffe.jpg",
  "night": "https://commons.wikimedia.org/wiki/File:Nighttime_View_of_Power_Blackouts_in_Cuba_(CIRA_2026-03-17_-_nolabels).gif",
  "nighttwo": "https://commons.wikimedia.org/wiki/File:Second_Nationwide_Blackout_in_Cuba_in_a_Week_(CIRA_2026-03-22_-_nolabels).gif",
  "oxygen": "https://commons.wikimedia.org/wiki/File:Oxygen_delivery_truck_at_Hospital_Pedi%C3%A1trico_Borr%C3%A1s-Marf%C3%A1n_Havana_2026-11-16.jpg",
  "prices": "https://commons.wikimedia.org/wiki/File:Agromercado_17_y_K_Vedado_Havana_onions_and_peppers_prices_2026-11-17.jpg",
  "orange": "https://commons.wikimedia.org/wiki/File:Alleged_orange_Cuban_military_drone_2026.jpg",
  "drones": "https://commons.wikimedia.org/wiki/File:Alleged_Cuban_military_drone_2026.jpg",
  "hulls": "https://commons.wikimedia.org/wiki/File:Alleged_Cuban_military_sea_drone_2026_-_2.jpg",
  "recon": "https://commons.wikimedia.org/wiki/File:Photograph_of_the_La_Habana_Naval_Shipyard.jpg",
  "bombs": "https://commons.wikimedia.org/wiki/File:SDB3.jpg",
  "scale": "https://www.trumpstruth.org/statuses/44100",
  "launcher": "https://www.trumpstruth.org/statuses/44099",
  "mast": "https://www.trumpstruth.org/statuses/44103",
  "hullrack": "https://www.trumpstruth.org/statuses/44106",
  "hullrows": "https://www.trumpstruth.org/statuses/44104",
  "surface": "https://www.trumpstruth.org/statuses/44102",
  "torpedo": "https://commons.wikimedia.org/wiki/File:Alleged_Cuban_military_sea_drone_2026.jpg"
};

// Every distinct image U.S. officials posted on December 28, in carousel order.
// Trump posted all eleven. Rubio and Hegseth each reposted four of them.
const released={
drones:[
 "The War Zone, a defense news site, counts three armed drones here. They look like the drone shown on the scale and on the launch rail. Tools, cases and electronics sit around them.[twzdrones]",
 "It also points to what may be a missile at the far right, partly out of frame. Whether it is a working weapon is unclear.[twzdrones]",
 "The green floor, two-tone walls and wooden shutters look the same as in the orange drone photo. That is our own comparison. The date, the place and the photographer have not been given.[twzdrones dronexlphotos]"
],
orange:[
 "Several specialists identify this as a Skywalker X8, a Chinese foam aircraft sold to hobbyists, or a copy of one. Basic versions cost less than $200.[nytdrones dronexlrange]",
 "What looks like a satellite navigation unit is mounted near the nose. The War Zone found no clear evidence that this one was armed, though the model can carry two to four pounds. One aviation journalist thinks Cuba probably used it for mapping.[twzdrones dronexlrange]",
 "The date, the place and the photographer have not been given.[twzdrones]"
],
scale:[
 "The reading is taken to be kilograms, or about 15 pounds. An Iranian Shahed-136 weighs roughly 440. The drone may not have been complete or loaded when it was weighed.[twzdrones dronexlphotos]",
 "Two analysts, Fabian Hinz and Spencer Faragasso, think the metal nose is a warhead reused from a Soviet S-5 aircraft rocket. That would weigh about two and a half pounds. Hinz said it is hard to be certain.[twzdrones dronexlrange]",
 "Faragasso put the range of these gray drones at perhaps 31 to 62 miles. The date, the place and the photographer have not been given.[dronexlrange twzdrones]"
],
launcher:[
 "This is the only released photo taken outdoors at ground level. The War Zone describes an armed drone, of the same type as the gray one on the scale, ready to launch.[twzdrones]",
 "It suggests at least preparation for flight. It does not show a launch, a test result or how far the drone could go. The date, the place and the photographer have not been given.[twzdrones]"
],
torpedo:[
 "Trump attached this picture to his statement announcing the strike, and has called the craft a torpedo. Analysts describe it as an uncrewed underwater vehicle.[trumpphotos twzdrones]",
 "The red covers appear to protect contact fuzes around the nose and along the side, which points to a weapon. Naval analyst H I Sutton called it basic: about torpedo-sized, probably slow and short-range, and able to attack ships at anchor or in port.[twzdrones usnidrones]",
 "The War Zone considered an underwater attack craft perhaps the most concerning item shown, while noting that its range, readiness and numbers are unknown. The date, the place and the photographer have not been given.[twzdrones]"
],
mast:[
 "The War Zone reads this as the same design seen from the rear. The front mast appears to carry an antenna or sensor, probably for navigation. The rear mast holds a metal box with wires running into the body.[twzdrones]",
 "One mast might supply air to an engine. The purpose of the box and the hatch is not clear.[twzdrones]",
 "We cropped plain gray borders from the posted image. The date, the place and the photographer have not been given.[twzdrones]"
],
hulls:[
 "The hulls look empty. USNI News saw no engines or payloads and said they appeared to be mid-assembly. Observers noted that they resemble model racing boats sold online.[usnidrones twzdrones]",
 "The New York Times matched a photo of dozens of hulls, apparently this one, to a warehouse at the shipyard. It compared the doors, windows and trees outside with satellite images. An AP photo showed that warehouse badly damaged by the strike.[nytdrones]",
 "The photographer and the date have not been given.[twzdrones]"
],
hullrack:[
 "Each hull has an open rectangular space in the deck. No engine, electronics or explosive is visible.[usnidrones twzdrones]",
 "The metal door and storage racks look the same as in the wider photo of the hulls, so this is probably the same room. That is our own comparison. The photographer and the date have not been given.[twzdrones]"
],
hullrows:[
 "The War Zone points to a person sitting at the right edge, which gives a sense of how small the hulls are. Red numbers are painted inside at least two of them.[twzdrones]",
 "Naval drone specialist Chris Rawley said they were far smaller than Ukraine’s ship-sinking drones. He thought a swarm could disrupt a port but was unlikely to sink a ship.[usnidrones]",
 "The date, the place and the photographer have not been given.[twzdrones]"
],
surface:[
 "The labels are Washington’s. They name La Habana Naval Shipyard and circle a small object beside a narrow pier.[trumpphotos clashphotos]",
 "News organizations matched the overhead images to the shipyard. The War Zone said this one had been reduced in quality so much that nothing useful could be said about the vessel.[nytdrones twzdrones]",
 "No date is shown on the image.[clashphotos]"
],
recon:[
 "The labels are Washington’s. They mark a military-style truck pulling a long, light-colored object on a trailer at La Habana Naval Shipyard.[trumpphotos clashphotos]",
 "It is unclear whether this is the same craft shown in the indoor photos.[twzdrones]",
 "No date is shown, and the image does not show the attack or its damage.[clashphotos]"
]
}
const galleries={
 evidence:Object.keys(released),
 seadrones:['hulls','hullrack','hullrows','torpedo','mast','surface','recon']
}
