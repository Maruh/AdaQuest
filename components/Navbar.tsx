import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wallet, Menu, X, Zap, LogOut, User as UserIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { isWalletConnected, walletAddress, connectWallet, disconnectWallet, user, logout } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-ada-300' : 'text-gray-400 hover:text-white';

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-ada-400 to-ada-600 rounded-lg flex items-center justify-center shadow-lg shadow-ada-500/20">
                <Zap className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                AdaQuest
              </span>
            </Link>
            
            {/* Desktop Links - ONLY if user is logged in */}
            {user && (
              <div className="hidden md:block">
                <div className="ml-10 flex items-baseline space-x-4">
                  {user.role === 'Creator' ? (
                    <>
                       <Link to="/creator/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/creator/dashboard')}`}>Creator Dashboard</Link>
                       <Link to="/creator/studio" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/creator/studio')}`}>Studio</Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/dashboard')}`}>Dashboard</Link>
                      <Link to="/courses" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/courses')}`}>Courses</Link>
                      <Link to="/leaderboard" className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/leaderboard')}`}>Leaderboard</Link>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Desktop Wallet & User */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
                <>
                    {/* Wallet Button */}
                    {isWalletConnected ? (
                    <button 
                        onClick={disconnectWallet}
                        className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-slate-700"
                    >
                        <Wallet className="w-4 h-4 text-ada-400" />
                        <span>{user.adaBalance.toFixed(0)} ₳</span>
                    </button>
                    ) : (
                    <button 
                        onClick={connectWallet}
                        className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all border border-slate-700"
                    >
                        <Wallet className="w-4 h-4" />
                        <span>Connect</span>
                    </button>
                    )}

                    {/* Logout Button */}
                    <div className="flex items-center space-x-3 border-l border-slate-700 pl-4">
                        <span className="text-sm text-gray-400">{user.username}</span>
                        <button onClick={logout} className="text-gray-400 hover:text-white" title="Sign Out">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </>
            ) : (
                <Link 
                    to="/auth"
                    className="flex items-center space-x-2 bg-ada-600 hover:bg-ada-500 text-white px-4 py-2 rounded-full text-sm font-medium transition-all shadow-lg shadow-ada-900/20"
                >
                    <UserIcon className="w-4 h-4" />
                    <span>Sign In</span>
                </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-700 focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-800 border-b border-slate-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {user ? (
              <>
                {user.role === 'Creator' ? (
                    <>
                        <Link to="/creator/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Creator Dashboard</Link>
                        <Link to="/creator/studio" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Studio</Link>
                    </>
                ) : (
                    <>
                        <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
                        <Link to="/courses" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Courses</Link>
                        <Link to="/leaderboard" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Leaderboard</Link>
                    </>
                )}
                <div className="pt-4 border-t border-slate-700">
                    <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="block w-full text-left text-red-400 hover:text-red-300 px-3 py-2 rounded-md text-base font-medium">Sign Out</button>
                </div>
              </>
            ) : (
               <div className="pt-4 border-t border-slate-700">
                   <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left text-ada-300 hover:text-white px-3 py-2 rounded-md text-base font-medium">Sign In / Register</Link>
               </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};