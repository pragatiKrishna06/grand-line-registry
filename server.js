/********************************************************************************
* WEB322 - Assignment 02
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: _Pragati Krishna_ Student ID: _122997240 Date: _12/03/2026__
*
********************************************************************************/

// GIVEN STARTER DATA 
const crewMembers = [
  {
    id: 1,
    name: "Monkey D. Luffy",
    role: "Captain",
    bounty: 3000000000,
    devilFruit: "Hito Hito no Mi, Model: Nika",
    status: "active",
  },
  {
    id: 2,
    name: "Roronoa Zoro",
    role: "Swordsman",
    bounty: 1111000000,
    devilFruit: "None",
    status: "active",
  },
  {
    id: 3,
    name: "Nami",
    role: "Navigator",
    bounty: 366000000,
    devilFruit: "None",
    status: "active",
  },
  {
    id: 4,
    name: "Usopp",
    role: "Sniper",
    bounty: 500000000,
    devilFruit: "None",
    status: "active",
  },
  {
    id: 5,
    name: "Vinsmoke Sanji",
    role: "Cook",
    bounty: 1032000000,
    devilFruit: "None",
    status: "active",
  },
  {
    id: 6,
    name: "Tony Tony Chopper",
    role: "Doctor",
    bounty: 1000,
    devilFruit: "Hito Hito no Mi",
    status: "inactive",
  },
  {
    id: 7,
    name: "Nico Robin",
    role: "Archaeologist",
    bounty: 930000000,
    devilFruit: "Hana Hana no Mi",
    status: "active",
  },
  {
    id: 8,
    name: "Franky",
    role: "Shipwright",
    bounty: 394000000,
    devilFruit: "None",
    status: "active",
  },
  {
    id: 9,
    name: "Brook",
    role: "Musician",
    bounty: 383000000,
    devilFruit: "Yomi Yomi no Mi",
    status: "active",
  },
  {
    id: 10,
    name: "Jinbe",
    role: "Helmsman",
    bounty: 1100000000,
    devilFruit: "None",
    status: "active",
  },
];

const path = require("path");
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 3000;

// View engine + views path (important for Vercel)
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Parse POST request bodies
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files from public (important for Vercel)
app.use(express.static(path.join(__dirname, "public")));

// ===== Request Logger =====
app.use((req, res, next) => {
  const logString = `Request from: ${req.headers["user-agent"]} at ${new Date()}`;
  console.log(logString);
  req.log = logString;
  next();
});

// ===== verifyBounty middleware =====
function verifyBounty(req, res, next) {
  if (Math.floor(Math.random() * 2) === 1) next();
  else res
    .status(403)
    .send("403 - The Marines have blocked your path. Turn back.");
}

// Home
app.get("/", (req, res) =>
  res.render("index", { crew: crewMembers, title: "The Crew" })
);

// Crew Table
app.get("/crew", (req, res) =>
  res.render("crew", { crew: crewMembers, title: "Crew Roster" })
);

// Recruit Form
app.get("/recruit", (req, res) =>
  res.render("recruit", { errors: [], title: "Join the Crew" })
);

app.post("/recruit", (req, res) => {
  const { applicantName, skill, role, message, sea, agreeTerms } = req.body;
  let errors = [];
  if (!applicantName?.trim()) errors.push("Name is required.");
  if (!skill?.trim()) errors.push("Skill is required.");
  if (!role || role === "Select a role") errors.push("Role is required.");
  if (!message?.trim()) errors.push("Message is required.");
  if (!sea) errors.push("Preferred Sea is required.");
  if (!agreeTerms) errors.push("You must agree to the terms.");

  if (errors.length)
    return res.render("recruit", { errors, title: "Join the Crew" });

  crewMembers.push({
    name: applicantName,
    role,
    skill,
    message,
    sea,
    status: "pending",
  });
  res.render("recruit", {
    errors: ["Application submitted successfully!"],
    title: "Join the Crew",
  });
});

// Log Pose
app.get("/log-pose", verifyBounty, (req, res) => {
  const activeCrew = crewMembers.filter((c) => c.status === "active");
  res.render("logPose", {
    crew: activeCrew,
    log: req.log,
    title: "Secret Log Pose",
  });
});

// Error Test
app.get("/error-test", (req, res) => {
  throw new Error("Engine malfunction!");
});

// 404 Handler
app.use((req, res) =>
  res.status(404).render("404", {
    message:
      "404 - We couldn't find what you're looking for on the Grand Line.",
  })
);

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(500)
    .send(
      `500 - Something went wrong on the Thousand Sunny: ${err.message}`
    );
});

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);