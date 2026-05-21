/**
 * src/modules/users/users.controller.js
 *
 * Compare this to the original — no prisma, no business logic, no try/catch.
 * Just: parse request → call service → send response.
 */

const {
  getAllUsers,
  getMe,
  updateUser,
  deleteUser,
} = require("./users.service");

const getUsersHandler = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};

const getMeHandler = async (req, res) => {
  const user = await getMe(req.user.id);
  res.json(user);
};

const updateUserHandler = async (req, res) => {
  const user = await updateUser(req.params.id, req.body, req.user.id);
  res.json(user);
};

const deleteUserHandler = async (req, res) => {
  const result = await deleteUser(req.params.id, req.user.id);
  res.json(result);
};

module.exports = {
  getUsersHandler,
  getMeHandler,
  updateUserHandler,
  deleteUserHandler,
};