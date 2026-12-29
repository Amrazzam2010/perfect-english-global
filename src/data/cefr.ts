export const cefrLevels = ['A1','A2','B1','B2','C1','C2'] as const;
export type CefrLevel = typeof cefrLevels[number];
export interface CefrInfo { level:CefrLevel; name:string; canDo:string; outcomes:string[] }
export const cefrPath: CefrInfo[] = [
 {level:'A1',name:'Beginner',canDo:'Introduce yourself and handle simple everyday exchanges.',outcomes:['Greet and introduce','Ask simple questions','Use basic present forms']},
 {level:'A2',name:'Elementary',canDo:'Communicate in routine tasks and describe your background.',outcomes:['Talk about past events','Make plans','Describe people and places']},
 {level:'B1',name:'Intermediate',canDo:'Handle most travel situations and explain opinions briefly.',outcomes:['Narrate experiences','Give reasons','Understand main points']},
 {level:'B2',name:'Upper Intermediate',canDo:'Interact fluently and argue a viewpoint with detail.',outcomes:['Discuss abstract topics','Write clear essays','Follow extended speech']},
 {level:'C1',name:'Advanced',canDo:'Use English flexibly for academic and professional purposes.',outcomes:['Structure complex arguments','Use idiomatic range','Write formal reports']},
 {level:'C2',name:'Proficient',canDo:'Understand virtually everything and express fine shades of meaning.',outcomes:['Summarise complex sources','Negotiate nuance','Write with precision']},
];
