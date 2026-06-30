import React, { useState } from 'react'; 
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

const IssueManagement = () => {
  const queryClient = useQueryClient();
  const [selectedIssue, setSelectedIssue] = useState(null);

  // Get admin token from localStorage
const getAuthHeaders = () => {
  // Try adminToken first, then fallback to token
  const token = localStorage.getItem('adminToken') || localStorage.getItem('token');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

  // Fetch all issues (with admin authentication)
  const { data: issues = [], isLoading } = useQuery({
    queryKey: ['admin-issues'],
    queryFn: async () => {
      try {
        const res = await fetch('http://localhost:5000/api/admin/issues', {
          headers: getAuthHeaders()
        });
        
        if (res.status === 401 || res.status === 403) {
          // Redirect to admin login if unauthorized
          toast.error('Session expired. Please login again.');
          localStorage.removeItem('adminToken');
          // setTimeout(() => {
          //   window.location.href = '/admin/login';
          // }, 1000);
          return [];
        }
        
        const data = await res.json();
        return data.data || [];
      } catch (error) {
        console.error('Error fetching issues:', error);
        toast.error('Failed to fetch issues');
        return [];
      }
    }
  });

  // Update issue status
// Update status mutation - make sure it calls createUserNotification
const updateStatusMutation = useMutation({
  mutationFn: async ({ id, status, adminResponse }) => {
    const res = await fetch(`http://localhost:5000/api/admin/issues/${id}/status`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status, adminResponse })
    });
    return res.json();
  },
  onSuccess: (data, variables) => {
    queryClient.invalidateQueries(['admin-issues']);
    toast.success('Issue updated successfully');
    
    // Create notification for the user (always, not just when there's a response)
    createUserNotification(variables.id, variables.adminResponse, variables.status);
  },
  onError: (error) => {
    console.error('Update error:', error);
    toast.error('Failed to update issue');
  }
});

// FIXED: Function to create notification for user
const createUserNotification = async (issueId, adminResponse, status) => {
  try {
    // First, get the issue details to know which user to notify
    const issueRes = await fetch(`http://localhost:5000/api/admin/issues/${issueId}`, {
      headers: getAuthHeaders()
    });
    const issueData = await issueRes.json();
    
    if (issueData.data && issueData.data.user) {
      const issue = issueData.data;
      const userId = issue.user._id;
      const issueType = issue.issueType || issue.title || 'water';
      
      const notificationData = {
        userId: userId,
        title: getNotificationTitle(status),
        message: getNotificationMessage(status, adminResponse, issueType),
        type: 'issue-update',
        data: { 
          issueId: issueId,
          status: status,
          issueType: issueType
        },
        priority: status === 'resolved' ? 'low' : 'high'
      };
      
      console.log('Sending notification:', notificationData);
      
      // Create notification using the admin endpoint
      const response = await fetch('http://localhost:5000/api/notifications/admin/create', {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(notificationData)
      });
      
      if (response.ok) {
        const result = await response.json();
        console.log('Notification created successfully:', result);
        toast.success('User notified about update');
        
        // Dispatch event for real-time update
        window.dispatchEvent(new CustomEvent('newNotification', { 
          detail: notificationData 
        }));
      } else {
        const errorText = await response.text();
        console.error('Failed to create notification:', errorText);
        // Don't show error to admin - notification failure shouldn't affect issue update
      }
    } else {
      console.warn('No user associated with this issue');
    }
  } catch (error) {
    console.error('Error creating notification:', error);
    // Don't show error to admin - notification failure shouldn't affect issue update
  }
};

// Helper function to generate notification title based on status
const getNotificationTitle = (status) => {
  switch (status) {
    case 'approved':
      return '✅ Issue Approved';
    case 'in-progress':
      return '🚛 Technician Dispatched';
    case 'resolved':
      return '✅ Issue Resolved';
    case 'rejected':
      return '📝 Issue Update';
    default:
      return 'Issue Status Updated';
  }
};

