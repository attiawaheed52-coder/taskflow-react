export const taskSwaggerSchemas = {
  Task: {
    type: "object",
    properties: {
      id: { type: "integer", example: 1 },
      title: { type: "string", example: "Finish backend API" },
      description: { type: "string", nullable: true, example: "Connect tasks to MySQL" },
      status: {
        type: "string",
        enum: ["pending", "in-progress", "completed", "overdue"],
        example: "pending",
      },
      priority: {
        type: "string",
        enum: ["low", "medium", "high"],
        example: "medium",
      },
      dueDate: { type: "string", format: "date", nullable: true, example: "2026-12-25" },
      userId: { type: "integer", example: 1 },
    },
  },
  TaskCreateRequest: {
    type: "object",
    required: ["title"],
    properties: {
      title: { type: "string", example: "Finish backend API" },
      description: { type: "string", example: "Connect tasks to MySQL" },
      status: {
        type: "string",
        enum: ["pending", "in-progress", "completed", "overdue"],
        example: "pending",
      },
      priority: {
        type: "string",
        enum: ["low", "medium", "high"],
        example: "medium",
      },
      dueDate: { type: "string", format: "date", example: "2026-12-25" },
    },
  },
};

export const taskSwaggerPaths = {
  "/api/tasks": {
    get: {
      tags: ["Tasks"],
      summary: "Get tasks (all for admin, own tasks for user)",
      security: [{ bearerAuth: [] }],
      responses: {
        200: { description: "List of tasks" },
        401: { description: "Unauthorized" },
      },
    },
    post: {
      tags: ["Tasks"],
      summary: "Create a new task",
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/TaskCreateRequest" },
          },
        },
      },
      responses: {
        201: { description: "Task created successfully" },
        400: { description: "Validation error" },
        401: { description: "Unauthorized" },
      },
    },
  },
  "/api/tasks/{id}": {
    get: {
      tags: ["Tasks"],
      summary: "Get task by ID",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" } },
      ],
      responses: {
        200: { description: "Task details" },
        403: { description: "Forbidden" },
        404: { description: "Task not found" },
      },
    },
    put: {
      tags: ["Tasks"],
      summary: "Update task by ID",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" } },
      ],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { $ref: "#/components/schemas/TaskCreateRequest" },
          },
        },
      },
      responses: {
        200: { description: "Task updated successfully" },
        400: { description: "Validation error" },
        403: { description: "Forbidden" },
        404: { description: "Task not found" },
      },
    },
    delete: {
      tags: ["Tasks"],
      summary: "Delete task by ID",
      security: [{ bearerAuth: [] }],
      parameters: [
        { name: "id", in: "path", required: true, schema: { type: "integer" } },
      ],
      responses: {
        200: { description: "Task deleted successfully" },
        403: { description: "Forbidden" },
        404: { description: "Task not found" },
      },
    },
  },
};
