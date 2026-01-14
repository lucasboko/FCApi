module.exports =  `
    register(registerInput: RegisterInput): NewAccountData
    emailFound(email: String!): EmailFound
    user(_id: String!): User
    login(loginInput: LoginInput): User
    isAuthed(authInput: AuthData): User
    updateUser(updateData: UpdateData): User

`