// Helper function to generate notification message
const getNotificationMessage = (status, adminResponse, issueType) => {
  switch (status) {
    case 'approved':
      return `Your ${issueType} issue has been approved. ${adminResponse || 'We will address it shortly.'}`;
    case 'in-progress':
      return `A technician has been dispatched for your ${issueType} issue. ${adminResponse || 'Please expect contact within 24 hours.'}`;
    case 'resolved':
      return `Your ${issueType} issue has been resolved. ${adminResponse || 'Thank you for your patience.'}`;
    case 'rejected':
      return `Your ${issueType} issue requires more information. ${adminResponse || 'Please provide additional details.'}`;
    default:
      return adminResponse || `Your issue status has been updated to ${status}.`;
  }
};

  // Delete issue
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await fetch(`http://localhost:5000/api/admin/issues/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-issues']);
      toast.success('Issue deleted successfully');
    },
    onError: () => toast.error('Failed to delete issue')
  });

  if (isLoading) return (
    <div className="flex justify-center items-center h-64">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading issues...</p>
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin: Issue Management</h1>
    
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-blue-600">Total Issues</p>
          <p className="text-2xl font-bold">{issues.length}</p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-yellow-600">Pending</p>
          <p className="text-2xl font-bold">
            {issues.filter(i => i.status === 'pending').length}
          </p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm text-purple-600">In Progress</p>
          <p className="text-2xl font-bold">
            {issues.filter(i => i.status === 'in-progress').length}
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-600">Resolved</p>
          <p className="text-2xl font-bold">
            {issues.filter(i => i.status === 'resolved').length}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="border p-3 text-left">User</th>
              <th className="border p-3 text-left">Issue Type</th>
              <th className="border p-3 text-left">Description</th>
              <th className="border p-3 text-left">Location</th>
              <th className="border p-3 text-left">Status</th>
              <th className="border p-3 text-left">Priority</th>
              <th className="border p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {issues.map(issue => (
              <tr key={issue._id} className="hover:bg-gray-50">
                <td className="border p-3">
                  <p className="font-medium">{issue.user?.name || 'Unknown User'}</p>
                  {issue.user?.email && (
                    <p className="text-sm text-gray-600">{issue.user.email}</p>
                  )}
                </td>
                <td className="border p-3">{issue.issueType || issue.title}</td>
                <td className="border p-3 max-w-xs truncate">
                  {issue.description}
                </td>
                <td className="border p-3">{issue.location || 'N/A'}</td>
                <td className="border p-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    issue.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    issue.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                    issue.status === 'resolved' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {issue.status}
                  </span>
                </td>
                <td className="border p-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    issue.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                    issue.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                    issue.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {issue.priority}
                  </span>
                </td>
                <td className="border p-3">
                  <div className="flex flex-col space-y-2">
                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                      onClick={() => setSelectedIssue(issue)}
                    >
                      View/Respond
                    </button>
                    <button
                      onClick={() => deleteMutation.mutate(issue._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedIssue && (
        <div className="fixed inset-0  bg-opacity-50 flex justify-center items-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-lg">
            <h2 className="text-xl font-bold mb-4">{selectedIssue.title}</h2>
            
            <div className="space-y-3 mb-4">
              <p><span className="font-medium">Type:</span> {selectedIssue.issueType}</p>
              <p><span className="font-medium">Description:</span> {selectedIssue.description}</p>
              <p><span className="font-medium">Location:</span> {selectedIssue.location || 'Not specified'}</p>
              <p><span className="font-medium">Reported by:</span> {selectedIssue.user?.name}</p>
              <p><span className="font-medium">Email:</span> {selectedIssue.user?.email}</p>
              <p><span className="font-medium">Reported on:</span> {new Date(selectedIssue.createdAt).toLocaleString()}</p>
            </div>

            {selectedIssue.photos && selectedIssue.photos.length > 0 && (
              <div className="mb-4">
                <p className="font-medium mb-2">Photos:</p>
                <div className="flex space-x-2 overflow-x-auto">
                  {selectedIssue.photos.map((photo, index) => (
                    <img
                      key={index}
                      src={`http://localhost:5000${photo.url}`}
                      alt={`Issue ${index + 1}`}
                      className="h-32 object-cover rounded"
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <select
                value={selectedIssue.status}
                onChange={(e) => setSelectedIssue({ ...selectedIssue, status: e.target.value })}
                className="w-full border rounded p-2"
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>

              <textarea
                placeholder="Admin response or notes..."
                value={selectedIssue.adminResponse || selectedIssue.technicianNotes || ''}
                onChange={(e) => setSelectedIssue({ ...selectedIssue, adminResponse: e.target.value })}
                className="w-full border rounded p-2"
                rows={3}
              />

              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => {
                    updateStatusMutation.mutate({
                      id: selectedIssue._id,
                      status: selectedIssue.status,
                      adminResponse: selectedIssue.adminResponse
                    });
                    setSelectedIssue(null);
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setSelectedIssue(null)}
                  className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {issues.length === 0 && !isLoading && (
        <div className="text-center py-12">
          <p className="text-gray-500">No issues reported yet.</p>
        </div>
      )}
    </div>
  );
};

