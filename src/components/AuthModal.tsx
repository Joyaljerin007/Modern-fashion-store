import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('Elena Rostova');
  const [email, setEmail] = useState('elena@fashion.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState<'ROLE_CUSTOMER' | 'ROLE_ADMIN'>('ROLE_CUSTOMER');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const payload = isRegister ? { name, email, password, role } : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Authentication failure');
      } else {
        localStorage.setItem('aura_token', data.token);
        onLoginSuccess(data.user);
        onClose();
      }
    } catch (err) {
      setError('Unable to contact Spring Security authentication service.');
    } finally {
      setIsLoading(false);
    }
  };

  const setDemoCustomer = () => {
    setName('Elena Rostova');
    setEmail('elena@fashion.com');
    setPassword('password123');
    setRole('ROLE_CUSTOMER');
    setIsRegister(false);
  };

  const setDemoAdmin = () => {
    setName('Alexander Ward');
    setEmail('admin@auracouture.com');
    setPassword('admin123');
    setRole('ROLE_ADMIN');
    setIsRegister(false);
  };

  return (
    <div id="auth-modal-backdrop" className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-[#FAF9F6] w-full max-w-md border border-[#E8E4DC] shadow-2xl rounded-none text-[#121214] p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-500 hover:text-black transition-colors"
          aria-label="Close Auth"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-1 pb-4 border-b border-stone-200">
          <span className="font-serif text-2xl tracking-[0.2em] font-semibold uppercase text-black">
            A U R A
          </span>
          <p className="text-xs text-stone-500 uppercase tracking-widest font-mono">
            {isRegister ? 'Create VIP Atelier Profile' : 'Authenticate VIP Session'}
          </p>
        </div>

        {/* One-Click Demo Role Switchers */}
        <div className="mt-4 p-3 bg-stone-100 border border-stone-200 space-y-2">
          <span className="block text-[10px] font-mono uppercase text-stone-500 text-center">
            One-Click Demo Credentials:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={setDemoCustomer}
              className="py-1.5 px-2 bg-white border border-stone-300 text-xs font-mono hover:border-black flex items-center justify-center space-x-1"
            >
              <User className="w-3 h-3 text-stone-600" />
              <span>Customer</span>
            </button>
            <button
              type="button"
              onClick={setDemoAdmin}
              className="py-1.5 px-2 bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-mono font-semibold hover:border-indigo-600 flex items-center justify-center space-x-1"
            >
              <ShieldCheck className="w-3 h-3 text-indigo-700" />
              <span>Admin Role</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-200 text-xs text-rose-700 font-mono">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
          
          {isRegister && (
            <div>
              <label className="block font-mono uppercase text-stone-600 mb-1">Full Legal Name</label>
              <div className="relative">
                <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-stone-300 pl-9 pr-3 py-2 outline-none focus:border-black"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block font-mono uppercase text-stone-600 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-stone-300 pl-9 pr-3 py-2 outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono uppercase text-stone-600 mb-1">Security Password</label>
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-stone-300 pl-9 pr-3 py-2 outline-none focus:border-black font-mono"
              />
            </div>
          </div>

          {isRegister && (
            <div>
              <label className="block font-mono uppercase text-stone-600 mb-1">Account Role Level</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full bg-white border border-stone-300 px-3 py-2 outline-none"
              >
                <option value="ROLE_CUSTOMER">VIP Customer</option>
                <option value="ROLE_ADMIN">Store Administrator</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#121214] text-white hover:bg-black text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 transition-all shadow-md"
          >
            <span>{isLoading ? 'Verifying with Spring Security...' : (isRegister ? 'Complete Registration' : 'Sign In To Atelier')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 text-center text-xs text-stone-500 font-mono">
          {isRegister ? (
            <p>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => setIsRegister(false)}
                className="text-black font-bold underline"
              >
                Sign In
              </button>
            </p>
          ) : (
            <p>
              New client?{' '}
              <button
                type="button"
                onClick={() => setIsRegister(true)}
                className="text-black font-bold underline"
              >
                Create VIP Account
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
