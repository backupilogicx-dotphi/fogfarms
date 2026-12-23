"use client";

import React, { useState } from "react";
import ImageCaptcha from "./ImageCaptcha";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function ContactCallForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [timeslot, setTimeslot] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [captchaExpected, setCaptchaExpected] = useState("");
  const [captchaRefresh, setCaptchaRefresh] = useState(0);
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    timeslot?: string;
    captcha?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [response, setResponse] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: {
      name?: string;
      phone?: string;
      timeslot?: string;
      captcha?: string;
    } = {};

    if (!name.trim() || !/^[a-zA-Z\s]+$/.test(name.trim())) {
      nextErrors.name = "Please enter a valid name.";
    }
    if (!phone.trim() || !/\d{10}$/.test(phone.trim())) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!timeslot) {
      nextErrors.timeslot = "Please select a time slot.";
    }
    if (
      !captchaInput.trim() ||
      captchaInput.trim().toUpperCase() !== captchaExpected.toUpperCase()
    ) {
      nextErrors.captcha = "Invalid CAPTCHA code. Please try again.";
      setCaptchaRefresh((n) => n + 1);
    }

    setErrors(nextErrors);
    setResponse(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        name: name.trim(),
        phone: phone.trim(),
        timeslot,
        subject: "Callback Request from Fog Farms Organic",
      });
      if (result.success) {
        setResponse({
          ok: true,
          message: "✅ Thank you! We will contact you soon.",
        });
        setName("");
        setPhone("");
        setTimeslot("");
        setCaptchaRefresh((n) => n + 1);
      } else {
        setResponse({
          ok: false,
          message: "❌ Something went wrong. Please try again later.",
        });
      }
    } catch {
      setResponse({
        ok: false,
        message: "❌ Something went wrong. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id="contactForm" onSubmit={handleSubmit} noValidate>
      <div className="row form">
        <div className="section-main-title">
          <h1 className="text-white">Reach Out to Us</h1>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <input
              type="text"
              name="Name"
              id="name"
              placeholder="Full Name"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && (
              <small className="error-message d-block text-warning mt-1">
                {errors.name}
              </small>
            )}
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <input
              type="text"
              name="Phone"
              id="phone"
              placeholder="Phone Number"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && (
              <small className="error-message d-block text-warning mt-1">
                {errors.phone}
              </small>
            )}
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <select
              name="TimeSlot"
              id="timeslot"
              className="form-control"
              value={timeslot}
              onChange={(e) => setTimeslot(e.target.value)}
            >
              <option value="" disabled>
                Select Time Slot
              </option>
              <option value="1pm-2pm">1pm-2pm</option>
              <option value="2pm-3pm">2pm-3pm</option>
              <option value="3pm-4pm">3pm-4pm</option>
              <option value="4pm-5pm">4pm-5pm</option>
            </select>
            {errors.timeslot && (
              <small className="error-message d-block text-warning mt-1">
                {errors.timeslot}
              </small>
            )}
          </div>
        </div>

        <div className="col-lg-12">
          <div className="form-box">
            <ImageCaptcha
              value={captchaInput}
              onChange={setCaptchaInput}
              onExpectedChange={setCaptchaExpected}
              refreshTrigger={captchaRefresh}
              error={errors.captcha}
            />
          </div>
        </div>

        <div className="col-lg-12">
          <div className="choose-btn">
            <button
              type="submit"
              id="submit_btn"
              className="btn btn-success"
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Call Now"}
            </button>
          </div>
        </div>

        {response && (
          <div className="col-lg-12 mt-3">
            <div className={response.ok ? "text-success" : "text-danger"}>
              {response.message}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
