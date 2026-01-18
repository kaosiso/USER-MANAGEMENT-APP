let Userdb = require('../model/model');

// CREATE a new user
exports.create = async (req, res) => {
  if (!req.body) {
    return res.status(400).send({ message: "Content cannot be empty!" });
  }

  const user = new Userdb({
    name: req.body.name,
    email: req.body.email,
    gender: req.body.gender,
    status: req.body.status
  });

  try {
    const data = await user.save();
    // res.status(201).send(data);
    res.redirect('/add-user')
  } catch (err) {
    res.status(500).send({
      message: err.message || "Some error occurred while creating the user."
    });
  }
};

// GET all users or a single user by id
exports.find = async (req, res) => {
  try {
    if (req.query.id) {
      const user = await Userdb.findById(req.query.id);
      if (!user) {
        return res.status(404).send({ message: "User not found with id " + req.query.id });
      }
      res.send(user);
    } else {
      const users = await Userdb.find();
      res.send(users);
    }
  } catch (err) {
    res.status(500).send({ message: err.message || "Error retrieving users." });
  }
};

exports.findById = async (req, res) => {
  try {
    const user = await Userdb.findById(req.params.id);
    if (!user) {
      return res.status(404).send({ message: `User not found with id ${req.params.id}` });
    }
    res.send(user);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error retrieving user." });
  }
};


// UPDATE a user by id

exports.update = async (req, res) => {
  try {
    const userId = req.params.id;

    await Userdb.findByIdAndUpdate(userId, req.body, { new: true });

    res.redirect(303, '/'); // redirect after update
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
};


// DELETE a user by id
exports.delete = async (req, res) => {
  try {
    const user = await Userdb.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send({ message: "Cannot delete user with id " + req.params.id });
    }
    res.send({ message: "User deleted successfully!" });
  } catch (err) {
    res.status(500).send({ message: err.message || "Could not delete user." });
  }
};
