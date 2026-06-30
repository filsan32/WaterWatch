"use client"

import { useState, useEffect } from "react"
import api from "../../utils/api"
import toast from "react-hot-toast"
import {
  FiMessageCircle,
  FiTrash2,
  FiAlertTriangle,
  FiX,
  FiSearch,
  FiFilter,
  FiUser,
  FiHeart,
  FiMessageSquare,
  FiEye,
} from "react-icons/fi"

function ForumModeration() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")
  const [selectedPost, setSelectedPost] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [postToDelete, setPostToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchPosts()
  }, [filter])

  const fetchPosts = async () => {
    try {
      const params = filter !== "all" ? { category: filter } : {}
      const response = await api.get("/forum", { params })
      setPosts(response.data)
    } catch (error) {
      toast.error("Failed to fetch posts")
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePost = async () => {
    setDeleting(true)
    try {
      await api.delete(`/admin/forum/${postToDelete._id}`)
      toast.success("Post deleted successfully")
      setPosts(posts.filter((p) => p._id !== postToDelete._id))
      setShowDeleteModal(false)
      setPostToDelete(null)
      if (selectedPost?._id === postToDelete._id) {
        setSelectedPost(null)
      }
    } catch (error) {
      toast.error("Failed to delete post")
    } finally {
      setDeleting(false)
    }
  }

  const getCategoryColor = (cat) => {
    const colors = {
      general: "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
      tips: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      questions: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      announcements: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
      feedback: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
    }
    return colors[cat] || colors.general
  }

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase()) ||
      post.user?.name?.toLowerCase().includes(search.toLowerCase()),
  )

  const stats = {
    total: posts.length,
    general: posts.filter((p) => p.category === "general").length,
    questions: posts.filter((p) => p.category === "questions").length,
    tips: posts.filter((p) => p.category === "tips").length,
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Forum Moderation</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Manage and moderate community posts</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total Posts</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{stats.total}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">General</p>
          <p className="text-2xl font-bold text-slate-600 dark:text-slate-300 mt-1">{stats.general}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-blue-600 dark:text-blue-400">Questions</p>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">{stats.questions}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-green-600 dark:text-green-400">Tips</p>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{stats.tips}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts or users..."
            className="input-field pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          <FiFilter className="w-5 h-5 text-slate-400" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field">
            <option value="all">All Categories</option>
            <option value="general">General</option>
            <option value="questions">Questions</option>
            <option value="tips">Tips & Tricks</option>
            <option value="announcements">Announcements</option>
            <option value="feedback">Feedback</option>
          </select>
        </div>
      </div>

      {/* Posts Table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="card p-12 text-center">
          <FiMessageCircle className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">No posts found</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Post
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Author
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Engagement
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Date
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredPosts.map((post) => (
                  <tr key={post._id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <td className="px-4 py-4">
                      <div className="max-w-xs">
                        <p className="font-medium text-slate-900 dark:text-white truncate">{post.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">{post.content}</p>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                          <FiUser className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                        </div>
                        <span className="text-sm text-slate-900 dark:text-white">{post.user?.name || "Anonymous"}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getCategoryColor(post.category)}`}
                      >
                        {post.category}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <FiHeart className="w-4 h-4" />
                          {post.likes?.length || 0}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiMessageSquare className="w-4 h-4" />
                          {post.commentCount || 0}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-500 dark:text-slate-400">
                      {formatDate(post.createdAt)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedPost(post)}
                          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors text-slate-600 dark:text-slate-400"
                          title="View"
                        >
                          <FiEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setPostToDelete(post)
                            setShowDeleteModal(true)
                          }}
                          className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors text-red-600 dark:text-red-400"
                          title="Delete"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Post Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Post Details</h2>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                <FiX className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                  <FiUser className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{selectedPost.user?.name || "Anonymous"}</p>
                  <p className="text-sm text-slate-500">{formatDate(selectedPost.createdAt)}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{selectedPost.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{selectedPost.content}</p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getCategoryColor(selectedPost.category)}`}
                >
                  {selectedPost.category}
                </span>
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <FiHeart className="w-4 h-4" />
                  {selectedPost.likes?.length || 0} likes
                </span>
                <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <FiMessageSquare className="w-4 h-4" />
                  {selectedPost.commentCount || 0} comments
                </span>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setPostToDelete(selectedPost)
                    setShowDeleteModal(true)
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  <FiTrash2 className="w-5 h-5" />
                  Delete Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-md p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiAlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Delete Post?</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Are you sure you want to delete this post? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false)
                  setPostToDelete(null)
                }}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeletePost}
                disabled={deleting}
                className="flex-1 py-3 px-4 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
              >
                {deleting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <FiTrash2 className="w-5 h-5" />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ForumModeration
