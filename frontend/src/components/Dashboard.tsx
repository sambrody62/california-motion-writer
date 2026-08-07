import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BillingButton } from './billing/BillingButton';
import { motionAPI, profileAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import {
  DocumentTextIcon,
  UserIcon,
  ChatBubbleBottomCenterTextIcon,
  SparklesIcon,
  ArrowRightIcon,
  ShieldExclamationIcon
} from '@heroicons/react/24/outline';
import { DashboardActions } from './DashboardActions';
import { Motion, MotionListItem } from './MotionListItem';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [motions, setMotions] = useState<Motion[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load profile
      try {
        const profileResponse = await profileAPI.get();
        setProfile(profileResponse);
      } catch (profileError) {
        console.log('No profile found, user needs to set up profile');
      }

      // Load motions
      const motionsResponse = await motionAPI.list();
      setMotions(Array.isArray(motionsResponse) ? motionsResponse : []);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const startNewCase = () => {
    if (!profile) {
      navigate('/profile/setup');
      return;
    }
    navigate('/case/intake');
  };

  const handleSignOut = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Family Court Helper
              </h1>
              <p className="mt-1 text-sm text-gray-600">
                Welcome back, {user?.email}
              </p>
            </div>
            <div className="flex space-x-3">
              <BillingButton />
              <button
                onClick={() => navigate('/profile/setup')}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <UserIcon className="h-4 w-4 mr-2" />
                Profile
              </button>
              <button
                onClick={handleSignOut}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Profile Setup Notice */}
        {!profile && (
          <div className="mb-8 bg-yellow-50 border-l-4 border-yellow-400 p-4">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>Complete your profile first:</strong> Set up your profile to auto-fill form information and save time.
                  <button
                    onClick={() => navigate('/profile/setup')}
                    className="ml-2 font-medium underline hover:text-yellow-800"
                  >
                    Set up profile →
                  </button>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-primary-100 p-4 rounded-full">
              <SparklesIcon className="h-12 w-12 text-primary-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Prepare Your California Family Court Documents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose what you need to do, and we'll help you prepare California court forms
            correctly — with plain-language explanations from published court information.
            You make all the decisions.
          </p>

          <button
            onClick={startNewCase}
            className="inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <ChatBubbleBottomCenterTextIcon className="h-6 w-6 mr-3" />
            Start Your Case
            <ArrowRightIcon className="h-5 w-5 ml-2" />
          </button>

          <div className="mt-6">
            <Link
              to="/emergency"
              aria-label="Need emergency protection?"
              className="inline-flex items-center text-sm text-red-600 hover:text-red-800 font-medium underline"
            >
              <ShieldExclamationIcon className="h-4 w-4 mr-1" />
              Need emergency protection?
            </Link>
          </div>
        </div>

        {/* Direct entry points: enforce / respond / request an order */}
        <DashboardActions />

        {/* How It Works */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-primary-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Pick Your Situation</h4>
              <p className="text-gray-600">
                Choose what you need to do from a plain-language menu, with descriptions drawn
                from published California court information.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">2</span>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">Answer Guided Questions</h4>
              <p className="text-gray-600">
                Work through step-by-step questions at your own pace — your answers fill out the
                court forms.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">3</span>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">File Your Forms</h4>
              <p className="text-gray-600">
                We help you fill out the forms correctly and generate ready-to-file PDFs for the court.
              </p>
            </div>
          </div>
        </div>

        {/* Recent Motions */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-4">Your Motions</h2>
          
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : motions.length > 0 ? (
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {motions.map((motion) => (
                  <MotionListItem key={motion.id} motion={motion} />
                ))}
              </ul>
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No motions</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by creating a new motion.</p>
              <div className="mt-6">
                <button
                  onClick={startNewCase}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <ChatBubbleBottomCenterTextIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                  Start Your Case
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};