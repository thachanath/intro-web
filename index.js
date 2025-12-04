const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
app.get('/me',(req,res) => {
    res.json({
        name:"My name is guz",
        age : "i am 17 years old",
        birth : "03-11-2008",
        like : 'I like to eat food',
        hobby : 'I like play sports and play game',
        unlike : 'I dont like homework',
        nationality : 'thailand'
    })
})

app.listen(3000, () => {
  console.log('Server is running on port 3000')
})