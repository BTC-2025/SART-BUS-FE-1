import React, { useState } from 'react';
import { Headphones, Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

const BACKEND_URL = 'http://localhost:5000';

export default function HelpAndSupportView({ partnerDetails }) {
  const [form, setForm] = useState({
    businessTier: partnerDetails?.accountType || 'Primary Business',
    requesterName: partnerDetails?.name || '',
    requesterEmail: partnerDetails?.email || '',
    requesterPhone: partnerDetails?.phone || '',
    referenceId: '',
    serviceCategory: 'Payments',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/support-agent/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requesterType: 'business',
          requesterName: `${form.requesterName.trim()} (${form.businessTier})`,
          requesterEmail: form.requesterEmail.trim(),
          requesterPhone: form.requesterPhone.trim(),
          serviceCategory: form.serviceCategory,
          referenceId: form.referenceId.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || 'Failed to send support request.');
        return;
      }
      setTicketNumber(data.ticket?.ticketNumber || 'Submitted');
      setForm((prev) => ({
        ...prev,
        referenceId: '',
        subject: '',
        message: '',
      }));
    } catch {
      setError('Unable to reach support server (http://localhost:5000).');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#640101] flex items-center gap-2">
            <Headphones className="w-6 h-6" />
            <span>Business Help &amp; Support</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Send an issue with your Order ID, reason, and account details directly to the SART Support Desk.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="tel:+919999999999"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Phone className="w-3.5 h-3.5 text-[#640101]" />
            <span>Call Support (+91 99999 99999)</span>
          </a>
          <a
            href="mailto:support@sart.com"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-300 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Mail className="w-3.5 h-3.5 text-[#640101]" />
            <span>support@sart.com</span>
          </a>
        </div>
      </div>

      {ticketNumber && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          <span>
            Support ticket <strong>{ticketNumber}</strong> has been sent to the Support Desk!
          </span>
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Business Account Type *</label>
            <select
              value={form.businessTier}
              onChange={(e) => setForm({ ...form, businessTier: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="Primary Business">Primary Business</option>
              <option value="Secondary Business">Secondary Business</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={form.requesterName}
              onChange={(e) => setForm({ ...form, requesterName: e.target.value })}
              placeholder="e.g. sai 1"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Email ID *</label>
            <input
              type="email"
              required
              value={form.requesterEmail}
              onChange={(e) => setForm({ ...form, requesterEmail: e.target.value })}
              placeholder="e.g. sai1@bnxmail.com"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number (for callback)</label>
            <input
              type="text"
              value={form.requesterPhone}
              onChange={(e) => setForm({ ...form, requesterPhone: e.target.value })}
              placeholder="10-digit mobile number"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Order / Booking ID *</label>
            <input
              type="text"
              required
              value={form.referenceId}
              onChange={(e) => setForm({ ...form, referenceId: e.target.value })}
              placeholder="e.g. ORD-6654"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Issue Type *</label>
            <select
              value={form.serviceCategory}
              onChange={(e) => setForm({ ...form, serviceCategory: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="Payments">Payments</option>
              <option value="Carriers">Carriers</option>
              <option value="Rentals">Rentals</option>
              <option value="Driver">Driver</option>
              <option value="Parking">Parking</option>
              <option value="Orders">Orders</option>
              <option value="General">General</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Reason / Subject *</label>
          <input
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Brief summary of the issue"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Message / Issue Details *</label>
          <textarea
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Describe your issue in detail..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#640101] text-white text-sm font-semibold cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? 'Sending...' : 'Send to Support'}</span>
        </button>
      </form>
    </div>
  );
}
