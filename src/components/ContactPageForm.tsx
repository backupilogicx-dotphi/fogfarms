"use client";

import React, { useState } from "react";
import ImageCaptcha from "./ImageCaptcha";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function ContactPageForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaExpected, setCaptchaExpected] = useState("");
  const [captchaRefresh, setCaptchaRefresh] = useState(0);
  const [captchaError, setCaptchaError] = useState<string | undefined>();
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCaptchaError(undefined);
    if (!firstName.trim() || !phone.trim()) {
      setStatus({ ok: false, text: "Please enter your first name and phone number." });
      return;
    }
    if (
      !captchaInput.trim() ||
      captchaInput.trim().toUpperCase() !== captchaExpected.toUpperCase()
    ) {
      setCaptchaError("Invalid CAPTCHA code. Please try again.");
      setCaptchaRefresh((n) => n + 1);
      return;
    }
    setSubmitting(true);
    setStatus(null);
    try {
      const result = await submitEnquiry({
        name: `${firstName} ${lastName}`.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        subject: "Contact Page Enquiry - Fog Farms Organic",
      });
      if (result.success) {
        setStatus({ ok: true, text: "✅ Thank you! We will contact you soon." });
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setCaptchaRefresh((n) => n + 1);
      } else {
        setStatus({ ok: false, text: "❌ Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ ok: false, text: "❌ Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id="myForm" onSubmit={handleSubmit} noValidate>
      <div className="row form">
        <div className="contact-form-title">
          <h2>Get In Touch</h2>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <input
              type="email"
              name="email"
              placeholder="E-Mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <textarea
              name="message"
              cols={30}
              rows={10}
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <ImageCaptcha
              value={captchaInput}
              onChange={setCaptchaInput}
              onExpectedChange={setCaptchaExpected}
              refreshTrigger={captchaRefresh}
              darkText
              error={captchaError}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="submit-button">
            <button type="submit" disabled={submitting}>
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </div>

        {status && (
          <div className="col-lg-12 mt-3">
            <div className={status.ok ? "text-success" : "text-danger"}>
              {status.text}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
