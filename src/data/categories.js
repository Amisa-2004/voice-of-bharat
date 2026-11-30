export const CATEGORIES = [
  { id: 'water', label: 'Water Supply', icon: 'Droplets', color: '#0ea5e9', issue: 'insufficient or unsafe water supply', department: 'Drinking Water & Sanitation Dept.', cluster: 'Water & Drinking Supply Problems' },
  { id: 'roads', label: 'Roads & Infrastructure', icon: 'Route', color: '#f59e0b', issue: 'damaged or unsafe road infrastructure', department: 'Public Works Department', cluster: 'Road & Connectivity Issues' },
  { id: 'health', label: 'Healthcare', icon: 'HeartPulse', color: '#ef4444', issue: 'gaps in healthcare services', department: 'Health & Family Welfare Dept.', cluster: 'Healthcare Access Gaps' },
  { id: 'education', label: 'Education', icon: 'GraduationCap', color: '#8b5cf6', issue: 'shortcomings in school education', department: 'School & Mass Education Dept.', cluster: 'Education Quality & Access' },
  { id: 'agriculture', label: 'Agriculture', icon: 'Wheat', color: '#16a34a', issue: 'inadequate irrigation and farm support', department: 'Agriculture & Farmers Welfare Dept.', cluster: 'Water and Irrigation Problems' },
  { id: 'sanitation', label: 'Sanitation & Waste', icon: 'Trash2', color: '#64748b', issue: 'poor waste and drainage management', department: 'Urban Development Dept.', cluster: 'Waste & Drainage Problems' },
  { id: 'electricity', label: 'Electricity', icon: 'Zap', color: '#eab308', issue: 'unreliable power supply', department: 'Energy Department', cluster: 'Power Supply Reliability' },
  { id: 'safety', label: 'Public Safety', icon: 'ShieldAlert', color: '#e11d48', issue: 'public safety concerns', department: 'Home & Police Department', cluster: 'Community Safety Concerns' },
  { id: 'transport', label: 'Transport', icon: 'Bus', color: '#0d9488', issue: 'inadequate public transport', department: 'Transport Department', cluster: 'Public Transport Gaps' },
  { id: 'other', label: 'Other', icon: 'Landmark', color: '#475569', issue: 'a general civic service issue', department: 'District Administration', cluster: 'General Civic Issues' },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];

export const STATUSES = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];
export const URGENCIES = ['High', 'Medium', 'Low'];
