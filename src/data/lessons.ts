export type LessonStep =
  | { type: "explanation"; text: string; example?: string }
  | { type: "multipleChoice"; prompt: string; options: string[]; answer: number; feedback: string[]; hint?: string }
  | { type: "fillBlank"; prompt: string; answer: string; hint?: string }
  | { type: "listening"; audioUrl: string; transcript?: string; question: string }
  | { type: "speakingPrompt"; prompt: string; supportText?: string };

export interface Lesson {
  id: string;
  moduleId: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
  title: string;
  outcome: string;
  estimatedMinutes: number;
  steps: LessonStep[];
  reviewStatus: "draft" | "reviewed";
  version: number;
  // Pedagogical design metadata (defined before the explanation is written)
  skill: string;
  prerequisites: string[];
  evidenceOfLearning: string;
  commonErrors: { error: string; why: string; correction: string }[];
  /** One phase per step, in order: diagnostic → explanation → examples → guided → independent → feedback → exit → review */
  stepPhases: string[];
  /** Optional Arabic help, off by default — support, never a substitute for English interaction. */
  arabicHelp?: string;
  nextStepSuggestion: string;
  /** Delayed, separate evidence for mastery — never inferred from completion or XP. */
  masteryCheck: Extract<LessonStep,{type:"multipleChoice"}>;
  review: { author: string; reviewer: string | null; checklist: Record<string, boolean> };
}
export const lessonReviewChecklist = () => ({
  languageAndKeyChecked: false, examplesNatural: false, singleAcceptedAnswerOrAlternativesListed: false,
  levelAndOutcomeFit: false, distractorFeedbackExplainsWhy: false, audioAndPronunciationChecked: false,
  reviewerNamed: false,
});

export const lessons: Lesson[] = [
  {
    id: "b1-first-conditional-plans",
    moduleId: "grammar",
    level: "B1",
    title: "Future Plans with the First Conditional",
    outcome: "I can describe a future plan and its result using the first conditional (If + present simple, will + base verb).",
    estimatedMinutes: 12,
    reviewStatus: "draft",
    version: 1,
    skill: "Grammar",
    prerequisites: ["Present simple (it rains, you study)", "will + base verb for future (we will stay)", "Basic future time words: tomorrow, next week"],
    evidenceOfLearning: "Exit task: learner independently completes two new first-conditional sentences and says one true plan aloud; both must use present simple after if and will + base verb in the result.",
    commonErrors: [
      { error: "If it will rain tomorrow, we will stay at home.", why: "Putting will in both halves.", correction: "After if, use present simple: If it rains tomorrow, we will stay at home." },
      { error: "If it rains tomorrow, we stay at home. (for a future plan)", why: "Missing will in the result half.", correction: "Add will + base verb for the future result: we will stay at home." },
      { error: "If it rains tomorrow, we will stays at home.", why: "Adding -s after will.", correction: "After will always use the base verb: will stay, will go, will help." },
    ],
    stepPhases: ["diagnostic", "explanation", "examples", "guided", "guided", "independent", "independent", "feedback", "exit", "review"],
    arabicHelp: "مساعدة اختيارية: الشرط الأول لخطة مستقبلية حقيقية: If + مضارع بسيط، ثم will + فعل مجرد. مثال: If it rains tomorrow, we will stay at home.",
    masteryCheck: { type: "multipleChoice", prompt: "Later review: If the train ___ late, we ___ a taxi.", options: ["is / will take", "will be / take yesterday", "are / will takes", "was / would took"], answer: 0, feedback: ["Correct delayed evidence: present simple after if, will + base verb.", "No will after if; yesterday breaks the future plan.", "The train is (singular); after will use take.", "Past forms do not fit this future plan."] },
    review: { author: "Perfect English pilot team", reviewer: null, checklist: lessonReviewChecklist() },
    nextStepSuggestion: "Next: practise unless and as soon as for future plans, then review today's mistakes tomorrow.",
    steps: [
      { type: "multipleChoice", prompt: "Diagnostic — choose the natural sentence: If it rains tomorrow, we ___ at home.", options: ["will stay", "will stays", "would stayed", "stay yesterday"], answer: 0, feedback: ["Correct: if + present simple, will + base verb.", "After will use the base verb: will stay, not will stays.", "would stayed mixes two past forms; this is a real future plan.", "yesterday is past time; tomorrow needs a future result."] },
      { type: "explanation", text: "Use the first conditional for a real future possibility and its result. Pattern: If + present simple, will + base verb. The if-half gives the condition; the will-half gives the result.", example: "If it rains tomorrow, we will stay at home." },
      { type: "explanation", text: "Worked examples in natural contexts. Notice: no will after if, and the base verb after will.", example: "If you study tonight, you will feel ready tomorrow. · If the bus is late, I will call you. · If we leave early, we will arrive on time." },
      { type: "multipleChoice", prompt: "Guided practice: If you practise every day, your English ___ .", options: ["will improve", "improves yesterday", "will improves", "would improved"], answer: 0, feedback: ["Correct: will + base verb (improve) for the future result.", "yesterday does not fit a future result.", "After will, no -s: will improve.", "would improved is not a correct form here."] },
      { type: "fillBlank", prompt: "Guided practice: If the weather is good tomorrow, we ___ (go) to the park.", answer: "will go", hint: "Result half: will + base verb." },
      { type: "fillBlank", prompt: "Independent practice: If I finish my homework early, I ___ (call) my friend.", answer: "will call" },
      { type: "listening", audioUrl: "device-speech:If it is sunny on Friday, we will have a picnic in the park.", transcript: "If it is sunny on Friday, we will have a picnic in the park.", question: "Listening: What will they do if it is sunny on Friday? Answer in a full sentence." },
      { type: "explanation", text: "Feedback check — common errors: (1) will in both halves ✗ If it will rain… → ✓ If it rains… (2) will + verb-s ✗ will stays → ✓ will stay. (3) No will in the result for a future plan ✗ we stay tomorrow → ✓ we will stay.", example: "If it rains tomorrow, we will stay at home." },
      { type: "multipleChoice", prompt: "Exit task (measures the lesson outcome): If Sara ___ hard this week, she ___ the exam.", options: ["studies / will pass", "will study / passes yesterday", "study / will passes", "studied / would passed"], answer: 0, feedback: ["Correct: present simple after if (studies), will + base verb in the result (will pass). You met the lesson outcome.", "No will after if, and yesterday breaks the future meaning.", "Sara studies (third person -s); after will use pass, not passes.", "Past forms do not describe this future plan."] },
      { type: "speakingPrompt", prompt: "Review & transfer: Say one true plan for tomorrow using If … , I will … . Then review any step you got wrong above before finishing.", supportText: "If the weather is good tomorrow, I will … / If I finish early, I will …" },
    ],
  },
];


