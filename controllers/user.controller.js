import bcrypt from "bcrypt"; // não precisa das chaves
import User from "../models/user.model.js"; // lembre da extensão .js no ESM
import jwt from "jsonwebtoken";

function generateToken(params = {}) {
  return jwt.sign(
    { params }, "61abc7f5e770fa83aa7a4648aeb727efed6372fc6c98e91e27af8a99f270cd71",    
    { 
      expiresIn: "1m",
      algorithm: "HS256"
     }
  );
}

export async function getUsers(req, res) {
  try {
    const data = await User.find({});
    res.send(data);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
}

export async function getUser(req, res) {
  try {
    const id = req.params.id;
    const data = await User.findOne({ _id: id });
    if (!data) {
      return res.status(404).send("Usuário não encontrado!");
    }
    res.send(data);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
}

export async function createUser(req, res) {
  try {
    const data = req.body;
    data.password = await bcrypt.hash(data.password, 10);
    const userCreated = await User.create(data);
    res.send({ data: userCreated });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

export async function updateUser(req, res) {
  try {
    const id = req.params.id;
    const data = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!data) {
      return res.status(404).send("Usuário não encontrado!");
    }
    res.send(data);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
}

export async function deleteUser(req, res) {
  try {
    const id = req.params.id;
    const data = await User.findByIdAndDelete(id);
    if (!data) {
      return res.status(404).send("Usuário não encontrado!");
    }
    res.send("Usuário deletado com sucesso!");
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).send("Credenciais inválidas!");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).send("Credenciais inválidas!");
    }

    return res.send({
      data: user,
      token: generateToken({ id: user._id }),
    });
  } catch (error) {
    return res.status(400).send({ message: error.message });
  }
}
