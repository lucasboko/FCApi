const { buildSchema } = require('graphql')


const schema = buildSchema(`

    ${require('./Foto/schema')}
    ${require('./User/schema')}

    type RootQuery {
        ${require('./Foto/query')}
        ${require('./User/query')}
    }

    type RootMutation {
        ${require('./Foto/mutation')}
        ${require('./User/mutation')}
    }

    schema {
        query: RootQuery
        mutation: RootMutation
    }

`)

const rootValue = {
    ...require('./Foto/resolvers'),
    ...require('./User/resolvers'),
}


module.exports = {
    schema,
    rootValue,
    graphiql: true
}