import { useState } from "react";
import type { FormEvent } from "react";
import { apiRequest } from "../lib/api";

const ContactForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errMsg, setErrMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleSend = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    setErrMsg("");
    setSuccessMsg("");

    const data = {
      username: username.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    if (data.username.length < 2) {
      setErrMsg("Please enter a name with at least 2 characters.");
      return;
    }

    if (data.subject.length < 2) {
      setErrMsg("Please enter a subject with at least 2 characters.");
      return;
    }

    if (data.message.length < 10) {
      setErrMsg("Please enter a message with at least 10 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await apiRequest<{ message: string }>(
        "/contact",
        {
          method: "POST",
          body: JSON.stringify(data),
        }
      );

      setSuccessMsg(response.message);
      setUsername("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error: unknown) {
      setErrMsg(
        error instanceof TypeError
          ? "Could not connect to the backend. Please try again."
          : error instanceof Error
            ? error.message
            : "Could not send your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
};

return (
  <section id="contact" className="w-1/3 mx-auto">
    <p className="text-xl mb-6">Questions, Requests, or Advice? We're Listening!</p>
    <div className="w-full">
      <div className="w-full flex flex-col justify-between">
        <div className="w-full bg-primary p-10 rounded-lg shadow-md">
          <form onSubmit={handleSend} className="flex flex-col gap-6">
            {errMsg && (
              <p className="p-3 text-center text-base animate-bounce bg-white text-orange-500">
                {errMsg}
              </p>
            )}
            {successMsg && (
              <p className="p-3 text-center text-base animate-bounce bg-white text-green-500">
                {successMsg}
              </p>
            )}
            <div className="flex gap-10 flex-wrap md:flex-nowrap">
              <div className="flex-1 flex flex-col gap-2">
                <p className="text-sm text-black font-medium uppercase tracking-wide">
                  Your Name
                </p>
                <input
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  disabled={isSubmitting}
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  className={`p-2 rounded-lg border ${errMsg === "Username is required!"
                    ? "border-[#ff5e57]"
                    : "border-transparent"
                    } bg-white text-gray-400`}
                  type="text"
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <p className="text-sm text-black font-medium uppercase tracking-wide">
                Email
              </p>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
                maxLength={254}
                autoComplete="email"
                disabled={isSubmitting}
                className={`p-2 rounded-lg border ${errMsg === "Please give your Email!"
                  ? "border-[#ff5e57]"
                  : "border-transparent"
                  } bg-white text-gray-400`}
                type="email"
              />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <p className="text-sm text-black font-medium uppercase tracking-wide">
                Subject
              </p>
              <input
                onChange={(e) => setSubject(e.target.value)}
                value={subject}
                required
                minLength={2}
                maxLength={150}
                disabled={isSubmitting}
                className={`p-2 rounded-lg border ${errMsg === "Please give your Subject!"
                  ? "border-[#ff5e57]"
                  : "border-transparent"
                  } bg-white text-gray-400`}
                type="text"
              />
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <p className="text-sm text-black font-medium uppercase tracking-wide">
                Message
              </p>
              <textarea
                onChange={(e) => setMessage(e.target.value)}
                value={message}
                required
                minLength={10}
                maxLength={5000}
                disabled={isSubmitting}
                className={`p-2 rounded-lg border ${errMsg === "Message is required!"
                  ? "border-[#ff5e57]"
                  : "border-transparent"
                  } bg-white text-gray-400`}
                cols={30}
                rows={8}
              ></textarea>
            </div>
            <div className="w-full">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-white rounded-lg uppercase text-black font-medium transition-all duration-300 border border-transparent hover:text-white hover:bg-gray-600 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Contact us"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
);
};

export default ContactForm;
