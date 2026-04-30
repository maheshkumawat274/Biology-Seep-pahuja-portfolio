/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/home/Hero";
import { About } from "./components/home/About";
import { Courses } from "./components/home/Courses";
import { FreeContent } from "./components/home/FreeContent";
import { Testimonials } from "./components/home/Testimonials";
import { StudyMaterial } from "./components/home/StudyMaterial";
import { Scholarship } from "./components/home/Scholarship";
import { Contact } from "./components/home/Contact";

export default function App() {
  return (
    <div className="min-h-screen smooth-scroll selection:bg-brand-yellow selection:text-brand-black">
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Courses />
        <FreeContent />
        <Testimonials />
        <Scholarship />
        <StudyMaterial />
        <Contact />
      </main>

      <Footer />
      
      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/910000000000"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-brand-yellow text-brand-black p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group"
      >
        <div className="absolute right-full mr-4 bg-brand-yellow text-brand-black px-4 py-2 rounded-xl font-bold text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us!
        </div>
        <svg
          viewBox="0 0 24 24"
          width="28"
          height="28"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>
    </div>
  );
}