export default IssueManagement;


// import React, { useState } from 'react'; 
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import toast from 'react-hot-toast';

// const IssueManagement = () => {
//   const queryClient = useQueryClient();
//   const [selectedIssue, setSelectedIssue] = useState(null);

//   // Get admin token from localStorage
//   const getAuthHeaders = () => {
//     const token = localStorage.getItem('adminToken');
//     return {
//       'Authorization': `Bearer ${token}`,
//       'Content-Type': 'application/json'
//     };
//   };

//   // Fetch all issues (with admin authentication)
//   const { data: issues = [], isLoading } = useQuery({
//     queryKey: ['admin-issues'],
//     queryFn: async () => {
//       try {
//         const res = await fetch('http://localhost:5000/api/admin/issues', {
//           headers: getAuthHeaders()
//         });
        
//         if (res.status === 401 || res.status === 403) {
//           toast.error('Session expired. Please login again.');
//           localStorage.removeItem('adminToken');
//           setTimeout(() => {
//             window.location.href = '/admin/login';
//           }, 1000);
//           return [];
//         }
        
//         const data = await res.json();
//         return data.data || [];
//       } catch (error) {
//         console.error('Error fetching issues:', error);
//         toast.error('Failed to fetch issues');
//         return [];
//       }
//     }
//   });

//   // Helper function to generate notification title based on status
//   const getNotificationTitle = (status) => {
//     switch (status) {
//       case 'approved':
//         return '✅ Help is on the way!';
//       case 'in-progress':
//         return '🚛 Technician Dispatched';
//       case 'resolved':
//         return '✅ Issue Resolved';
//       case 'rejected':
//         return '📝 Issue Review Update';
//       default:
//         return '📢 Issue Status Updated';
//     }
//   };

// // In IssueManagement.jsx - the createUserNotification function is correct
// const createUserNotification = async (issueId, adminResponse, status) => {
//   try {
//     const issueRes = await fetch(`http://localhost:5000/api/admin/issues/${issueId}`, {
//       headers: getAuthHeaders()
//     });
//     const issueData = await issueRes.json();
    
//     if (issueData.data && issueData.data.user) {
//       // Make sure this endpoint exists and is protected
//       const response = await fetch('http://localhost:5000/api/notifications/admin/create', {
//         method: 'POST',
//         headers: getAuthHeaders(),
//         body: JSON.stringify({
//           userId: issueData.data.user._id,  // Make sure this is the correct field name
//           title: getNotificationTitle(status),
//           message: adminResponse,
//           type: 'issue-update',
//           data: { issueId },
//           priority: 'high'
//         })
//       });
      
