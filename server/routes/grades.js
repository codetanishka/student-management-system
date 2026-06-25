const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

router.post("/", async (req, res) => {
  try {
    const { studentId, subjectId, term, score } = req.body;
    const grade = await prisma.grade.create({
      data: {
        studentId: Number(studentId),
        subjectId: Number(subjectId),
        term,
        score: Number(score),
      },
    });
    res.json(grade);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/student/:id", async (req, res) => {
  try {
    const grades = await prisma.grade.findMany({
      where: { studentId: Number(req.params.id) },
      include: { subjects: true },
    });
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
