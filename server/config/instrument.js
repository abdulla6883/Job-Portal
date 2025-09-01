// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"



Sentry.init({
  dsn: "https://20882a588ad340418bf25126be1aa83b@o4509921128546314.ingest.us.sentry.io/4509932020563968",
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
  integrations: [Sentry.mongooseIntegration()],
});