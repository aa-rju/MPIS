/**
 * src/modules/users/users.service.js
 *
 * WHY EXTRACT FROM CONTROLLER?
 * Your original users.controller.js called prisma directly.
 * That means business logic (the "can't deactivate yourself" rule) lives in the HTTP layer.
 * If you ever call this from another module or a CLI script, you lose that protection.
 *
 * Rule: ALL business logic lives in services. Controllers are dumb dispatchers.
 */

const prisma = require("../../lib/prisma");
const { NotFoundError, ForbiddenError } = require("../../lib/errors");

const USER_SELECT = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
};

const getAllUsers = async () => {
  return prisma.user.findMany({
    select: USER_SELECT,
    orderBy: { createdAt: "desc" },
  });
};

const getUserById = async (id) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: USER_SELECT,
  });
  if (!user) throw new NotFoundError("User not found");
  return user;
};

const getMe = async (userId) => {
  return getUserById(userId);
};

/**
 * Update a user's role or active status.
 * requesterId: the ID of the admin making the change (for self-protection rules)
 */
const updateUser = async (id, { role, isActive }, requesterId) => {
  // Business rule: admin cannot deactivate themselves
  if (id === requesterId && isActive === false) {
    throw new ForbiddenError("You cannot deactivate your own account");
  }

  // Business rule: admin cannot demote themselves
  if (id === requesterId && role && role !== "ADMIN") {
    throw new ForbiddenError("You cannot change your own role");
  }

  const user = await prisma.user.update({
    where: { id },
    data: {
      ...(role !== undefined && { role }),
      ...(isActive !== undefined && { isActive }),
    },
    select: USER_SELECT,
  });

  return user;
};

/**
 * Soft delete = deactivate. Hard delete below for completeness.
 * In production systems, prefer soft delete to preserve audit trails.
 */
const deactivateUser = async (id, requesterId) => {
  if (id === requesterId) {
    throw new ForbiddenError("You cannot deactivate your own account");
  }
  return prisma.user.update({
    where: { id },
    data: { isActive: false },
    select: USER_SELECT,
  });
};

const deleteUser = async (id, requesterId) => {
  if (id === requesterId) {
    throw new ForbiddenError("You cannot delete your own account");
  }

  // Check exists first for a clean error message
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new NotFoundError("User not found");

  await prisma.user.delete({ where: { id } });
  return { message: "User deleted successfully" };
};

module.exports = { getAllUsers, getUserById, getMe, updateUser, deleteUser };