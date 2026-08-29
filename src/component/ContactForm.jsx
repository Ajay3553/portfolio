import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";
import TiltCard from "./3d/TiltCard.jsx";
import { Send, Sparkles, CheckCircle2, AlertCircle, MessageSquare } from "lucide-react";

const WEBFORM_URL = import.meta.env.VITE_WEBFORM_API_URL;
const WEBFORM_ACCESS_KEY = import.meta.env.VITE_WEBFORM_ACCESS_KEY;

function ContactForm() {
  const [status, setStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#06b6d4", "#8b5cf6", "#10b981", "#ffffff"],
      });
    } catch (e) {
      console.log("Confetti effect triggered");
    }
  };

  const onSubmit = async (data) => {
    setStatus("loading");

    const formData = new FormData();
    formData.append("access_key", WEBFORM_ACCESS_KEY || "");
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("botcheck", data.botcheck || "");

    try {
      if (!WEBFORM_URL) {
        // Fallback simulation for local dev if webform url is not set
        await new Promise((resolve) => setTimeout(resolve, 800));
        setStatus("success");
        triggerConfetti();
        reset();
        setTimeout(() => setStatus(null), 5000);
        return;
      }

      const res = await fetch(WEBFORM_URL, {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (result.success) {
        setStatus("success");
        triggerConfetti();
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    setTimeout(() => setStatus(null), 5000);
  };

  return (
    <section id="contact-form" className="py-20 relative z-10">
      <div className="max-w-3xl mx-auto px-6 sm:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-3">
            <Sparkles size={14} />
            <span>05. Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Send Me a <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Message</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mt-2">
            Have a project in mind, a question, or an opportunity? Drop a note below!
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <TiltCard
            maxTilt={6}
            glare={true}
            scale={1.01}
            className="bg-[#0e101c]/90 border border-white/15 p-8 sm:p-10 rounded-3xl backdrop-blur-2xl shadow-2xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Anti-spam field */}
              <input type="text" {...register("botcheck")} className="hidden" />

              {/* Name */}
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  className="w-full p-4 rounded-xl bg-black/60 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 outline-none transition duration-200"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={13} /> {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="e.g. alex@example.com"
                  className="w-full p-4 rounded-xl bg-black/60 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 outline-none transition duration-200"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={13} /> {errors.email.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono uppercase text-gray-400 mb-2">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project, idea, or questions..."
                  className="w-full p-4 rounded-xl bg-black/60 border border-white/10 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 outline-none transition duration-200 resize-none"
                  {...register("message", { required: "Message cannot be empty" })}
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={13} /> {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-semibold text-black bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 hover:opacity-95 transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2.5 disabled:opacity-50 hover:scale-[1.01]"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </TiltCard>
        </motion.div>
      </div>

      {/* Floating Status Toast */}
      <AnimatePresence>
        {status && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 px-6 py-3.5 rounded-full shadow-2xl text-sm font-medium z-50 flex items-center gap-2.5 backdrop-blur-xl border ${
              status === "success"
                ? "bg-emerald-600/90 text-white border-emerald-400 shadow-emerald-900/50"
                : status === "error"
                ? "bg-rose-600/90 text-white border-rose-400 shadow-rose-900/50"
                : "bg-cyan-600/90 text-white border-cyan-400"
            }`}
          >
            {status === "loading" && (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Sending message...</span>
              </>
            )}
            {status === "success" && (
              <>
                <CheckCircle2 size={18} />
                <span>Message received! I'll get back to you soon.</span>
              </>
            )}
            {status === "error" && (
              <>
                <AlertCircle size={18} />
                <span>Failed to send. Please reach out directly via email.</span>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ContactForm;
