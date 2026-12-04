const express=require("express");
const cors=require("cors");
const mysql=require("mysql2");
const app=express();
app.use(cors());
app.use(express.json());

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Navya@1631",
    database:"studentportal"
})

db.connect((err)=>{
    if(err){
        console.log("error has occured");
        return;
    }
    console.log("Database connected");
})


app.get("/profile",(req,res)=>{
    db.query(

        "select * from student",
        (err,result)=>{
            if(err){
                console.log("database error");
                res.send("database error");
                return;
                
            }
            res.json(result);
        }
    )

});

app.get("/courses",(req,res)=>{
    db.query(

        "select * from courses",
        (err,result)=>{
            if(err){
                console.log("error");
                res.send(" error");
                return;
                
            }
            res.json(result);
        }
    )

});

app.post("/courses",(req,res)=>{
    const courseName=req.body.courseName;
    db.query(
        "insert into courses(courseName) values(?)",
        [courseName],
        (err,result)=>{
            if(err){
                res.send("error");
                return;
            }
            res.send("course added");
        }
         
    )
})

app.put("/profile",(req,res)=>{
    const id=req.body.id;
    const cgpa=req.body.CGPA;
    db.query(
        "update student set CGPA=? where id=?",
        [cgpa,id],
        (err,result)=>{
            if(err){
                console.log("error ocurred");
                res.send("error");
                return;
            }
            res.send("updated successfully");
        }
    );

})

app.delete("/courses/:id",(req,res)=>{

    const id = req.params.id;

    db.query(
        "DELETE FROM courses WHERE id=?",
        [id],
        (err,result)=>{

            if(err){
                console.log(err);
                res.send("error");
                return;
            }

            res.send("deleted successfully");

        }
    );

});


app.get("/",(req,res)=>{
    res.send("backend is working");
})

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})