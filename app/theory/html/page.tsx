'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Code, FileText, Layout, List, Table2, FormInput } from 'lucide-react';

export default function HTMLTheory() {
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
          <div className="inline-block p-4 bg-orange-100 dark:bg-orange-900/30 rounded-full mb-4">
            <Code className="w-12 h-12 text-orange-600 dark:text-orange-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            HTML Theory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Complete theoretical guide to HyperText Markup Language
          </p>
        </motion.div>

        {/* Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What is HTML?</h2>
            </div>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                HTML (HyperText Markup Language) is the standard markup language for creating web pages and web applications. 
                It was created by Tim Berners-Lee in 1991 and has evolved through several versions, with HTML5 being the current standard.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                HTML describes the structure and content of a webpage using a series of elements (tags). These elements tell 
                browsers how to display the content, creating everything from simple text to complex layouts.
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded mt-4">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  <strong>Key Point:</strong> HTML is NOT a programming language - it&apos;s a markup language. 
                  It describes structure and content, not logic or behavior.
                </p>
              </div>
            </div>
          </section>

          {/* HTML Structure */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Layout className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">HTML Document Structure</h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Every HTML document follows a standard structure with specific components:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">&lt;!DOCTYPE html&gt;</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Declares the document type and HTML version. Required at the very beginning of every HTML document.
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">&lt;html&gt;</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    The root element that contains all other HTML elements. Usually includes a lang attribute (e.g., lang=&quot;en&quot;).
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">&lt;head&gt;</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Contains metadata, title, links to stylesheets, and scripts. Content here is not displayed on the page.
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">&lt;body&gt;</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Contains all visible content including text, images, links, tables, lists, etc.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* HTML Elements */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">HTML Elements & Tags</h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                HTML elements are the building blocks of web pages. An element typically consists of:
              </p>
              
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 ml-4">
                <li><strong>Opening tag:</strong> &lt;tagname&gt;</li>
                <li><strong>Content:</strong> The content between tags</li>
                <li><strong>Closing tag:</strong> &lt;/tagname&gt;</li>
              </ul>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded mt-4">
                <p className="text-sm text-yellow-900 dark:text-yellow-200">
                  <strong>Note:</strong> Some elements are self-closing (void elements) like &lt;img&gt;, &lt;br&gt;, &lt;hr&gt;, &lt;input&gt;.
                  They don&apos;t have closing tags.
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Attributes</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                  Attributes provide additional information about elements. They are always specified in the opening tag.
                </p>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <p className="text-sm font-mono text-gray-800 dark:text-gray-200">
                    &lt;a href=&quot;https://example.com&quot; target=&quot;_blank&quot;&gt;Link&lt;/a&gt;
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                    Here, &quot;href&quot; and &quot;target&quot; are attributes
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Text Formatting */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Text Formatting Elements</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;h1&gt; to &lt;h6&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Headings (h1 is largest, h6 is smallest)</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;p&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Paragraph of text</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;strong&gt; or &lt;b&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Bold text (strong has semantic meaning)</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;em&gt; or &lt;i&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Italic text (em has semantic meaning)</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;br&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Line break</p>
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;hr&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Horizontal rule/divider</p>
                </div>
                <div className="border-l-4 border-indigo-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;mark&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Highlighted text</p>
                </div>
                <div className="border-l-4 border-teal-500 pl-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">&lt;small&gt;</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Smaller text</p>
                </div>
              </div>
            </div>
          </section>

          {/* Lists */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <List className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Lists in HTML</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">1. Unordered Lists (&lt;ul&gt;)</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Used for lists where order doesn&apos;t matter. Items are marked with bullets.
                </p>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">Contains &lt;li&gt; (list item) elements</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. Ordered Lists (&lt;ol&gt;)</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Used for sequential or ranked lists. Items are marked with numbers.
                </p>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">Also contains &lt;li&gt; elements. Can have type attribute (1, A, a, I, i)</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. Description Lists (&lt;dl&gt;)</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  Used for term-definition pairs.
                </p>
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Contains &lt;dt&gt; (term) and &lt;dd&gt; (definition) elements
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Tables */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Table2 className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Tables</h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Tables organize data into rows and columns. Main components:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">&lt;table&gt;</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-300">Container for the entire table</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-green-900 dark:text-green-200 mb-2">&lt;thead&gt;</h4>
                  <p className="text-sm text-green-800 dark:text-green-300">Table header section</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-900 dark:text-purple-200 mb-2">&lt;tbody&gt;</h4>
                  <p className="text-sm text-purple-800 dark:text-purple-300">Table body section</p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-orange-900 dark:text-orange-200 mb-2">&lt;tr&gt;</h4>
                  <p className="text-sm text-orange-800 dark:text-orange-300">Table row</p>
                </div>
                <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-pink-900 dark:text-pink-200 mb-2">&lt;th&gt;</h4>
                  <p className="text-sm text-pink-800 dark:text-pink-300">Table header cell (bold by default)</p>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-indigo-900 dark:text-indigo-200 mb-2">&lt;td&gt;</h4>
                  <p className="text-sm text-indigo-800 dark:text-indigo-300">Table data cell</p>
                </div>
              </div>
            </div>
          </section>

          {/* Forms */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <FormInput className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Forms</h2>
            </div>
            <div className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Forms collect user input and send it to a server for processing. Essential for user interaction.
              </p>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Form Attributes</h3>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <span className="text-primary-600 dark:text-primary-400 font-mono text-sm">action</span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">- URL where form data is sent</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary-600 dark:text-primary-400 font-mono text-sm">method</span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">- HTTP method (GET or POST)</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary-600 dark:text-primary-400 font-mono text-sm">enctype</span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">- How form data is encoded (important for file uploads)</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Common Input Types</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    { type: 'text', desc: 'Single-line text input' },
                    { type: 'password', desc: 'Masked text input' },
                    { type: 'email', desc: 'Email address input' },
                    { type: 'number', desc: 'Numeric input' },
                    { type: 'date', desc: 'Date picker' },
                    { type: 'checkbox', desc: 'Multiple selections' },
                    { type: 'radio', desc: 'Single selection from group' },
                    { type: 'file', desc: 'File upload' },
                    { type: 'submit', desc: 'Form submission button' },
                    { type: 'reset', desc: 'Form reset button' },
                  ].map((input) => (
                    <div key={input.type} className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                      <span className="font-mono text-sm text-primary-600 dark:text-primary-400">{input.type}</span>
                      <span className="text-xs text-gray-600 dark:text-gray-400 ml-2">- {input.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Semantic HTML */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Semantic HTML5</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Semantic elements clearly describe their meaning to both the browser and the developer. 
                They improve accessibility, SEO, and code maintainability.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">&lt;header&gt;</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Introductory content or navigation aids
                  </p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg">
                  <h4 className="font-bold text-green-900 dark:text-green-200 mb-2">&lt;nav&gt;</h4>
                  <p className="text-sm text-green-800 dark:text-green-300">
                    Navigation links section
                  </p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-900 dark:text-purple-200 mb-2">&lt;main&gt;</h4>
                  <p className="text-sm text-purple-800 dark:text-purple-300">
                    Main content (unique to document)
                  </p>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 rounded-lg">
                  <h4 className="font-bold text-orange-900 dark:text-orange-200 mb-2">&lt;article&gt;</h4>
                  <p className="text-sm text-orange-800 dark:text-orange-300">
                    Self-contained, independent content
                  </p>
                </div>
                <div className="bg-gradient-to-r from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 p-4 rounded-lg">
                  <h4 className="font-bold text-pink-900 dark:text-pink-200 mb-2">&lt;section&gt;</h4>
                  <p className="text-sm text-pink-800 dark:text-pink-300">
                    Thematic grouping of content
                  </p>
                </div>
                <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 p-4 rounded-lg">
                  <h4 className="font-bold text-indigo-900 dark:text-indigo-200 mb-2">&lt;aside&gt;</h4>
                  <p className="text-sm text-indigo-800 dark:text-indigo-300">
                    Sidebar or tangentially related content
                  </p>
                </div>
                <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg md:col-span-2">
                  <h4 className="font-bold text-gray-900 dark:text-gray-200 mb-2">&lt;footer&gt;</h4>
                  <p className="text-sm text-gray-800 dark:text-gray-300">
                    Footer for document or section (copyright, links, etc.)
                  </p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded mt-6">
                <p className="text-sm text-green-900 dark:text-green-200">
                  <strong>Benefits:</strong> Better SEO, improved accessibility for screen readers, clearer code structure, 
                  easier maintenance, and better browser understanding of content.
                </p>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-slate-900 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">HTML Best Practices</h2>
            <ul className="space-y-3">
              {[
                'Always include DOCTYPE declaration',
                'Use semantic HTML5 elements for better structure',
                'Provide alt text for all images',
                'Use lowercase for element names and attributes',
                'Always close your tags properly',
                'Indent nested elements for readability',
                'Validate your HTML using W3C validator',
                'Use meaningful IDs and class names',
                'Keep accessibility in mind (ARIA labels, semantic tags)',
                'Separate content (HTML) from presentation (CSS) and behavior (JavaScript)',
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
            href="/course-outline"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Course
          </Link>
          <Link 
            href="/theory/css"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Next: CSS Theory
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
