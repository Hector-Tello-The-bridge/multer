const express = require('express')

//1º requerir multer
const multer = require('multer')
const fs = require('node:fs')//con el namespace de node para evitar confisión con otra libreria
//configurar multer
const upload = multer({ dest: 'public/upload' })




const app = express();
const port = 3000;
app.use(express.static(__dirname + '/public'))

app.post('/images/single', upload.single('imagenPerfil'), (req, res) => {
    console.log('req.file', req.file)
    const body = req.body
    saveImage(req.file)
    // res.send('termina')
    return res.status(200).json({
        ...body,
        url: `${__dirname}/upload/${req.file.originalname}`
    })
})
app.get('/', (req, res) => {
    res.send('back')
})
app.post('/images/multi', upload.array('photos', 10), (req, res) => {

    console.log('req.files', req.files)
    req.files.map(saveImage)
    res.send('termina multi')

})

function saveImage(file) {
    const newPath = `public/upload/${file.originalname}`

    fs.renameSync(file.path, newPath)
    return newPath;
}

app.listen(port, () => {
    console.log(`servidor a la escucha del ${port}`)
})
