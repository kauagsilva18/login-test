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
