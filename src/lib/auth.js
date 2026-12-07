// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";

// const client = new MongoClient(process.env.MONGODB_URI);
// const db = client.db("social-development");

// export const auth = betterAuth({
//   baseURL:process.env.BETTER_AUTH_URL,
//   database: mongodbAdapter(db, {
//     client,
//   }),
//    emailAndPassword: { 
//     enabled: true, 
//   },
//   socialProviders: {
//         google: { 
//             clientId: process.env.GOOGLE_CLIENT_ID , 
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET , 
//         }, 
//     }
// });



import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("social-development");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: [
    "http://localhost:3000",
    process.env.BETTER_AUTH_URL,
  ].filter(Boolean),
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
});