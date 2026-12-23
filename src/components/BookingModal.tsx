"use client";

import React, { useState } from "react";
import { useBookingModal } from "./BookingContext";

const SERVICE_PRICES: Record<string, string> = {
  "Farm Stay": "8000",
  Camping: "6000",
  Business: "10000",
  Celebration: "9000",
  "Social Gathering": "7500",
  "School Trip": "5000",
};

export default function BookingModal() {
  const { isOpen, closeModal } = useBookingModal();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState("");
  const [members, setMembers] = useState("6");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const price = service ? `₹ ${SERVICE_PRICES[service] || ""}` : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!service) {
      setStatusMsg("Please select a service first.");
      return;
    }
    setStatusMsg(
      `Booking request received for ${service} (${price}) on ${date || "selected date"}. Our team will contact you at ${phone || email}.`
    );
  };

  return (
    <div
      className="ff-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bookingModalLabel"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg w-100">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-white" id="bookingModalLabel">
              Book Your Experience
            </h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={closeModal}
            />
          </div>

          <div className="modal-body">
            <form id="bookingForm" onSubmit={handleSubmit}>
              <div className="row">
                <div className="mb-3 col-md-6">
                  <label htmlFor="bookingFullName" className="form-label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="bookingFullName"
                    placeholder="Enter your name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 col-md-6">
                  <label htmlFor="bookingEmail" className="form-label">
                    Email Id
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="bookingEmail"
                    placeholder="Email Id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 col-md-6">
                  <label htmlFor="bookingPhone" className="form-label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    id="bookingPhone"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 col-md-6">
                  <label htmlFor="bookingDate" className="form-label">
                    Select Date
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    id="bookingDate"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 col-md-10">
                  <label htmlFor="bookingService" className="form-label">
                    Select Service
                  </label>
                  <select
                    className="form-select form-control"
                    id="bookingService"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setStatusMsg(null);
                    }}
                    required
                  >
                    <option value="">-- Select Service --</option>
                    {Object.keys(SERVICE_PRICES).map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3 col-md-2">
                  <label htmlFor="bookingMembers" className="form-label">
                    Members
                  </label>
                  <input
                    type="number"
                    className="form-control"
                    id="bookingMembers"
                    placeholder="6"
                    value={members}
                    onChange={(e) => setMembers(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3 col-md-12">
                  <label htmlFor="bookingPrice" className="form-label">
                    Price (INR)
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="bookingPrice"
                    value={price}
                    readOnly
                  />
                </div>
              </div>

              {statusMsg && (
                <div className="alert alert-success py-2 mb-3">{statusMsg}</div>
              )}

              <div className="d-grid hero-btn2">
                <button
                  type="submit"
                  className="btn btn-primary form-control border-1 border-white"
                >
                  Proceed to Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