type PilotInput = Omit<Lesson,"level"|"reviewStatus"|"version"|"stepPhases"|"review">;
const pilot = (l:PilotInput):Lesson => ({...l,level:"B1",reviewStatus:"draft",version:1,
  stepPhases:["diagnostic","explanation","examples","guided","independent","feedback","exit","review"],
  review:{author:"Perfect English pilot team",reviewer:null,checklist:lessonReviewChecklist()}});

// B1 pilot set (5–10 lessons, one level) — improve the template from learner
// evidence before authoring large numbers. All draft / pending human review.
lessons.push(
 pilot({id:"b1-present-perfect-experiences",moduleId:"grammar",title:"Talking About Experiences",skill:"Grammar",estimatedMinutes:10,
  outcome:"I can talk about life experiences with the present perfect and ever/never.",
  prerequisites:["Past participles: been, seen, tried","have/has + past participle"],evidenceOfLearning:"Exit task: choose present perfect forms for experience; later review repeats with a new context.",
  commonErrors:[{error:"I have went to Cairo.",why:"went is past simple, not the participle.",correction:"I have been/gone to Cairo."},{error:"Did you ever tried sushi?",why:"Mixing did with participle.",correction:"Have you ever tried sushi?"}],
  arabicHelp:"مساعدة اختيارية: المضارع التام للخبرات دون وقت محدد: have/has + التصريف الثالث، مع ever/never.",
  nextStepSuggestion:"Next: present perfect with for/since for unfinished time.",
  masteryCheck:{type:"multipleChoice",prompt:"Later review: ___ you ever ___ in the sea?",options:["Have / swum","Did / swum yesterday","Has / swim","Have / swam yesterday"],answer:0,feedback:["Correct: Have you ever + past participle (swum).","did needs base verb and a finished time.","You have, not has; swim is not the participle.","yesterday needs past simple: swam."]},
  steps:[
   {type:"multipleChoice",prompt:"Diagnostic: ___ you ever ___ sushi?",options:["Have / tried","Did / tried","Has / try","Have / try yesterday"],answer:0,feedback:["Correct: Have you ever tried…?","After did use try, not tried.","You have, not has.","yesterday needs past simple."],hint:"Experience, no finished time: have + participle."},
   {type:"explanation",text:"Use have/has + past participle for experiences up to now, especially with ever and never. Do not add a finished time like yesterday.",example:"I have never flown in a helicopter."},
   {type:"explanation",text:"Worked examples: question, positive and negative.",example:"Have you ever visited Alexandria? · Yes, I have visited it twice. · No, I have never visited it."},
   {type:"multipleChoice",prompt:"Guided: Sara ___ never ___ snow.",options:["has / seen","have / saw","has / see yesterday","did / seen"],answer:0,feedback:["Correct: Sara has never seen snow.","Sara has; seen is the participle.","No finished time with present perfect here.","did + see for finished past."]},
   {type:"fillBlank",prompt:"Independent: I have ___ (try) Egyptian coffee.",answer:"tried",hint:"have + past participle of try."},
   {type:"explanation",text:"Feedback check: have went ✗ → have been/gone ✓. Did you ever tried ✗ → Have you ever tried ✓.",example:"Have you ever tried sushi?"},
   {type:"multipleChoice",prompt:"Exit task: We ___ never ___ abroad.",options:["have / travelled (traveled also correct)","has / travel","have / travel yesterday","did / travelled never"],answer:0,feedback:["Correct: We have never travelled abroad.","We have, not has.","yesterday would need travelled in past simple.","Word order and form are wrong."]},
   {type:"speakingPrompt",prompt:"Review & transfer: Say two true sentences: I have … and I have never … .",supportText:"I have visited … . I have never … ."}]}),
 pilot({id:"b1-comparing-choices",moduleId:"vocabulary",title:"Comparing Choices",skill:"Vocabulary & Grammar",estimatedMinutes:10,
  outcome:"I can compare two or more choices using comparatives and superlatives.",
  prerequisites:["Common adjectives: cheap, fast, comfortable","than for comparisons"],evidenceOfLearning:"Exit task: select correct comparative/superlative forms in a shopping context.",
  commonErrors:[{error:"more cheaper",why:"Double comparative.",correction:"cheaper"},{error:"the most fastest",why:"Double superlative.",correction:"the fastest"}],
  arabicHelp:"مساعدة اختيارية: صفة قصيرة + er + than للمقارنة، وthe + est للأفضل بين مجموعة.",
  nextStepSuggestion:"Next: as … as for equal comparisons.",
  masteryCheck:{type:"multipleChoice",prompt:"Later review: This hotel is ___ than that one, but the other is ___ in the city.",options:["cheaper / the cheapest","more cheap / most cheap","cheapest / cheaper than","more cheaper / the most cheapest"],answer:0,feedback:["Correct comparative then superlative.","cheap takes -er/-est.","Order reversed.","Double forms are wrong."]},
  steps:[
   {type:"multipleChoice",prompt:"Diagnostic: This bag is ___ than that one.",options:["cheaper","more cheap","cheapest","most cheaper"],answer:0,feedback:["Correct: cheaper than.","Short adjective: add -er.","Superlative needs the and a group.","Double comparative."],hint:"than signals a comparative."},
   {type:"explanation",text:"Short adjectives: -er than / the -est. Longer adjectives: more … than / the most … .",example:"faster than · the fastest · more comfortable than · the most comfortable"},
   {type:"explanation",text:"Worked examples in a shop.",example:"The blue phone is cheaper than the black one. It is the cheapest phone here, but the black one is more comfortable to hold."},
   {type:"multipleChoice",prompt:"Guided: Trains are usually ___ than buses in my city.",options:["faster","more fast","fastest","most faster"],answer:0,feedback:["Correct: faster than.","fast is short: faster.","No the/group for superlative.","Double form."]},
   {type:"fillBlank",prompt:"Independent: This is the ___ (comfortable) chair in the room.",answer:"most comfortable",hint:"Long adjective superlative: the most …"},
   {type:"explanation",text:"Feedback check: more cheaper ✗, the most fastest ✗. Use one marker only.",example:"cheaper · the fastest · more comfortable · the most comfortable"},
   {type:"multipleChoice",prompt:"Exit task: Of the three routes, this is ___ and ___ than the bus.",options:["the shortest / faster","shorter / the fastest than","most short / more fast","the more shortest / fastest than"],answer:0,feedback:["Correct superlative for three, comparative with than.","than needs comparative faster.","Short adjective takes -est/-er.","Double/reversed forms."]},
   {type:"speakingPrompt",prompt:"Review & transfer: Compare two ways to travel in your city in two sentences.",supportText:"… is faster than … . … is the most comfortable."}]}),
 pilot({id:"b1-giving-advice-should",moduleId:"speaking",title:"Giving Friendly Advice",skill:"Speaking",estimatedMinutes:9,
  outcome:"I can give friendly advice with should/shouldn't and a reason.",
  prerequisites:["Base verbs","because for reasons"],evidenceOfLearning:"Exit task: choose advice form; speaking review gives advice with a reason.",
  commonErrors:[{error:"You should to rest.",why:"to after should.",correction:"You should rest."},{error:"You shoulds rest.",why:"-s on modal.",correction:"You should rest."}],
  arabicHelp:"مساعدة اختيارية: should + فعل مجرد للنصيحة، وshouldn't لما لا يُنصح به.",
  nextStepSuggestion:"Next: must/have to for rules and obligations.",
  masteryCheck:{type:"multipleChoice",prompt:"Later review: Your friend is tired. You say:",options:["You should rest tonight.","You should to rest tonight.","You shoulds rest tonight.","You shouldn't rest because you are tired."],answer:0,feedback:["Correct advice form and meaning.","No to after should.","No -s on should.","Meaning contradicts the situation."]},
  steps:[
   {type:"multipleChoice",prompt:"Diagnostic: I have a headache. — You ___ rest.",options:["should","should to","shoulds","shouldn't to"],answer:0,feedback:["Correct: should + base verb.","No to after should.","No -s on should.","Form and meaning wrong."],hint:"Modal + base verb."},
   {type:"explanation",text:"should + base verb gives advice. shouldn't + base verb advises against something. Add because + reason to sound friendly.",example:"You should drink some water because you look tired."},
   {type:"explanation",text:"Worked examples.",example:"You should book early because tickets sell out. You shouldn't study all night because sleep helps memory."},
   {type:"multipleChoice",prompt:"Guided: It is raining. You ___ take an umbrella.",options:["should","should to","shoulds","should taking"],answer:0,feedback:["Correct.","No to.","No -s.","Base verb take."]},
   {type:"fillBlank",prompt:"Independent: You ___ (not / drive) when you are very tired.",answer:"shouldn't drive|should not drive",hint:"Negative advice: shouldn't + base verb."},
   {type:"explanation",text:"Feedback check: should to rest ✗ → should rest ✓. Advice + reason sounds natural, not an order.",example:"You should rest because you have an exam tomorrow."},
   {type:"multipleChoice",prompt:"Exit task: Your friend wants better English. Best advice?",options:["You should practise a little every day because small steps work.","You should to practise every day.","You shouldn't practise because practice helps.","You shoulds practise yesterday."],answer:0,feedback:["Correct form, meaning and reason.","No to after should.","Meaning contradicts itself.","No -s; yesterday does not fit."]},
   {type:"speakingPrompt",prompt:"Review & transfer: Give advice to a new student using should and because.",supportText:"You should … because … ."}]}),
 pilot({id:"b1-story-past-continuous",moduleId:"reading",title:"Telling a Short Story",skill:"Reading & Grammar",estimatedMinutes:11,
  outcome:"I can set a scene with past continuous and say what happened with past simple.",
  prerequisites:["Past simple: walked, rang","was/were + verb-ing"],evidenceOfLearning:"Exit task: combine scene + event correctly in a new mini-story.",
  commonErrors:[{error:"While I walked, phone rang.",why:"Scene needs continuous.",correction:"While I was walking, the phone rang."},{error:"I was walk home.",why:"Missing -ing.",correction:"I was walking home."}],
  arabicHelp:"مساعدة اختيارية: الماضي المستمر لخلفية القصة، والماضي البسيط للحدث الذي قطعها.",
  nextStepSuggestion:"Next: sequencing words first, then, suddenly, finally.",
  masteryCheck:{type:"multipleChoice",prompt:"Later review: While we ___ dinner, the lights ___ out.",options:["were having / went","have / go yesterday","was have / goes","were had / went"],answer:0,feedback:["Correct scene + event.","Present forms do not fit the story.","We were having.","were + verb-ing."]},
  steps:[
   {type:"multipleChoice",prompt:"Diagnostic: While I ___ home, it started to rain.",options:["was walking","walk yesterday","am walk","were walking"],answer:0,feedback:["Correct scene: was walking.","Past scene needs was walking.","Present form wrong.","I was, not were."],hint:"Background scene: was/were + -ing."},
   {type:"explanation",text:"Past continuous (was/were + verb-ing) sets the scene. Past simple gives the shorter event that interrupts it.",example:"While I was walking home, it started to rain."},
   {type:"explanation",text:"Worked mini-story.",example:"Sara was reading in the garden. Suddenly, her phone rang. She answered it and smiled."},
   {type:"multipleChoice",prompt:"Guided: They ___ football when the teacher arrived.",options:["were playing","was play","are play yesterday","were played"],answer:0,feedback:["Correct: They were playing.","They were + playing.","Past story form needed.","Active scene needs playing."]},
   {type:"fillBlank",prompt:"Independent: While he ___ (cook), the doorbell rang.",answer:"was cooking",hint:"He was + verb-ing."},
   {type:"explanation",text:"Feedback check: scene = was/were + -ing; interrupting event = past simple.",example:"While we were eating, the lights went out."},
   {type:"multipleChoice",prompt:"Exit task: While Amal ___ to school, she ___ an old friend.",options:["was going / met","go / meets yesterday","were going / meet","was go / met"],answer:0,feedback:["Correct scene + event.","Past story forms needed.","Amal was going; met is past.","was going, not was go."]},
   {type:"speakingPrompt",prompt:"Review & transfer: Tell a two-sentence story: scene + sudden event.",supportText:"While I was … , suddenly … ."}]}),
 pilot({id:"b1-future-plans-going-to",moduleId:"speaking",title:"Talking About Plans",skill:"Speaking & Grammar",estimatedMinutes:9,
  outcome:"I can talk about decided future plans with be going to.",
  prerequisites:["be verbs am/is/are","Future time words"],evidenceOfLearning:"Exit task: form going-to plans for different subjects; speaking review states a real plan.",
  commonErrors:[{error:"I going to travel.",why:"Missing be.",correction:"I am going to travel."},{error:"She is go to travel.",why:"go instead of going.",correction:"She is going to travel."}],
  arabicHelp:"مساعدة اختيارية: be going to + فعل مجرد لخطة مقررة مسبقًا.",
  nextStepSuggestion:"Next: will for instant decisions vs going to for plans.",
  masteryCheck:{type:"multipleChoice",prompt:"Later review: They ___ visit their cousins on Friday. It is already arranged.",options:["are going to","is go to","going","are go yesterday"],answer:0,feedback:["Correct arranged plan.","They are going to.","Missing are.","Form/time wrong."]},
  steps:[
   {type:"multipleChoice",prompt:"Diagnostic: I ___ study medicine next year. I have already decided.",options:["am going to","going","is go to","am go yesterday"],answer:0,feedback:["Correct decided plan.","Missing am.","I am going to.","Form/time wrong."],hint:"am/is/are + going to + base verb."},
   {type:"explanation",text:"Use be going to + base verb for plans already decided. Change be for the subject: I am, she is, they are.",example:"We are going to travel in July."},
   {type:"explanation",text:"Worked examples.",example:"Sara is going to start a course. They are going to move house. I am going to practise speaking every day."},
   {type:"multipleChoice",prompt:"Guided: He ___ buy a new laptop tomorrow.",options:["is going to","are going","is go to","going to buys"],answer:0,feedback:["Correct.","He is.","going, not go.","Base verb buy after going to."]},
   {type:"fillBlank",prompt:"Independent: We ___ (visit) our cousins on Friday.",answer:"are going to visit",hint:"We are going to + base verb."},
   {type:"explanation",text:"Feedback check: never drop be, and keep going: I am going to travel ✓.",example:"She is going to start tomorrow."},
   {type:"multipleChoice",prompt:"Exit task: ___ your brother ___ join the course?",options:["Is / going to","Are / go to","Is / go yesterday","Going / is to"],answer:0,feedback:["Correct question form.","Brother is; going to.","going to + join.","Word order wrong."]},
   {type:"speakingPrompt",prompt:"Review & transfer: Say one real plan for this week with going to.",supportText:"This week, I am going to … ."}]}),
);
export const lessonsForModule = (moduleId: string) => lessons.filter(l => l.moduleId === moduleId);

export const lessonForModule = (moduleId: string) => lessons.find(l => l.moduleId === moduleId);
