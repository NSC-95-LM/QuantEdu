import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Contact Us
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              We’re Here to Help You Succeed
            </h1>
            <p className="text-base text-slate-600">
              Have questions about batch schedules, scholarships, or offline
              VidyaKendras? Reach out to our academic counselors.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <Phone className="mt-0.5 h-5 w-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Student Helpline</p>
                  <p className="text-sm text-slate-600">+91 1800-120-4567 (9 AM – 9 PM)</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <Mail className="mt-0.5 h-5 w-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Email Support</p>
                  <p className="text-sm text-slate-600">support@quantedu.in</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-indigo-600" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Headquarters</p>
                  <p className="text-sm text-slate-600">
                    QuantEdu Tower, Sector 62, Noida, Uttar Pradesh 201309
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Message Received!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Our academic support team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-bold text-slate-900">Send us a Message</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Aarav Sharma"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="aarav@example.com"
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Message / Query
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us which exam or batch you are interested in..."
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
