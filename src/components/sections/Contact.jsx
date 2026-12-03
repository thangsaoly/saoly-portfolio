import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Send, CheckCircle, AlertCircle, Mail } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";
import { Section } from "../ui/Section";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitError(null);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          name: data.name,
          reply_to: data.email,
          email: data.email,
          message: data.message,
          title: data.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSubmitted(true);
      reset();
    } catch {
      setSubmitError(
        "Could not send your message right now. Please try again or email thangsaoly987@gmail.com directly."
      );
    }
  };

  return (
    <Section
      id="contact"
      title="Let's Build Something"
      subtitle="Have a question, a project, or a role in mind? Drop me a message below and I'll get back to you."
      className="max-w-6xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Contact Form Card */}
        <div className="lg:col-span-7 relative border border-white/10 bg-neutral-900/65 rounded-3xl p-7 sm:p-9 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle size={52} className="text-emerald-400 mb-5" aria-hidden="true" />
              <h3 className="text-2xl font-bold text-foreground mb-2">Message Sent</h3>
              <p className="text-neutral-300 max-w-sm mb-8">
                Thanks for reaching out — I’ll reply to your inbox as soon as possible.
              </p>
              <Button onClick={() => setIsSubmitted(false)}>
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    autoComplete="name"
                    error={errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    {...register("name")}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="text-red-400 text-xs mt-1.5 pl-0.5">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    error={errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-red-400 text-xs mt-1.5 pl-0.5">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  rows={5}
                  error={errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  {...register("message")}
                  placeholder="Tell me about the project or role..."
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="text-red-400 text-xs mt-1.5 pl-0.5">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 text-red-300 bg-red-500/10 border border-red-500/25 p-3.5 rounded-xl text-sm"
                >
                  <AlertCircle size={17} className="shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{submitError}</p>
                </div>
              )}

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    Send Message
                  </>
                )}
              </Button>

              <p className="pt-1 text-center text-xs text-neutral-400 flex items-center justify-center gap-1.5">
                <Mail size={13} className="text-primary/80" aria-hidden="true" />
                <span>Prefer email?</span>
                <a
                  href="mailto:thangsaoly987@gmail.com"
                  className="text-neutral-200 hover:text-primary underline transition-colors"
                >
                  thangsaoly987@gmail.com
                </a>
              </p>
            </form>
          )}
        </div>

        {/* Robot Illustration on the right — clean grounded shadow, no neon blur blob */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
            }}
            className="relative flex items-center justify-center w-full"
          >
            <img
              src="/Robot.webp"
              alt="Thang Saoly portfolio robot mascot"
              className="w-48 sm:w-64 lg:w-full max-w-[320px] h-auto object-contain select-none pointer-events-none drop-shadow-[0_28px_36px_rgba(0,0,0,0.75)]"
              decoding="async"
            />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
