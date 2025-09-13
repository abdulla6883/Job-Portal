// import {Webhook} from '../models/webhook.js';
// import User from '../models/User.js';



// //API controller Function to manage clerk with database
// export const clerkWebhooks = async (req, res) => {
//     try {

//         //Create a svix instance with clerk webhook secret.
//         const whook = new Webhook (process.env.CLERK_WEBHOOK_SECRET);

//         //Verify the request is from clerk
//         await whook.verify(JSON.stringify(req.body),{
//             "svix-id": req.headers['svix-id'],
//             "svix-timestamp": req.headers['svix-timestamp'],
//             "svix-signature": req.headers['svix-signature']
//         })

//         //Gettin data from req body 
//         const {data, type} = req.body;

//         //Switch case to handle different events
//         switch (type) {
//             case 'user.created':{
//                 const userData ={
//                     _id: data.id,
//                     email: data.email_addresses[0].email_address,
//                     name : data.first_name +" "+data.last_name,
//                     image: data.profile_image_url,
//                     resume: "",
//                 }
//                 await User.create(userData);
//                 res.json({})
//                 break;
//             }
//             case 'user.updated':{
//                  const userData ={
//                     email: data.email_addresses[0].email_address,
//                     name : data.first_name +" "+data.last_name,
//                     image: data.profile_image_url,
//                 }
//                 await User.findByIdAndUpdate(data.id,userData)
//                 res.json({})
//                 break;
//             }
//             case 'user.deleted':{
//                 await User.findByIdAndDelete(data.id)
//                 res.json({})
//                 break;
//             }
                
//             default:
//                 break;
            
//         }


//     }catch (error) {
//         console.log(error.message);
//         res.json({success: false, message: 'Webhook error'})

//     }
// }
import { Webhook } from "svix";  // ✅ Import directly from svix, not your models
import User from "../models/User.js";

// Clerk Webhook Controller
export const clerkWebhooks = async (req, res) => {
  try {
    // Create a svix instance with Clerk webhook secret
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // Clerk/Svix requires the raw body string
    const payload = req.body.toString("utf8");

    // Collect headers
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // Verify the request is from Clerk
    const evt = whook.verify(payload, headers);

    // Extract event data
    const { data, type } = evt;

    // Handle different events
    switch (type) {
      case "user.created": {
        const userData = {
          _id: data.id,
          email: data.email_addresses[0].email_address,
          name: `${data.first_name} ${data.last_name}`,
          image: data.profile_image_url,
          resume: "",
        };
        await User.create(userData);
        return res.json({ success: true });
      }

      case "user.updated": {
        const userData = {
          email: data.email_addresses[0].email_address,
          name: `${data.first_name} ${data.last_name}`,
          image: data.profile_image_url,
        };
        await User.findByIdAndUpdate(data.id, userData);
        return res.json({ success: true });
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        return res.json({ success: true });
      }

      default:
        return res.json({ success: true });
    }
  } catch (error) {
    console.error("Webhook error:", error.message);
    res.status(400).json({ success: false, message: "Webhook error" });
  }
};
//company login