const express= require("express")

const app = express()
app.use(express.json())//middleware
const notes =[]
app.post('/notes', (req,res)=>{

    console.log(req.body)
    res.json(req.body)

})


module.exports = app