import React, { useState, useContext } from 'react';
import { Scale, User, Shield } from 'lucide-react';
import { UserContext } from '../../context.jsx'; // adjust path
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom';

const LawAwareRoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const { setRole } = useContext(UserContext);  // get from context
  const Navigate = useNavigate();

  const roles = [
    { id: 'lawyer', label: 'Lawyer', icon: Scale, description: 'Legal professional providing legal advice and representation' },
    { id: 'user', label: 'User', icon: User, description: 'Individual seeking legal assistance and consultation' },
    { id: 'police', label: 'Police', icon: Shield, description: 'Law enforcement officer handling legal matters and investigations' }
  ];

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    setRole(roleId);   // save role in context 🚀
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-black p-8 rounded-lg border border-gray-600 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-orange-400 mb-2">⚖️ Law Aware</h1>
          <p className="text-gray-300">Select your role to continue</p>
        </div>

        {/* Roles */}
        <div className="space-y-4">
          {roles.map((role) => {
            const IconComponent = role.icon;
            const isSelected = selectedRole === role.id;

            return (
              <label
                key={role.id}
                className={`block cursor-pointer p-4 rounded-lg border-2 transition-all duration-300 ${
                  isSelected
                    ? 'border-orange-500 bg-orange-600 bg-opacity-20'
                    : 'border-gray-600 hover:border-orange-400 hover:bg-gray-800'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                        isSelected
                          ? 'border-orange-500 bg-orange-500'
                          : 'border-gray-400 bg-transparent'
                      }`}
                    >
                      {isSelected && (
                        <div className="w-2 h-2 bg-black rounded-full"></div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <IconComponent size={20} className={`${isSelected ? 'text-orange-400' : 'text-gray-400'}`} />
                      <span className={`font-semibold ${isSelected ? 'text-orange-400' : 'text-white'}`}>
                        {role.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {role.description}
                    </p>
                  </div>
                </div>

                <input
                  type="radio"
                  name="role"
                  value={role.id}
                  checked={isSelected}
                  onChange={() => handleRoleChange(role.id)}
                  className="sr-only"
                />
              </label>
            );
          })}
        </div>

        {/* Continue Button */}
        <button
          disabled={!selectedRole}
          className={`w-full mt-6 py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
            selectedRole
              ? 'bg-orange-600 hover:bg-orange-700 text-black cursor-pointer transform hover:scale-105'
              : 'bg-gray-700 text-gray-400 cursor-not-allowed'
          }`}
          onClick={() => {
            toast.success(`signUp/login as ${selectedRole}`);
            Navigate('/authpage');
          }}
        >
          Continue as {selectedRole ? selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1) : 'Selected Role'}
        </button>
      </div>
    </div>
  );
};

export default LawAwareRoleSelection;
