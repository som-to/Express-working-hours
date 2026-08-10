const express = require("express");
const path = require("path");
const checkWorkingHours = require("./middleware/checkWorkingHours");

const app = express();
const PORT = process.env.PORT || 3000;

// Template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static assets (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Custom middleware: gates every route behind working-hours check.
// Registered before the routes below, so it runs on every request.
app.use(checkWorkingHours);

app.get("/", (req, res) => {
  res.render("home", { active: "home" });
});

app.get("/services", (req, res) => {
  res.render("services", { active: "services" });
});

app.get("/contact", (req, res) => {
  res.render("contact", { active: "contact" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
