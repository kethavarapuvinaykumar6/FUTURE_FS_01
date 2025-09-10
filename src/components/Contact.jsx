export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-white to-gray-100">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-purple-600">
          Contact Me
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const name = e.target.name.value;
            const email = e.target.email.value;
            const message = e.target.message.value;

            const mailtoLink = `mailto:sagarmary314@gmail.com?subject=Message from ${encodeURIComponent(
              name
            )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

            window.location.href = mailtoLink;
          }}
          className="flex flex-col space-y-6 bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-5 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-5 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            required
            className="p-5 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-purple-400 focus:outline-none transition resize-none"
          ></textarea>
          <button
            type="submit"
            className="px-8 py-4 bg-purple-600 text-white rounded-2xl shadow-lg hover:bg-purple-700 hover:shadow-xl font-semibold transition transform hover:-translate-y-1"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
