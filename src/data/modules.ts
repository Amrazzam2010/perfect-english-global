export interface LearningModule { id:string; icon:string; title:string; skill:string; levels:string; lessons:number; outcome:string }
export const learningModules: LearningModule[] = [
 {id:'speaking',icon:'🎙️',title:'Speaking Lab',skill:'Speaking',levels:'A1–C2',lessons:306,outcome:'Speak confidently in real situations'},
 {id:'listening',icon:'🎧',title:'Listening',skill:'Listening',levels:'A1–C2',lessons:120,outcome:'Understand natural speech and accents'},
 {id:'reading',icon:'📖',title:'Reading',skill:'Reading',levels:'A1–C1',lessons:40,outcome:'Read stories and texts with comprehension'},
 {id:'writing',icon:'✍️',title:'Writing Studio',skill:'Writing',levels:'A1–C2',lessons:128,outcome:'Write organised, accurate English'},
 {id:'vocabulary',icon:'🧠',title:'Vocabulary',skill:'Vocabulary',levels:'A1–C2',lessons:2568,outcome:'Build and retain useful words in context'},
 {id:'grammar',icon:'🧩',title:'Grammar',skill:'Grammar',levels:'A1–C2',lessons:60,outcome:'Use structures accurately and naturally'},
 {id:'pronunciation',icon:'🔊',title:'Pronunciation Coach',skill:'Pronunciation',levels:'A1–C2',lessons:240,outcome:'Be clear and intelligible'},
 {id:'assessment',icon:'📊',title:'Assessment Centre',skill:'Assessment',levels:'A1–C2',lessons:206,outcome:'Measure progress with honest evidence'},
];
