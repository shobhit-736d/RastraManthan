import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { UserCheck, PlusCircle, ShieldAlert, CheckCircle, AlertCircle } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('REPORTER');
  const [designation, setDesignation] = useState('');
  const [feedback, setFeedback] = useState(null);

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
        email: email.trim(),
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

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <UserCheck size={22} className="text-rm-red" />
          <span>Staff User Administration (RBAC)</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Manage Super Administrators, Section Editors, and Bureau Reporters.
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
        {/* Provision User Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-rm-border p-5 rounded shadow-sm">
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
              <label className="block font-semibold mb-1">Temporary Initial Password *</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full p-2 border border-rm-border rounded"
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
                <option value="SUPER_ADMIN">SUPER ADMIN (Full system and user access)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Special Correspondent (Defense)"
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

        {/* Users Table (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Staff Member</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Access Controls</th>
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
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleToggleStatus(u)}
                        className={`text-[11px] font-bold px-2 py-1 rounded transition-colors ${
                          u.isActive
                            ? 'text-red-600 hover:bg-red-50'
                            : 'text-green-700 hover:bg-green-50'
                        }`}
                      >
                        {u.isActive ? 'Deactivate' : 'Reactivate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;

