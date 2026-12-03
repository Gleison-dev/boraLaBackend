import { ERRORS, SUCESS } from "../shared/messages.shared.js";
import { UserEntity } from "../entities/user.entity.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class UserService {
  // CADASTRAR USUÁRIO
  async createUserService(name, last_name, email, password, role) {
    const verifyUserExists = await UserEntity.findOne({
      where: {
        email,
      },
    });
    if (verifyUserExists) {
      const error = new Error(`Usuário ${ERRORS.ALREADY_EXISTS}`);
      error.status = 409;
      throw error;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const createUser = await UserEntity.create({
      name,
      last_name,
      email,
      password: hashedPassword,
      role,
    });
    return `Usuário ${SUCESS.CREATE}`;
  }

  async loginService(email, password) {
    const user = await UserEntity.findOne({
      where: {
        email,
      },
    });
    if (!user) {
      const error = new Error(`${ERRORS.EMAIL_PASSWORD_INCORRECT}`);
      error.status = 401;
      throw error;
    }
    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      const error = new Error(`${ERRORS.EMAIL_PASSWORD_INCORRECT}`);
      error.status = 401;
      throw error;
    }
    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );
    return { token: token };
  }

  async meService(userId) {
    const user = await UserEntity.findByPk(userId, {
      attributes: ["id", "name", "last_name", "email"],
    });
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 404;
      throw error;
    }
    return user;
  }

  // LISTAR TODOS OS USUÁRIOS
  async getAllUsersService() {
    const allUsers = await UserEntity.findAll();
    return allUsers;
  }

  // LISTAR USUÁRIO PELO ID
  async getUserByIdService(id) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 404;
      throw error;
    }
    return user;
  }

  // ATUALIZAR O EMAIL
  async updateEmailService(id, newEmail) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    user.email = newEmail;
    await user.save();

    return `E-mail ${SUCESS.UPDATE}`;
  }

  // ATUALIZAR A SENHA
  async updatePasswordService(id, newPassword) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 409;
      throw error;
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    return `Senha ${SUCESS.UPDATE}`;
  }

  // DELETAR USUÁRIO (PRECISA DO ID E DA SENHA)
  async deleteUserService(id, password) {
    const user = await UserEntity.findByPk(id);
    if (!user) {
      const error = new Error(`Usuário ${ERRORS.NOT_FOUND}`);
      error.status = 404;
      throw error;
    }
    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      const error = new Error(`${ERRORS.EMAIL_PASSWORD_INCORRECT}`);
      error.status = 401;
      throw error;
    }
    const deleteUser = await UserEntity.destroy({
      where: {
        id,
      },
    });
    return `Usuário ${SUCESS.DELETE}`;
  }
}

export { UserService };
