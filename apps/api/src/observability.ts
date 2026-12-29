import * as Sentry from '@sentry/node';
export function initObservability(){
  if(process.env.SENTRY_DSN)Sentry.init({dsn:process.env.SENTRY_DSN,tracesSampleRate:0.1});
  if(process.env.OTEL_EXPORTER_OTLP_ENDPOINT){
    // Lazy OTel bootstrap; exporter configured by env in deployment.
    import('@opentelemetry/sdk-node').then(({NodeSDK})=>{new NodeSDK({serviceName:process.env.OTEL_SERVICE_NAME??'perfect-english-api'}).start();}).catch(()=>{});
  }
}
