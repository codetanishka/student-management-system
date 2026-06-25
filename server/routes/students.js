const express = require("express");
const router = express.Router();
const { PrismaClient } = reqquire("@prisma/client");
const prisma = new PrismaClient();
router.get("/", async (req, res) => {
  try {
    const students = await prisma.student.findMany({
      include: { class: true },
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const student = await prisma.student.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        class: true,
        grades: { includes: { subjects: true } },
      },
    });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, dob, email, phone, classId } = req.body;
    const student = await prisma.student.create({
      data: {
        name,
        dob: new Date(dob),
        email,
        phone,
        classId: Number(classId),
      },
    });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { name, dob, email, phone, classId } = req.body;
    const student = await prisma.student.update({
      where: { id: Number(req.params.id) },
      data: {
        name,
        dob: new Date(dob),
        email,
        phone,
        classId: Number(classId),
      },
    });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { name, dob, email, phone, classId } = req.body;
    const student = await prisma.student.update({
      where: { id: Number(req.params.id) },
      data: {
        name,
        dob: new Date(dob),
        email,
        phone,
        classId: Number(classId),
      },
    });
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await prisma.student.delete({
      where: { id: Number(req.params.id) },
    });
    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
