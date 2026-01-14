module.exports = `

    type User {
        status: Int
        token : String

        _id: String
        firstname: String
        lastname: String
        email: String
        username: String
        profilepic: String
        password: String
        gender: String
        country: String
        city: String
        description: String
        cameras: [String!]
        lenses: [String!]
        editsoft: [String!]
        _fotos: [Foto]
    }


    input RegisterInput {
        firstname: String!
        lastname: String!
        email: String!
        username: String!
        password: String
    }

    input LoginInput {
        email: String!
        password: String!
    }

    type NewAccountData {
        status: Int!
        firstname: String
        lastname: String
        email: String
        username: String
    }

    type EmailFound {
        status: Int!
        email: String
    }


    input AuthData {
        _id: String!
        email: String!
        token : String!
    }

    
    input UpdateData {
        _id: String!
        field: String!
        value : String
        arr: [String]
    }
    
`