import express from 'express';
import cors from 'cors';
import 'dotenv/config'
import connectDB from './config/db.js';
import './config/instrument.js'
import * as Sentry from "@sentry/node"
import { clerkWebhooks } from './controllers/webhookes.js';
import companyRoutes from './routes/companyRouts.js';
import connectCloudinary from './config/cloudinary.js';





// // Initialize express app
// const app = express();

// // connect to database 
// await connectDB()
// await connectCloudinary()

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Sample route
// app.get('/', (req, res) => res.send("API Working"));
// app.get("/debug-sentry", function mainHandler(req, res) {
//   throw new Error("My first Sentry error!");
// });
// app.post('/webhooks',clerkWebhooks)
// app.use('/api/company', companyRoutes)

// // Add this before your routes
// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.url}`);
//   next();
// });

// // Add a 404 handler for all undefined routes
// app.use((req, res) => {
//   res.status(404).json({
//     error: "Not Found",
//     message: "The requested resource does not exist"
//   });
// });

// //port
// const PORT = process.env.PORT || 5000;

// Sentry.setupExpressErrorHandler(app);

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// import express from 'express';
// import cors from 'cors';
// import 'dotenv/config';
// import connectDB from './config/db.js';
// import './config/instrument.js';
// import * as Sentry from "@sentry/node";
// import { clerkWebhooks } from './controllers/webhookes.js';
// import companyRoutes from './routes/companyRoutes.js'; // ✅ check spelling
// import connectCloudinary from './config/cloudinary.js';

// Initialize express app
const app = express();

// Connect to services
await connectDB();
await connectCloudinary();

// Middleware
app.use(cors());

// ✅ Request logging (before routes)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ✅ Clerk Webhook route (must use raw body)
app.post('/webhooks', express.raw({ type: "application/json" }), clerkWebhooks);

// ✅ JSON parser for normal routes
app.use(express.json());

// Sample route
app.get('/', (req, res) => res.send("API Working"));

// Debug Sentry
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

// Company routes
app.use('/api/company', companyRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested resource does not exist",
  });
});

// ✅ Sentry error handler (after routes)
Sentry.setupExpressErrorHandler(app);

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
