import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
const FORM_ID = "57is3h9jcx7";
const contact = () => {
  const formRef = useRef(null);
  const [resultMessage, setResultMessage] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResultMessage("");

    if (!window.Forminit) {
      const message = "Form service not loaded. Please refresh and try again.";
      setResultMessage(message);
      toast.error(message);
      return;
    }

    const formData = new FormData(formRef.current);
    const forminit = new window.Forminit();
    const { error } = await forminit.submit(FORM_ID, formData);

    if (error) {
      const message = error.message || "Failed to send the message.";
      setResultMessage(message);
      toast.error(message);
      return;
    }

    setResultMessage("Message sent successfully!");
    toast.success("Message sent successfully!");
    formRef.current.reset();
  };
  return (
    <>
      <div
        name="Contacts"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
      >
        <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
        <span>Please fill out the form below to get in touch with me.</span>
        <div className="flex flex-col items-center justify-center mt-5">
          <form
            id="contact-form"
            ref={formRef}
            onSubmit={onSubmit}
            className="bg-slate-200 w-96 px-8 py-6 rounded-xl"
          >
            <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700" htmlFor="firstName">
                First Name
              </label>
              <input
                type="text"
                name="fi-sender-firstName"
                id="firstName"
                placeholder="Enter Your First Name"
                required
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700" htmlFor="lastName">
                Last Name
              </label>
              <input
                type="text"
                name="fi-sender-lastName"
                id="lastName"
                placeholder="Enter Your Last Name"
                required
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                name="fi-sender-email"
                id="email"
                placeholder="Enter Your Email Address"
                required
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700" htmlFor="message">
                Message
              </label>
              <textarea
                name="fi-text-message"
                id="message"
                placeholder="Enter Your Message"
                required
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
            </div>
            <button
              type="submit"
              className="bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-300 cursor-pointer"
            >
              Send
            </button>
            <p id="form-result" className="mt-3 text-sm" role="status">
              {resultMessage}
            </p>
          </form>
        </div>
      </div>
    </>
  );
};
export default contact;
