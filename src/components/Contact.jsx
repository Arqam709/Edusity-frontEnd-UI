import React from 'react'
import msg_icon from '../assets/msg-icon.png'
import mail_icon from '../assets/mail-icon.png'
import phone_icon from '../assets/phone-icon.png'
import location_icon from '../assets/location-icon.png'
import white_arrow from '../assets/white-arrow.png'

const Contact = () => {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "0c56a010-012c-4af4-b718-ab605370d796");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className="w-full px-6 md:px-16 py-16 bg-white" id='contact'>
      <div className="text-center">
        <p className="text-sm font-semibold uppercase text-indigo-700">
          Contact Us
        </p>
        <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
          Get In Touch
        </h2>
      </div>

      <div className="mt-14 flex flex-col md:flex-row justify-between gap-12">
        {/* Left side */}
        <div className="w-full md:w-[40%]">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-semibold text-slate-900">
              Send us a message
            </h3>
            <img src={msg_icon} alt="" className="w-7 h-7" />
          </div>

          <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
            Feel free to reach out through contact form or find our contact
            information below. Your feedback, questions, and suggestions are
            important to us as we strive to provide exceptional service to our
            university community.
          </p>

          <div className="mt-6 space-y-5">
            <div className="flex items-start gap-4">
              <img src={mail_icon} alt="" className="w-5 h-5 mt-1" />
              <p className="text-gray-700">Contact@GreatStack.dev</p>
            </div>

            <div className="flex items-start gap-4">
              <img src={phone_icon} alt="" className="w-5 h-5 mt-1" />
              <p className="text-gray-700">+1 123-456-7890</p>
            </div>

            <div className="flex items-start gap-4">
              <img src={location_icon} alt="" className="w-5 h-5 mt-1" />
              <p className="text-gray-700">
                77 Massachusetts Ave, Cambridge
                <br />
                MA 02139, United States
              </p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="w-full md:w-[48%]">
          <form onSubmit={onSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Your name
              </label>
              <input
                type="text"
                name = "name"
                placeholder="Enter your name"
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Phone Number
              </label>
              <input
                type="text"
                name="phone"
                placeholder="Enter your mobile number"
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-slate-700">
                Write your messages here
              </label>
              <textarea
                rows="6"
                name="message"
                placeholder="Enter your message"
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 outline-none resize-none focus:border-indigo-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-fit flex items-center gap-2 rounded-full bg-indigo-700 px-6 py-3 text-white font-medium hover:bg-indigo-800 transition cursor-pointer"
            >
              Submit now
              <img src={white_arrow} alt="" className="w-4 h-4" />
            </button>
          </form>
          <span>{result}</span>
        </div>
      </div>
    </div>
  )
}

export default Contact
