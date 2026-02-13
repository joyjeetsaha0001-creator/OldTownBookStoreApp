import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Contact() {
  return (
    <>
      <Navbar />
      <header className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white pt-28 md:pt-32 pb-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold">Get in touch</h1>
          <p className="mt-2 max-w-xl">Questions, orders or partnerships — we’re here to help. Use the call or email buttons below to reach us instantly.</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <section className="bg-white rounded-lg shadow-lg p-8 dark:bg-slate-800 dark:text-white">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-100 rounded-md dark:bg-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-600 dark:text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10a1 1 0 01.883-.993L4 9h3a1 1 0 011 1v8a1 1 0 01-1 1H5a2 2 0 01-2-2v-6zM21 7l-6 6M21 7v6h-6" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold">OldTown BookStore</h3>
                <p className="text-sm opacity-80">Customer support & inquiries</p>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-300">Phone</p>
                <a href="tel:+15551234567" className="inline-flex items-center gap-3 mt-2 px-4 py-2 bg-slate-50 rounded-md hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h2l2 5 4-2 5 5-2 4 5 2v2a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                  </svg>
                  <span className="text-lg font-medium text-slate-700 dark:text-white">+91 924 XXX XXXX</span>
                </a>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-300">Email</p>
                <a href="mailto:info@oldtownbookstore.com" className="inline-flex items-center gap-3 mt-2 px-4 py-2 bg-slate-50 rounded-md hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-lg font-medium text-slate-700 dark:text-white">OldTownBookStore@gmail.com</span>
                </a>
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-300">We typically respond within 1 business day. For urgent matters, call us.</p>
            </div>
          </section>

          <aside className="bg-gradient-to-br from-purple-50 to-white rounded-lg shadow-lg p-8 dark:from-slate-900 dark:to-slate-800">
            <h4 className="text-xl font-semibold mb-4 dark:text-white">Visit or write to us</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">OldTown BookStore<br/>123 Main Street<br/>Hometown, Country</p>

            <div className="mt-6">
              <iframe title="map" className="w-full h-40 rounded-md border-0" src="https://maps.google.com/maps?q=New%20York%20City&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
            </div>

            <div className="mt-6 flex gap-3">
              <a href="tel:+15551234567" className="flex-1 text-center px-4 py-2 rounded-md bg-purple-600 text-white hover:bg-purple-700">Call Now</a>
              <a href="mailto:info@oldtownbookstore.com" className="flex-1 text-center px-4 py-2 rounded-md bg-white border hover:bg-gray-50 dark:bg-slate-700 dark:border-slate-600 dark:hover:bg-slate-600 text-purple-600">Email Us</a>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Contact;
