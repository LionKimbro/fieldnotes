// Date, label, headline, evidence, geography (first key anchors the map), photo,
// linked profiles, citations per statement and editorial links. Undated hours stay blank.
const events=[]
// The first place anchors the map. Only additional subjects central to the
// entry share its highlight. Other places stay available as context.
const additionalPins={
 energy:['hav'],
 talks:['dc'],
 drones:['keys'],
 report:['hav','tehran'],
 support:['hav'],
 break:['dc'],
 case:['hav']
}
function entry(id,date,clock,track,short,title,status,places,image,people,copy,links) {
 const geography=places.split(' ')
 const pins=[geography[0],...(additionalPins[id]||[])]
 events.push({id,date,clock,track,short,title,status,places:geography,pins,image,people:people?people.split(' '):[],copy,links})
}
entry('memo','2025-06-30','','Policy','Policy tightens','Washington restricts military-linked trade','Policy document','dc hav','palace','trump',
['A presidential memorandum directed U.S. agencies to restrict transactions with entities controlled by Cuba’s armed forces and security services.[memo]','It also called for tighter enforcement of travel rules. These measures put the military’s economic role at the center of U.S. policy.[memo seq]'],
{energy:'Further economic pressure'})
entry('caracas','2026-01-03','','Military','Raid in Caracas','A major Cuban ally falls','Reported','caracas hav','caracas','trump',
['U.S. forces seized Venezuelan president Nicolás Maduro in Caracas. Cuba said 32 of its military and security personnel died during the operation.[seq wh]','Venezuela had been Cuba’s biggest supplier of oil. On January 11, Trump said the supply of oil and money from Venezuela would end and urged Havana to negotiate.[warn seq]'],
{energy:'Oil supply becomes leverage'})
entry('energy','2026-01-29','','Policy','Oil pressure','Oil suppliers face a tariff threat','Executive order','dc hav caracas','city','trump',
['Trump declared a national emergency concerning Cuba. His order set up a process to levy extra duties on imports from countries supplying oil to the island.[oil]','The order did not automatically impose a tariff on every supplier. By February 9, Cuba was warning airlines it would run short of aviation fuel.[oil seq]'],
{talks:'Negotiations amid shortages',caracas:'Venezuelan supply shock'})
entry('talks','2026-03-13','','Diplomacy','Talks confirmed','Havana confirms talks with Washington','On the record','hav dc','palace','diaz',
['Miguel Díaz-Canel acknowledged discussions with the U.S. government as oil supplies dwindled. Three days later, Trump spoke publicly about taking control of Cuba.[seq]','A U.S. delegation visited Havana on April 10 to press for economic changes. On May 14, CIA director John Ratcliffe met senior officials there.[seq]'],
{energy:'Economic setting',drones:'Security concerns surface'})
entry('march','2026-03-16','','Policy','“Free it, take it”','Trump muses about taking Cuba','Recorded exchange','dc hav','trump','trump',
['In the Oval Office, a reporter asked whether military action in Cuba would resemble Iran or Venezuela. Trump refused the comparison, then pointed to negotiations and Cuba’s shortage of money and oil.[mar roll]','Speaking of taking Cuba, he added “whether I free it, take it.” This exchange predates the May drone story. The question and his answer are on the pool recording.[mar]'],
{talks:'Talks confirmed three days earlier',energy:'Oil pressure',fox:'The December echo'})
entry('drones','2026-05-17','','Policy','Drone allegations','A drone threat enters public debate','Intelligence claim','gtmo keys hav','base','bruno',
['Axios reported that intelligence shared with its journalists described more than 300 Cuban military drones and discussions about possible U.S. targets, including Guantánamo Bay and Key West.[drone test]','The underlying intelligence was not published. Foreign Minister Bruno Rodríguez accused Washington of manufacturing a pretext for intervention.[seq]'],
{report:'Later State Department assessment',evidence:'How the evidence held up'})
entry('report','2026-07-20','','Policy','State report','Washington links the drones to Iran','U.S. assessment','dc hav tehran','capitol','rubio',
['A State Department report cited intelligence suggesting Cuba had acquired Iranian attack drones and sought Iranian advice about their use in a potential conflict.[state local]','That assessment concerns acquisition and advice. It gives no date for an attack on the United States. Weapons specialists would later challenge the public evidence for the claimed range.[state test]'],
{drones:'Original allegation',case:'December justification'})
entry('nov','2026-11-12','','Policy','Force considered','Trump puts force on the table','Reported remarks','dc hav','trump','trump',
['In an interview with Salem News Channel, Trump said he would consider military action against Cuba before his term ended.[seq]','Pressure had continued through the autumn, including tighter financial and travel rules on September 30. Trump had also spoken of changing Cuba’s government.[seq warn]'],
{dec22:'A condition for intervention',motives:'Political interpretations'})
entry('dec19','2026-12-19','','Diplomacy','Invasion warning','Díaz-Canel warns against invasion','Public warning','hav','diaz','diaz',
['Cuba’s president warned that decades of preparation would make an invasion costly. By then, fuel, medicine and food shortages and blackouts were widespread.[warn]','The warning addressed a possible invasion. The December 28 operation described by U.S. officials was an airstrike.[warn re]'],
{alert:'Renewed warning',impact:'What happened'})
entry('dec22','2026-12-22','','Policy','Weapons warning','Trump names a possible trigger','Reported remarks','dc hav','trump','trump',
['Trump told Politico there was no immediate need to intervene, but left open the use of force if Cuba was developing weapons that threatened U.S. interests.[seq]','That condition foreshadowed the argument Washington made after the strike. It does not establish when the decision was made.[seq wh]'],
{review:'Public timetable',case:'Rationale after the strike'})
entry('review','2026-12-24','','Policy','Decision pending','Trump suggests a decision is weeks away','Interview','dc hav','trump','trump',
['In a Christmas Eve interview with NBC News, Trump said the administration would decide within weeks whether military action was necessary.[nbc]','Less than four days separated the interview date from the strike. The interview did not specify a date for action.[nbc re]'],
{alert:'Havana’s response to threats',order:'Final authorization'})
entry('build','2026-12-25','25–26 Dec','Military','Tankers in Florida','Refueling aircraft move to Florida','Flight reporting','fl hav','tanker','',
['WPLG, citing AFP’s review of public flight data, reported that at least 22 U.S. military tankers moved to Florida on Friday and Saturday.[local bay]','This movement alone cannot identify which aircraft took part or where the strike fighters took off.[local re]'],
{support:'Subsequent tanker launches',release:'What is known about the fighters'})
entry('alert','2026-12-26','','Diplomacy','Cuba on alert','Havana says it has prepared','Public warning','hav','diaz','diaz',
['Díaz-Canel said Cuba had been preparing for a possible attack and would resist. He characterized the danger of aggression as ongoing.[efe warn]','In the United States, Republican senator Bill Cassidy had publicly questioned whether the administration had shown Congress that Cuba posed a significant risk.[warn]'],
{break:'Diplomatic response',congress:'Congressional scrutiny'})
entry('fox','2026-12-27','','Policy','“Free Cuba”','“We have a chance to free Cuba”','Reported quotation','dc hav','trump','trump',
['Trump used those words in a phone call with Fox’s Trey Yingst. He complained that Cuba was building missiles and drones. The published accounts omit Yingst’s exact question.[fox guard]','On Christmas Eve Trump had expressed uncertainty about weapons production. What changed his assessment in three days is unclear. No specific Cuban action is established as the trigger.[shift guard]'],
{march:'Earlier question about intervention',review:'Three days earlier',drones:'The original drone story',case:'Monday’s justification'})
entry('support','2026-12-27','Afternoon','Military','Support flights','Intelligence and tanker flights begin','U.S. account','gtmo hav fl','tanker','caine donovan',
['Gen. Dan Caine said the first aircraft launched Sunday afternoon included intelligence aircraft and KC-135 and KC-46 tankers. The U.S. sought a final assessment of the site.[def air]','A Marine general set up a command team at Guantánamo Bay. Protecting that base and preparing for a possible embassy evacuation were separate objectives. No fighter departure from that base is established.[re]'],
{build:'Preceding movements',order:'Final order'})
entry('order','2026-12-28','02:25','Military','Strike ordered','Trump gives the execution order','U.S. account','hav dc','donovan','trump donovan caine',
['According to Joint Chiefs chairman Dan Caine, President Trump gave the order to Gen. Francis Donovan, head of U.S. Southern Command, at 01:25 U.S. Eastern time.[re def]','The order came 32 minutes before the reported impact. Support flights were already underway. The map indicates the target area, not the location of either man.[air re]'],
{support:'Preparations',release:'23 minutes later',case:'Stated objective'})
entry('release','2026-12-28','02:48','Military','Bombs released','Four F-35As release glide bombs','U.S. account','hav','jet','caine donovan',
['Four U.S. Air Force F-35A fighters released Small Diameter Bombs at 01:48 Eastern, according to Air & Space Forces. Trump put the total at 32 bombs.[air def]','U.S. officials told CBS the fighters struck from outside Cuban airspace. Reuters reports U.S. departure bases but no names. Takeoff times and the route remain unknown.[cbs re]'],
{order:'Authorization',impact:'Nine minutes later'})
entry('impact','2026-12-28','02:57','Military','Shipyard hit','Bombs strike the naval shipyard','Corroborated','hav','jet','caine donovan diaz',
['U.S. bombs hit the Casablanca side of Havana Bay. AP journalists saw debris at the shipyard. Cuba’s president reported one injury.[bay street]','The U.S. says four F-35As struck four warehouse units. Their contents and the extent of the damage remain unverified.[re test]'],
{release:'Nine minutes earlier',fox:'Trump’s remarks the day before',damage:'What residents saw',case:'Why the U.S. struck',break:'Cuba’s response'})
entry('damage','2026-12-28','After impact','Civilian','Residents wake','Explosions wake the neighborhood','Eyewitnesses','hav','city','diaz',
['Teacher Niurbis Maura de la Cruz told AP about waking to explosions. Some residents reported shattered windows. Authorities kept people away from the damaged shipyard.[street]','Díaz-Canel reported one injury and infrastructure damage. This is a preliminary official account. A final independent casualty count was unavailable in the reporting reviewed.[street re]'],
{impact:'Reported strike area',flights:'Wider disruption'})
entry('return','2026-12-28','After release','Military','Aircraft return','U.S. reports no return fire','U.S. account','hav gtmo','jet','caine donovan',
['Caine said no U.S. aircraft or ships came under fire. An American official told Reuters that the attacking aircraft returned to bases in the United States.[re]','Caine said A-10s and F-15Es remained available to respond. Air & Space Forces reported they were outside sovereign Cuban airspace. Their tracks are not established here.[air]'],
{release:'Strike aircraft',support:'Defensive preparations'})
entry('break','2026-12-28','Monday','Diplomacy','Ties severed','Cuba breaks diplomatic ties','Official response','hav dc','bruno','bruno diaz',
['Foreign Minister Bruno Rodríguez announced that Havana was cutting diplomatic relations and requiring U.S. diplomats to leave. Relations had been restored in 2015.[ap street test]','Díaz-Canel condemned the action at a rally. Cuba denied developing or buying offensive weapons intended to attack U.S. territory.[street]'],
{impact:'Immediate trigger',case:'U.S. justification',un:'International response'})
entry('case','2026-12-28','Morning','Policy','U.S. rationale','Washington argues it acted to prevent a threat','Disputed claim','palm hav','trump','trump caine rubio',
['At Mar-a-Lago, Trump cited missiles, aerial drones and underwater systems. The White House said the facility threatened Florida and shipping and claimed all targeted weapons were destroyed.[time wh]','Trump acknowledged there was no explicit evidence of a plan to attack. Cuba denied targeting the United States. Capability, intent and imminence remain separate questions.[claim street]'],
{dec22:'Earlier condition',evidence:'Evidence examined',motives:'Other possible motives'})
entry('un','2026-12-28','Monday','Diplomacy','UN condemnation','Guterres calls for restraint','UN statement','ny hav dc','un','un',
['UN Secretary-General António Guterres condemned the attack as a violation of international law, invoked the UN Charter’s restrictions on force and urged both governments to de-escalate.[un]','Legal scholars interviewed by AP also challenged the justification for self-defense. These are legal assessments. No judicial ruling is presented here.[law]'],
{case:'Washington’s case',break:'Diplomatic rupture'})
entry('flights','2026-12-28','Monday','Civilian','Flight disruption','Air travel across the region is disrupted','Reported','hav fl','city','',
['AP reported that the FAA extended restrictions on U.S. flights in Cuban airspace to 09:00 Eastern on Tuesday, December 29. Delays affected travel elsewhere in the Caribbean as well.[flights]','European authorities advised airlines to avoid the airspace through January 4. These were notices reported on December 28, not live flight guidance.[flights]'],
{impact:'Trigger',damage:'Local impact'})
entry('congress','2026-12-28','Monday','Policy','Congress reacts','Lawmakers challenge the decision','Political response','dc','capitol','rubio',
['After a briefing by Secretary of State Marco Rubio, senior congressional Democrats including Jim Himes said they had seen no evidence of an imminent threat justifying the strikes.[live]','Democrats sought limits on further action. Some Republicans also questioned the lack of prior authorization, while others backed the president.[hill ap claim]'],
{alert:'Pre-strike concerns',evidence:'What has been made public'})
entry('evidence','2026-12-28','Assessment','Policy','Evidence tested','What do the published images show?','Open question','hav dc','port','trump',
['U.S. officials released images of small craft and a torpedo-like object. Specialists consulted by AP pointed to exposed wiring, uneven seams and motors that might limit range.[test cbs]','The images alone cannot establish performance, what the warehouses held at impact, or an intent to attack. The White House’s destruction claim still requires independent verification.[test wh]'],
{drones:'Initial intelligence report',case:'The U.S. argument',impact:'Physical damage'})
entry('motives','2026-12-29','Analysis','Policy','Wider motives','What else might explain the timing?','Interpretation','dc hav caracas','trump','trump',
['AP reported that some analysts saw pressure for concessions or a change of government as possible motives. Axios cited unnamed people close to Trump who connected his thinking to Venezuela.[test politics]','These accounts suggest other objectives but cannot establish a decisive private motive. The public rationale focused on military capability. Why December 28 specifically remains open.[politics wh]'],
{caracas:'Venezuelan precedent',case:'Official explanation',evidence:'Evidentiary limits'})

const people={
trump:['Donald Trump','U.S. president','Authorized the strike and presented the weapons program as a threat. He also warned Cuba against retaliation.[re time]','order'],
donovan:['Francis Donovan','Commander · U.S. Southern Command','Received the execution order. His command led the operation with support from U.S. Transportation Command and Space Command.[south def]','order'],
caine:['Dan Caine','Chairman · Joint Chiefs of Staff','Briefed the press on timing and aircraft. He identified Donovan as the recipient of the president’s order.[def re]','release'],
rubio:['Marco Rubio','U.S. secretary of state','Briefed legislators. Senator Chris Coons said Rubio described previous warnings to Cuba about drones.[ap live]','congress'],
diaz:['Miguel Díaz-Canel','President of Cuba','Warned of an attack before the strike. Afterward he acknowledged damage and one injury and condemned the operation.[efe street]','damage'],
bruno:['Bruno Rodríguez','Cuban foreign minister','Challenged the allegations in May. In December he announced the rupture of diplomatic ties.[seq street]','break'],
un:['António Guterres','UN secretary-general','Condemned the strike and urged diplomacy and restraint by both sides.[un]','un']
}
