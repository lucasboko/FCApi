const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    
    firstname: String,
    lastname: String,
    email: {
        type: String,
        required: [true, 'User must have a (unique) email'],
        unique: true
    },
    username: {
        type: String,
        required: [true, 'User must have a (unique) email'],
        unique: true
    },
    profilepic: String,
    password: {
        type: String,
        required: [true, 'User must have a (unique) email'],
        unique: true
    },
    gender: String,
    country: String,
    city: String,
    description: String,
    cameras: {
        type: [String],
        required: [true, 'User must have cameras']
    },
    lenses: {
        type: [String],
        required: [true, 'User must have lenses']
    },
    edit_soft: {
        type: [String],
        required: [true, 'User must have editing software']
    },

    _fotos: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'Foto'
        }
    ]

}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)