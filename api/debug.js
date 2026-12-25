const axios = require('axios');
module.exports = async (req, res) => {
  const r = await axios.post('https://auth.roblox.com/v2/login', {
    ctype: "Username", cvalue: "testuser123", password: "testpass123"
  }, {
    headers: { "User-Agent": "Mozilla/5.0", "Content-Type": "application/json" },
    validateStatus: () => true
  });
  res.json({
    status: r.status,
    data: r.data,
    hasCsrf: !!r.headers['x-csrf-token'],
    setCookie: r.headers['set-cookie'] ? "ADA" : "TIDAK ADA"
  });
};
