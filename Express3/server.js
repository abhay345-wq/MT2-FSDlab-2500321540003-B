import express from 'express';
import { buildSchema } from 'graphql';
import { createHandler } from 'graphql-http/lib/use/express';

const app = express();

// Sample student data
let students = [
    { id: '1', name: 'Rahul', age: 20 },
    { id: '2', name: 'Priya', age: 21 },
    { id: '3', name: 'Amit', age: 22 }
];

// Define GraphQL schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        age: Int!
    }

    type Query {
        hello: String
        getStudents: [Student]
        getStudent(id: ID!): Student
    }

    type Mutation {
        addStudent(name: String!, age: Int!): Student
    }
`);

// Resolver functions
const root = {

    hello: () => {
        return "Hello GraphQL!";
    },

    getStudents: () => {
        return students;
    },

    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    },

    addStudent: ({ name, age }) => {

        const newStudent = {
            id: String(students.length + 1),
            name: name,
            age: age
        };

        students.push(newStudent);

        return newStudent;
    }

};

// GraphQL endpoint
app.all('/graphql', createHandler({
    schema: schema,
    rootValue: root
}));

// Start server
app.listen(4000, () => {
    console.log('Server running at http://localhost:4000/graphql');
});