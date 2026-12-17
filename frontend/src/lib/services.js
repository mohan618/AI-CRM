import api from "./api";

// ==========================================
// AUTHENTICATION SERVICES
// ==========================================

export const authApi = {
  // Login
  login: (data) =>
    api.post("/auth/login", data),

  // Register
  register: (data) =>
    api.post("/auth/register", data),

  // Get logged-in user
  me: () =>
    api.get("/auth/me"),

  // Update profile
  updateProfile: (data) =>
    api.put("/auth/profile", data),

  // Change password
  changePassword: (data) =>
    api.put("/auth/change-password", data),
};

// ==========================================
// LEAD MANAGEMENT SERVICES
// ==========================================

export const leadsApi = {
  // Get all leads
  list: (params) =>
    api.get("/leads", { params }),

  // Get single lead
  get: (id) =>
    api.get(`/leads/${id}`),

  // Create lead
  create: (data) =>
    api.post("/leads", data),

  // Update lead
  update: (id, data) =>
    api.put(`/leads/${id}`, data),

  // Delete lead
  remove: (id) =>
    api.delete(`/leads/${id}`),

  // Bulk delete leads
  bulkDelete: (ids) =>
    api.delete("/leads/bulk", {
      data: { ids },
    }),

  // Update pipeline stage and card ordering
  reorder: (updates) =>
    api.patch("/leads/reorder", {
      updates,
    }),
};

// ==========================================
// CONTACT MANAGEMENT SERVICES
// ==========================================

export const contactsApi = {
  // Get all contacts
  list: (params) =>
    api.get("/contacts", { params }),

  // Get single contact
  get: (id) =>
    api.get(`/contacts/${id}`),

  // Create contact
  create: (data) =>
    api.post("/contacts", data),

  // Update contact
  update: (id, data) =>
    api.put(`/contacts/${id}`, data),

  // Delete contact
  remove: (id) =>
    api.delete(`/contacts/${id}`),
};

// ==========================================
// NOTE MANAGEMENT SERVICES
// ==========================================

export const notesApi = {
  // Get all notes
  list: () =>
    api.get("/notes"),

  // Get single note
  get: (id) =>
    api.get(`/notes/${id}`),

  // Create note
  create: (data) =>
    api.post("/notes", data),

  // Update note
  update: (id, data) =>
    api.put(`/notes/${id}`, data),

  // Delete note
  remove: (id) =>
    api.delete(`/notes/${id}`),
};

// ==========================================
// TASK MANAGEMENT SERVICES
// ==========================================

export const tasksApi = {
  // Get all tasks
  list: () =>
    api.get("/tasks"),

  // Get single task
  get: (id) =>
    api.get(`/tasks/${id}`),

  // Create task
  create: (data) =>
    api.post("/tasks", data),

  // Update task
  update: (id, data) =>
    api.put(`/tasks/${id}`, data),

  // Delete task
  remove: (id) =>
    api.delete(`/tasks/${id}`),
};

// ==========================================
// AI SERVICES
// ==========================================

export const aiApi = {
  // AI configuration status
  status: () =>
    api.get("/ai/status"),

  // AI lead summary and risk assessment
  leadSummary: (data) =>
    api.post("/ai/lead-summary", data, {
      timeout: 35000,
    }),

  // AI email generator
  generateEmail: (data) =>
    api.post("/ai/generate-email", data, {
      timeout: 35000,
    }),

  // AI sales insights
  salesInsights: (data = {}) =>
    api.post("/ai/sales-insights", data, {
      timeout: 35000,
    }),
};

// ==========================================
// DASHBOARD ANALYTICS SERVICES
// ==========================================

export const analyticsApi = {
  // Get dashboard statistics and analytics
  overview: () =>
    api.get("/analytics/overview"),
};