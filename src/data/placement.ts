import type { CefrLevel } from './cefr.ts';
export interface PlacementQuestion { id:string; level:CefrLevel; skill:'Grammar'|'Vocabulary'|'Reading'; prompt:string; options:string[]; answer:number; explanation:string }
export const placementQuestions: PlacementQuestion[] = [
 {id:'q1',level:'A1',skill:'Grammar',prompt:'She ___ a teacher.',options:['is','are','be','am'],answer:0,explanation:'Use “is” with she.'},
 {id:'q2',level:'A1',skill:'Vocabulary',prompt:'Choose the word for the opposite of “hot”.',options:['warm','cold','dry','loud'],answer:1,explanation:'Cold is the opposite of hot.'},
 {id:'q3',level:'A2',skill:'Grammar',prompt:'Yesterday, we ___ to the market.',options:['go','goes','went','gone'],answer:2,explanation:'Past simple of go is went.'},
 {id:'q4',level:'A2',skill:'Reading',prompt:'“The library opens at nine and closes at five.” When does it close?',options:['At nine','At five','At noon','At seven'],answer:1,explanation:'The text says closes at five.'},
 {id:'q5',level:'B1',skill:'Grammar',prompt:'If it rains tomorrow, we ___ at home.',options:['stay','stays','stayed','would stayed'],answer:0,explanation:'First conditional: if + present, will/base future plan.'},
 {id:'q6',level:'B1',skill:'Vocabulary',prompt:'He was ___ to finish the report before the deadline.',options:['able','capable of finish','ability','enable'],answer:0,explanation:'“Was able to” expresses past ability.'},
 {id:'q7',level:'B2',skill:'Grammar',prompt:'The proposal, ___ was submitted last week, has been approved.',options:['who','which','what','whose'],answer:1,explanation:'Which refers to a thing in a non-defining clause.'},
 {id:'q8',level:'B2',skill:'Reading',prompt:'“Despite initial resistance, the policy gained support once results appeared.” What changed opinion?',options:['The resistance','The results','The policy name','The deadline'],answer:1,explanation:'Support came once results appeared.'},
 {id:'q9',level:'C1',skill:'Grammar',prompt:'Hardly ___ the meeting started when the alarm rang.',options:['had','has','did have','was'],answer:0,explanation:'Inversion after hardly: Hardly had … when …'},
 {id:'q10',level:'C1',skill:'Vocabulary',prompt:'Choose the closest meaning of “meticulous”.',options:['careless','very careful and precise','quick','generous'],answer:1,explanation:'Meticulous means showing great attention to detail.'},
 {id:'q11',level:'C2',skill:'Grammar',prompt:'___ the evidence been stronger, the verdict might have differed.',options:['Had','If had','Were had','Should had'],answer:0,explanation:'Inverted third conditional: Had the evidence been…'},
 {id:'q12',level:'C2',skill:'Reading',prompt:'“His concession was tactical rather than sincere.” This suggests he conceded mainly to…',options:['show honesty','gain an advantage','end his career','avoid speaking'],answer:1,explanation:'Tactical means done to gain an advantage.'},
];
export interface PlacementResult { score:number; total:number; estimate:CefrLevel; bySkill:Record<string,{correct:number;total:number}>; date:string }
export function scorePlacement(answers:Record<string,number>): PlacementResult {
 const bySkill:Record<string,{correct:number;total:number}>={};
 const byLevel:Record<string,{correct:number;total:number}>={};
 let score=0;
 for(const q of placementQuestions){
  const ok=answers[q.id]===q.answer; if(ok)score++;
  bySkill[q.skill]??={correct:0,total:0}; bySkill[q.skill].total++; if(ok)bySkill[q.skill].correct++;
  byLevel[q.level]??={correct:0,total:0}; byLevel[q.level].total++; if(ok)byLevel[q.level].correct++;
 }
 // Training estimate only: highest level reached contiguously from A1 with at least half its items correct.
 // Deliberately NOT an average of percentages converted to CEFR.
 let estimate:CefrLevel='A1';
 for(const level of ['A1','A2','B1','B2','C1','C2'] as CefrLevel[]){
  const r=byLevel[level]; if(r && r.correct*2>=r.total && r.correct>0) estimate=level; else break;
 }
 return {score,total:placementQuestions.length,estimate,bySkill,date:new Date().toISOString()};
}
