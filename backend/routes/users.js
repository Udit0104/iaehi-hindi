// filepath: backend/routes/users.js
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const User = require("../models/User");
const Feedback = require("../models/Feedback");
const Department = require("../models/Department");
const Role = require("../models/Role");

const genderMap = new Map([
  ["पुरुष", "Male"],
  ["महिला", "Female"],
  ["अन्य", "Other"],
]);

const ageGroupMap = new Map([
  ["< 25 वर्ष", "< 25 yrs"],
  ["25-30 वर्ष", "25-30 yrs"],
  ["31-35 वर्ष", "31-35 yrs"],
  ["36-40 वर्ष", "36-40 yrs"],
  ["41-45 वर्ष", "41-45 yrs"],
  ["46-50 वर्ष", "46-50 yrs"],
  ["51-55 वर्ष", "51-55 yrs"],
  [">55 वर्ष", ">55 yrs"],
]);

async function normalizeDepartment(department) {
  if (!department) return department;
  const dep = await Department.findOne({
    $or: [{ title: department }, { titleHindi: department }],
  }).lean();
  return dep ? dep.title : department;
}

function normalizeGender(gender) {
  return genderMap.get(gender) || gender;
}

function normalizeAgeGroup(ageGroup) {
  return ageGroupMap.get(ageGroup) || ageGroup;
}

async function normalizeRole(role) {
  if (!role) return role;
  const roleDoc = await Role.findOne({
    $or: [{ name: role }, { nameHindi: role }],
  }).lean();
  return roleDoc ? roleDoc.name : role;
}

// Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(Array.isArray(users) ? users : []); // Ensure the response is an array
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new user
router.post("/", async (req, res) => {
  try {
    const normalizedDepartment = await normalizeDepartment(req.body.department);
    const normalizedAgeGroup = normalizeAgeGroup(req.body.ageGroup);
    const normalizedGender = normalizeGender(req.body.gender);
    const normalizedRole = await normalizeRole(req.body.role);

    const user = new User({
      username: req.body.username,
      email: req.body.email,
      department: normalizedDepartment,
      subdepartment: req.body.subdepartment || "",
      ageGroup: normalizedAgeGroup,
      gender: normalizedGender,
      score: req.body.score,
      result: req.body.result,
      language: req.body.language || "en", // Default language is English
      isHappyWithResult: req.body.isHappyWithResult, // feedback
      timestamp: req.body.timestamp,                 // feedback
      role: normalizedRole,
    });

    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all feedback
router.get("/feedback", async (req, res) => {
  try {
    const feedback = await Feedback.find();
    res.json(feedback);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const user = await mongoose.connection
      .collection("users")
      .findOne({ _id: new mongoose.Types.ObjectId(id) });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Create new feedback
router.post("/feedback", async (req, res) => {
  const feedback = new Feedback({
    email: req.body.email || "",
    username: req.body.username,
    isHappyWithResult: req.body.isHappyWithResult,
    score: req.body.score,
    language: req.body.language || "en",
    timestamp: req.body.timestamp || new Date(),
  });

  try {
    const newFeedback = await feedback.save();
    res.status(201).json(newFeedback);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
