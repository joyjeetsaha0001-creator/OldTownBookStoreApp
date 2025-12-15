import React from "react";

function Contacts() {
  return (
    <> 
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-28 items-center justify-center text-center w-full h-1">
          <h1 className="text-2xl font-semibold md:text-4xl">
            Get in Touch with the{" "}
            <span className="text-purple-500">OldTownBookStore Family!</span>
          </h1>
        </div>
        <div className="flex items-center justify-center mt-20">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">What is your name?</legend>
            <input
              type="text"
              className="input input-primary"
              placeholder="Enter your name"
            />

            <legend className="fieldset-legend">Enter your email</legend>
            <input
              type="email"
              className="input input-primary"
              placeholder="Enter your email"
            />

            <legend className="fieldset-legend">
              Enter your contact number
            </legend>
            <input
              type="text"
              className="input input-primary"
              placeholder="Enter your number"
            />
            <button className="btn btn-soft btn-primary mt-3">Send</button>
          </fieldset>
        </div>
        <p className="text-purple-700 tracking-tight font-semibold mt-20">We love hearing from fellow bookworms and new friends alike! Whether you have a question about a specific title, our upcoming events, or just want to share your latest read, we're here and ready to chat. We do our best to respond to all inquiries within 24 business hours.</p>
      </div>
    </>
  );
}

export default Contacts;
