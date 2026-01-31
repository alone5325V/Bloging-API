const express = require('express')
const fs = require('fs').promises
const app = express()
app.use(express.json())
const PORT = 3000

const FILE_PATH = './file.json'

const readData = async () => {
    try {
        const data = await fs.readFile(FILE_PATH)
        return JSON.parse(data)
    } catch (err) {
        return []
    }
}

const writeData = async (data) => {
    await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2))
}

const masterLock = (req, res, next) => {
    const key = req.headers['x-master-password']
    if (key === 'my-super-secret') {
        next()
    } else {
        res.status(401).send("🚨 Unauthorized! Incorrect Master Password.")
    }
}

app.post('/blog-post', async (req, res) => {
    try{
        const jsonData = await readData()
        const { title, content, author, tags } = req.body

        const newData = { title, content, author, tags }

        jsonData.push(newData)

        await writeData(jsonData)

        res.status(200).send("Posted sucessfully")
    } catch(err){
        res.status(200).send(err)
    }
})

app.listen(PORT, () => console.log("Server on port 3000"))