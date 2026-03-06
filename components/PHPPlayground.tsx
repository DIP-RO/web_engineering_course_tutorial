'use client';

import { useState } from 'react';
import { Play, Info } from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function PHPPlayground() {
  const [phpCode, setPhpCode] = useState(
    `<?php
// PHP Playground
$name = "Student";
$course = "Web Engineering";
$year = 2026;

echo "<h2>Welcome to $course!</h2>";
echo "<p>Hello, $name</p>";
echo "<p>Current Year: $year</p>";

// Array example
$technologies = ["HTML", "CSS", "PHP", "JavaScript"];
echo "<h3>Technologies:</h3>";
echo "<ul>";
foreach ($technologies as $tech) {
    echo "<li>$tech</li>";
}
echo "</ul>";
?>`
  );

  const [output, setOutput] = useState('');
  const [showOutput, setShowOutput] = useState(false);

  const simulatePHP = () => {
    try {
      // This is a simple simulation - actual PHP requires a server
      let simulatedOutput = '';
      
      // Extract PHP code between <?php and ?>
      const phpMatch = phpCode.match(/<\?php([\s\S]*?)\?>/);
      if (!phpMatch) {
        setOutput('<p style="color: red;">Error: No PHP code found. Make sure to wrap code in &lt;?php ?&gt; tags.</p>');
        setShowOutput(true);
        return;
      }

      const code = phpMatch[1];
      
      // Simulate basic PHP echo statements
      const echoMatches = Array.from(code.matchAll(/echo\s+["']([^"']*?)["']\s*;/g));
      for (const match of echoMatches) {
        simulatedOutput += match[1];
      }

      // Simulate variable interpolation in echo
      const varMatches = Array.from(code.matchAll(/echo\s+["']([^"']*?\$\w+[^"']*?)["']\s*;/g));
      for (const match of varMatches) {
        let line = match[1];
        
        // Extract variables from the code
        const nameMatch = code.match(/\$name\s*=\s*["']([^"']+)["']/);
        const courseMatch = code.match(/\$course\s*=\s*["']([^"']+)["']/);
        const yearMatch = code.match(/\$year\s*=\s*(\d+)/);
        
        if (nameMatch) line = line.replace('$name', nameMatch[1]);
        if (courseMatch) line = line.replace('$course', courseMatch[1]);
        if (yearMatch) line = line.replace('$year', yearMatch[1]);
        
        simulatedOutput += line;
      }

      // Simulate array and foreach
      if (code.includes('foreach')) {
        const arrayMatch = code.match(/\$\w+\s*=\s*\[([^\]]+)\]/);
        if (arrayMatch) {
          const items = arrayMatch[1].split(',').map(item => item.trim().replace(/["']/g, ''));
          
          // Check for echo in foreach
          if (code.includes('echo "<li>$tech</li>"')) {
            items.forEach(item => {
              simulatedOutput += `<li>${item}</li>`;
            });
          }
        }
      }

      if (simulatedOutput) {
        setOutput(`<div style="font-family: Arial, sans-serif;">${simulatedOutput}</div>`);
      } else {
        setOutput('<p style="color: orange;">Output will be displayed here. Note: This is a simulation - actual PHP requires a server.</p>');
      }
      
      setShowOutput(true);
    } catch (error) {
      setOutput(`<p style="color: red;">Error: Unable to simulate PHP output. ${error instanceof Error ? error.message : 'Unknown error'}</p>`);
      setShowOutput(true);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Interactive PHP Playground
        </h3>
        <button
          onClick={simulatePHP}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <Play className="w-4 h-4" />
          Run PHP
        </button>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-3 rounded mb-4 flex items-start gap-2">
        <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-blue-900 dark:text-blue-200">
          <strong>Note:</strong> This is a client-side simulation for learning purposes. 
          Real PHP code requires a server environment (Apache/Nginx with PHP installed).
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            PHP Code Editor
          </label>
          <textarea
            value={phpCode}
            onChange={(e) => setPhpCode(e.target.value)}
            className="w-full h-96 p-4 font-mono text-sm bg-gray-50 dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-gray-900 dark:text-gray-100"
            spellCheck={false}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Simulated Output
          </label>
          {showOutput ? (
            <div
              className="w-full h-96 p-4 bg-white dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg overflow-auto"
              dangerouslySetInnerHTML={{ __html: output }}
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 dark:bg-slate-800 border border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400">
              Click &quot;Run PHP&quot; to see the simulated output
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">
          💡 Try These Examples:
        </p>
        <div className="grid md:grid-cols-3 gap-2">
          <button
            onClick={() => setPhpCode(`<?php
// Variables Example
$firstName = "John";
$lastName = "Doe";
$age = 25;

echo "<h2>User Profile</h2>";
echo "<p>Name: $firstName $lastName</p>";
echo "<p>Age: $age years old</p>";
?>`)}
            className="px-3 py-2 bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-900/50 text-purple-900 dark:text-purple-200 rounded text-sm transition-colors"
          >
            Variables
          </button>
          <button
            onClick={() => setPhpCode(`<?php
// Array Example
$fruits = ["Apple", "Banana", "Orange", "Mango"];

echo "<h2>Fruit List</h2>";
echo "<ul>";
foreach ($fruits as $fruit) {
    echo "<li>$fruit</li>";
}
echo "</ul>";
?>`)}
            className="px-3 py-2 bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-900/50 text-purple-900 dark:text-purple-200 rounded text-sm transition-colors"
          >
            Arrays
          </button>
          <button
            onClick={() => setPhpCode(`<?php
// Dynamic Content
$title = "My Blog";
$author = "Jane Smith";
$date = "Feb 26, 2026";

echo "<h1>$title</h1>";
echo "<p>By $author</p>";
echo "<p>Published: $date</p>";
?>`)}
            className="px-3 py-2 bg-purple-100 dark:bg-purple-900/30 hover:bg-purple-200 dark:hover:bg-purple-900/50 text-purple-900 dark:text-purple-200 rounded text-sm transition-colors"
          >
            Dynamic Content
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-gray-600 dark:text-gray-400">
        ⚠️ Limitation: This playground simulates basic PHP echo and variable output. 
        For full PHP functionality (functions, conditionals, database operations), 
        you need a proper PHP server environment like XAMPP, WAMP, or MAMP.
      </p>
    </div>
  );
}
