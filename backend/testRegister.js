// testRegister.js
const axios = require("axios");

axios.post("http://localhost:5000/api/auth/register", {})
  .then(res => console.log(res.data))
  .catch(err => {
    if (err.response) {
      console.error("Server responded with:", err.response.status, err.response.data);
    } else if (err.request) {
      console.error("No response received. Make sure the server is running.");
    } else {
      console.error("Error:", err.message);
    }
  });
