import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "./customComponent/CustomAnimation.jsx";

const WEBFORM_URL = import.meta.env.VITE_WEBFORM_API_URL
const WEBFORM_ACCESS_KEY = import.meta.env.VITE_WEBFORM_ACCESS_KEY

function ContactForm() {
    const [status, setStatus] = useState(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        setStatus("loading");

        const formData = new FormData();
        formData.append("access_key", WEBFORM_ACCESS_KEY);
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("message", data.message);
        formData.append("botcheck", data.botcheck || "");

        try {
        const res = await fetch(WEBFORM_URL, {
            method: "POST",
            body: formData,
        });

        const result = await res.json();

        if (result.success) {
            setStatus("success");
            reset();
        } else {
            setStatus("error");
        }
        } catch {
        setStatus("error");
        }

        setTimeout(() => setStatus(null), 4000);
    };

    return (
        <section className="py-20 md:py-24 bg-[#0a0a0a] relative">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
            <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center mb-10"
            >
            Send Me a Message
            </motion.h2>

            <motion.form
            onSubmit={handleSubmit(onSubmit)}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6 bg-[#111] border border-white/10 p-8 rounded-2xl shadow-lg relative"
            >
            {/* hidden anti-spam field */}
            <input type="text" {...register("botcheck")} className="hidden" />

            {/* Name */}
            <div>
                <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-lg bg-black border border-white/10 focus:border-white outline-none"
                {...register("name", { required: "Name is required" })}
                />
                {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
                )}
            </div>

            {/* Email */}
            <div>
                <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-lg bg-black border border-white/10 focus:border-white outline-none"
                {...register("email", {
                    required: "Email is required",
                    pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email address",
                    },
                })}
                />
                {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                )}
            </div>

            {/* Message */}
            <div>
                <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-lg bg-black border border-white/10 focus:border-white outline-none resize-none"
                {...register("message", { required: "Message cannot be empty" })}
                />
                {errors.message && (
                <p className="text-red-400 text-sm mt-1">
                    {errors.message.message}
                </p>
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black py-3 rounded-lg font-medium flex justify-center items-center gap-2 hover:scale-[1.02] transition disabled:opacity-50"
            >
                {isSubmitting && (
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                )}
                {isSubmitting ? "Sending..." : "Send Message"}
            </button>
            </motion.form>
        </div>

        {/* Toast Message */}
        <AnimatePresence>
            {status && (
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full shadow-lg text-sm font-medium ${
                status === "success"
                    ? "bg-green-500 text-white"
                    : status === "error"
                    ? "bg-red-500 text-white"
                    : "bg-gray-700 text-white"
                }`}
            >
                {status === "loading" && "Sending message..."}
                {status === "success" && "Message sent successfully"}
                {status === "error" && "Something went wrong"}
            </motion.div>
            )}
        </AnimatePresence>
        </section>
    );
}

export default ContactForm;
