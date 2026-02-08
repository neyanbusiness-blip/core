import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PackageDetails } from './components/PackageDetails';
import { ProcessSteps } from './components/ProcessSteps';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-brand-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <PackageDetails />
        <ProcessSteps />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;