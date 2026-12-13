require("dotenv").config();

const app = require("./src/app");

const HOST = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 8000;

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
