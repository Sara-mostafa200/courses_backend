const express =  require('express')

const app = express();

app.use( (req , res , next) => {
  console.log({url:req.originalUrl})

  next()
})

app.get('/' , (req , res) => {
  res.send([{id:123,name:"sara"} , {id:123,name:"sara"} ,{id:123,name:"sara"} ,{id:123,name:"sara"} ,{id:123,name:"sara"} ,{id:123,name:"sara"} , {id:123,name:"sara"}])
})

app.get('/about' , (req , res) => {
  res.send('about lol')
})

app.listen(5001 , ()=>{
    console.log('server run on port 5001')
})