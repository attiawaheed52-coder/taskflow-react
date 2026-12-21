export const userSwaggerSchemas = {
  User: {
    type: "object",
    properties: {
      id: { type: "integer", example: 1 },
      name: { type: "string", example: "Saba" },
      email: { type: "string", format: "email", example: "saba@gmail.com" },
      role: { type: "string", enum: ["user", "admin"], example: "user" },
    },
  },
  SignupRequest: {
    type: "object",
    required: ["name", "email", "password"],
    properties: {
      name: { type: "string", example: "Saba" },
      email: { type: "string", format: "email", example: "saba@gmail.com" },
      password: { type: "string", minLength: 6, example: "secret123" },
      role: { type: "string", enum: ["user", "admin"], example: "user" },
    },
  },
  LoginRequest: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: { type: "string", format: "email", example: "saba@gmail.com" },
      password: { type: "string", example: "secret123" },
    },
  },
  ForgotPasswordRequest: {
    type: "object",
    required: ["email", "newPassword"],
    properties: {
      email: { type: "string", format: "email", example: "saba@gmail.com" },
      newPassword: { type: "string", minLength: 6, example: "newpass123" },
    },
  },
};

export const userSwaggerPaths = {
  "/api/auth/signup": {
    post: {
      tags: ["Auth"],
      summary: "Register a new user",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/SignupRequest" },
          },
        },
      },
      responses: {
        201: { description: "User registered successfully" },
        400: { description: "Validation error" },
        409: { description: "Email already exists" },
      },
    },
  },
  "/api/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Login with email and password",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/LoginRequest" },
          },
        },
      },
      responses: {
        200: { description: "Login successful (returns JWT token and user)" },
        400: { description: "Validation error" },
        401: { description: "Invalid email or password" },
      },
    },
  },
  "/api/auth/forgot-password": {
    put: {
      tags: ["Auth"],
      summary: "Reset user password",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/ForgotPasswordRequest" },
          },
        },
      },
      responses: {
        200: { description: "Password updated successfully" },
        400: { description: "Validation error" },
        404: { description: "Email not found" },
      },
    },
  },
  "/api/users": {
    get: {
      tags: ["Users (Admin)"],
      summary: "Get all users (Admin only)",
      security: [{ bearerAuth: [] }],
      responses: {
        200: { description: "List of users" },
        401: { description: "Unauthorized" },
        403: { description: "Forbidden (Admin only)" },
      },
    },
  },
  "/api/users/{id}": {
    delete: {
      tags: ["Users (Admin)"],
      summary: "Delete a user by ID (Admin only)",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" } },
      ],
      responses: {
        200: { description: "User deleted successfully" },
        401: { description: "Unauthorized" },
        403: { description: "Forbidden (Admin only)" },
        404: { description: "User not found" },
      },
    },
  },
};
