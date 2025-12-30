'use client';
import { IdTokenClaims, useLogto } from "@logto/react";
import { useEffect, useState } from "react";
import { User, Mail, Shield, Clock, Key, Database, LogOut } from "lucide-react";

export default function Home() {
  const { isAuthenticated, getIdTokenClaims, signOut } = useLogto();
  const [user, setUser] = useState<IdTokenClaims>();

  useEffect(() => {
    (async () => {
      if (isAuthenticated) {
        const claims = await getIdTokenClaims();
        setUser(claims);
      }
    })();
  }, [getIdTokenClaims, isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Shield className="w-16 h-16 mx-auto text-slate-400" />
          <h2 className="text-2xl font-bold text-slate-700">Please Sign In</h2>
          <p className="text-slate-600">You need to be authenticated to view this page</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="text-slate-600">Loading user data...</p>
        </div>
      </div>
    );
  }

  const getIconForKey = (key: string) => {
    if (key.includes('email')) return <Mail className="w-4 h-4" />;
    if (key.includes('sub') || key.includes('id')) return <Key className="w-4 h-4" />;
    if (key.includes('name')) return <User className="w-4 h-4" />;
    if (key.includes('iat') || key.includes('exp') || key.includes('time')) return <Clock className="w-4 h-4" />;
    return <Database className="w-4 h-4" />;
  };

  const formatValue = (value: any) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'number') {
      // Check if it's a timestamp
      if (value > 1000000000 && value < 2000000000) {
        return new Date(value * 1000).toLocaleString();
      }
      return value.toString();
    }
    return JSON.stringify(value, null, 2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-sm text-slate-600">User Profile & Claims</p>
              </div>
            </div>
            <button
              onClick={() => signOut('http://localhost:3000/')}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 mb-8 text-white shadow-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-full">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Welcome back!</h2>
              <p className="text-indigo-100">
                {user.name || user.email || 'User'}
              </p>
            </div>
          </div>
          {user.email && (
            <div className="flex items-center gap-2 text-indigo-100">
              <Mail className="w-4 h-4" />
              <span>{user.email}</span>
            </div>
          )}
        </div>

        {/* User Claims Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
          <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
            <h3 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-600" />
              ID Token Claims
            </h3>
            <p className="text-sm text-slate-600 mt-1">Your authentication token information</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Claim
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {Object.entries(user).map(([key, value], index) => (
                  <tr 
                    key={key} 
                    className={index % 2 === 0 ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/50 hover:bg-slate-50'}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-indigo-600">
                          {getIconForKey(key)}
                        </span>
                        <span className="font-mono text-sm font-medium text-slate-900">
                          {key}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-700 break-all">
                        {formatValue(value)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-6 text-center text-sm text-slate-500">
          <p>This data is retrieved from your ID token claims</p>
        </div>
      </main>
    </div>
  );
}