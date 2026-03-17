import api from './api';

export const studentService = {
  getAll: (params) => api.get('/students', { params }),
  getById: (id) => api.get(`/students/${id}`),
  create: (data) => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
  addNote: (id, data) => api.post(`/students/${id}/notes`, data),
  togglePTM: (id) => api.patch(`/students/${id}/ptm`),
  getStats: () => api.get('/students/stats'),
  exportAll: () => api.get('/students/export'),
};

export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getTeachers: () => api.get('/admin/teachers'),
  createTeacher: (data) => api.post('/admin/teachers', data),
  deleteTeacher: (id) => api.delete(`/admin/teachers/${id}`),
};
