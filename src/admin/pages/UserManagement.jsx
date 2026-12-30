import { useState, useEffect, useCallback } from "react";
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Check,
  X,
  Loader2,
  Search,
  Crown,
  Eye,
  EyeOff,
  AlertCircle,
  Info,
} from "lucide-react";
import { getUsers, createUser, updateUser, deleteUser } from "../api";
import { useAuth, isAdmin } from "../context/AuthContext";
import {
  PageHeader,
  Table,
  Thead,
  Th,
  Td,
  Tr,
  Btn,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Field,
  FieldLabel,
  inputCls,
  Badge,
  EmptyState,
  ErrorAlert,
  Toast,
} from "../components/ui";

const BRAND = "#447bbb";
const BRAND_DARK = "#2d5a9e";

const ROLE_CONFIG = {
  admin: {
    label: "Admin",
    icon: Crown,
    color: "violet",
    description: "Full access to all features",
  },
  editor: {
    label: "Editor",
    icon: ShieldCheck,
    color: "blue",
    description: "Can manage blogs only",
  },
  viewer: {
    label: "Viewer",
    icon: ShieldAlert,
    color: "slate",
    description: "Read-only access",
  },
};

const PERMISSION_LABELS = {
  blogs: "Blogs",
  contacts: "Contacts",
  hire_requests: "Hire Requests",
  dashboard: "Dashboard",
  notifications: "Notifications",
  jobs: "Jobs",
};

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

const validatePassword = (password) => {
  const errors = [];

  if (!password) {
    errors.push('Password is required');
    return errors;
  }

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (password.length > 128) {
    errors.push('Password must not exceed 128 characters');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }

  // Check for common weak passwords
  const commonPasswords = [
    'password', '12345678', 'qwerty', 'abc123', 'password123',
    'admin', 'letmein', 'welcome', 'monkey', 'dragon'
  ];
  if (commonPasswords.includes(password.toLowerCase())) {
    errors.push('Password is too common, please choose a stronger one');
  }

  return errors;
};

