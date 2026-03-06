'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Code, Database, Lock, FileCode } from 'lucide-react';

export default function PHPTheory() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <Link 
          href="/course-outline"
          className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Course Outline
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
            <FileCode className="w-12 h-12 text-purple-600 dark:text-purple-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            PHP Theory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Complete theoretical guide to PHP: Hypertext Preprocessor
          </p>
        </motion.div>

        {/* Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What is PHP?</h2>
            </div>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                PHP (PHP: Hypertext Preprocessor) is a widely-used open-source server-side scripting language 
                designed for web development. PHP code is executed on the server, and the result is sent to 
                the client as plain HTML.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                PHP is particularly well-suited for web development because it can:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                <li>Generate dynamic page content</li>
                <li>Create, open, read, write, delete files on the server</li>
                <li>Collect form data and process user input</li>
                <li>Send and receive cookies</li>
                <li>Add, delete, modify data in databases</li>
                <li>Control user access and encrypt data</li>
              </ul>
              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded mt-4">
                <p className="text-sm text-purple-900 dark:text-purple-200">
                  <strong>Key Point:</strong> PHP runs on the server before the HTML is sent to the browser. 
                  The user only sees the final HTML output, not the PHP code.
                </p>
              </div>
            </div>
          </section>

          {/* PHP Syntax */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">PHP Syntax Basics</h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                PHP code is enclosed in special tags and executed on the server:
              </p>
              
              <div className="bg-gray-900 dark:bg-slate-950 p-4 rounded-lg text-white font-mono text-sm">
                <div className="text-pink-400">&lt;?php</div>
                <div className="ml-4 text-gray-300">
                  {'// PHP code goes here'}
                </div>
                <div className="ml-4">
                  <span className="text-yellow-400">echo</span>
                  <span className="text-gray-400"> </span>
                  <span className="text-green-400">&quot;Hello, World!&quot;</span>
                  <span className="text-gray-400">;</span>
                </div>
                <div className="text-pink-400">?&gt;</div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Opening Tag</h4>
                  <code className="text-sm">&lt;?php</code>
                  <p className="text-sm text-blue-800 dark:text-blue-300 mt-2">
                    Starts PHP code block
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-green-900 dark:text-green-200 mb-2">Closing Tag</h4>
                  <code className="text-sm">?&gt;</code>
                  <p className="text-sm text-green-800 dark:text-green-300 mt-2">
                    Ends PHP code block (optional at end of file)
                  </p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-yellow-900 dark:text-yellow-200 mb-2">Statements</h4>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300">
                    End with semicolon (;)
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-900 dark:text-purple-200 mb-2">Comments</h4>
                  <p className="text-sm text-purple-800 dark:text-purple-300">
                    {'// single line or /* multi-line */'}/
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Variables & Data Types */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Variables & Data Types</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Variables</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  Variables in PHP start with the $ sign, followed by the variable name:
                </p>
                <div className="bg-gray-900 dark:bg-slate-950 p-4 rounded-lg text-white font-mono text-sm mb-3">
                  <div><span className="text-pink-400">$</span><span className="text-blue-400">name</span> = <span className="text-green-400">&quot;John&quot;</span>;</div>
                  <div><span className="text-pink-400">$</span><span className="text-blue-400">age</span> = <span className="text-yellow-400">25</span>;</div>
                  <div><span className="text-pink-400">$</span><span className="text-blue-400">price</span> = <span className="text-yellow-400">19.99</span>;</div>
                  <div><span className="text-pink-400">$</span><span className="text-blue-400">isActive</span> = <span className="text-purple-400">true</span>;</div>
                </div>
                <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                  <li>Variables are case-sensitive ($name and $Name are different)</li>
                  <li>Variable names start with a letter or underscore</li>
                  <li>Can only contain alphanumeric characters and underscores</li>
                  <li>No type declaration needed (PHP is loosely typed)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Data Types</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">String</h4>
                    <code className="text-sm text-primary-600 dark:text-primary-400">$text = &quot;Hello&quot;;</code>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Sequence of characters</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Integer</h4>
                    <code className="text-sm text-primary-600 dark:text-primary-400">$num = 42;</code>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Whole numbers</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Float</h4>
                    <code className="text-sm text-primary-600 dark:text-primary-400">$price = 9.99;</code>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Decimal numbers</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Boolean</h4>
                    <code className="text-sm text-primary-600 dark:text-primary-400">$flag = true;</code>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">true or false</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Array</h4>
                    <code className="text-sm text-primary-600 dark:text-primary-400">$arr = [1, 2, 3];</code>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Collection of values</p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">NULL</h4>
                    <code className="text-sm text-primary-600 dark:text-primary-400">$var = null;</code>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">No value</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Operators */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Operators</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Arithmetic Operators</h3>
                <div className="space-y-2">
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>+</code> <span className="text-sm">Addition</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>-</code> <span className="text-sm">Subtraction</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>*</code> <span className="text-sm">Multiplication</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>/</code> <span className="text-sm">Division</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>%</code> <span className="text-sm">Modulus</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Comparison Operators</h3>
                <div className="space-y-2">
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>==</code> <span className="text-sm">Equal to</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>===</code> <span className="text-sm">Identical (equal & same type)</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>!=</code> <span className="text-sm">Not equal</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>&lt;</code> <span className="text-sm">Less than</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>&gt;</code> <span className="text-sm">Greater than</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Logical Operators</h3>
                <div className="space-y-2">
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>&&</code> or <code>and</code> <span className="text-sm">AND</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>||</code> or <code>or</code> <span className="text-sm">OR</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>!</code> <span className="text-sm">NOT</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Assignment Operators</h3>
                <div className="space-y-2">
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>=</code> <span className="text-sm">Assign</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>+=</code> <span className="text-sm">Add and assign</span>
                  </div>
                  <div className="flex justify-between bg-gray-50 dark:bg-slate-700 p-2 rounded">
                    <code>.=</code> <span className="text-sm">Concatenate and assign</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Control Structures */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Control Structures</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Conditional Statements</h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">if...else</h4>
                    <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-sm">
                      <div><span className="text-pink-400">if</span> (<span className="text-blue-400">$age</span> &gt;= <span className="text-yellow-400">18</span>) {'{'}</div>
                      <div className="ml-4"><span className="text-yellow-400">echo</span> <span className="text-green-400">&quot;Adult&quot;</span>;</div>
                      <div>{'}'} <span className="text-pink-400">else</span> {'{'}</div>
                      <div className="ml-4"><span className="text-yellow-400">echo</span> <span className="text-green-400">&quot;Minor&quot;</span>;</div>
                      <div>{'}'}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">switch</h4>
                    <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-sm">
                      <div><span className="text-pink-400">switch</span> (<span className="text-blue-400">$day</span>) {'{'}</div>
                      <div className="ml-4"><span className="text-pink-400">case</span> <span className="text-green-400">&quot;Monday&quot;</span>:</div>
                      <div className="ml-8"><span className="text-yellow-400">echo</span> <span className="text-green-400">&quot;Start of week&quot;</span>;</div>
                      <div className="ml-8"><span className="text-pink-400">break</span>;</div>
                      <div className="ml-4"><span className="text-pink-400">default</span>:</div>
                      <div className="ml-8"><span className="text-yellow-400">echo</span> <span className="text-green-400">&quot;Other day&quot;</span>;</div>
                      <div>{'}'}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Loops</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">for loop</h4>
                    <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                      <div><span className="text-pink-400">for</span> (<span className="text-blue-400">$i</span>=<span className="text-yellow-400">0</span>; <span className="text-blue-400">$i</span>&lt;<span className="text-yellow-400">5</span>; <span className="text-blue-400">$i</span>++) {'{'}</div>
                      <div className="ml-4"><span className="text-yellow-400">echo</span> <span className="text-blue-400">$i</span>;</div>
                      <div>{'}'}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">while loop</h4>
                    <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                      <div><span className="text-pink-400">while</span> (<span className="text-blue-400">$i</span> &lt; <span className="text-yellow-400">5</span>) {'{'}</div>
                      <div className="ml-4"><span className="text-yellow-400">echo</span> <span className="text-blue-400">$i</span>;</div>
                      <div className="ml-4"><span className="text-blue-400">$i</span>++;</div>
                      <div>{'}'}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">foreach loop</h4>
                    <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                      <div><span className="text-pink-400">foreach</span> (<span className="text-blue-400">$array</span> <span className="text-pink-400">as</span> <span className="text-blue-400">$value</span>) {'{'}</div>
                      <div className="ml-4"><span className="text-yellow-400">echo</span> <span className="text-blue-400">$value</span>;</div>
                      <div>{'}'}</div>
                    </div>
                  </div>

                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">do...while loop</h4>
                    <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                      <div><span className="text-pink-400">do</span> {'{'}</div>
                      <div className="ml-4"><span className="text-yellow-400">echo</span> <span className="text-blue-400">$i</span>;</div>
                      <div className="ml-4"><span className="text-blue-400">$i</span>++;</div>
                      <div>{'}'} <span className="text-pink-400">while</span> (<span className="text-blue-400">$i</span> &lt; <span className="text-yellow-400">5</span>);</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Functions */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Functions</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300">
                Functions are reusable blocks of code that perform specific tasks:
              </p>

              <div className="bg-gray-900 dark:bg-slate-950 p-4 rounded-lg text-white font-mono text-sm">
                <div><span className="text-pink-400">function</span> <span className="text-blue-400">greet</span>(<span className="text-yellow-400">$name</span>) {'{'}</div>
                <div className="ml-4"><span className="text-pink-400">return</span> <span className="text-green-400">&quot;Hello, &quot;</span> . <span className="text-yellow-400">$name</span>;</div>
                <div>{'}'}</div>
                <div className="mt-2"><span className="text-gray-400">{'// Call the function'}</span></div>
                <div><span className="text-yellow-400">echo</span> <span className="text-blue-400">greet</span>(<span className="text-green-400">&quot;John&quot;</span>);</div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Function Declaration</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Use <code>function</code> keyword followed by name and parameters
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-green-900 dark:text-green-200 mb-2">Return Values</h4>
                  <p className="text-sm text-green-800 dark:text-green-300">
                    Use <code>return</code> to send data back to caller
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-900 dark:text-purple-200 mb-2">Default Parameters</h4>
                  <p className="text-sm text-purple-800 dark:text-purple-300">
                    <code>function test($a = 5) {'{}'}</code>
                  </p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-orange-900 dark:text-orange-200 mb-2">Variable Arguments</h4>
                  <p className="text-sm text-orange-800 dark:text-orange-300">
                    Use <code>...$args</code> for variable number of arguments
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Arrays */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Arrays</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300">
                Arrays store multiple values in a single variable. PHP supports indexed and associative arrays:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Indexed Array</h4>
                  <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                    <div><span className="text-blue-400">$fruits</span> = [<span className="text-green-400">&quot;Apple&quot;</span>, <span className="text-green-400">&quot;Banana&quot;</span>];</div>
                    <div><span className="text-yellow-400">echo</span> <span className="text-blue-400">$fruits</span>[<span className="text-yellow-400">0</span>]; <span className="text-gray-400">{'// Apple'}</span></div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Associative Array</h4>
                  <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                    <div><span className="text-blue-400">$person</span> = [<span className="text-green-400">&quot;name&quot;</span>=&gt;<span className="text-green-400">&quot;John&quot;</span>];</div>
                    <div><span className="text-yellow-400">echo</span> <span className="text-blue-400">$person</span>[<span className="text-green-400">&quot;name&quot;</span>];</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 mt-4">Common Array Functions</h4>
                <div className="grid md:grid-cols-3 gap-2">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                    <code>count($array)</code> - Get array length
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                    <code>array_push()</code> - Add to end
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                    <code>array_pop()</code> - Remove from end
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                    <code>in_array()</code> - Check if exists
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                    <code>array_merge()</code> - Combine arrays
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                    <code>sort()</code> - Sort array
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Superglobals */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">PHP Superglobals</h2>
            <div className="space-y-3">
              <p className="text-gray-700 dark:text-gray-300">
                Superglobals are built-in variables always available in all scopes:
              </p>

              <div className="space-y-2">
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_GET</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Collects data from URL query parameters (e.g., page.php?name=John)
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_POST</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Collects data from HTML forms submitted with POST method
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_REQUEST</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Contains data from $_GET, $_POST, and $_COOKIE
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_SERVER</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Server and execution environment information
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_SESSION</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Session variables for storing user data across pages
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_COOKIE</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    HTTP cookies sent to the script by the browser
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <code className="text-primary-600 dark:text-primary-400 font-bold">$_FILES</code>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    Information about uploaded files
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Form Handling */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Form Handling</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300">
                PHP can collect and process data submitted through HTML forms:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">HTML Form (GET)</h4>
                  <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                    <div>&lt;<span className="text-pink-400">form</span> <span className="text-blue-400">method</span>=<span className="text-green-400">&quot;get&quot;</span>&gt;</div>
                    <div className="ml-4">&lt;<span className="text-pink-400">input</span> <span className="text-blue-400">name</span>=<span className="text-green-400">&quot;username&quot;</span>&gt;</div>
                    <div className="ml-4">&lt;<span className="text-pink-400">button</span>&gt;Submit&lt;/<span className="text-pink-400">button</span>&gt;</div>
                    <div>&lt;/<span className="text-pink-400">form</span>&gt;</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">PHP Processing</h4>
                  <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                    <div><span className="text-blue-400">$username</span> = <span className="text-blue-400">$_GET</span>[<span className="text-green-400">&quot;username&quot;</span>];</div>
                    <div><span className="text-yellow-400">echo</span> <span className="text-green-400">&quot;Hello &quot;</span> . <span className="text-blue-400">$username</span>;</div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded mt-4">
                <p className="text-sm text-yellow-900 dark:text-yellow-200">
                  <strong>Security Note:</strong> Always validate and sanitize user input to prevent security vulnerabilities.
                  Use functions like <code>htmlspecialchars()</code>, <code>filter_var()</code>, and prepared statements for database queries.
                </p>
              </div>
            </div>
          </section>

          {/* File Operations */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">File Operations</h2>
            <div className="space-y-3">
              <p className="text-gray-700 dark:text-gray-300">
                PHP can create, read, write, and delete files on the server:
              </p>

              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Reading Files</h4>
                  <code className="text-sm">file_get_contents($filename)</code>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Read entire file into string</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Writing Files</h4>
                  <code className="text-sm">file_put_contents($file, $data)</code>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Write data to file</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Opening Files</h4>
                  <code className="text-sm">fopen($filename, $mode)</code>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Open file (r, w, a modes)</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Deleting Files</h4>
                  <code className="text-sm">unlink($filename)</code>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Delete a file</p>
                </div>
              </div>
            </div>
          </section>

          {/* Database */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Database Integration (MySQL)</h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300">
                PHP commonly works with MySQL databases using MySQLi or PDO:
              </p>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">MySQLi Connection</h4>
                <div className="bg-gray-900 dark:bg-slate-950 p-3 rounded text-white font-mono text-xs">
                  <div><span className="text-blue-400">$conn</span> = <span className="text-pink-400">new</span> <span className="text-yellow-400">mysqli</span>(<span className="text-green-400">&quot;localhost&quot;</span>, <span className="text-green-400">&quot;user&quot;</span>, <span className="text-green-400">&quot;pass&quot;</span>, <span className="text-green-400">&quot;db&quot;</span>);</div>
                  <div className="mt-2"><span className="text-blue-400">$sql</span> = <span className="text-green-400">&quot;SELECT * FROM users&quot;</span>;</div>
                  <div><span className="text-blue-400">$result</span> = <span className="text-blue-400">$conn</span>-&gt;<span className="text-yellow-400">query</span>(<span className="text-blue-400">$sql</span>);</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-3 mt-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                  <strong>SELECT</strong> - Retrieve data
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                  <strong>INSERT</strong> - Add new records
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded">
                  <strong>UPDATE</strong> - Modify existing data
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded">
                  <strong>DELETE</strong> - Remove records
                </div>
              </div>

              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded mt-4">
                <p className="text-sm text-red-900 dark:text-red-200">
                  <strong>Critical:</strong> Always use prepared statements to prevent SQL injection attacks!
                </p>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Security Best Practices</h2>
            </div>
            <div className="space-y-3">
              <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                <h4 className="font-bold text-red-900 dark:text-red-200 mb-2">SQL Injection Prevention</h4>
                <p className="text-sm text-red-800 dark:text-red-300">
                  Use prepared statements with parameterized queries. Never concatenate user input into SQL queries.
                </p>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                <h4 className="font-bold text-orange-900 dark:text-orange-200 mb-2">XSS Prevention</h4>
                <p className="text-sm text-orange-800 dark:text-orange-300">
                  Use <code>htmlspecialchars()</code> when outputting user data to prevent cross-site scripting.
                </p>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                <h4 className="font-bold text-yellow-900 dark:text-yellow-200 mb-2">Password Security</h4>
                <p className="text-sm text-yellow-800 dark:text-yellow-300">
                  Use <code>password_hash()</code> and <code>password_verify()</code> for secure password handling.
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h4 className="font-bold text-green-900 dark:text-green-200 mb-2">Input Validation</h4>
                <p className="text-sm text-green-800 dark:text-green-300">
                  Validate all user input with <code>filter_var()</code> and appropriate filters.
                </p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Session Security</h4>
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  Use <code>session_regenerate_id()</code> and configure secure session settings.
                </p>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-slate-900 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">PHP Best Practices</h2>
            <ul className="space-y-3">
              {[
                'Use meaningful variable and function names',
                'Follow PSR coding standards (PSR-1, PSR-12)',
                'Always validate and sanitize user input',
                'Use prepared statements for database queries',
                'Enable error reporting during development',
                'Keep sensitive information in environment variables',
                'Use version control (Git) for your projects',
                'Comment your code for better maintainability',
                'Separate business logic from presentation (MVC pattern)',
                'Use composer for dependency management',
                'Keep PHP and libraries up to date',
                'Implement proper error handling with try-catch blocks',
                'Use type declarations for function parameters and return types',
                'Follow the DRY principle (Don\'t Repeat Yourself)',
              ].map((practice, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-yellow-300 font-bold mt-1">✓</span>
                  <span>{practice}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/theory/css"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous: CSS Theory
          </Link>
          <Link 
            href="/course-outline"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Back to Course Outline
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
