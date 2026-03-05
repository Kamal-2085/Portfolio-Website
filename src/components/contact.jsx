import React from "react";
import { useForm } from "react-hook-form"
import axios from "axios";
import toast from "react-hot-toast";
const contact = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async(data) => {
    const userInfo = {
      name: data.name,
      email: data.email,
      message: data.message
    };
    try{
      await axios.post('https://getform.io/f/bmdjydza', userInfo);
      toast.success("Message sent successfully!");
    }
    catch(error){
      toast.error("Failed to send the message. Please try again later.");
    }
  }
  return (
    <>
      <div name="Contacts" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
        <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
        <span>Please fill out the form below to get in touch with me.</span>
        <div className="flex flex-col items-center justify-center mt-5">
          <form onSubmit={handleSubmit(onSubmit)} className="bg-slate-200 w-96 px-8 py-6 rounded-xl">
            <h1 className="text-xl font-semibold mb-4">Send Your Message</h1>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Full Name</label>
              <input
                {...register("name", { required: true })}
                type="text"
                name="name"
                id="name"
                placeholder="Enter Your Full Name"
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
              {errors.name && <span>This field is required</span>}
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Email Address</label>
              <input
                {...register("email", { required: true })}
                type="text"
                name="email"
                id="email"
                placeholder="Enter Your Email Address"
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
              {errors.email && <span>This field is required</span>}
            </div>
            <div className="flex flex-col mb-4">
              <label className="block text-gray-700">Message</label>
              <textarea
                {...register("message", { required: true })}
                type="text"
                name="message"
                id="message"
                placeholder="Enter Your Message"
                className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight foucs:outline-one focus:shadow-outline"
              />
              {errors.message && <span>This field is required</span>}
            </div>
            <button type="submit" className="bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-300 cursor-pointer">Send</button>
          </form>
        </div>
      </div>
    </>
  );
};
export default contact;
