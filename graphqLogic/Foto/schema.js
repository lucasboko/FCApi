module.exports =  `

    type Foto {
        status: Int
        token : String

        _id: ID!
        pathname: String!
        camera: String!
        lense: String!
        country: String!
        city: String!
        edit_soft: [String!]!
        tags:  [String]
        filter: String
        strobe: [String],
        likes: Int
        modifier: [String]
        took_on: String
        _user: User!
    }

    input FotoInput {
        pathname: String!
        camera: String!
        lense: String!
        country: String!
        city: String!
        filter: String
        edit_soft: [String]
        tags:  [String]
        strobe: [String],
        modifier: [String]
        took_on: String
        _user: String!
    }

    input UpdateFotoData {
        _id: String!
        field: String!
        value : String
        arr: [String]
    }

`