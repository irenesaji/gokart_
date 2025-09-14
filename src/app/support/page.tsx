"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";

type IssueForm = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  description: string;
};

export default function Support() {
  const [issueForm, setIssueForm] = useState<IssueForm>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    description: "",
  });

  const supportEmail = "contact@vgogokarting.com";

  const sendEmail = (to: string, subject: string, body: string) => {
    const mailto = `mailto:${to}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  const handleIssueChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setIssueForm((f) => ({ ...f, [name]: value }));
  };

  const submitIssue = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, phone, subject, description } = issueForm;

    if (!name || !email || !subject || !description) {
      alert("Please fill in Name, Email, Subject, and Description.");
      return;
    }

    const body = `
Issue submitted from VGO Support

Name: ${name}
Email: ${email}
Phone: ${phone}

Subject: ${subject}

Description:
${description}
    `.trim();

    sendEmail(supportEmail, `Issue Report - ${subject}`, body);
  };

  return (
    <div className="min-h-screen bg-jetblack text-purewhite flex flex-col items-center py-10 px-6">
      <h1 className="text-4xl font-racing text-rubyred mb-10">
        Customer Support
      </h1>

      <div className="w-full max-w-3xl">
        <section className="bg-jetblack border border-telegrey rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-racing text-rubyred mb-8">
            Raise an Issue
          </h2>
          <form onSubmit={submitIssue} className="space-y-6 font-sans">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="mb-2 text-sm font-medium text-purewhite">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={issueForm.name}
                  onChange={handleIssueChange}
                  placeholder="Your name"
                  className="p-3 rounded bg-telegrey/20 border border-telegrey text-purewhite focus:outline-none focus:ring-2 focus:ring-rubyred"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-sm font-medium text-purewhite">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={issueForm.email}
                  onChange={handleIssueChange}
                  placeholder="you@example.com"
                  className="p-3 rounded bg-telegrey/20 border border-telegrey text-purewhite focus:outline-none focus:ring-2 focus:ring-rubyred"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="mb-2 text-sm font-medium text-purewhite">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={issueForm.phone}
                  onChange={handleIssueChange}
                  placeholder="Optional"
                  className="p-3 rounded bg-telegrey/20 border border-telegrey text-purewhite focus:outline-none focus:ring-2 focus:ring-rubyred"
                />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-sm font-medium text-purewhite">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={issueForm.subject}
                  onChange={handleIssueChange}
                  placeholder="Short summary"
                  className="p-3 rounded bg-telegrey/20 border border-telegrey text-purewhite focus:outline-none focus:ring-2 focus:ring-rubyred"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="mb-2 text-sm font-medium text-purewhite">
                Description *
              </label>
              <textarea
                name="description"
                rows={6}
                value={issueForm.description}
                onChange={handleIssueChange}
                placeholder="Describe the issue in detail..."
                className="p-3 rounded bg-telegrey/20 border border-telegrey text-purewhite focus:outline-none focus:ring-2 focus:ring-rubyred"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 bg-rubyred hover:bg-red-700 rounded-lg text-purewhite font-racing text-lg tracking-wide transition"
            >
              Submit Issue
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
