export const CEFR_ACTIVITIES=['reception-listening','reception-reading','production-speaking','production-writing','interaction-conversation','interaction-online','mediation'] as const;
export const CEFR_LEVELS=['A1','A2','B1','B2','C1','C2'] as const;
export interface LevelSpec{level:string;canDo:string[];vocabRange:string;grammar:string[];assessmentTasks:string[]}
export const LEVEL_SPECS:LevelSpec[]=CEFR_LEVELS.map(level=>({level,canDo:[`I can meet ${level} outcomes in reception, production, interaction (incl. online) and mediation`],vocabRange:'see docs/CEFR-FRAMEWORK.md',grammar:[],assessmentTasks:['parallel pre/post','criterion rubric']}));
