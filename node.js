//node js
const express = require('express')
const porta = 3000
const app = express()
const mysql = require('mysql2')


app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs');


const conectar = mysql.createConnection({
    host: 'localhost',
    database: 'usa_esse_',
    user: 'root',
    password: 'senai'
})


conectar.connect((err)=>{
    if(err){
        console.error('erro ao conectar banco', err)
        return;
    }
    console.log('conectado ao banco')
})


app.get('/',(req,res)=> {
    res.render('node')
})


app.get('/form',(req,res)=> {
    res.render('form')
})


app.get('/form2',(req,res)=> {
    res.render('form2')
})


app.post('/postDOlogin',(req,res)=>{
    const{nome,email,cpf,telefone,data} = req.body;
    console.log(req.body);
    const query = 'INSERT INTO login_basico (nome, email, cpf, telefone, data) VALUES (?,?,?,?,?)';
    conectar.query(query, [nome, email, cpf, telefone, data], (err, results)=>{
        if (err){
            console.error('ERRO AO ENVIAR DADOS',(err));
            res.send('ERRO AO ENVIAR DADOS');
            return
        }
        res.redirect('/')
    })
})


app.post('/postDOlogin2',(req,res)=>{
    const{nome,senha,senha2} = req.body;
        if (senha != senha2){
        console.error('ERRO AO ENVIAR DADOS',(err));
        res.send('ERRO AO ENVIAR DADOS');
        return
    }
    console.log(req.body);
    
    const query = 'INSERT INTO login_basico2 (nome, senha) VALUES (?,?)';
    
    conectar.query(query, [nome, senha], (err, results)=>{
        if (err){
    //node js
const express = require('express')
const porta = 3000
const app = express()
const mysql = require('mysql2')


app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs');


const conectar = mysql.createConnection({
    host: 'localhost',
    database: 'usa_esse_',
    user: 'root',
    password: 'senai'
})



conectar.connect((err)=>{
    if(err){
        console.error('erro ao conectar banco', err)
        return;
    }
    console.log('conectado ao banco')
})

app.get('/',(req,res)=> {
    if(req.session.nome)
    res.render('node')
})


app.get('/form',(req,res)=> {
    res.render('form')
})

app.get('/form2',(req,res)=> {
    res.render('form2')
})

app.get('/login',(req,res)=> {
    res.render('login')
})

app.get('/dentro_do_site',(req,res)=> {

    conectar.query(
        'SELECT nome, email, cpf, telefone, data FROM login_basico',
        (err, results) => {

            if (err) {
                console.error('Erro ao buscar login_basico', err);
                res.send('Erro ao buscar login_basico');
                return;
            }

            res.render('dentro_do_site', {
                registros: results
            });
        }
    );
});



app.post('/postDOlogin',(req,res)=>{
    const{nome,email,cpf,telefone,data} = req.body;
    console.log(req.body);
    const query = 'INSERT INTO login_basico (nome, email, cpf, telefone, data) VALUES (?,?,?,?,?)';
    conectar.query(query, [nome, email, cpf, telefone, data], (err, results)=>{
        if (err){
            console.error('ERRO AO ENVIAR DADOS',(err));
            res.send('ERRO AO ENVIAR DADOS');
            return
        }
        res.redirect('/')
    })
})


app.post('/postDOlogin2',(req,res)=>{
    const{nome,senha,senha2} = req.body;
        if (senha != senha2){
        console.error('ERRO AO ENVIAR DADOS',(err));
        res.send('ERRO AO ENVIAR DADOS');
        return
    }
    console.log(req.body);
    
    const query = 'INSERT INTO login_basico2 (nome, senha) VALUES (?,?)';
    
    conectar.query(query, [nome, senha], (err, results)=>{
        if (err){
            console.error('ERRO AO ENVIAR DADOS',(err));
            res.send('ERRO AO ENVIAR DADOS');
            return
        }
        res.redirect('/')
    })
})

app.post('/postDOlogin3',(req,res)=>{
    nome = req.body.nome;
    senha = req.body.senha;
    conectar.query(
        'SELECT * FROM login_basico2 WHERE nome = ? and senha = ?',
        [nome, senha],
        (err, results) =>{
            if (err){
                console.error('Erro ao registrar', err);
                res.send('Erro ao buscar usuario')
                return
            }
            if(!results[0]){
                res.send('Nome ou senha não encontrado');
                return
            }
            const registro = results[0];
            res.redirect('dentro_do_site')
        }
    );
})

app.listen(porta, ()=>{
    console.log(`servidor rodando em http://localhost:${porta}`)
})
        console.error('ERRO AO ENVIAR DADOS',(err));
            res.send('ERRO AO ENVIAR DADOS');
            return
        }
        res.redirect('/')
    })
})

app.listen(porta, ()=>{
    console.log(`servidor rodando em http://localhost:${porta}`)
})
