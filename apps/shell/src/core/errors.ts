export function reportError(err:unknown):string{const msg=err instanceof Error?err.message:String(err);console.error('[PerfectEnglish]',err);return msg;}
export function installGlobalErrorHandler(onError:(m:string)=>void){window.addEventListener('error',e=>onError(reportError(e.error??e.message)));window.addEventListener('unhandledrejection',e=>onError(reportError(e.reason)));}
