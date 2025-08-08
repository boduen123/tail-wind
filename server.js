import express from 'express';
import cors from 'cors';
import mysql from 'mysql'


const app= express();

app.use(cors())
app.use(express.json())

const db =mysql.createConnection({
    host:'localhost',
    user:'root', 
    password:'',
    database:'cargodb'
})


db.connect((err)=>{
    if(err){
        console.log("error connection",err);
        return;
    }
     
})

console.log("database connected succefully");

app.get('/salary',(req,res)=>{
    db.query('SELECT * FROM salary',(err,result)=>{
        if(err) return res.status(500).json({error:"error fetching ",err})
            return res.json(result)
    })
});


app.post('/salary',(req,res)=>{
    const{glosssarary,totalreduction,netsarary}=req.body;
    db.query('INSERT INTO `salary` ( `glosssarary`, `totalreduction`, `netsarary`) VALUES(?,?,?)',[glosssarary,netsarary,totalreduction],(err,result)=>{
        if(err)  return res.status(500).json({error:"error fecthing",err})
            return res.json(result)
    })
});

app.delete('/salary/:id',(req,res)=>{
    const{id}=req.params;
    db.query('DELETE FROM salary WHERE id=?',[id],(err,result)=>{
        if(err) return res.status(500).json({error:"error delete",err})
            return res.json(result)
    })
})
app.put('/salary/:id',(req,res)=>{
    const{id}=req.params
    const{glosssarary,totalreduction,netsarary}=req.body
    db.query('UPDATE salary SET glosssarary=?,totalreduction= ?, netsarary= ? WHERE id= ? ',[glosssarary,totalreduction,netsarary,id],(err,result)=>{
        if(err) return res.status(500).json({error:"error update",err})
            return res.json(result)
    })
})


////start other

app.get('/employee',(req,res)=>{
    db.query('SELECT * FROM employee',(err,result)=>{
        if(err) return res.status(500).json({error:"error fetching ",err})
            return res.json(result)
    })
});

app.post('/employee',(req,res)=>{

    const{Firstname,lastname,position,address,telephone,gender,id}=req.body;

    db.query('INSERT INTO `employee` ( `Firstname`, `lastname`,`position`,`address`,`telephone`,`gender`,`id`) VALUES(?,?,?,?,?,?,?)',[Firstname,lastname,position,address,telephone,gender,id],(err,result)=>{

        if(err)  return res.status(500).json({error:"error fecthing",detail:err})
            return res.json(result)
    })
});


app.delete('/employee/:enumber ',(req,res)=>{
    const{enumber}=req.params;
    db.query('DELETE FROM employee WHERE enumber=?',[enumber],(err,result)=>{
        if(err) return res.status(500).json({error:"error delete",err})
            return res.json(result)
    })
})


app.put('/employee/:enumber ',(req,res)=>{
    const{enumber }=req.params
    
    const{Firstname,lastname,address,telephone,gender,id}=req.body;

    db.query('UPDATE salary SET Firstname=?,lastname= ?, lastname= ?,address=?,telephone=?,gender=?,id=? WHERE enumber = ? ',[Firstname,lastname,position,address,telephone,gender,id],(err,result)=>{
        if(err) return res.status(500).json({error:"error update",err})
            return res.json(result)
    })
})

app.get('/department',(req,res)=>{
    db.query('SELECT * FROM department',(err,result)=>{
        if(err) return res.status(500).json({error:"error fecthing department",err})
            return res.json(result)
    })
});

app.post('/department',(req,res)=>{
    const{departsary}=req.body;
    db.query('INSERT INTO department(departsary) VALUES(?)',[departsary],(err,result)=>{
        if(err) return res.status(500).json({error:"error adding",err})
            return res.json(result)


    })
})

app.delete('/department/:departcode',(req,res)=>{
    const{departcode} =req.params
    db.query('DELETE FROM department WHERE departcode= ?',[departcode],(err,result)=>{
        if(err) return res.status(500).json({error:"error",err})
            return res.json(result)
    })
})

app.put('/department/:departcode',(req,res)=>{
    const{departcode}=req.params
    const{departsary} =req.body
    db.query('UPDATE department SET departsary= ? WHERE departcode =?',[departsary,departcode],(err,result)=>{
        if(err) return res.status(500).json({error:"error update",err})
            return res.json(result)
    })
   
})

app.listen(5000,()=>{
    console.log("server running on http://localhost:5000")
})