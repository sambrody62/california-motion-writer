import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DocumentTextIcon, ClockIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';

export interface Motion {
  id: string;
  motion_type: string;
  case_caption: string;
  case_number: string;
  filing_date: string;
  hearing_date: string;
  hearing_time: string;
  status: string;
  created_at: string;
  updated_at: string;
}

const statusColors: { [key: string]: string } = {
  'draft': 'bg-gray-100 text-gray-800',
  'in_progress': 'bg-yellow-100 text-yellow-800',
  'ready_for_review': 'bg-primary-100 text-primary-800',
  'complete': 'bg-green-100 text-green-800',
  'filed': 'bg-success-600 text-white',
};

export const MotionListItem: React.FC<{ motion: Motion }> = ({ motion }) => {
  const navigate = useNavigate();

  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          navigate(`/motion/${motion.id}`);
        }}
        className="block hover:bg-gray-50 px-4 py-4 sm:px-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DocumentTextIcon className="h-8 w-8 text-gray-400" />
            </div>
            <div className="ml-4">
              <div className="text-sm font-medium text-gray-900">
                {motion.case_caption || `${motion.motion_type} Motion`}
              </div>
              <div className="text-sm text-gray-500">
                Case #: {motion.case_number || 'Draft'}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {motion.hearing_date && (
              <div className="flex items-center text-sm text-gray-500">
                <ClockIcon className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                Hearing: {format(new Date(motion.hearing_date), 'MMM d, yyyy')}
              </div>
            )}
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[motion.status] || 'bg-gray-100 text-gray-800'}`}>
              {motion.status.replace('_', ' ')}
            </span>
          </div>
        </div>
        <div className="mt-2 text-sm text-gray-500">
          Last updated: {format(new Date(motion.updated_at), 'MMM d, yyyy h:mm a')}
        </div>
      </a>
      {motion.status === 'ready_for_review' && (
        <div className="px-4 pb-4 sm:px-6">
          <Link
            to={`/motion/${motion.id}/preview`}
            className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-800"
          >
            Ready to review
            <ArrowRightIcon className="h-4 w-4 ml-1" aria-hidden="true" />
          </Link>
        </div>
      )}
    </li>
  );
};
