export const ASSESSMENT_ENGINES=['placement','formative','summative','diagnostic','progress'] as const;
export interface SpeakingExaminerTurn{question:string;followUpIfStrong:string;followUpIfWeak:string;criterion:'fluency'|'lexical'|'grammar'|'pronunciation'}
export const SPEAKING_EXAMINER_RULE={label:'training-estimate',pronunciation:'actual-audio-only',adaptiveFollowUps:true} as const;
