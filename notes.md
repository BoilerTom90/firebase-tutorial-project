## Project Information:

Project name: codelab-tutorial
Project ID: codelab-tutorial-a7aff
Project number: 509321859824

App ID: 1:509321859824:web:38b614be79187a899a2835

```bash
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDoVtXw8SQdbzgVPZlj2WDN2r_DwjSqAmI",
  authDomain: "codelab-tutorial-a7aff.firebaseapp.com",
  projectId: "codelab-tutorial-a7aff",
  storageBucket: "codelab-tutorial-a7aff.firebasestorage.app",
  messagingSenderId: "509321859824",
  appId: "1:509321859824:web:38b614be79187a899a2835",
  measurementId: "G-LSRRLCJM1V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
```

### Firebase login

```bash
$ firebase login
i  The Firebase CLI’s MCP server feature can optionally make use of Gemini in Firebase. Learn more about Gemini in Firebase and how it uses your data: https://firebase.google.com/docs/gemini-in-firebase#how-gemini-in-firebase-uses-your-data
✔ Enable Gemini in Firebase features? No

i  Firebase optionally collects CLI and Emulator Suite usage and error reporting information to help improve our products. Data is collected in accordance with Google's privacy policy (https://policies.google.com/privacy) and is not used to identify you.
✔ Allow Firebase to collect CLI and Emulator Suite usage and error reporting information? No

Visit this URL on this device to log in:
https://accounts.google.com/o/oauth2/auth?client_id=563584335869-fgrhgmd47bqnekij5i8b5pr03ho849e6.apps.googleusercontent.com&scope=email%20openid%20https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloudplatformprojects.readonly%20https%3A%2F%2Fwww.googleapis.com%2Fauth%2Ffirebase%20https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform&response_type=code&state=1035422226&redirect_uri=http%3A%2F%2Flocalhost%3A9005

Waiting for authentication...

+  Success! Logged in as purduetom90@gmail.com

```

### Next Step to perform:

- Create an App Hosting backend
  https://firebase.google.com/codelabs/firebase-web#5
