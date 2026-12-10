// ============================================================
//  Crew Scheduler: configuration
//  1) firebase: paste the values from Firebase Console →
//     Project settings → General → Your apps → Web app → Config
//  2) brand: your company name, logo and colours
// ============================================================
export default {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },

  brand: {
    name: "Crew Scheduler",      // shown in the header, login and printouts
    tagline: "",                 // optional line under the logo on the login page
    logo: "",                    // e.g. "logo.png" (put the file in /public). Empty = show the name as text
    colors: {
      primary: "#1d3557",        // header / buttons
      accent:  "#e76f51",        // highlights, active tab
      accent2: "#2a9d8f"         // secondary details
    }
  },

  // Default language: "el" (Ελληνικά) or "en" (English). Users can switch from the header.
  lang: "el",

  // Branches (cities / offices) created on first login of the all-branches admin.
  // More can be added later from Settings.
  branches: [
    { id: "main", name: "Main" }
  ]
};
