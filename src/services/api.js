import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('placement_token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Handle 401 globally
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('placement_token');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

// ── AUTH ──────────────────────────────────────────────────
export const authAPI = {
    login: (data) => api.post('/auth/login', data),
    register: (data) => api.post('/auth/register', data),
};

// ── STUDENT ───────────────────────────────────────────────
export const studentAPI = {
    getMe: () => api.get('/students/me'),
    updateMe: (data) => api.put('/students/me', data),
    eligibleJobs: () => api.get('/students/me/eligible-jobs'),
    myApplications: () => api.get('/applications/mine'),
    myResults: () => api.get('/results/mine'),
    apply: (company_id) => api.post('/applications', { company_id }),
};

// ── COMPANIES ─────────────────────────────────────────────
export const companyAPI = {
    getAll: (params) => api.get('/companies', { params }),
    getById: (id) => api.get(`/companies/${id}`),
    getMyProfile: () => api.get('/companies/me/profile'),
    postJob: (data) => api.post('/companies', data),
};

// ── RECRUITER ─────────────────────────────────────────────
export const recruiterAPI = {
    getApplicants: () => api.get('/applications/company'),
    updateStatus: (id, status) => api.patch(`/applications/${id}/status`, { status }),
};

// ── ADMIN ─────────────────────────────────────────────────
export const adminAPI = {
    dashboard: () => api.get('/admin/dashboard'),
    getAllStudents: () => api.get('/admin/students'),
    getAllRecruiters: () => api.get('/admin/recruiters'),
    approveRecruiter: (id, approved) => api.patch(`/admin/recruiters/${id}/approve`, { approved }),
    getAllResults: () => api.get('/results'),
};

// ── STATS (Public) ────────────────────────────────────────
export const statsAPI = {
    overview: () => api.get('/stats/overview'),
    salaryTrends: () => api.get('/stats/salary-trends'),
    branchPlacement: () => api.get('/stats/branch-placement'),
    sectors: () => api.get('/stats/sectors'),
};

export default api;
