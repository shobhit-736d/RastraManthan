import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { adminService } from '../../services/adminService';
import { KeyRound, User, ShieldCheck, CheckCircle, AlertCircle, Eye, EyeOff } from 'lucide-react';

const PASSWORD_CHECKS = [
  { label: 'At least 8 characters', test: (pw) => pw.length >= 8 },
  { label: 'One uppercase letter (A-Z)', test: (pw) => /[A-Z]/.test(pw) },
  { label: 'One lowercase letter (a-z)', test: (pw) => /[a-z]/.test(pw) },
  { label: 'One number (0-9)', test: (pw) => /[0-9]/.test(pw) },
  { label: 'One special character (!@#$...)', test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const AdminCredentials = () => {
  const { user, updateAuthSession } = useAuth();

  // Profile & Email form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [designation, setDesignation] = useState('');
  const [bio, setBio] = useState('');
  const [emailConfirmPassword, setEmailConfirmPassword] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState(null);

  // Password form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState(null);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setDesignation(user.designation || '');
      setBio(user.bio || '');
    }
  }, [user]);

  const emailHasChanged = Boolean(user && email.trim().toLowerCase() !== (user.email || '').toLowerCase());

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileFeedback(null);

    if (emailHasChanged && !emailConfirmPassword) {
      setProfileFeedback({
        type: 'error',
        text: 'Please enter your current password to confirm changing your login email.',
      });
      return;
    }

    setSavingProfile(true);
    try {
      const payload = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        designation: designation.trim(),
        bio: bio.trim(),
        ...(emailHasChanged ? { currentPassword: emailConfirmPassword } : {}),
      };
      const res = await adminService.updateOwnCredentials(payload);
      updateAuthSession(res.user, res.accessToken);
      setEmailConfirmPassword('');
      setProfileFeedback({
        type: 'success',
        text: res.message || 'Your login email and profile have been updated.',
      });
    } catch (err) {
      setProfileFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update credentials.',
      });
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    setPasswordFeedback(null);

    if (newPassword !== confirmNewPassword) {
      setPasswordFeedback({
        type: 'error',
        text: 'New password and confirmation do not match.',
      });
      return;
    }

    const failedCheck = PASSWORD_CHECKS.find((rule) => !rule.test(newPassword));
    if (failedCheck) {
      setPasswordFeedback({
        type: 'error',
        text: `Password requirement not met: ${failedCheck.label}.`,
      });
      return;
    }

    setSavingPassword(true);
    try {
      const res = await adminService.updateOwnCredentials({
        currentPassword,
        newPassword,
      });
      updateAuthSession(res.user, res.accessToken);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setPasswordFeedback({
        type: 'success',
        text: 'Password changed successfully. Your session has been refreshed.',
      });
    } catch (err) {
      setPasswordFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to change password.',
      });
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16 max-w-5xl">
      {/* Header */}
      <div className="pb-4 border-b border-rm-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
            <KeyRound size={22} className="text-rm-red" />
            <span>My Credentials & Account Security</span>
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Update your login email, display profile, and password securely. Available to Super Admin, Editor, and Reporter accounts.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white border border-rm-border text-xs font-bold text-rm-ink shrink-0">
          <ShieldCheck size={14} className="text-rm-red" />
          <span>Role: {user?.role?.replace('_', ' ')}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Profile & Login Email */}
        <div className="lg:col-span-6 bg-white border border-rm-border p-5 rounded shadow-sm">
          <h2 className="font-serif font-bold text-base text-rm-ink pb-2 mb-4 border-b border-rm-border flex items-center gap-2">
            <User size={16} className="text-rm-red" />
            <span>Login Email & Staff Profile</span>
          </h2>

          {profileFeedback && (
            <div
              className={`mb-4 p-3 rounded text-xs flex items-center gap-2 ${
                profileFeedback.type === 'success'
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}
            >
              {profileFeedback.type === 'success' ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
              <span>{profileFeedback.text}</span>
            </div>
          )}

          <form onSubmit={handleProfileSave} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-rm-ink mb-1">Full Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>

            <div>
              <label className="block font-semibold text-rm-ink mb-1">Login Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-2.5 border border-rm-border rounded font-mono focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>

            {emailHasChanged && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded space-y-1.5">
                <label className="block font-bold text-amber-900">
                  Confirm Current Password to Change Login Email *
                </label>
                <input
                  type="password"
                  value={emailConfirmPassword}
                  onChange={(e) => setEmailConfirmPassword(e.target.value)}
                  placeholder="Enter current password"
                  required
                  className="w-full p-2 border border-amber-300 rounded bg-white"
                />
              </div>
            )}

            <div>
              <label className="block font-semibold text-rm-ink mb-1">Editorial Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                className="w-full p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>

            <div>
              <label className="block font-semibold text-rm-ink mb-1">Short Bio</label>
              <textarea
                rows="3"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={savingProfile}
              className="w-full py-2.5 bg-rm-ink hover:bg-rm-red text-white font-bold rounded transition-colors disabled:opacity-50"
            >
              {savingProfile ? 'Saving...' : 'Save Email & Profile'}
            </button>
          </form>
        </div>

        {/* Right: Password Rotation */}
        <div className="lg:col-span-6 bg-white border border-rm-border p-5 rounded shadow-sm">
          <div className="flex items-center justify-between pb-2 mb-4 border-b border-rm-border">
            <h2 className="font-serif font-bold text-base text-rm-ink flex items-center gap-2">
              <KeyRound size={16} className="text-rm-red" />
              <span>Change Login Password</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowPasswords((p) => !p)}
              className="text-xs font-semibold text-rm-muted hover:text-rm-ink flex items-center gap-1"
            >
              {showPasswords ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showPasswords ? 'Hide' : 'Show'}</span>
            </button>
          </div>

          {passwordFeedback && (
            <div
              className={`mb-4 p-3 rounded text-xs flex items-center gap-2 ${
                passwordFeedback.type === 'success'
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : 'bg-red-50 border border-red-200 text-red-800'
              }`}
            >
              {passwordFeedback.type === 'success' ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
              <span>{passwordFeedback.text}</span>
            </div>
          )}

          <form onSubmit={handlePasswordSave} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-rm-ink mb-1">Current Password *</label>
              <input
                type={showPasswords ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>

            <div>
              <label className="block font-semibold text-rm-ink mb-1">New Strong Password *</label>
              <input
                type={showPasswords ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>

            <div>
              <label className="block font-semibold text-rm-ink mb-1">Confirm New Password *</label>
              <input
                type={showPasswords ? 'text' : 'password'}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
                autoComplete="new-password"
                className="w-full p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>

            {/* Password Policy Checklist */}
            <div className="p-3 bg-rm-bg border border-rm-border rounded space-y-1">
              <p className="font-bold text-[11px] text-rm-ink mb-1">Password Security Requirements:</p>
              {PASSWORD_CHECKS.map((rule) => {
                const ok = rule.test(newPassword);
                return (
                  <div
                    key={rule.label}
                    className={`flex items-center gap-1.5 text-[11px] ${ok ? 'text-green-700 font-semibold' : 'text-rm-muted'}`}
                  >
                    <CheckCircle size={12} className={ok ? 'text-green-600' : 'text-rm-border'} />
                    <span>{rule.label}</span>
                  </div>
                );
              })}
            </div>

            <button
              type="submit"
              disabled={savingPassword}
              className="w-full py-2.5 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors disabled:opacity-50"
            >
              {savingPassword ? 'Updating Password...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminCredentials;
