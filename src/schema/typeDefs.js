export const typeDefs = `#graphql

type User {
    id: ID
    name: String
    email: String
}

type Task {
    id: ID
    title: String
    completed: Boolean
}

type Query {
    tasks: [Task]
}

type Mutation {
    register(name: String!, email: String!, password: String!): User
    createTask(title: String!): Task
}
`;
