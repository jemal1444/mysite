"use client";

export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-[#111] text-white">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-8 text-gray-400">
          Want to work together or have a question? Drop a message below!
        </p>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            className="p-3 bg-gray-900 rounded"
          />
          <input
            type="email"
            placeholder="Your email"
            className="p-3 bg-gray-900 rounded"
          />
          <textarea
            placeholder="Your message"
            rows={5}
            className="p-3 bg-gray-900 rounded"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-purple-700 text-white font-semibold py-3 rounded transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};
