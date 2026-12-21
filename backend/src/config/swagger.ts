import { taskSwaggerPaths, taskSwaggerSchemas } from "../models/task/task.swagger";
import { userSwaggerPaths, userSwaggerSchemas } from "../models/user/user.swagger";

const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "TaskFlow API",
    version: "1.0.0",
    description: "TaskFlow backend API documentation",
  },
  servers: [
    {
      url: process.env.APP_BASE_URL || "http://localhost:5000",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
    schemas: {
      ...userSwaggerSchemas,
      ...taskSwaggerSchemas,
    },
  },
  paths: {
    ...userSwaggerPaths,
    ...taskSwaggerPaths,
  },
};

export default swaggerSpec;