//       if (response.ok) {
//         const result = await response.json();
//         console.log('Notification created successfully:', result);
//         toast.success('User notified about update');
//       } else {
//         const errorText = await response.text();
//         console.error('Failed to create notification:', errorText);
//         toast.error('Issue updated but notification failed');
//       }
//     } else {
//       console.warn('No user associated with this issue');
//     }
//   } catch (error) {
//     console.error('Error creating notification:', error);
//     // Don't show error to admin - notification failure shouldn't affect issue update
//   }
// };

//   // Update issue status AND create notification
//   const updateStatusMutation = useMutation({
//     mutationFn: async ({ id, status, adminResponse }) => {
//       const res = await fetch(`http://localhost:5000/api/admin/issues/${id}/status`, {
//         method: 'PATCH',
//         headers: getAuthHeaders(),
//         body: JSON.stringify({ status, adminResponse })
//       });
//       return res.json();
//     },
//     onSuccess: (data, variables) => {
//       queryClient.invalidateQueries(['admin-issues']);
//       toast.success('Issue updated successfully');
      
//       // Create notification for the user
//       if (variables.adminResponse && variables.adminResponse.trim() !== '') {
//         createUserNotification(variables.id, variables.adminResponse, variables.status);
//       }
//     },
//     onError: () => toast.error('Failed to update issue')
//   });

//   // Delete issue
//   const deleteMutation = useMutation({
//     mutationFn: async (id) => {
//       await fetch(`http://localhost:5000/api/admin/issues/${id}`, {
//         method: "DELETE",
//         headers: getAuthHeaders()
//       });
//     },
//     onSuccess: () => {
//       queryClient.invalidateQueries(['admin-issues']);
//       toast.success('Issue deleted successfully');
//     },
//     onError: () => toast.error('Failed to delete issue')
//   });

//   if (isLoading) return (
//     <div className="flex justify-center items-center h-64">
//       <div className="text-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
//         <p className="mt-2 text-gray-600">Loading issues...</p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="p-6 bg-white rounded shadow">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Admin: Issue Management</h1>
//       </div>

//       {/* Statistics Summary */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//         <div className="bg-blue-50 p-4 rounded-lg">
//           <p className="text-sm text-blue-600">Total Issues</p>
//           <p className="text-2xl font-bold">{issues.length}</p>
//         </div>
//         <div className="bg-yellow-50 p-4 rounded-lg">
//           <p className="text-sm text-yellow-600">Pending</p>
//           <p className="text-2xl font-bold">
//             {issues.filter(i => i.status === 'pending').length}
//           </p>
//         </div>
//         <div className="bg-purple-50 p-4 rounded-lg">
//           <p className="text-sm text-purple-600">In Progress</p>
//           <p className="text-2xl font-bold">
//             {issues.filter(i => i.status === 'in-progress').length}
//           </p>
//         </div>
//         <div className="bg-green-50 p-4 rounded-lg">
//           <p className="text-sm text-green-600">Resolved</p>
//           <p className="text-2xl font-bold">
//             {issues.filter(i => i.status === 'resolved').length}
//           </p>
//         </div>
//       </div>

