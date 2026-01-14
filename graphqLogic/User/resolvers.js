const UserModel = require('../../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv')

module.exports = {

    user: async ({ _id }) => {
        return UserModel.findOne({ _id })
            .then(u => u.populate('_fotos'))
    },
    users: () => {
        return UserModel.find()
            .then(users => users.map(
                u => u.populate('_fotos')
            ))
    },
    emailFound: async ({ email }) => {
        const emailFound = await UserModel.findOne({ email })
        if (emailFound) return { status: 400, email: "Email address already exists" }
        else return { status: 200, email: null }
    },
    register: async ({ registerInput }) => {

        const emailFound = await UserModel.findOne({ email: registerInput.email })
        if (emailFound) {
            return {
                status: 400,
                firstname: undefined,
                lastname: undefined,
                email: "Email address already exists",
                username: undefined,
            }
        } else {
            const usernameFound = await UserModel.findOne({ username: registerInput.username })
            if (usernameFound) {
                return {
                    status: 400,
                    firstname: undefined,
                    lastname: undefined,
                    email: undefined,
                    username: "Username already exists",
                }
            } else {

                return bcrypt.hash(registerInput.password, 12)
                    .then(hashedPwd => {

                        const newUser = UserModel({
                            ...registerInput,
                            password: hashedPwd
                        })

                        newUser.save()

                        return {
                            status: 200,
                            firstname: registerInput.firstname,
                            lastname: registerInput.lastname,
                            email: registerInput.email,
                            username: registerInput.username,
                        }

                    })
                    .catch(err => { throw err })
            }
        }

    },
    login: async ({ loginInput }) => {

        const user = await UserModel
            .findOne({ email: loginInput.email })
            .then(u => u.populate('_fotos'))

        if (!user) {

            return {
                status: 400,
                _id: undefined,
                token: undefined,
                email: "Invalid email address",
                password: null
            }
        }

        const isValid = await bcrypt.compare(loginInput.password, user.password)

        if (isValid) {

            const token = jwt.sign(
                { email: user.email, _id: user._id },
                process.env.JWT_SECRETKEY,
                { expiresIn: '2400s' }
            );

            return {
                status: 200,
                ...user.toJSON(),
                password: null,
                token,
            }

        } else {
            return {
                status: 400,
                _id: undefined,
                token: undefined,
                email: undefined,
                password: "Invalid email password"
            }
        }

    },
    isAuthed: async ({ authInput }) => {

        let decodedUser;
        try {
            decodedUser = jwt.verify(authInput.token, process.env.JWT_SECRETKEY);
        } catch (err) {
            console.log('Token - expired for ', authInput.email)
        }

        // console.log('decodedUser - ', decodedUser)
        if (!decodedUser) {
            return {
                status: 400,
                _id: authInput._id,
                token: 'Token expired',
                email: authInput.email
            }
        } else if (
            decodedUser &&
            decodedUser.email === authInput.email &&
            decodedUser._id === authInput._id
        ) {

            let user = await UserModel
                .findOne({ email: authInput.email })
                .then(u => u.populate('_fotos'))

            console.log('Token is valid')
            return {
                status: 200,
                token: authInput.token,
                ...user.toJSON(),
                password: null
            }
        }

    },
    updateUser: async ({ updateData }) => {

        const user = await UserModel.findOne({ _id: updateData._id })
        console.log(updateData.arr.length)
        if (!user) {
            console.log('User not found')
        } else {
            if (updateData.arr.length) {
                console.log('is array')
                user[updateData.field] = [...updateData.arr]
            } else {
                console.log('is not array')
                user[updateData.field] =
                    updateData.field === 'password'
                        ? await bcrypt.hash(updateData.value, 12)
                        : updateData.value
            }

            return await user.save()
                .then(u => {
                    return {
                        status: 200,
                        ...u.toJSON()
                    }
                }).catch(err => console.log(err))

        }
    },

}