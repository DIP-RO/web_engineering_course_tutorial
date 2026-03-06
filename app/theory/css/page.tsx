'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Palette, Box, Layout, Ruler } from 'lucide-react';

export default function CSSTheory() {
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
          <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
            <Palette className="w-12 h-12 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            CSS Theory
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Complete theoretical guide to Cascading Style Sheets
          </p>
        </motion.div>

        {/* Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What is CSS?</h2>
            </div>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                CSS (Cascading Style Sheets) is a stylesheet language used to describe the presentation of HTML documents. 
                It controls how HTML elements are displayed on screen, paper, or other media.
              </p>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                CSS separates content (HTML) from presentation, allowing you to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-4">
                <li>Control layout of multiple web pages simultaneously</li>
                <li>Adapt presentation to different devices and screen sizes</li>
                <li>Maintain consistent design across an entire website</li>
                <li>Improve page load times by caching stylesheets</li>
              </ul>
              <div className="bg-purple-50 dark:bg-purple-900/20 border-l-4 border-purple-500 p-4 rounded mt-4">
                <p className="text-sm text-purple-900 dark:text-purple-200">
                  <strong>Key Point:</strong> CSS follows a &quot;cascade&quot; principle where styles are applied in a specific order, 
                  with later styles potentially overriding earlier ones.
                </p>
              </div>
            </div>
          </section>

          {/* CSS Syntax */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">CSS Syntax</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                A CSS rule consists of a selector and a declaration block:
              </p>
              
              <div className="bg-gray-900 dark:bg-slate-950 p-6 rounded-lg text-white font-mono text-sm">
                <div className="text-blue-400">selector {'{'}</div>
                <div className="ml-4">
                  <span className="text-pink-400">property</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-yellow-400">value</span>
                  <span className="text-gray-400">;</span>
                </div>
                <div className="ml-4">
                  <span className="text-pink-400">property</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-yellow-400">value</span>
                  <span className="text-gray-400">;</span>
                </div>
                <div>{'}'}</div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Selector</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-300">Points to the HTML element to style</p>
                </div>
                <div className="bg-pink-50 dark:bg-pink-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-pink-900 dark:text-pink-200 mb-2">Property</h4>
                  <p className="text-sm text-pink-800 dark:text-pink-300">The style attribute to change</p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-yellow-900 dark:text-yellow-200 mb-2">Value</h4>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300">The value for the property</p>
                </div>
              </div>
            </div>
          </section>

          {/* CSS Selectors */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">CSS Selectors</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Selectors are patterns used to select HTML elements for styling:
              </p>

              <div className="space-y-3">
                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Element Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">p {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects all &lt;p&gt; elements</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Class Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">.classname {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects elements with class=&quot;classname&quot;</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">ID Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">#idname {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects element with id=&quot;idname&quot;</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Universal Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">* {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects all elements</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Grouping Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">h1, h2, p {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects all h1, h2, and p elements</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Descendant Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">div p {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects all p inside div</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Child Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">div &gt; p {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects direct p children of div</span>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">Pseudo-class Selector</h4>
                      <code className="text-sm text-primary-600 dark:text-primary-400">a:hover {'{}'}</code>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Selects links on hover</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Box Model */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Box className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">The CSS Box Model</h2>
            </div>
            <div className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Every HTML element is essentially a box. The box model consists of four parts:
              </p>

              <div className="bg-gray-100 dark:bg-slate-700 p-8 rounded-lg">
                <div className="bg-yellow-200 dark:bg-yellow-700 p-4">
                  <div className="text-center font-semibold text-gray-900 dark:text-white mb-2">Margin</div>
                  <div className="bg-green-200 dark:bg-green-700 p-4">
                    <div className="text-center font-semibold text-gray-900 dark:text-white mb-2">Border</div>
                    <div className="bg-blue-200 dark:bg-blue-700 p-4">
                      <div className="text-center font-semibold text-gray-900 dark:text-white mb-2">Padding</div>
                      <div className="bg-white dark:bg-slate-900 p-4 text-center font-semibold text-gray-900 dark:text-white">
                        Content
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Content</h4>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    The actual content (text, images, etc.). Controlled by width and height properties.
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-green-900 dark:text-green-200 mb-2">Padding</h4>
                  <p className="text-sm text-green-800 dark:text-green-300">
                    Space between content and border. Transparent by default.
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-purple-900 dark:text-purple-200 mb-2">Border</h4>
                  <p className="text-sm text-purple-800 dark:text-purple-300">
                    Line around padding and content. Can have width, style, and color.
                  </p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                  <h4 className="font-bold text-orange-900 dark:text-orange-200 mb-2">Margin</h4>
                  <p className="text-sm text-orange-800 dark:text-orange-300">
                    Space outside the border. Creates space between elements.
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 rounded">
                <p className="text-sm text-yellow-900 dark:text-yellow-200">
                  <strong>Important:</strong> Total element width = width + left padding + right padding + left border + right border + left margin + right margin
                </p>
              </div>
            </div>
          </section>

          {/* Display & Positioning */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Layout className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Display & Positioning</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Display Property</h3>
                <div className="space-y-3">
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">display: block;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Takes full width available. Starts on new line. (div, p, h1-h6)
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">display: inline;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Takes only necessary width. Stays inline with other elements. (span, a, img)
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">display: inline-block;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Combines inline and block. Allows setting width/height while staying inline.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">display: flex;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Enables flexbox layout for flexible, responsive designs.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">display: grid;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Enables grid layout for two-dimensional layouts.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">display: none;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Hides element completely (doesn&apos;t take up space).
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Position Property</h3>
                <div className="space-y-3">
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">position: static;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Default. Normal document flow. Not affected by top, bottom, left, right.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">position: relative;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Positioned relative to its normal position. Creates positioning context.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">position: absolute;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Removed from normal flow. Positioned relative to nearest positioned ancestor.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">position: fixed;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Positioned relative to viewport. Stays in place when scrolling.
                    </p>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <code className="text-primary-600 dark:text-primary-400 font-bold">position: sticky;</code>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                      Toggles between relative and fixed based on scroll position.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Flexbox */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Flexbox Layout</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Flexbox is a one-dimensional layout method for arranging items in rows or columns.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Main Axis Properties (Container)</h4>
                  <div className="space-y-2">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                      <code className="text-sm">justify-content: flex-start | flex-end | center | space-between | space-around</code>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                      <code className="text-sm">flex-direction: row | column</code>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                      <code className="text-sm">flex-wrap: nowrap | wrap</code>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Cross Axis Properties</h4>
                  <div className="space-y-2">
                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                      <code className="text-sm">align-items: stretch | flex-start | flex-end | center</code>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                      <code className="text-sm">align-content: flex-start | flex-end | center</code>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Item Properties</h4>
                  <div className="space-y-2">
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                      <code className="text-sm">flex-grow: &lt;number&gt;</code> - Ability to grow
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                      <code className="text-sm">flex-shrink: &lt;number&gt;</code> - Ability to shrink
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                      <code className="text-sm">flex-basis: &lt;length&gt;</code> - Initial size
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                      <code className="text-sm">flex: &lt;grow&gt; &lt;shrink&gt; &lt;basis&gt;</code> - Shorthand
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Colors & Units */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <Ruler className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Colors & Units</h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Color Values</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                    <strong>Named:</strong> <code className="ml-2">red, blue, green</code>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                    <strong>Hex:</strong> <code className="ml-2">#FF5733, #3498db</code>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                    <strong>RGB:</strong> <code className="ml-2">rgb(255, 87, 51)</code>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                    <strong>RGBA:</strong> <code className="ml-2">rgba(255, 87, 51, 0.8)</code>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                    <strong>HSL:</strong> <code className="ml-2">hsl(9, 100%, 60%)</code>
                  </div>
                  <div className="bg-gray-50 dark:bg-slate-700 p-3 rounded">
                    <strong>HSLA:</strong> <code className="ml-2">hsla(9, 100%, 60%, 0.8)</code>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Length Units</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Absolute Units</h4>
                    <div className="space-y-2">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                        <strong>px</strong> - Pixels (most common)
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                        <strong>pt</strong> - Points (1pt = 1/72 inch)
                      </div>
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-sm">
                        <strong>cm, mm, in</strong> - Physical measurements
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Relative Units</h4>
                    <div className="space-y-2">
                      <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded text-sm">
                        <strong>%</strong> - Relative to parent
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded text-sm">
                        <strong>em</strong> - Relative to element font-size
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded text-sm">
                        <strong>rem</strong> - Relative to root font-size
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded text-sm">
                        <strong>vw, vh</strong> - Viewport width/height
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Responsive Design */}
          <section className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Responsive Design with Media Queries</h2>
            <div className="space-y-4">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Media queries allow you to apply different styles for different devices and screen sizes.
              </p>

              <div className="bg-gray-900 dark:bg-slate-950 p-4 rounded-lg text-white font-mono text-sm">
                <div className="text-pink-400">@media (max-width: 768px) {'{'}</div>
                <div className="ml-4 text-gray-300">
                  {'/* Styles for screens 768px or smaller */'}
                </div>
                <div className="ml-4">
                  <span className="text-blue-400">.container</span>
                  {' {'}
                </div>
                <div className="ml-8">
                  <span className="text-yellow-400">width</span>: <span className="text-green-400">100%</span>;
                </div>
                <div className="ml-4">{'}'}</div>
                <div>{'}'}</div>
              </div>

              <div className="grid md:grid-cols-3 gap-3 mt-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                  <div className="font-semibold text-blue-900 dark:text-blue-200">Mobile</div>
                  <code className="text-xs">max-width: 480px</code>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                  <div className="font-semibold text-green-900 dark:text-green-200">Tablet</div>
                  <code className="text-xs">max-width: 768px</code>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                  <div className="font-semibold text-purple-900 dark:text-purple-200">Desktop</div>
                  <code className="text-xs">min-width: 1024px</code>
                </div>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-800 dark:to-slate-900 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">CSS Best Practices</h2>
            <ul className="space-y-3">
              {[
                'Use external CSS files for better maintainability',
                'Follow a naming convention (BEM, SMACSS)',
                'Keep selectors simple and avoid deep nesting',
                'Use class selectors over ID selectors for styling',
                'Organize CSS with comments and logical sections',
                'Use CSS variables (custom properties) for themes',
                'Minimize use of !important',
                'Use shorthand properties when possible',
                'Mobile-first approach for responsive design',
                'Validate CSS using W3C CSS Validator',
                'Use relative units (rem, em) for better scalability',
                'Optimize for performance (minimize file size, combine files)',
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
            href="/theory/html"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-slate-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-slate-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous: HTML Theory
          </Link>
          <Link 
            href="/theory/php"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Next: PHP Theory
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
