const mongoose = require('mongoose')

const fotoSchema = new mongoose.Schema({
    
    pathname: {
        type: String,
        required: [true, 'Foto must have a pathname'],
        unique: true
    },
    camera: String,
    lense:String,
    country: String,
    city: String,
    filter: String,
    edit_soft: [String],
    tags: [String],
    strobe:[String],
    modifier:[String],
    took_on: String,
    likes: Number,
    
    _user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    }

}, { timestamps: true })

module.exports = mongoose.model('Foto', fotoSchema)