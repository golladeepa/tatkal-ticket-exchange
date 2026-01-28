// testRegisterReal.js
const axios = require("axios");

// Sample user data
const userData = {
  name: "Deepa Yadav",
  email: "deepa@example.com",
  password: "Pass1234"
};

// Make POST request to your registration route
axios.post("http://localhost:5000/api/auth/register", userData)
  .then(res => {
    console.log("✅ Registration Response:", res.data);
  })
  .catch(err => {
    if (err.response) {
      console.error("❌ Server responded with:", err.response.status, err.response.data);
    } else if (err.request) {
      console.error("❌ No response received. Make sure the server is running.");
    } else {
      console.error("❌ Error:", err.message);
    }
  });
