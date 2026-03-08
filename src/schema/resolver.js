import Task from "../models/Task.js";
import bcrypt from "bcrypt";
import User from "../models/User.js";

export const resolvers = {
  Query: {
    tasks: async () => {
      return await Task.find();
    },
  },

  Mutation: {
    register: async (_, { name, email, password }) => {
      const hasedPassword = await bcrypt.hash(password, 10);

      const user = new User({
        name,
        email,
        password: hasedPassword,
      });

      await user.save();

      return user;
    },

    createTask: async (_, { title }) => {
      const task = new Task({
        title,
        completed: false,
      });

      await task.save();
      return task;
    },
  },
};
