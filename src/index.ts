import app from "./app.js";
import config from "./config.js";

const port: number = config.server.port;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
