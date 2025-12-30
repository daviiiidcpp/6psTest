'use client';
import { useLogto } from '@logto/react';
import { LogIn, LogOut, Shield, Sparkles } from 'lucide-react';

export default function SignIn() {
  const { signIn, signOut, isAuthenticated } = useLogto();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 border border-gray-100">
          {/* Logo/Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-full">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">
              {isAuthenticated ? 'Welcome Back!' : 'Welcome'}
            </h1>
            <p className="text-gray-600">
              {isAuthenticated
                ? 'You are successfully signed in'
                : 'Sign in to continue to your account'}
            </p>
          </div>

          {/* Status Badge */}
          {isAuthenticated && (
            <div className="flex items-center justify-center gap-2 bg-green-50 text-green-700 py-3 px-4 rounded-lg border border-green-200">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Authenticated</span>
            </div>
          )}

          {/* Action Button */}
          <div className="space-y-4">
            {isAuthenticated ? (
              <button
                onClick={() => signOut('http://localhost:3000/')}
                className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3.5 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => signIn('http://localhost:3000/callback')}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3.5 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <LogIn className="w-5 h-5" />
                Sign In
              </button>
            )}
          </div>

          {/* Footer Info */}
          <div className="pt-4 border-t border-gray-100">
            <p className="text-center text-sm text-gray-500">
              {isAuthenticated
                ? 'Click sign out to end your session'
                : 'Secure authentication powered by Logto'}
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Protected by enterprise-grade security
          </p>
        </div>
      </div>
    </div>
  );
}