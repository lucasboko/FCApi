const FotoModel = require('../../models/foto')

module.exports = {

    fotos: () => {
        return FotoModel.find({})
            .then(fotos => fotos.map(
                f => f.populate('_user')
            ))
    },
    foto: async ({ _id }) => {

        const f = await FotoModel.findOne({ _id })

        return f.populate('_user')

    },
    addFoto: async ({ fotoInput }) => { 

        console.log(fotoInput)

        const foto = new FotoModel({
            ...fotoInput
        })

        foto.save()
            .then(f => f)
            .catch(err => console.log(err))
        
        return foto

    },
    updateFoto: async ({ updateData }) => { 

        const foto = await FotoModel.findOne({ _id: updateData._id })
        console.log('updateData - ', updateData)
        if (!foto) {
            console.log('User not found')
        } else {
            if (updateData.arr.length) {
                console.log('is array')
                foto[updateData.field] = [...updateData.arr]
            } else {
                console.log('is not array')
                user[updateData.field] =
                    updateData.field === 'password'
                        ? await bcrypt.hash(updateData.value, 12)
                        : updateData.value
            }

            return await foto.save()
                .then(u => {
                    return {
                        status: 200,
                        ...u.toJSON()
                    }
                }).catch(err => console.log(err))

        }

    }

}