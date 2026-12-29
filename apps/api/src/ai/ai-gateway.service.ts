import {Injectable} from '@nestjs/common';import type {AiChatRequest,AiChatResponse} from '@pe/contracts';
/** Provider-independent AI Gateway. Keys live ONLY in server env/secret manager. */
@Injectable()export class AiGatewayService{
  async chat(req:AiChatRequest):Promise<AiChatResponse>{
    const provider=process.env.AI_PROVIDER??'mock';
    if(provider==='mock'||!process.env.AI_API_KEY){
      return {reply:`Let's practise at ${req.cefr}. Tell me more about: ${req.message}`,newWords:[],errorTags:[],provider:'mock-rule-mode'};
    }
    const base=process.env.AI_BASE_URL??'https://api.openai.com/v1';
    const res=await fetch(`${base}/chat/completions`,{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${process.env.AI_API_KEY}`},
      body:JSON.stringify({model:process.env.AI_MODEL??'gpt-4o-mini',temperature:0.4,max_tokens:450,messages:[
        {role:'system',content:`You are an English tutor. CEFR ${req.cefr}. Reply naturally, correct errors with explanation, return concise JSON fields in text. Repeated errors: ${(req.errorMemory??[]).join(', ')}`},
        {role:'user',content:req.message.slice(0,4000)}]})});
    if(!res.ok)throw new Error(`AI provider ${res.status}`);
    const data:any=await res.json();
    return {reply:data.choices?.[0]?.message?.content??'',newWords:[],errorTags:[],provider};
  }
}
