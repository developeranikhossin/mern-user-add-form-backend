const express = require('express')
const ObjectId = require("mongodb").ObjectId;
const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config()
const app = express()
const port = process.env.PORT || 4000
const cors = require("cors")


app.use(cors())
app.use(express.json())

const uri = `mongodb+srv://${process.env.USER_NAME}:${process.env.PASS_WORD}@cluster0.epyzi2d.mongodb.net/?appName=test`;

const client = new MongoClient(uri)

async function run() {
  try {
    await client.connect()
    const database = client.db("mydb")
    const codeMy = database.collection("codeMy")


    // view api

    app.get('/users/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) }
      const result = await codeMy.findOne(query)
      res.json(result);
    })

    //update api

    app.put('/users/:id', async (req, res) => {
      const id = req.params.id;
      const updateUsers = req.body;
      const filter = { _id: new ObjectId(id) }
      const options = { upsert: true }

      const updateDoc = {
        $set: {
          name: updateUsers.name,
          email: updateUsers.email,
        },
      };
      const result = await codeMy.updateOne(filter, updateDoc, options);
      res.json(result)
    })



    // delete api

    app.delete('/users/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await codeMy.deleteOne(query)
      res.json(result);
    })



    // get api 

    app.get('/users', async (req, res) => {
      const cursor = codeMy.find({});
      const user = await cursor.toArray();
      res.send(user);
    })


    // post api 

    app.post('/users', async (req, res) => {
      const newUser = req.body;
      const result = await codeMy.insertOne(newUser);
      res.json(result)
    })




    // const data = {
    //   title: "Anik",
    //   gmail: "anik@gmail.com",
    //   phon: "01993553423"
    // }

    // const result = await codeMy.insertOne(data);
    // console.log(`result found : ${result.insertedId}`);


  } finally {
    // await client.close();
  }
}
run().catch(console.dir)






// const users = [
//   { id: 1, name: "anik1", phon: "0193553423", gmail: "anik1@gmail.com" },
//   { id: 2, name: "anik2", phon: "0193553423", gmail: "anik2@gmail.com" },
//   { id: 3, name: "anik3", phon: "0193553423", gmail: "anik3@gmail.com" },
// ];


app.get('/', (req, res) => {
  res.send(`welcome anik`)
})

// app.get("/users", (req, res) => {
//   res.send(users)
// })

app.listen(port, () => {
  console.log(`listening on port ${port}`)
})