const UserManagement = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "viewer",
    permissions: [],
  });
  const [formError, setFormError] = useState("");
  const [passwordErrors, setPasswordErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getUsers();
      setUsers(data.users || []);
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleAddUser = () => {
    setFormData({ name: "", email: "", password: "", role: "viewer", permissions: [] });
    setFormError("");
    setPasswordErrors([]);
    setShowAddModal(true);
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      permissions: user.permissions || [],
    });
    setFormError("");
    setPasswordErrors([]);
    setShowEditModal(true);
  };

  const handleDeleteUser = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const handleSubmitAdd = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    // Validate password
    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      setPasswordErrors(passwordErrors);
      setFormError("Please fix the password errors before submitting");
      setSubmitting(false);
      return;
    }

    try {
      await createUser({
        ...formData,
        permissions: formData.permissions,
      });
      showToast("success", "User created successfully");
      setShowAddModal(false);
      loadUsers();
    } catch (e) {
      setFormError(e?.response?.data?.message || e.message || "Failed to create user");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitEdit = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    try {
      await updateUser(selectedUser._id, {
        name: formData.name,
        role: formData.role,
        permissions: formData.permissions,
      });
      showToast("success", "User updated successfully");
      setShowEditModal(false);
      loadUsers();
    } catch (e) {
      setFormError(e?.response?.data?.message || e.message || "Failed to update user");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    setSubmitting(true);
    try {
      await deleteUser(selectedUser._id);
      showToast("success", "User deleted successfully");
      setShowDeleteModal(false);
      loadUsers();
    } catch (e) {
      setError(e?.response?.data?.message || e.message || "Failed to delete user");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const query = searchQuery.toLowerCase();
    return (
      u.name?.toLowerCase().includes(query) ||
      u.email?.toLowerCase().includes(query) ||
      u.role?.toLowerCase().includes(query)
    );
  });

  const canDeleteUser = (user) => user._id !== currentUser?._id;

  // Called as a plain function (not rendered as <UserForm />) so React does not
  // remount the form on every keystroke and drop input focus.
  const renderUserForm = ({ isEdit = false, onClose }) => (
    <form onSubmit={isEdit ? handleSubmitEdit : handleSubmitAdd} className="space-y-4">
      <Field label="Name" required>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={inputCls}
          placeholder="Enter full name"
          required
        />
      </Field>

      <Field label="Email" required>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className={inputCls}
          placeholder="Enter email address"
          required
          disabled={isEdit}
        />
      </Field>

      {!isEdit && (
        <Field label="Password" required>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) => {
                setFormData({ ...formData, password: e.target.value });
                setPasswordErrors(validatePassword(e.target.value));
              }}
              className={`${inputCls} pr-10 ${passwordErrors.length > 0 && formData.password ? 'border-red-300 focus:border-red-500' : ''}`}
              placeholder="Enter password"
              required
              minLength={8}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Password Requirements */}
          {formData.password && (
            <div className="mt-2 space-y-1">
              <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Password requirements:
              </div>
              <div className="grid grid-cols-2 gap-1">
                {[
                  { test: formData.password.length >= 8, text: 'At least 8 characters' },
                  { test: formData.password.length <= 128, text: 'Max 128 characters' },
                  { test: /[a-z]/.test(formData.password), text: 'One lowercase letter' },
                  { test: /[A-Z]/.test(formData.password), text: 'One uppercase letter' },
                  { test: /[0-9]/.test(formData.password), text: 'One number' },
                  { test: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password), text: 'One special character' },
                ].map((req, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[10px]">
                    {req.test ? (
                      <Check className="w-3 h-3 text-emerald-500" />
                    ) : (
                      <X className="w-3 h-3 text-slate-300" />
                    )}
                    <span className={req.test ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}>
                      {req.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Password Errors */}
          {passwordErrors.length > 0 && formData.password && (
            <div className="mt-2 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2">
              <ul className="space-y-1">
                {passwordErrors.map((error, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[10px] text-red-600 dark:text-red-400">
                    <X className="w-3 h-3 shrink-0 mt-0.5" />
                    {error}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Common Password Warning */}
          {formData.password && ['password', '12345678', 'qwerty', 'abc123', 'password123', 'admin', 'letmein', 'welcome', 'monkey', 'dragon'].includes(formData.password.toLowerCase()) && (
            <div className="mt-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 px-3 py-2">
              <div className="flex items-start gap-2 text-[10px] text-amber-600 dark:text-amber-400">
                <Info className="w-3 h-3 shrink-0 mt-0.5" />
                <span>This is a common password. Please choose a stronger one.</span>
              </div>
            </div>
          )}
        </Field>
      )}

      <Field label="Role" required>
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          className={inputCls}
          required
        >
          {Object.entries(ROLE_CONFIG)
            .filter(([key]) => key !== "viewer")
            .map(([key, config]) => (
              <option key={key} value={key}>
                {config.label} - {config.description}
              </option>
            ))}
        </select>
      </Field>

      <Field label="Permissions">
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(PERMISSION_LABELS).map(([key, label]) => (
            <label key={key} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.permissions.includes(key)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData({
                      ...formData,
                      permissions: [...formData.permissions, key],
                    });
                  } else {
                    setFormData({
                      ...formData,
                      permissions: formData.permissions.filter((p) => p !== key),
                    });
                  }
                }}
                className="w-4 h-4 rounded border-slate-300 text-[#447bbb] focus:ring-[#447bbb]"
              />
              <span className="text-sm text-slate-700 dark:text-slate-300">{label}</span>
            </label>
          ))}
        </div>
      </Field>

      {formError && (
        <div className="flex items-center gap-2 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-xl px-3 py-2 text-xs">
          <X className="w-4 h-4 shrink-0" />
          {formError}
        </div>
      )}

      {/* Plain row instead of ModalFooter: ModalBody already provides the padding */}
      <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
        <Btn variant="ghost" type="button" onClick={onClose}>
          Cancel
        </Btn>
        <Btn variant="primary" type="submit" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {isEdit ? "Updating..." : "Creating..."}
            </>
          ) : (
            <>
              {isEdit ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {isEdit ? "Update User" : "Create User"}
            </>
          )}
        </Btn>
      </div>
    </form>
  );

  return (
    <div className="space-y-6">
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <PageHeader
        title="User Management"
        subtitle="Manage admin users and their permissions"
      >
        <Btn variant="primary" onClick={handleAddUser}>
          <Plus className="w-4 h-4" />
          Add User
        </Btn>
      </PageHeader>

      <ErrorAlert>{error}</ErrorAlert>

      {/* Security Warning Banner */}
      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 px-4 py-3">
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-[#447bbb] shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Security Best Practices
            </p>
            <ul className="mt-1.5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <li>• Use strong, unique passwords for all admin accounts</li>
              <li>• Assign the minimum required permissions for each role</li>
              <li>• Regularly review and remove inactive user accounts</li>
              <li>• Enable two-factor authentication when available</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search users by name, email, or role..."
          className={`${inputCls} pl-10`}
        />
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-slate-400 text-sm gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Loading users...
        </div>
      ) : filteredUsers.length === 0 ? (
        <EmptyState
          icon={Users}
          title={searchQuery ? "No users found" : "No users yet"}
          subtitle={searchQuery ? "Try a different search term" : "Add your first admin user to get started"}
          action={
            !searchQuery && (
              <Btn variant="primary" onClick={handleAddUser}>
                <Plus className="w-4 h-4" />
                Add First User
              </Btn>
            )
          }
        />
      ) : (
        <Table>
          <Thead>
            <tr>
              <Th>User</Th>
              <Th>Role</Th>
              <Th>Permissions</Th>
              <Th>Created</Th>
              <Th className="text-right">Actions</Th>
            </tr>
          </Thead>
          <tbody>
            {filteredUsers.map((user) => {
              const roleConfig = ROLE_CONFIG[user.role] || ROLE_CONFIG.viewer;
              const RoleIcon = roleConfig.icon;
              const isCurrentUser = user._id === currentUser?._id;

              return (
                <Tr key={user._id} className={isCurrentUser ? "bg-[#eef4fb]/30 dark:bg-[rgba(68,123,187,0.05)]" : ""}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold ${
                          isCurrentUser
                            ? "bg-[#447bbb] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {user.name?.trim()?.[0]?.toUpperCase() || "?"}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {user.name || "Unknown"}
                          {isCurrentUser && (
                            <span className="ml-2 text-[10px] font-semibold text-[#447bbb] dark:text-[#7eb2f0]">
                              (You)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <Badge color={roleConfig.color}>
                      <RoleIcon className="w-3 h-3" />
                      {roleConfig.label}
                    </Badge>
                  </Td>
                  <Td>
                    <div className="flex flex-wrap gap-1.5">
                      {user.permissions?.length > 0 ? (
                        user.permissions.map((perm) => (
                          <span
                            key={perm}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                          >
                            {PERMISSION_LABELS[perm] || perm}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-500">—</span>
                      )}
                    </div>
                  </Td>
                  <Td>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {formatDate(user.createdAt)}
                    </span>
                  </Td>
                  <Td className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Btn
                        variant="icon"
                        size="sm"
                        onClick={() => handleEditUser(user)}
                        title="Edit user"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Btn>
                      {canDeleteUser(user) && (
                        <Btn
                          variant="icon"
                          size="sm"
                          onClick={() => handleDeleteUser(user)}
                          title="Delete user"
                          className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Btn>
                      )}
                    </div>
                  </Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
      )}

      {/* Add User Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)}>
        <ModalHeader
          title="Add New User"
          subtitle="Create a new admin user with specific role and permissions"
          onClose={() => setShowAddModal(false)}
        />
        <ModalBody>
          <div className={showAddModal ? '' : 'hidden'}>
            {/* Security Notice */}
            <div className="mb-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 px-4 py-3">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                    Security Notice
                  </p>
                  <p className="mt-1 text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                    Only create accounts for trusted team members. Admin users have full access to manage content, contacts, and job applications. Ensure strong passwords are used and roles are assigned appropriately.
                  </p>
                </div>
              </div>
            </div>

            {/* Password Requirements Notice */}
            <div className="mb-4 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 px-4 py-3">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">
                    Password Requirements
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-blue-700 dark:text-blue-400">
                    <li>• Minimum 8 characters, maximum 128 characters</li>
                    <li>• At least one uppercase and one lowercase letter</li>
                    <li>• At least one number (0-9)</li>
                    <li>• At least one special character (!@#$%^&*(),.?":{}|&lt;&gt;)</li>
                    <li>• Cannot be a common password (e.g., password, 12345678)</li>
                  </ul>
                </div>
              </div>
            </div>

            {renderUserForm({ onClose: () => setShowAddModal(false) })}
          </div>
        </ModalBody>
      </Modal>

      {/* Edit User Modal */}
      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)}>
        <ModalHeader
          title="Edit User"
          subtitle={selectedUser ? `Update ${selectedUser.name}'s details` : "Edit User"}
          onClose={() => setShowEditModal(false)}
        />
        <ModalBody>
          <div className={showEditModal ? '' : 'hidden'}>
            {/* Security Notice */}
            <div className="mb-4 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 px-4 py-3">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">
                    Permission Guidelines
                  </p>
                  <p className="mt-1 text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
                    Review permissions carefully before updating. Grant only the minimum access needed for the user's role. Changes take effect immediately.
                  </p>
                </div>
              </div>
            </div>

            {selectedUser && renderUserForm({ isEdit: true, onClose: () => setShowEditModal(false) })}
          </div>
        </ModalBody>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <ModalHeader
          title="Delete User"
          subtitle="This action cannot be undone"
          onClose={() => setShowDeleteModal(false)}
        />
        <ModalBody>
          <div className={showDeleteModal ? '' : 'hidden'}>
            {selectedUser && (
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-100 dark:bg-red-500/10 rounded-xl shrink-0">
                    <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 dark:text-white text-base">
                      Are you sure you want to delete <span className="font-semibold text-red-600 dark:text-red-400">{selectedUser.name}</span>?
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      This will permanently remove the user and all their data. This action cannot be undone.
                    </p>
                  </div>
                </div>

                {/* Detailed Warning */}
                <div className="rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 px-4 py-3">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-red-800 dark:text-red-300">
                        Warning: Irreversible Action
                      </p>
                      <ul className="mt-1.5 space-y-1 text-xs text-red-700 dark:text-red-400">
                        <li>• User will lose all access to the admin panel immediately</li>
                        <li>• All user permissions and settings will be permanently deleted</li>
                        <li>• Any content created by this user will remain but cannot be edited by them</li>
                        <li>• This action cannot be reversed</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ModalBody>
        <ModalFooter>
          <div className="flex items-center gap-4">
            <Btn variant="ghost" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Btn>
            <button
              type="button"
              onClick={handleConfirmDelete}
              disabled={submitting}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-red-500/25 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative flex items-center gap-2">
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete User
                  </>
                )}
              </span>
            </button>
          </div>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default UserManagement;