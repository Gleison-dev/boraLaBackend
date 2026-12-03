import {
  createUser,
  loginUser,
  me,
  getAllUsers,
  getUserById,
  updateEmail,
  updatePassword,
  deleteUser,
} from "../controllers/user.controller.js";
import { Router } from "express";
import authMiddleware from "../middlewares/auth.middleware.js";

const userRouter = Router();

// CADASTRAR USUÁRIO
userRouter.post("/createUser", createUser);

// LOGIN
userRouter.post("/login", loginUser);

// LISTA NOME, SOBRENOME E EMAIL DO USUÁRIO PELO "userId"
userRouter.get("/me", authMiddleware, me);

//LISTAR TODOS OS USUÁRIOS
userRouter.get("/users", authMiddleware, getAllUsers);

// LISTAR USUARIO POR ID
userRouter.get("/userById", authMiddleware, getUserById);

// EDITAR EMAIL
userRouter.patch("/editEmail", authMiddleware, updateEmail);

// EDITAR SENHA
userRouter.patch("/editPassword", authMiddleware, updatePassword);

// DELETAR USUÁRIO
userRouter.delete("/deleteUser", authMiddleware, deleteUser);

export { userRouter };
