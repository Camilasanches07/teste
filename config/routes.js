import userRouter from '../routes/user.router.js';

export default function routes(app){
    app.use("/api/users", userRouter);
    app.get("/", function(req, res){
        res.set('content-type', 'text/html');
        res.send('Bem vindo a minha API.');
    })
};

