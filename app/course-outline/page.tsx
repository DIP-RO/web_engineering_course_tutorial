'use client';

import { motion } from 'framer-motion';
import { FileCode, Palette, Code2, BookOpen } from 'lucide-react';
import ModuleCard from '@/components/ModuleCard';
import CodeBlock from '@/components/CodeBlock';
import PreviewBox from '@/components/PreviewBox';
import HTMLPlayground from '@/components/HTMLPlayground';
import PHPPlayground from '@/components/PHPPlayground';

export default function CourseOutline() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Course Outline
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Complete guide to HTML, CSS & PHP with interactive examples and live previews
          </p>
        </motion.div>

        {/* Module 1: HTML */}
        <ModuleCard
          title="HTML Fundamentals"
          moduleNumber={1}
          icon={<FileCode className="w-6 h-6" />}
          defaultOpen={true}
        >
          <div className="space-y-8">
            {/* Introduction */}
            <section>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                What is HTML?
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                HTML (HyperText Markup Language) is the standard markup language for creating web pages. 
                It describes the structure and content of a webpage using a series of elements (tags).
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  <strong>Key Point:</strong> HTML is not a programming language - it&apos;s a markup language 
                  that tells browsers how to structure the content on your web pages.
                </p>
              </div>
            </section>

            {/* Basic Structure */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Basic HTML Structure
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Every HTML document follows a standard structure:
              </p>
              <CodeBlock
                language="html"
                title="basic-structure.html"
                code={`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Web Page</title>
</head>
<body>
    <h1>Welcome to My Website</h1>
    <p>This is my first webpage!</p>
</body>
</html>`}
              />
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex gap-2">
                  <span className="font-semibold text-primary-600 dark:text-primary-400 min-w-[140px]">
                    &lt;!DOCTYPE html&gt;
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">
                    Declares this is an HTML5 document
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="font-semibold text-primary-600 dark:text-primary-400 min-w-[140px]">
                    &lt;html&gt;
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">
                    Root element of the page
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="font-semibold text-primary-600 dark:text-primary-400 min-w-[140px]">
                    &lt;head&gt;
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">
                    Contains metadata about the document
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="font-semibold text-primary-600 dark:text-primary-400 min-w-[140px]">
                    &lt;body&gt;
                  </span>
                  <span className="text-gray-700 dark:text-gray-300">
                    Contains the visible page content
                  </span>
                </div>
              </div>
            </section>

            {/* Headings */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Headings (h1 - h6)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                HTML provides six levels of headings, from &lt;h1&gt; (most important) to &lt;h6&gt; (least important).
              </p>
              <CodeBlock
                language="html"
                title="headings.html"
                code={`<h1>This is a Heading 1</h1>
<h2>This is a Heading 2</h2>
<h3>This is a Heading 3</h3>
<h4>This is a Heading 4</h4>
<h5>This is a Heading 5</h5>
<h6>This is a Heading 6</h6>`}
              />
              <PreviewBox title="Live Preview">
                <h1 className="text-3xl font-bold mb-2">This is a Heading 1</h1>
                <h2 className="text-2xl font-bold mb-2">This is a Heading 2</h2>
                <h3 className="text-xl font-bold mb-2">This is a Heading 3</h3>
                <h4 className="text-lg font-bold mb-2">This is a Heading 4</h4>
                <h5 className="text-base font-bold mb-2">This is a Heading 5</h5>
                <h6 className="text-sm font-bold">This is a Heading 6</h6>
              </PreviewBox>
            </section>

            {/* Paragraphs */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Paragraphs (&lt;p&gt;)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                The &lt;p&gt; tag defines a paragraph. Browsers automatically add margins before and after paragraphs.
              </p>
              <CodeBlock
                language="html"
                title="paragraphs.html"
                code={`<p>This is a paragraph of text.</p>
<p>This is another paragraph with more content.</p>
<p>Paragraphs help organize your content into readable blocks.</p>`}
              />
              <PreviewBox title="Live Preview">
                <p className="mb-3">This is a paragraph of text.</p>
                <p className="mb-3">This is another paragraph with more content.</p>
                <p>Paragraphs help organize your content into readable blocks.</p>
              </PreviewBox>
            </section>

            {/* Links */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Links (&lt;a&gt;)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                The &lt;a&gt; tag creates hyperlinks. The href attribute specifies the destination URL.
              </p>
              <CodeBlock
                language="html"
                title="links.html"
                code={`<!-- Link to external website -->
<a href="https://www.google.com">Visit Google</a>

<!-- Link to another page on your site -->
<a href="/about.html">About Us</a>

<!-- Link that opens in new tab -->
<a href="https://github.com" target="_blank">GitHub</a>`}
              />
              <PreviewBox title="Live Preview">
                <div className="space-y-2">
                  <div>
                    <a href="https://www.google.com" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                      Visit Google
                    </a>
                  </div>
                  <div>
                    <a href="#" className="text-blue-600 hover:underline">
                      About Us
                    </a>
                  </div>
                  <div>
                    <a href="https://github.com" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
                      GitHub (opens in new tab)
                    </a>
                  </div>
                </div>
              </PreviewBox>
            </section>

            {/* Images */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Images (&lt;img&gt;)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                The &lt;img&gt; tag embeds images. It&apos;s a self-closing tag with src and alt attributes.
              </p>
              <CodeBlock
                language="html"
                title="images.html"
                code={`<!-- Basic image -->
<img src="photo.jpg" alt="Description of photo">

<!-- Image with width and height -->
<img src="logo.png" alt="Company Logo" width="200" height="100">

<!-- Image from URL -->
<img src="https://via.placeholder.com/300x200" alt="Placeholder">`}
              />
              <PreviewBox title="Live Preview">
                <img 
                  src="https://via.placeholder.com/300x200/3b82f6/ffffff?text=Sample+Image" 
                  alt="Sample placeholder" 
                  className="rounded-lg shadow-md"
                />
              </PreviewBox>
            </section>

            {/* Lists */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Lists (ul, ol, li)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                HTML supports ordered lists (&lt;ol&gt;) and unordered lists (&lt;ul&gt;), both using &lt;li&gt; for items.
              </p>
              <CodeBlock
                language="html"
                title="lists.html"
                code={`<!-- Unordered List -->
<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>

<!-- Ordered List -->
<ol>
    <li>First step</li>
    <li>Second step</li>
    <li>Third step</li>
</ol>

<!-- Nested List -->
<ul>
    <li>Frontend
        <ul>
            <li>HTML</li>
            <li>CSS</li>
        </ul>
    </li>
    <li>Backend
        <ul>
            <li>PHP</li>
            <li>MySQL</li>
        </ul>
    </li>
</ul>`}
              />
              <PreviewBox title="Live Preview">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-semibold mb-2 text-gray-900 dark:text-white">Unordered List:</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                      <li>HTML</li>
                      <li>CSS</li>
                      <li>JavaScript</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-gray-900 dark:text-white">Ordered List:</p>
                    <ol className="list-decimal list-inside space-y-1 text-gray-700 dark:text-gray-300">
                      <li>First step</li>
                      <li>Second step</li>
                      <li>Third step</li>
                    </ol>
                  </div>
                </div>
              </PreviewBox>
            </section>

            {/* Tables */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Tables (table, tr, td, th)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Tables display data in rows and columns. Use &lt;table&gt;, &lt;tr&gt; (row), &lt;th&gt; (header), and &lt;td&gt; (cell).
              </p>
              <CodeBlock
                language="html"
                title="table.html"
                code={`<table border="1">
    <thead>
        <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>John Doe</td>
            <td>25</td>
            <td>New York</td>
        </tr>
        <tr>
            <td>Jane Smith</td>
            <td>30</td>
            <td>London</td>
        </tr>
        <tr>
            <td>Bob Johnson</td>
            <td>35</td>
            <td>Paris</td>
        </tr>
    </tbody>
</table>`}
              />
              <PreviewBox title="Live Preview">
                <div className="overflow-x-auto">
                  <table className="min-w-full border border-gray-300 dark:border-gray-600">
                    <thead className="bg-gray-100 dark:bg-slate-700">
                      <tr>
                        <th className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-left text-gray-900 dark:text-white">Name</th>
                        <th className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-left text-gray-900 dark:text-white">Age</th>
                        <th className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-left text-gray-900 dark:text-white">City</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">John Doe</td>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">25</td>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">New York</td>
                      </tr>
                      <tr className="bg-gray-50 dark:bg-slate-800">
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">Jane Smith</td>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">30</td>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">London</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">Bob Johnson</td>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">35</td>
                        <td className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300">Paris</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </PreviewBox>
            </section>

            {/* Forms */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Forms (form, input, label, button, textarea, select)
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Forms collect user input. Common form elements include input, textarea, select, and button.
              </p>
              <CodeBlock
                language="html"
                title="form.html"
                code={`<form action="/submit" method="POST">
    <!-- Text Input -->
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    
    <!-- Email Input -->
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>
    
    <!-- Password Input -->
    <label for="password">Password:</label>
    <input type="password" id="password" name="password">
    
    <!-- Textarea -->
    <label for="message">Message:</label>
    <textarea id="message" name="message" rows="4"></textarea>
    
    <!-- Select Dropdown -->
    <label for="country">Country:</label>
    <select id="country" name="country">
        <option value="usa">United States</option>
        <option value="uk">United Kingdom</option>
        <option value="canada">Canada</option>
    </select>
    
    <!-- Radio Buttons -->
    <label>Gender:</label>
    <input type="radio" id="male" name="gender" value="male">
    <label for="male">Male</label>
    <input type="radio" id="female" name="gender" value="female">
    <label for="female">Female</label>
    
    <!-- Checkbox -->
    <input type="checkbox" id="subscribe" name="subscribe">
    <label for="subscribe">Subscribe to newsletter</label>
    
    <!-- Submit Button -->
    <button type="submit">Submit</button>
</form>`}
              />
              <PreviewBox title="Live Preview">
                <form className="space-y-4 max-w-md">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-1 text-gray-900 dark:text-white">Name:</label>
                    <input type="text" id="name" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-1 text-gray-900 dark:text-white">Email:</label>
                    <input type="email" id="email" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1 text-gray-900 dark:text-white">Message:</label>
                    <textarea id="message" rows={4} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white"></textarea>
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium mb-1 text-gray-900 dark:text-white">Country:</label>
                    <select id="country" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                    </select>
                  </div>
                  <div>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-sm text-gray-900 dark:text-white">Subscribe to newsletter</span>
                    </label>
                  </div>
                  <button type="button" className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
                    Submit
                  </button>
                </form>
              </PreviewBox>
            </section>

            {/* Semantic Tags */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Semantic HTML5 Tags
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Semantic tags provide meaning to your HTML structure, making it more accessible and SEO-friendly.
              </p>
              <CodeBlock
                language="html"
                title="semantic.html"
                code={`<!DOCTYPE html>
<html>
<body>
    <!-- Header section -->
    <header>
        <h1>My Website</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    </header>
    
    <!-- Main content -->
    <main>
        <!-- Article -->
        <article>
            <h2>Article Title</h2>
            <p>Article content goes here...</p>
        </article>
        
        <!-- Section -->
        <section>
            <h2>Section Title</h2>
            <p>Section content...</p>
        </section>
        
        <!-- Aside (sidebar) -->
        <aside>
            <h3>Related Links</h3>
            <ul>
                <li><a href="#">Link 1</a></li>
                <li><a href="#">Link 2</a></li>
            </ul>
        </aside>
    </main>
    
    <!-- Footer -->
    <footer>
        <p>&copy; 2026 My Website. All rights reserved.</p>
    </footer>
</body>
</html>`}
              />
              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h5 className="font-bold text-blue-900 dark:text-blue-200 mb-2">&lt;header&gt;</h5>
                  <p className="text-sm text-blue-800 dark:text-blue-300">Introductory content or navigation</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h5 className="font-bold text-green-900 dark:text-green-200 mb-2">&lt;nav&gt;</h5>
                  <p className="text-sm text-green-800 dark:text-green-300">Navigation links</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h5 className="font-bold text-purple-900 dark:text-purple-200 mb-2">&lt;main&gt;</h5>
                  <p className="text-sm text-purple-800 dark:text-purple-300">Main content of the document</p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <h5 className="font-bold text-yellow-900 dark:text-yellow-200 mb-2">&lt;article&gt;</h5>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300">Self-contained content</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
                  <h5 className="font-bold text-red-900 dark:text-red-200 mb-2">&lt;section&gt;</h5>
                  <p className="text-sm text-red-800 dark:text-red-300">Thematic grouping of content</p>
                </div>
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-lg">
                  <h5 className="font-bold text-indigo-900 dark:text-indigo-200 mb-2">&lt;aside&gt;</h5>
                  <p className="text-sm text-indigo-800 dark:text-indigo-300">Sidebar or related content</p>
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg md:col-span-2">
                  <h5 className="font-bold text-gray-900 dark:text-gray-200 mb-2">&lt;footer&gt;</h5>
                  <p className="text-sm text-gray-800 dark:text-gray-300">Footer for document or section</p>
                </div>
              </div>
            </section>
          </div>
        </ModuleCard>

        {/* Module 2: CSS */}
        <ModuleCard
          title="CSS Fundamentals"
          moduleNumber={2}
          icon={<Palette className="w-6 h-6" />}
        >
          <div className="space-y-8">
            {/* Introduction */}
            <section>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                What is CSS?
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                CSS (Cascading Style Sheets) is used to style and layout web pages. It controls colors, fonts, 
                spacing, positioning, and responsive design.
              </p>
              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded">
                <p className="text-sm text-purple-900 dark:text-purple-200">
                  <strong>Key Point:</strong> CSS separates presentation from content, allowing you to style 
                  multiple pages with a single stylesheet.
                </p>
              </div>
            </section>

            {/* CSS Types */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Three Ways to Add CSS
              </h4>
              
              <div className="space-y-6">
                <div>
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">1. Inline CSS</h5>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    Applied directly to HTML elements using the style attribute.
                  </p>
                  <CodeBlock
                    language="html"
                    code={`<p style="color: blue; font-size: 18px;">This is a blue paragraph.</p>
<h1 style="color: red; text-align: center;">Centered Red Heading</h1>`}
                  />
                </div>

                <div>
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">2. Internal CSS</h5>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    Defined within &lt;style&gt; tags in the &lt;head&gt; section.
                  </p>
                  <CodeBlock
                    language="html"
                    code={`<head>
    <style>
        body {
            background-color: #f0f0f0;
            font-family: Arial, sans-serif;
        }
        h1 {
            color: navy;
            text-align: center;
        }
        p {
            color: #333;
            line-height: 1.6;
        }
    </style>
</head>`}
                  />
                </div>

                <div>
                  <h5 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">3. External CSS</h5>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    Linked from a separate .css file (recommended for multiple pages).
                  </p>
                  <CodeBlock
                    language="html"
                    title="index.html"
                    code={`<head>
    <link rel="stylesheet" href="styles.css">
</head>`}
                  />
                  <CodeBlock
                    language="css"
                    title="styles.css"
                    code={`body {
    background-color: #f0f0f0;
    font-family: Arial, sans-serif;
}

h1 {
    color: navy;
    text-align: center;
}`}
                  />
                </div>
              </div>
            </section>

            {/* CSS Selectors */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                CSS Selectors
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Selectors target HTML elements to apply styles.
              </p>
              <CodeBlock
                language="css"
                title="selectors.css"
                code={`/* Element Selector */
p {
    color: blue;
}

/* Class Selector */
.highlight {
    background-color: yellow;
}

/* ID Selector */
#main-title {
    font-size: 32px;
    font-weight: bold;
}

/* Group Selector */
h1, h2, h3 {
    font-family: 'Arial', sans-serif;
}

/* Descendant Selector */
div p {
    margin-left: 20px;
}

/* Child Selector */
ul > li {
    list-style-type: square;
}

/* Pseudo-class */
a:hover {
    color: red;
    text-decoration: underline;
}`}
              />
            </section>

            {/* Colors */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Colors in CSS
              </h4>
              <CodeBlock
                language="css"
                code={`/* Named colors */
color: red;
background-color: blue;

/* Hex colors */
color: #FF5733;
background-color: #3498db;

/* RGB */
color: rgb(255, 87, 51);
background-color: rgb(52, 152, 219);

/* RGBA (with transparency) */
color: rgba(255, 87, 51, 0.8);
background-color: rgba(52, 152, 219, 0.5);`}
              />
              <PreviewBox title="Live Preview">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="h-20 bg-red-500 rounded flex items-center justify-center text-white font-semibold">Red</div>
                  <div className="h-20 rounded flex items-center justify-center text-white font-semibold" style={{backgroundColor: '#FF5733'}}>Hex</div>
                  <div className="h-20 rounded flex items-center justify-center text-white font-semibold" style={{backgroundColor: 'rgb(52, 152, 219)'}}>RGB</div>
                  <div className="h-20 rounded flex items-center justify-center text-white font-semibold" style={{backgroundColor: 'rgba(156, 39, 176, 0.8)'}}>RGBA</div>
                </div>
              </PreviewBox>
            </section>

            {/* Box Model */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                The CSS Box Model
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Every HTML element is a box with content, padding, border, and margin.
              </p>
              <CodeBlock
                language="css"
                code={`.box {
    /* Content size */
    width: 200px;
    height: 100px;
    
    /* Padding (space inside border) */
    padding: 20px;
    
    /* Border */
    border: 3px solid #333;
    
    /* Margin (space outside border) */
    margin: 10px;
    
    /* Background */
    background-color: lightblue;
}`}
              />
              <PreviewBox title="Live Preview">
                <div className="bg-gray-100 dark:bg-slate-700 p-8 rounded-lg">
                  <div className="bg-yellow-200 dark:bg-yellow-700 p-4">
                    <div className="bg-green-200 dark:bg-green-700 p-4">
                      <div className="bg-blue-200 dark:bg-blue-700 p-4">
                        <div className="bg-white dark:bg-slate-900 p-4 text-center font-semibold text-gray-900 dark:text-white">
                          Content
                        </div>
                      </div>
                      <p className="text-xs text-center mt-2 text-gray-900 dark:text-white">↑ Padding</p>
                    </div>
                    <p className="text-xs text-center mt-2 text-gray-900 dark:text-white">↑ Border</p>
                  </div>
                  <p className="text-xs text-center mt-2 text-gray-900 dark:text-white">↑ Margin</p>
                </div>
              </PreviewBox>
            </section>

            {/* Margin and Padding */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Margin and Padding
              </h4>
              <CodeBlock
                language="css"
                code={`/* Individual sides */
margin-top: 10px;
margin-right: 20px;
margin-bottom: 10px;
margin-left: 20px;

/* Shorthand (top, right, bottom, left) */
margin: 10px 20px 10px 20px;

/* Shorthand (top/bottom, left/right) */
margin: 10px 20px;

/* All sides */
margin: 15px;

/* Same applies to padding */
padding: 20px;
padding: 10px 20px;
padding-left: 30px;`}
              />
              <PreviewBox title="Live Preview">
                <div className="space-y-4">
                  <div className="bg-blue-500 text-white p-4 rounded">Box with 20px padding</div>
                  <div className="bg-green-500 text-white p-8 rounded">Box with 32px padding</div>
                  <div className="bg-purple-500 text-white py-2 px-8 rounded">Different vertical/horizontal padding</div>
                </div>
              </PreviewBox>
            </section>

            {/* Flexbox */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Flexbox Basics
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Flexbox is a powerful layout system for creating responsive designs.
              </p>
              <CodeBlock
                language="css"
                code={`.container {
    display: flex;
    justify-content: space-between;  /* Horizontal alignment */
    align-items: center;             /* Vertical alignment */
    gap: 20px;                       /* Space between items */
}

.item {
    flex: 1;                         /* Grow equally */
    padding: 20px;
    background-color: #3498db;
    color: white;
    text-align: center;
}`}
              />
              <PreviewBox title="Live Preview">
                <div className="flex justify-between items-center gap-4 flex-wrap">
                  <div className="flex-1 min-w-[150px] bg-blue-500 text-white p-4 rounded text-center">Item 1</div>
                  <div className="flex-1 min-w-[150px] bg-blue-500 text-white p-4 rounded text-center">Item 2</div>
                  <div className="flex-1 min-w-[150px] bg-blue-500 text-white p-4 rounded text-center">Item 3</div>
                </div>
                
                <div className="mt-6">
                  <p className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">Different Alignments:</p>
                  <div className="space-y-4">
                    <div className="flex justify-start gap-2 p-2 bg-gray-100 dark:bg-slate-700 rounded">
                      <div className="bg-green-500 text-white px-4 py-2 rounded">Start</div>
                      <div className="bg-green-500 text-white px-4 py-2 rounded">Start</div>
                    </div>
                    <div className="flex justify-center gap-2 p-2 bg-gray-100 dark:bg-slate-700 rounded">
                      <div className="bg-purple-500 text-white px-4 py-2 rounded">Center</div>
                      <div className="bg-purple-500 text-white px-4 py-2 rounded">Center</div>
                    </div>
                    <div className="flex justify-end gap-2 p-2 bg-gray-100 dark:bg-slate-700 rounded">
                      <div className="bg-orange-500 text-white px-4 py-2 rounded">End</div>
                      <div className="bg-orange-500 text-white px-4 py-2 rounded">End</div>
                    </div>
                  </div>
                </div>
              </PreviewBox>
            </section>

            {/* Styled Card Example */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Complete Example: Styled Card
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Let&apos;s create a beautiful card component using CSS.
              </p>
              <CodeBlock
                language="html"
                title="card.html"
                code={`<!DOCTYPE html>
<html>
<head>
    <style>
        .card {
            width: 300px;
            background-color: white;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            transition: transform 0.3s;
        }
        
        .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
        }
        
        .card-image {
            width: 100%;
            height: 200px;
            object-fit: cover;
        }
        
        .card-content {
            padding: 20px;
        }
        
        .card-title {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
            color: #333;
        }
        
        .card-description {
            color: #666;
            line-height: 1.6;
            margin-bottom: 15px;
        }
        
        .card-button {
            display: inline-block;
            padding: 10px 20px;
            background-color: #3498db;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: background-color 0.3s;
        }
        
        .card-button:hover {
            background-color: #2980b9;
        }
    </style>
</head>
<body>
    <div class="card">
        <img src="image.jpg" alt="Card" class="card-image">
        <div class="card-content">
            <h3 class="card-title">Card Title</h3>
            <p class="card-description">
                This is a beautiful card component created with HTML and CSS.
            </p>
            <a href="#" class="card-button">Learn More</a>
        </div>
    </div>
</body>
</html>`}
              />
              <PreviewBox title="Live Preview">
                <div className="max-w-sm mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                  <img 
                    src="https://via.placeholder.com/400x250/3b82f6/ffffff?text=Card+Image" 
                    alt="Card" 
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">Card Title</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      This is a beautiful card component created with HTML and CSS.
                    </p>
                    <a 
                      href="#" 
                      className="inline-block px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </PreviewBox>
            </section>
          </div>
        </ModuleCard>

        {/* Module 3: PHP */}
        <ModuleCard
          title="PHP Basics"
          moduleNumber={3}
          icon={<Code2 className="w-6 h-6" />}
        >
          <div className="space-y-8">
            {/* Introduction */}
            <section>
              <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                What is PHP?
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                PHP (Hypertext Preprocessor) is a server-side scripting language used to create dynamic web pages. 
                It can generate HTML, interact with databases, handle forms, and much more.
              </p>
              <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 p-4 rounded">
                <p className="text-sm text-green-900 dark:text-green-200">
                  <strong>Key Point:</strong> PHP code is executed on the server, and the result is sent to the 
                  browser as plain HTML. The client never sees the PHP code.
                </p>
              </div>
            </section>

            {/* PHP Syntax */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                PHP Syntax Basics
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                PHP code is embedded in HTML using &lt;?php ?&gt; tags.
              </p>
              <CodeBlock
                language="php"
                title="hello.php"
                code={`<?php
// This is a single-line comment

/* This is a
   multi-line comment */

// Echo outputs text
echo "Hello, World!";

// You can also use print
print "Hello from PHP!";

// Mixing PHP with HTML
?>
<!DOCTYPE html>
<html>
<head>
    <title>PHP Example</title>
</head>
<body>
    <h1><?php echo "Dynamic Heading"; ?></h1>
    <p><?php echo "This content is generated by PHP!"; ?></p>
</body>
</html>`}
              />
            </section>

            {/* Variables */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Variables
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Variables in PHP start with a $ sign and are case-sensitive.
              </p>
              <CodeBlock
                language="php"
                title="variables.php"
                code={`<?php
// Variable declaration
$name = "John Doe";
$age = 25;
$height = 5.9;
$isStudent = true;

// Displaying variables
echo "Name: " . $name . "<br>";
echo "Age: $age<br>";
echo "Height: $height feet<br>";

// Variable concatenation
$firstName = "Jane";
$lastName = "Smith";
$fullName = $firstName . " " . $lastName;
echo "Full Name: $fullName<br>";

// Variable types can change
$x = 5;        // Integer
$x = "Hello";  // Now it's a string
$x = 3.14;     // Now it's a float
?>`}
              />
            </section>

            {/* Data Types */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Data Types
              </h4>
              <CodeBlock
                language="php"
                code={`<?php
// String
$text = "Hello, PHP!";

// Integer
$number = 42;

// Float (decimal)
$price = 19.99;

// Boolean
$isActive = true;
$isClosed = false;

// Array
$colors = array("Red", "Green", "Blue");
// or
$fruits = ["Apple", "Banana", "Orange"];

// Accessing array elements
echo $colors[0];  // Outputs: Red
echo $fruits[1];  // Outputs: Banana

// Associative Array (key-value pairs)
$person = array(
    "name" => "John",
    "age" => 30,
    "city" => "New York"
);

echo $person["name"];  // Outputs: John
echo $person["age"];   // Outputs: 30

// NULL
$empty = null;
?>`}
              />
            </section>

            {/* Conditional Statements */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                If-Else Statements
              </h4>
              <CodeBlock
                language="php"
                title="conditionals.php"
                code={`<?php
$age = 20;

// Simple if statement
if ($age >= 18) {
    echo "You are an adult.";
}

// If-else statement
if ($age >= 18) {
    echo "You can vote.";
} else {
    echo "You cannot vote yet.";
}

// If-elseif-else statement
$score = 85;

if ($score >= 90) {
    echo "Grade: A";
} elseif ($score >= 80) {
    echo "Grade: B";
} elseif ($score >= 70) {
    echo "Grade: C";
} elseif ($score >= 60) {
    echo "Grade: D";
} else {
    echo "Grade: F";
}

// Comparison operators
// == equal to
// === identical to (same value and type)
// != not equal to
// < less than
// > greater than
// <= less than or equal to
// >= greater than or equal to

// Logical operators
// && AND
// || OR
// ! NOT

$age = 25;
$hasLicense = true;

if ($age >= 18 && $hasLicense) {
    echo "You can drive!";
}
?>`}
              />
            </section>

            {/* Loops */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Loops (for, while)
              </h4>
              <CodeBlock
                language="php"
                title="loops.php"
                code={`<?php
// For Loop
echo "<h3>For Loop:</h3>";
for ($i = 1; $i <= 5; $i++) {
    echo "Number: $i<br>";
}

// While Loop
echo "<h3>While Loop:</h3>";
$count = 1;
while ($count <= 5) {
    echo "Count: $count<br>";
    $count++;
}

// Do-While Loop (executes at least once)
echo "<h3>Do-While Loop:</h3>";
$num = 1;
do {
    echo "Number: $num<br>";
    $num++;
} while ($num <= 5);

// Foreach Loop (for arrays)
echo "<h3>Foreach Loop:</h3>";
$fruits = array("Apple", "Banana", "Cherry", "Date");

foreach ($fruits as $fruit) {
    echo "Fruit: $fruit<br>";
}

// Foreach with keys and values
$person = array(
    "name" => "John",
    "age" => 30,
    "city" => "New York"
);

foreach ($person as $key => $value) {
    echo "$key: $value<br>";
}

// Loop with break
for ($i = 1; $i <= 10; $i++) {
    if ($i == 5) {
        break;  // Exit the loop when i is 5
    }
    echo "$i ";
}

// Loop with continue
for ($i = 1; $i <= 5; $i++) {
    if ($i == 3) {
        continue;  // Skip when i is 3
    }
    echo "$i ";
}
?>`}
              />
            </section>

            {/* Functions */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Functions
              </h4>
              <CodeBlock
                language="php"
                title="functions.php"
                code={`<?php
// Simple function
function greet() {
    echo "Hello, World!";
}

// Call the function
greet();

// Function with parameters
function greetUser($name) {
    echo "Hello, $name!";
}

greetUser("John");
greetUser("Jane");

// Function with multiple parameters
function add($a, $b) {
    return $a + $b;
}

$result = add(5, 3);
echo "5 + 3 = $result";

// Function with default parameters
function greetWithTitle($name, $title = "Mr.") {
    echo "Hello, $title $name!";
}

greetWithTitle("Smith");           // Uses default "Mr."
greetWithTitle("Johnson", "Dr.");  // Uses "Dr."

// Function returning multiple values (using array)
function getPersonInfo() {
    return array("John Doe", 30, "New York");
}

list($name, $age, $city) = getPersonInfo();
echo "$name is $age years old and lives in $city.";

// Type hints and return types (PHP 7+)
function multiply(int $a, int $b): int {
    return $a * $b;
}

echo multiply(4, 5);  // Outputs: 20
?>`}
              />
            </section>

            {/* Form Handling */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Form Handling Example
              </h4>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                PHP can process form data submitted by users. Here&apos;s a complete example:
              </p>
              <CodeBlock
                language="html"
                title="form.html"
                code={`<!DOCTYPE html>
<html>
<head>
    <title>Registration Form</title>
</head>
<body>
    <h2>User Registration</h2>
    <form action="process.php" method="POST">
        <label for="username">Username:</label>
        <input type="text" id="username" name="username" required><br><br>
        
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required><br><br>
        
        <label for="age">Age:</label>
        <input type="number" id="age" name="age" required><br><br>
        
        <label for="country">Country:</label>
        <select id="country" name="country">
            <option value="USA">United States</option>
            <option value="UK">United Kingdom</option>
            <option value="Canada">Canada</option>
        </select><br><br>
        
        <input type="submit" value="Register">
    </form>
</body>
</html>`}
              />
              <CodeBlock
                language="php"
                title="process.php"
                code={`<?php
// Check if form was submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data
    $username = $_POST["username"];
    $email = $_POST["email"];
    $age = $_POST["age"];
    $country = $_POST["country"];
    
    // Validate data
    if (empty($username) || empty($email)) {
        echo "Username and email are required!";
        exit;
    }
    
    // Sanitize data
    $username = htmlspecialchars($username);
    $email = filter_var($email, FILTER_SANITIZE_EMAIL);
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Invalid email format!";
        exit;
    }
    
    // Process the data
    echo "<h2>Registration Successful!</h2>";
    echo "<p>Username: $username</p>";
    echo "<p>Email: $email</p>";
    echo "<p>Age: $age</p>";
    echo "<p>Country: $country</p>";
    
    // In a real application, you would:
    // 1. Hash the password
    // 2. Store data in a database
    // 3. Send confirmation email
    // 4. Redirect to success page
} else {
    echo "Invalid request method!";
}
?>`}
              />
              <div className="mt-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
                <h5 className="font-bold text-yellow-900 dark:text-yellow-200 mb-2">Security Tips:</h5>
                <ul className="text-sm text-yellow-800 dark:text-yellow-300 space-y-1 list-disc list-inside">
                  <li>Always validate and sanitize user input</li>
                  <li>Use prepared statements for database queries</li>
                  <li>Never trust client-side validation alone</li>
                  <li>Use HTTPS for sensitive data transmission</li>
                  <li>Hash passwords using password_hash()</li>
                </ul>
              </div>
            </section>

            {/* Complete PHP Example */}
            <section>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Complete Example: Dynamic Page
              </h4>
              <CodeBlock
                language="php"
                title="dynamic-page.php"
                code={`<?php
// Configuration
$siteName = "My Website";
$currentYear = date("Y");

// Sample data
$products = array(
    array("name" => "Laptop", "price" => 999, "stock" => 5),
    array("name" => "Mouse", "price" => 29, "stock" => 50),
    array("name" => "Keyboard", "price" => 79, "stock" => 30),
    array("name" => "Monitor", "price" => 299, "stock" => 0)
);

// Function to check if in stock
function isInStock($quantity) {
    return $quantity > 0;
}

// Function to format price
function formatPrice($price) {
    return "$" . number_format($price, 2);
}
?>
<!DOCTYPE html>
<html>
<head>
    <title><?php echo $siteName; ?> - Products</title>
    <style>
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #3498db; color: white; }
        .in-stock { color: green; font-weight: bold; }
        .out-of-stock { color: red; font-weight: bold; }
    </style>
</head>
<body>
    <h1><?php echo $siteName; ?></h1>
    <h2>Our Products</h2>
    
    <table>
        <thead>
            <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($products as $product): ?>
                <tr>
                    <td><?php echo $product["name"]; ?></td>
                    <td><?php echo formatPrice($product["price"]); ?></td>
                    <td><?php echo $product["stock"]; ?></td>
                    <td>
                        <?php if (isInStock($product["stock"])): ?>
                            <span class="in-stock">In Stock</span>
                        <?php else: ?>
                            <span class="out-of-stock">Out of Stock</span>
                        <?php endif; ?>
                    </td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
    
    <footer>
        <p>&copy; <?php echo $currentYear; ?> <?php echo $siteName; ?>. All rights reserved.</p>
    </footer>
</body>
</html>`}
              />
            </section>
          </div>
        </ModuleCard>

        {/* Interactive Playground */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            Try It Yourself! 🎮
          </h2>
          
          <div className="space-y-8">
            {/* HTML Playground */}
            <div>
              <h3 className="text-2xl font-semibold text-center mb-4 text-gray-800 dark:text-gray-200">
                HTML Playground
              </h3>
              <HTMLPlayground />
            </div>

            {/* PHP Playground */}
            <div>
              <h3 className="text-2xl font-semibold text-center mb-4 text-gray-800 dark:text-gray-200">
                PHP Playground
              </h3>
              <PHPPlayground />
            </div>
          </div>
        </motion.div>

        {/* Resources Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-slate-900 rounded-xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-4 text-center">Next Steps</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h4 className="font-bold mb-2">Practice</h4>
              <p className="text-sm text-blue-100">
                Build your own projects using these concepts. Start with simple pages and gradually add complexity.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h4 className="font-bold mb-2">Resources</h4>
              <p className="text-sm text-blue-100">
                Explore MDN Web Docs, W3Schools, and PHP.net for comprehensive documentation and tutorials.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h4 className="font-bold mb-2">Projects</h4>
              <p className="text-sm text-blue-100">
                Create a personal portfolio, blog, or contact form to apply your knowledge in real-world scenarios.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