//       <div className="overflow-x-auto">
//         <table className="w-full border-collapse border border-gray-200">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="border p-3 text-left">User</th>
//               <th className="border p-3 text-left">Issue Type</th>
//               <th className="border p-3 text-left">Description</th>
//               <th className="border p-3 text-left">Location</th>
//               <th className="border p-3 text-left">Status</th>
//               <th className="border p-3 text-left">Priority</th>
//               <th className="border p-3 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {issues.map(issue => (
//               <tr key={issue._id} className="hover:bg-gray-50">
//                 <td className="border p-3">
//                   <p className="font-medium">{issue.user?.name || 'Unknown User'}</p>
//                   {issue.user?.email && (
//                     <p className="text-sm text-gray-600">{issue.user.email}</p>
//                   )}
//                 </td>
//                 <td className="border p-3">{issue.issueType || issue.title}</td>
//                 <td className="border p-3 max-w-xs truncate">
//                   {issue.description}
//                 </td>
//                 <td className="border p-3">{issue.location || 'N/A'}</td>
//                 <td className="border p-3">
//                   <span className={`px-2 py-1 rounded text-xs font-medium ${
//                     issue.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
//                     issue.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
//                     issue.status === 'resolved' ? 'bg-green-100 text-green-800' :
//                     'bg-gray-100 text-gray-800'
//                   }`}>
//                     {issue.status}
//                   </span>
//                 </td>
//                 <td className="border p-3">
//                   <span className={`px-2 py-1 rounded text-xs font-medium ${
//                     issue.priority === 'urgent' ? 'bg-red-100 text-red-800' :
//                     issue.priority === 'high' ? 'bg-orange-100 text-orange-800' :
//                     issue.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
//                     'bg-green-100 text-green-800'
//                   }`}>
//                     {issue.priority}
//                   </span>
//                 </td>
//                 <td className="border p-3">
//                   <div className="flex flex-col space-y-2">
//                     <button
//                       className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
//                       onClick={() => setSelectedIssue(issue)}
//                     >
//                       View/Respond
//                     </button>
//                     <button
//                       onClick={() => deleteMutation.mutate(issue._id)}
//                       className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {selectedIssue && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
//           <div className="bg-white p-6 rounded-lg w-full max-w-lg">
//             <h2 className="text-xl font-bold mb-4">{selectedIssue.title}</h2>
            
//             <div className="space-y-3 mb-4">
//               <p><span className="font-medium">Type:</span> {selectedIssue.issueType}</p>
//               <p><span className="font-medium">Description:</span> {selectedIssue.description}</p>
//               <p><span className="font-medium">Location:</span> {selectedIssue.location || 'Not specified'}</p>
//               <p><span className="font-medium">Reported by:</span> {selectedIssue.user?.name}</p>
//               <p><span className="font-medium">Email:</span> {selectedIssue.user?.email}</p>
//               <p><span className="font-medium">Reported on:</span> {new Date(selectedIssue.createdAt).toLocaleString()}</p>
//             </div>

//             {selectedIssue.photos && selectedIssue.photos.length > 0 && (
//               <div className="mb-4">
//                 <p className="font-medium mb-2">Photos:</p>
//                 <div className="flex space-x-2 overflow-x-auto">
//                   {selectedIssue.photos.map((photo, index) => (
//                     <img
//                       key={index}
//                       src={`http://localhost:5000${photo.url}`}
//                       alt={`Issue ${index + 1}`}
//                       className="h-32 object-cover rounded"
//                     />
//                   ))}
//                 </div>
//               </div>
//             )}

//             <div className="space-y-3">
//               <select
//                 value={selectedIssue.status}
//                 onChange={(e) => setSelectedIssue({ ...selectedIssue, status: e.target.value })}
//                 className="w-full border rounded p-2"
//               >
//                 <option value="pending">Pending</option>
//                 <option value="approved">Approved</option>
//                 <option value="in-progress">In Progress</option>
//                 <option value="resolved">Resolved</option>
//                 <option value="rejected">Rejected</option>
//               </select>

//               <textarea
//                 placeholder="Admin response or notes..."
//                 value={selectedIssue.adminResponse || selectedIssue.technicianNotes || ''}
//                 onChange={(e) => setSelectedIssue({ ...selectedIssue, adminResponse: e.target.value })}
//                 className="w-full border rounded p-2"
//                 rows={3}
//               />

//               <div className="flex justify-end space-x-2">
//                 <button
//                   onClick={() => {
//                     updateStatusMutation.mutate({
//                       id: selectedIssue._id,
//                       status: selectedIssue.status,
//                       adminResponse: selectedIssue.adminResponse
//                     });
//                     setSelectedIssue(null);
//                   }}
//                   className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
//                 >
//                   Save Changes
//                 </button>
//                 <button
//                   onClick={() => setSelectedIssue(null)}
//                   className="border border-gray-300 hover:bg-gray-50 px-4 py-2 rounded"
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {issues.length === 0 && !isLoading && (
//         <div className="text-center py-12">
//           <p className="text-gray-500">No issues reported yet.</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default IssueManagement;