const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const dotenv = require('dotenv')
const { graphqlHTTP } = require('express-graphql')

const app = express();
const graphqLogic = require('./graphqLogic')

dotenv.config({ path: './config.env' })
app.use(bodyParser.json());
app.use('/static', express.static(`assets`))

app.use(
    '/fcapi',
    graphqlHTTP(graphqLogic)
)

const fs = require('fs');
const multer = require('multer');
const sharp = require('sharp');
const upload = multer({ dest: 'assets/uploads/fotos/' });
const uploadProfilePic = multer({ dest: 'assets/uploads/profile/' });

app.post('/upload', upload.single('fileData'), async function (req, res) {

    console.log('upload - - - ', req.get('body'))
    const name = `uploads/fotos/${Date.now()}-${req.file.originalname}`
    const newFileName = `${__dirname}/assets/${name}`;
    await sharp(req.file.path)
        .resize({ width: 400 })
        .toFormat('jpeg')
        .toFile(newFileName, (err, info) => {
            if (err) {
                throw err;
            }
            fs.unlinkSync(req.file.path)
            res.status(200).json({
                filename : name
            })
        });


});

app.post('/upload-profilepic', uploadProfilePic.single('fileData'), async function (req, res) {

    const name = `uploads/profile/${Date.now()}-${req.file.originalname}.jpg`
    const newFileName = `${__dirname}/assets/${name}`;
    await sharp(req.file.path)
        .resize({ width: 100 })
        .toFormat('jpeg')
        .toFile(newFileName, (err, info) => {
            if (err) {
                throw err;
            }
            fs.unlinkSync(req.file.path)
            res.status(200).json({
                filename : name
            })
        });


});

mongoose.connect(process.env.DB_CONNECT_STRING)
    .then(() => app.listen(8080))
    .catch(err => console.log(err))

