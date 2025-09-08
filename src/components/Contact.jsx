import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit to Django API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("http://127.0.0.1:8000/contacts/create/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        const errData = await response.json();
        setError("Failed to send message. Please try again.");
        console.error(errData);
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Something went wrong. Try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="my-20 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center tracking-wide">
        Get in{" "}
        <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
          Touch
        </span>
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto mt-10 bg-neutral-900 dark:bg-transparent p-6 rounded-2xl shadow-md"
      >
        {isSubmitted && (
          <p className="text-green-500 text-center mb-4">
            ✅ Message sent successfully!
          </p>
        )}
        {error && (
          <p className="text-red-500 text-center mb-4">{error}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-orange-600"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-orange-600"
          />
        </div>

        <input
          type="text"
          name="phone"
          placeholder="Phone (Optional)"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-3 mt-4 rounded-lg bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-orange-600"
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full p-3 mt-4 rounded-lg bg-neutral-800 text-white focus:outline-none focus:ring-2 focus:ring-orange-600"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          className="w-full p-3 mt-4 rounded-lg bg-neutral-800 resize-none text-white focus:outline-none focus:ring-2 focus:ring-orange-600"
        ></textarea>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-6 py-3 px-6 rounded-lg bg-gradient-to-r from-orange-500 to-orange-800 text-white font-semibold hover:opacity-90 transition disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default Contact;
