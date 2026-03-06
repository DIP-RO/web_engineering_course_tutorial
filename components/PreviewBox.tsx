'use client';

import { ReactNode } from 'react';

interface PreviewBoxProps {
  children: ReactNode;
  title?: string;
}

export default function PreviewBox({ children, title }: PreviewBoxProps) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 my-4">
      {title && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 px-4 py-2 border-b border-gray-200 dark:border-gray-700">
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            Live Preview
          </span>
        </div>
      )}
      <div className="bg-white dark:bg-slate-800 p-6">
        {children}
      </div>
    </div>
  );
}
