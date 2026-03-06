'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function HTMLPlayground() {
  const [htmlCode, setHtmlCode] = useState(
    `<!DOCTYPE html>
<html>
<head>
  <title>My Page</title>
</head>
<body>
  <h1>Hello World!</h1>
  <p>This is a paragraph.</p>
</body>
</html>`
  );
  const [showPreview, setShowPreview] = useState(false);

  const runCode = () => {
    setShowPreview(true);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Interactive HTML Playground
        </h3>
        <button
          onClick={runCode}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
        >
          <Play className="w-4 h-4" />
          Run Code
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            HTML Editor
          </label>
          <textarea
            value={htmlCode}
            onChange={(e) => setHtmlCode(e.target.value)}
            className="w-full h-96 p-4 font-mono text-sm bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-gray-900 dark:text-gray-100"
            spellCheck={false}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Preview
          </label>
          {showPreview ? (
            <iframe
              srcDoc={htmlCode}
              title="HTML Preview"
              className="w-full h-96 bg-white border border-gray-300 dark:border-gray-600 rounded-lg"
              sandbox="allow-scripts"
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400">
              Click &quot;Run Code&quot; to see the preview
            </div>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
        💡 Tip: Try modifying the HTML code and click &quot;Run Code&quot; to see the changes!
      </p>
    </div>
  );
}
