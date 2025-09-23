import express from "express"
import { getUser, getUsers, updateUser, deleteUser,createUser,login} from '../controllers/user.controller.js'

const router = express.Router();
//const authMiddleware = require('../middleware/auth');

router.get('/', getUsers);

router.get('/:id', getUser);

router.post('/', createUser);

//router.post('/logout', userController.logout);

router.put('/:id', updateUser);

router.delete('/:id', function(req, res, next){ //next vai dar continuidade para a próx função
console.log(req.headers)
next()
}, deleteUser);

router.post('/login', login);

export default router; 