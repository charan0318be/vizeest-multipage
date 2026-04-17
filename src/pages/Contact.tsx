import { useState } from "react";
import { GlassCard } from "@/components/GlassCard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
 <Navbar/>
      {/* MAIN CONTENT */}
      <section className="flex-grow py-24 flex items-center justify-center px-4">

        <GlassCard className="w-full max-w-2xl p-8">

          {/* HEADER */}
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Talk to Us
          </h2>

          {/* FORM */}
          <form className="space-y-5">

            {/* ROW 1 */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div>
                <label className="text-sm text-muted-foreground">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              <div>
                <label className="text-sm text-muted-foreground">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="john@company.com"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

            </div>

            {/* ROW 2 */}
            <div className="grid sm:grid-cols-2 gap-4">

              <div>
                <label className="text-sm text-muted-foreground">
                  Phone Number
                </label>
                <input
                  type="text"
                  placeholder="+1 (555) 123-4567"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>

              {/* <div>
                <label className="text-sm text-muted-foreground">
                  Subject
                </label>
                <select
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <option>Select subject</option>
                  <option>General Inquiry</option>
                  <option>Demo Request</option>
                  <option>Pricing</option>
                </select>
              </div> */}

            </div>

            {/* MESSAGE */}
            <div>
              <label className="text-sm text-muted-foreground">
                Message *
              </label>
              <textarea
                rows={5}
                placeholder="How can we help you?"
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-[#66c6c6] to-[#4db2b2] text-black font-medium text-lg hover:opacity-90 transition-all duration-300"
            >
              Send Message
            </button>

            {/* INFO TEXT */}
            <p className="text-center text-sm text-muted-foreground mt-3">
              We typically respond within 24 business hours.
            </p>

          </form>

        </GlassCard>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}