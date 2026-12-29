export type Role='LEARNER'|'TEACHER'|'INSTITUTION_ADMIN'|'ADMIN'|'PARENT';
export type Cefr='A1'|'A2'|'B1'|'B2'|'C1'|'C2';
export interface ImprovementEvidence{skill:string;before:number;after:number;why:string[];nextStep:string}
export interface AiChatRequest{message:string;cefr:Cefr;goal?:string;errorMemory?:string[]}
export interface AiChatResponse{reply:string;correction?:string;explanation?:string;newWords:string[];errorTags:string[];provider:string}
export interface WritingAssessment{taskResponse:number;coherence:number;lexical:number;grammar:number;evidence:Record<string,string>;corrections:{original:string;corrected:string;why:string}[];rewrite:string;changes:string[];label:'training-estimate'}
