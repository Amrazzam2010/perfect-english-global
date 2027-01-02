import type { CefrLevel } from './cefr.ts';
export interface PlacementQuestion { id:string; level:CefrLevel; skill:'Grammar'|'Vocabulary'|'Reading'|'Listening'; audio?:string; prompt:string; options:string[]; answer:number; explanation:string }
export const placementQuestions: PlacementQuestion[] = [
 {id:'q1',level:'A1',skill:'Grammar',prompt:'She ___ a teacher.',options:['is', 'are', 'be', 'am'],answer:0,explanation:'Use “is” with she.'},
 {id:'q2',level:'A1',skill:'Vocabulary',prompt:'Choose the word for the opposite of “hot”.',options:['warm', 'cold', 'dry', 'loud'],answer:1,explanation:'Cold is the opposite of hot.'},
 {id:'q3',level:'A2',skill:'Grammar',prompt:'Yesterday, we ___ to the market.',options:['go', 'goes', 'went', 'gone'],answer:2,explanation:'Past simple of go is went.'},
 {id:'q4',level:'A2',skill:'Reading',prompt:'“The library opens at nine and closes at five.” When does it close?',options:['At nine', 'At noon', 'At seven', 'At five'],answer:3,explanation:'The text says closes at five.'},
 {id:'q5',level:'B1',skill:'Grammar',prompt:'If it rains tomorrow, we ___ at home.',options:['will stay', 'stays', 'stayed', 'would stayed'],answer:0,explanation:'First conditional for a real future possibility: if + present simple (rains), will + base verb (will stay).'},
 {id:'q6',level:'B1',skill:'Vocabulary',prompt:'He was ___ to finish the report before the deadline.',options:['capable of finish', 'able', 'ability', 'enable'],answer:1,explanation:'“Was able to” expresses past ability.'},
 {id:'q7',level:'B2',skill:'Grammar',prompt:'The proposal, ___ was submitted last week, has been approved.',options:['who', 'what', 'which', 'whose'],answer:2,explanation:'Which refers to a thing in a non-defining clause.'},
 {id:'q8',level:'B2',skill:'Reading',prompt:'“Despite initial resistance, the policy gained support once results appeared.” What changed opinion?',options:['The resistance', 'The policy name', 'The deadline', 'The results'],answer:3,explanation:'Support came once results appeared.'},
 {id:'q9',level:'C1',skill:'Grammar',prompt:'Hardly ___ the meeting started when the alarm rang.',options:['had', 'has', 'did have', 'was'],answer:0,explanation:'Inversion after hardly: Hardly had … when …'},
 {id:'q10',level:'C1',skill:'Vocabulary',prompt:'Choose the closest meaning of “meticulous”.',options:['careless', 'very careful and precise', 'quick', 'generous'],answer:1,explanation:'Meticulous means showing great attention to detail.'},
 {id:'q11',level:'C2',skill:'Grammar',prompt:'___ the evidence been stronger, the verdict might have differed.',options:['If had', 'Were had', 'Had', 'Should had'],answer:2,explanation:'Inverted third conditional: Had the evidence been…'},
 {id:'q12',level:'C2',skill:'Reading',prompt:'“His concession was tactical rather than sincere.” This suggests he conceded mainly to…',options:['show honesty', 'end his career', 'avoid speaking', 'gain an advantage'],answer:3,explanation:'Tactical means done to gain an advantage.'},
 {id:'q13',level:'A1',skill:'Listening',prompt:'Listen, then choose: where is the bag?',audio:'The bag is under the chair.',options:['Under the chair', 'On the chair', 'Near the door', 'In the car'],answer:0,explanation:'The audio says: under the chair.'},
 {id:'q14',level:'A2',skill:'Listening',prompt:'Listen, then choose: when is the class?',audio:'The class starts at half past nine on Tuesday.',options:['9:00 Monday', '9:30 Tuesday', '10:30 Tuesday', '9:30 Thursday'],answer:1,explanation:'Half past nine on Tuesday.'},
 {id:'q15',level:'B1',skill:'Listening',prompt:'Listen, then choose the main point.',audio:'I missed the bus, so I walked to work and arrived ten minutes late.',options:['She drove to work', 'She stayed at home', 'She walked because she missed the bus', 'She arrived early'],answer:2,explanation:'Missing the bus caused her to walk.'},
 {id:'q16',level:'B2',skill:'Listening',prompt:'Listen, then choose the speaker’s attitude.',audio:'The plan is promising, although the budget remains a serious concern.',options:['Fully opposed', 'Uninterested', 'Certain it will fail', 'Cautiously positive'],answer:3,explanation:'Promising, with a concern: cautiously positive.'},
 {id:'q17',level:'C1',skill:'Listening',prompt:'Listen, then choose the implied meaning.',audio:'Had the committee acted sooner, the damage could largely have been avoided.',options:['Earlier action might have prevented most damage', 'The committee acted early', 'Damage was unavoidable', 'The committee caused all damage'],answer:0,explanation:'Inverted conditional implies earlier action could have helped.'},
 {id:'q18',level:'C2',skill:'Listening',prompt:'Listen, then choose the closest interpretation.',audio:'His praise was so faint that it amounted to criticism.',options:['He praised warmly', 'His weak praise implied criticism', 'He said nothing', 'He criticised loudly'],answer:1,explanation:'Faint praise can imply criticism.'},
];
export interface PlacementResult { score:number; total:number; estimate:CefrLevel|'Pre-A1'|'B2+'; complete:boolean; missing:string[]; productiveNote:string; bySkill:Record<string,{correct:number;total:number}>; date:string }
export function missingPlacement(answers:Record<string,number>):string[]{return placementQuestions.filter(q=>answers[q.id]===undefined).map(q=>q.id)}
export function scorePlacement(answers:Record<string,number>): PlacementResult {
 const missing=missingPlacement(answers);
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
 let rawEstimate:CefrLevel|'Pre-A1'='Pre-A1';
 for(const level of ['A1','A2','B1','B2','C1','C2'] as CefrLevel[]){
  const r=byLevel[level]; if(r && r.correct*2>=r.total && r.correct>0) rawEstimate=level; else break;
 }
 // Honesty cap (same standard as main app): 18 MCQs never grant C1/C2.
 // C1/C2 stay unconfirmed without assessed writing + speaking evidence.
 const estimate:CefrLevel|'Pre-A1'|'B2+'=(rawEstimate==='C1'||rawEstimate==='C2')?'B2+':rawEstimate;
 return {score,total:placementQuestions.length,estimate:missing.length?'Pre-A1':estimate,bySkill,date:new Date().toISOString(),complete:missing.length===0,missing,productiveNote:'Mini-test is indicative/preliminary only, capped at B2+: C1/C2 are unconfirmed without assessed writing and speaking. Speaking and writing tasks below are evidence for human review, not auto-scored into the CEFR estimate.'};
}

export const productiveTasks=[{id:'speaking-task',skill:'Speaking',prompt:'Speak for 30–45 seconds: describe your daily routine and one goal. Then type the key sentence you said (for review).',note:'Not auto-scored: pronunciation and fluency need human or validated audio review.'},{id:'writing-task',skill:'Writing',prompt:'Write 50–70 words: Should students learn English every day? Give one reason and one example.',note:'Not auto-scored into the level estimate: task relevance, organisation and accuracy need human review.'}] as const;
