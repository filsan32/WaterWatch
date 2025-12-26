const MOCK_MODE = true;

import api from './api'; // your axios instance

export const issueAPI = {
reportIssue: async (issueData) => {
if (MOCK_MODE) {
return new Promise(resolve => {
setTimeout(() => {
resolve({
success: true,
message: 'Issue reported successfully!',
issueId: 'ISSUE-' + Date.now(),
data: issueData
});
}, 800);
});
} else {
const res = await api.post('/issues', issueData);
return res.data;
}
},

getAllIssues: async () => {
if (MOCK_MODE) {
return new Promise(resolve => {
setTimeout(() => {
resolve([
{
_id: '1',
title: 'Low water pressure',
issueType: 'low-pressure',
status: 'pending',
ward: '3',
village: 'Sector A',
createdAt: new Date().toISOString(),
priority: 'medium',
description: 'Water pressure low',
reportedBy: 'Ahmed'
},
{
_id: '2',
title: 'Broken pipe',
issueType: 'broken-pipe',
status: 'in_progress',
ward: '5',
village: 'Sector B',
createdAt: new Date().toISOString(),
priority: 'high',
description: 'Pipe leaking',
reportedBy: 'Fatima'
}
]);
}, 1000);
});
} else {
const res = await api.get('/issues');
return res.data.data;
}
},

getUserIssues: async (userId) => {
if (MOCK_MODE) {
return new Promise(resolve => {
setTimeout(() => {
resolve([
{
_id: '1',
title: 'Low water pressure',
description: 'Low for 3 days',
issueType: 'low-pressure',
status: 'pending',
ward: '3',
village: 'Sector A',
priority: 'medium',
createdAt: new Date().toISOString()
}
]);
}, 1000);
});
} else {
const res = await api.get(`/issues/user/${userId}`);
return res.data.data;
}
},

updateIssueStatus: async (id, status) => {
if (MOCK_MODE) {
return new Promise(resolve => {
setTimeout(() => {
resolve({
success: true,
message: `Issue ${id} updated`
});
}, 500);
});
} else {
const res = await api.patch(`/issues/${id}/status`, { status });
return res.data;
}
},

// Update the updateIssueStatus function
updateIssueStatus: async (issueId, status, adminResponse = '') => {
  const response = await fetch(`http://localhost:5000/api/admin/issues/${issueId}/status`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'x-admin': 'true'
    },
    body: JSON.stringify({ status, adminResponse }),
  });
  return response.json();
},
};
