import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from '@/utils/Icons';

function BackButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-x-1 mb-2 px-2 py-1 bg-primary text-white text-sm font-semibold rounded-md shadow-sm hover:opacity-90"
    >
      <Icons.angularLeftArrow className="h-3.5 w-3.5" />
      <span>Back</span>
    </button>
  );
}

export default BackButton;
