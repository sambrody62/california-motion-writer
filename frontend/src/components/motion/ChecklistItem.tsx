import React from 'react';

interface ChecklistItemProps {
  id: string;
  label: React.ReactNode;
  checked: boolean;
  onToggle: () => void;
}

export const ChecklistItem: React.FC<ChecklistItemProps> = ({ id, label, checked, onToggle }) => (
  <div className="flex items-start">
    <input
      type="checkbox"
      id={id}
      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
      checked={checked}
      onChange={onToggle}
    />
    <label htmlFor={id} className="ml-3 text-sm text-gray-700 cursor-pointer">
      {label}
    </label>
  </div>
);
