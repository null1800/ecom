// npm install firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAP8fw0y0iPyUagTIfrL9lZyHT21DM2jVU",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  // ...more
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
