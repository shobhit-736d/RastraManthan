import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import {
  UserCheck,
  CheckCircle,
  AlertCircle,
  KeyRound,
  X,
  RefreshCw,
  Eye,
  EyeOff,
} from 'lucide-react';

const generateStrongPassword = () => {
  const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const lower = 'abcdefghijkmnpqrstuvwxyz';
  const digits = '23456789';
  const special = '@#$%&*!';
  const all = upper + lower + digits + special;
  const pick = (s) => s[Math.floor(Math.random() * s.length)];
  const chars = [pick(upper), pick(lower), pick(digits), pick(special)];
  for (let i = 0; i < 8; i++) chars.push(pick(all));
  return chars.sort(() => Math.random() - 0.5).join('');
};

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Provision Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('REPORTER');
  const [designation, setDesignation] = useState('');
  const [feedback, setFeedback] = useState(null);

  // Manage Credentials Modal State (Super Admin special permission)
  const [editingUser, setEditingUser] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editRole, setEditRole] = useState('REPORTER');
  const [editDesignation, setEditDesignation] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);
  const [editNewPassword, setEditNewPassword] = useState('');
  const [showEditPassword, setShowEditPassword] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState('');

  const fetchUsers = () => {
    setLoading(true);
    adminService
      .getUsers()
      .then((res) => {
        setUsers(res.users || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setFeedback(null);

    try {
      await adminService.createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role,
        designation: designation.trim() || 'Correspondent',
      });

      setFeedback({ type: 'success', text: 'Staff account created successfully!' });
      setName('');
      setEmail('');
      setPassword('');
      setDesignation('');
      fetchUsers();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to create user',
      });
    }
  };

  const handleToggleStatus = async (user) => {
    try {
      await adminService.updateUser(user._id, { isActive: !user.isActive });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await adminService.updateUser(userId, { role: newRole });
      fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Role change failed');
    }
  };

  const openManageModal = (u) => {
    setEditingUser(u);
    setEditName(u.name || '');
    setEditEmail(u.email || '');
    setEditRole(u.role || 'REPORTER');
    setEditDesignation(u.designation || '');
    setEditIsActive(Boolean(u.isActive));
    setEditNewPassword('');
    setShowEditPassword(false);
    setEditError('');
  };

  const handleManageSave = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    setEditError('');
    setSavingEdit(true);

    try {
      const payload = {
        name: editName.trim(),
        email: editEmail.trim().toLowerCase(),
        role: editRole,
        designation: editDesignation.trim(),
        isActive: editIsActive,
      };
      if (editNewPassword.trim()) {
        payload.newPassword = editNewPassword.trim();
      }

      const res = await adminService.updateUser(editingUser._id, payload);
      setFeedback({
        type: 'success',
        text: res.message || `Updated credentials for ${editEmail}`,
      });
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      setEditError(err.response?.data?.message || 'Failed to update staff credentials.');
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <UserCheck size={22} className="text-rm-red" />
          <span>Staff & Credential Administration (Super Admin)</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Provision staff accounts and manage login emails, passwords, roles, and access for all Editors, Reporters, and Admins.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Provision User Form (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-rm-border p-5 rounded shadow-sm">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 mb-4 border-b border-rm-border">
            Provision Staff Account
          </h3>

          <form onSubmit={handleCreate} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Full Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Vikramaditya Sharma"
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Official Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vikram@rastramanthan.com"
                required
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold">Strong Initial Password *</label>
                <button
                  type="button"
                  onClick={() => setPassword(generateStrongPassword())}
                  className="text-[10px] font-bold text-rm-red hover:underline flex items-center gap-1"
                >
                  <RefreshCw size={10} />
                  <span>Generate</span>
                </button>
              </div>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 chars, upper, lower, digit, symbol"
                required
                className="w-full p-2 border border-rm-border rounded font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Editorial Role *</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-2 border border-rm-border rounded bg-white"
              >
                <option value="REPORTER">REPORTER (Can write drafts, submit for review)</option>
                <option value="EDITOR">EDITOR (Can review, edit, approve and publish)</option>
                <option value="SUPER_ADMIN">SUPER ADMIN (Full system and credential access)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Special Correspondent"
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors mt-2"
            >
              Provision Account
            </button>
          </form>
        </div>

        {/* Users Table (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Staff Member</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Credential & Access Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rm-border">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-rm-muted">
                    Loading staff accounts...
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u._id} className="hover:bg-rm-bg/60">
                    <td className="p-3">
                      <div className="font-bold text-rm-ink">{u.name}</div>
                      <div className="text-[10px] text-rm-muted font-mono">{u.email}</div>
                      {u.designation && (
                        <div className="text-[10px] text-rm-muted mt-0.5">{u.designation}</div>
                      )}
                    </td>
                    <td className="p-3">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                        className="text-[10px] font-bold p-1 border border-rm-border rounded bg-white"
                      >
                        <option value="REPORTER">REPORTER</option>
                        <option value="EDITOR">EDITOR</option>
                        <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {u.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openManageModal(u)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded bg-rm-bg hover:bg-blue-50 text-blue-700 border border-rm-border transition-colors"
                          title="Manage staff login email, password & role"
                        >
                          <KeyRound size={12} />
                          <span>Manage Credentials</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(u)}
                          className={`text-[11px] font-bold px-2 py-1 rounded transition-colors ${
                            u.isActive
                              ? 'text-red-600 hover:bg-red-50'
                              : 'text-green-700 hover:bg-green-50'
                          }`}
                        >
                          {u.isActive ? 'Deactivate' : 'Reactivate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Super Admin Manage Staff Credentials Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md border border-rm-border overflow-hidden">
            <div className="bg-rm-ink text-white px-5 py-3.5 flex items-center justify-between border-b-2 border-rm-red">
              <div className="flex items-center gap-2">
                <KeyRound size={16} className="text-rm-red" />
                <h3 className="font-serif font-bold text-sm">
                  Manage Credentials ({editingUser.role})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingUser(null)}
                className="text-[#A5A9B0] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleManageSave} className="p-5 space-y-3 text-xs">
              {editError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-800 rounded flex items-center gap-2">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{editError}</span>
                </div>
              )}

              <div>
                <label className="block font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Login Email *</label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  required
                  className="w-full p-2 border border-rm-border rounded font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Role</label>
                  <select
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-full p-2 border border-rm-border rounded bg-white"
                  >
                    <option value="REPORTER">REPORTER</option>
                    <option value="EDITOR">EDITOR</option>
                    <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Account Status</label>
                  <select
                    value={editIsActive ? 'active' : 'disabled'}
                    onChange={(e) => setEditIsActive(e.target.value === 'active')}
                    className="w-full p-2 border border-rm-border rounded bg-white"
                  >
                    <option value="active">Active</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Designation</label>
                <input
                  type="text"
                  value={editDesignation}
                  onChange={(e) => setEditDesignation(e.target.value)}
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold">Reset Password (leave blank to keep current)</label>
                  <button
                    type="button"
                    onClick={() => {
                      setEditNewPassword(generateStrongPassword());
                      setShowEditPassword(true);
                    }}
                    className="text-[10px] font-bold text-rm-red hover:underline flex items-center gap-1"
                  >
                    <RefreshCw size={10} />
                    <span>Generate Strong</span>
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showEditPassword ? 'text' : 'password'}
                    value={editNewPassword}
                    onChange={(e) => setEditNewPassword(e.target.value)}
                    placeholder="Min 8 chars, upper, lower, digit, symbol"
                    className="w-full p-2 pr-8 border border-rm-border rounded font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowEditPassword((p) => !p)}
                    className="absolute right-2 top-2 text-rm-muted hover:text-rm-ink"
                  >
                    {showEditPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-rm-border">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 border border-rm-border rounded text-rm-muted hover:text-rm-ink font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-4 py-2 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded disabled:opacity-50"
                >
                  {savingEdit ? 'Saving...' : 'Save Credentials'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
