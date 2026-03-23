const SubjectModel = require("../models/index");
const { uploadFile } = require("../service/file.service");

const Controller = {};

Controller.get = async (req, res) => {
  try {
    const subjects = await SubjectModel.getSubjects();
    return res.render("index", { subjects });
  } catch (error) {}
};

Controller.getOne = async (req, res) => {
  const { id } = req.params;

  try {
    const subject = await SubjectModel.getOne(id);
    return res.render("edit", { subject });
  } catch (error) {}
};

Controller.deleteOne = async (req, res) => {
  const { id } = req.params;
  const existing = await SubjectModel.getOne(id);

  try {
    await SubjectModel.deleteOne(id, existing.name);
    return res.redirect("/subjects");
  } catch (error) {}
};

Controller.post = async (req, res) => {
  const { name, type, semester, faculty } = req.body;
  const image = req.file;

  try {
    const url = await uploadFile(image);
    const subject = await SubjectModel.createSubject({
      name,
      type,
      semester,
      faculty,
      image: url,
    });

    res.redirect("/subjects");
  } catch (error) {}
};

Controller.put = async (req, res) => {
  const { id } = req.params;
  const { name, type, semester, faculty } = req.body;
  const image = req.file;

  try {
    const url = await uploadFile(image);
    await SubjectModel.updateSubject(id, {
      name,
      type,
      semester,
      faculty,
      image: url,
    });

    res.redirect("/subjects");
  } catch (error) {}
};

module.exports = Controller;
