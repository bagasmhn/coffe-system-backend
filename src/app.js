const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth.routes"));
app.use("/menu", require("./routes/menu.routes"));
app.use("/kasir", require("./routes/kasir.routes"));
app.use("/admin", require("./routes/admin.routes"));

module.exports = app;
