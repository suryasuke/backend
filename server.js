import { request } from "http";
import https from "https" ;
import express from "express"


const app = express() ; 
app.get("/" , (req,res) =>{


  

    const options = {
        hostname: "bored-api.appbrewery.com", 
        path : "/random",
        mathod : "GET"
    }

    const request = https(options , (response)=>{
        let data = "";
        response.on("data" , (chunck)=>{
            data += chunck ; //564
        })
    });

    response.on("end" , ()=>{

        try{
            const result = JSON.parse(data);
            res.render("index.ejs" , {activity:data});
        }
        catch(error){ 
            console.log("failed to attempt" , error.message)
            res.status(500).send("failed to fetch activity  , please try again...")
        }

    });

});

request.on("error" , (error)=>{
    console.log("failed to attempt" , error.message) ;
    res.status(500).send("failed to fetch the activity p,ease try again")
   request.end(); 
});
