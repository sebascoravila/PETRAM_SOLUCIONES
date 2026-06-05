/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero, Services, Manifesto, Contact, Footer } from './components/Landing';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Manifesto />
      <Contact />
      <Footer />
    </div>
  );
}


