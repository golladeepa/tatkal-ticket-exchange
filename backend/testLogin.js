const axios = require("axios");

axios
  .post("http://localhost:5000/api/auth/login", {
    email: "deepa@example.com",
    password: "123456"
  }, {
    timeout: 5000,
    proxy: false
  })
  .then((res) => {
    console.log("✅ Login Success:");
    console.log(res.data);
  })
  .catch((err) => {
    if (err.response) {
      console.log("❌ API Error:", err.response.data);
    } else if (err.code) {
      console.log("❌ Network Error:", err.code);
    } else {
      console.log("❌ Unknown Error:", err.message);
    }
  });
