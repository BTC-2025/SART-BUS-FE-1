import React, { useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Clock,
  Globe,
  Headphones,
  Mail,
  MessageSquare,
  Paperclip,
  Search,
  Send,
  Trash2,
  X,
} from 'lucide-react';

const FAQS = [
  {
    category: 'BOOKINGS & RIDES',
    question: 'How do I cancel or reschedule an active Ride, Carrier, or Rental?',
    answer:
      'Open My Bookings from the top navigation, select your active booking, and choose Reschedule or Cancel. Cancellations made before captain dispatch are eligible for an instant full refund.',
  },
  {
    category: 'CARRIER & PARCELS',
    question: 'How do I track my parcel shipment and download an E-Way bill?',
    answer:
      'Go to Carrier > Track Shipment and enter your Tracking ID or Order #. Live GPS updates and downloadable GST/E-Way invoices are available on the order details card.',
  },
  {
    category: 'PAYMENTS & REFUNDS',
    question: 'How long do refunds take to reflect for cancelled bookings?',
    answer:
      'Wallet refunds are instant. UPI, debit card, and net-banking refunds are processed within 2-5 business days depending on your bank.',
  },
  {
    category: 'VEHICLE RENTALS',
    question: 'What documents are required for Self-Drive Rentals?',
    answer:
      'You need a valid original Driving License and one government-issued photo ID (Aadhaar or Passport) verified in your SART profile before pickup.',
  },
  {
    category: 'SUPPORT & ATTACHMENTS',
    question: 'What is the maximum attachment file size for tickets?',
    answer:
      'You can attach screenshots, PDFs, or invoices up to 10 MB per support ticket.',
  },
  {
    category: 'CUSTOMER SUPPORT',
    question: 'How can I track the status of my support requests?',
    answer:
      'All submitted tickets appear immediately in the My Support Log panel on this page with their ticket ID, priority badge, and submission date.',
  },
];

const QUICK_SEARCHES = [
  'Cancel ride',
  'Parcel tracking',
  'Refund status',
  'Rental KYC',
];

export default function HelpAndSupportView({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState('Medium - Performance/Glitch');
  const [explanation, setExplanation] = useState('');
  const [attachedFileName, setAttachedFileName] = useState('');
  const [tickets, setTickets] = useState([]);
  const [ticketNotice, setTicketNotice] = useState('');

  // Compose Email docked window state
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailTab, setEmailTab] = useState('Mail');
  const [emailTo, setEmailTo] = useState('support@sartmobility.com');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [showScheduleMenu, setShowScheduleMenu] = useState(false);
  const [scheduleStep, setScheduleStep] = useState('presets');
  const [scheduleDateTime, setScheduleDateTime] = useState('2026-12-11T15:36');
  const [emailNotice, setEmailNotice] = useState('');

  const fileInputRef = useRef(null);
  const ticketSectionRef = useRef(null);
  const supportLogRef = useRef(null);
  const faqSectionRef = useRef(null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? FAQS.filter(
        (f) =>
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q)
      )
      : FAQS;
    return showAllFaqs ? list : list.slice(0, 6);
  }, [searchQuery, showAllFaqs]);

  const handleSubmitTicket = (e) => {
    e.preventDefault();
    if (!subject.trim() || !explanation.trim()) return;
    const priorityTag = priority.split(' - ')[0].toUpperCase();
    const newTicket = {
      id: `ticket_${Math.floor(100000 + Math.random() * 900000)}`,
      subject: subject.trim(),
      priority: priorityTag,
      explanation: explanation.trim(),
      attachment: attachedFileName || undefined,
      createdAt: new Date().toLocaleString(),
    };
    setTickets((prev) => [newTicket, ...prev]);
    setSubject('');
    setExplanation('');
    setAttachedFileName('');
    setTicketNotice('Support ticket logged successfully.');
    window.setTimeout(() => setTicketNotice(''), 3000);
  };

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openEmailCompose = () => {
    setEmailTo('support@sartmobility.com');
    setShowEmailModal(true);
    setShowScheduleMenu(false);
    setScheduleStep('presets');
  };

  return (
    <div style={{ background: '#F6F4FD', minHeight: '100vh', color: '#1D1538' }}>
      <div
        style={{
          maxWidth: '1220px',
          margin: '0 auto',
          padding: '24px 20px 64px',
        }}
      >

        {/* Hero Banner */}
        <div
          style={{
            background: 'linear-gradient(125deg, #f3effd 0%, #ffffff 52%, #efe9fc 100%)',
            border: '1px solid #e4dcf6',
            borderRadius: '22px',
            padding: '38px 32px',
            marginBottom: '22px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '32px',
            boxShadow: '0 10px 30px rgba(42, 19, 115, 0.05)',
          }}
        >
          {/* Left Floating Icon */}
          <div
            style={{
              flex: '0 0 180px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              height: '120px',
            }}
          >
            <div
              style={{
                width: '112px',
                height: '86px',
                borderRadius: '24px',
                background: 'linear-gradient(135deg, #4b28b8 0%, #2A1373 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 18px 34px rgba(42, 19, 115, 0.28)',
              }}
            >
              <Mail size={36} />
            </div>
            <div
              style={{
                position: 'absolute',
                top: '6px',
                right: '20px',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: '#e5dcfa',
                border: '2px solid #ffffff',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '8px',
                left: '18px',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: '#2A1373',
                border: '3px solid #ffffff',
              }}
            />
          </div>

          {/* Right Search & Quick Chips */}
          <div style={{ flex: '1 1 420px' }}>
            <h1
              style={{
                fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)',
                fontWeight: 800,
                color: '#1D1538',
                margin: '0 0 8px',
                letterSpacing: '-0.02em',
              }}
            >
              How can we help you today? 👋
            </h1>
            <p
              style={{
                fontSize: '14.5px',
                color: '#5c527a',
                margin: '0 0 20px',
              }}
            >
              Search our knowledge base or raise a ticket directly to our support team.
            </p>

            <div
              style={{
                position: 'relative',
                maxWidth: '660px',
                marginBottom: '14px',
              }}
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for help articles, guides or topics..."
                style={{
                  width: '100%',
                  padding: '14px 54px 14px 20px',
                  borderRadius: '999px',
                  border: '1px solid #e2daf5',
                  background: '#ffffff',
                  fontSize: '14px',
                  color: '#1D1538',
                  boxShadow: '0 8px 22px rgba(42, 19, 115, 0.06)',
                  outline: 'none',
                }}
              />
              <button
                type="button"
                onClick={() => scrollTo(faqSectionRef)}
                aria-label="Search FAQs"
                style={{
                  position: 'absolute',
                  right: '7px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#2A1373',
                  color: '#ffffff',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <Search size={16} />
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12.5px',
                color: '#6e648c',
              }}
            >
              <span>Quick searches:</span>
              {QUICK_SEARCHES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setSearchQuery(chip);
                    scrollTo(faqSectionRef);
                  }}
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e3dcf5',
                    borderRadius: '999px',
                    padding: '4px 12px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#2A1373',
                    cursor: 'pointer',
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Quick Action Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px',
            marginBottom: '26px',
          }}
        >
          <button
            type="button"
            onClick={() => scrollTo(ticketSectionRef)}
            style={{
              textAlign: 'left',
              background: '#ffffff',
              border: '1px solid #e6e0f5',
              borderRadius: '18px',
              padding: '20px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(42, 19, 115, 0.03)',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#f0ebfc',
                color: '#2A1373',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <MessageSquare size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#1D1538' }}>
                Raise a Ticket
              </div>
              <div style={{ fontSize: '12.5px', color: '#6f658d', marginTop: '2px' }}>
                Report an issue or get help
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => scrollTo(supportLogRef)}
            style={{
              textAlign: 'left',
              background: '#ffffff',
              border: '1px solid #e6e0f5',
              borderRadius: '18px',
              padding: '20px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(42, 19, 115, 0.03)',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#ebe6fb',
                color: '#2A1373',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ClipboardList size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#1D1538' }}>
                My Tickets
              </div>
              <div style={{ fontSize: '12.5px', color: '#6f658d', marginTop: '2px' }}>
                View your support requests ({tickets.length})
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => scrollTo(faqSectionRef)}
            style={{
              textAlign: 'left',
              background: '#ffffff',
              border: '1px solid #e6e0f5',
              borderRadius: '18px',
              padding: '20px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(42, 19, 115, 0.03)',
            }}
          >
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: '#e7f6ee',
                color: '#198754',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Bookmark size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#1D1538' }}>
                Browse FAQs
              </div>
              <div style={{ fontSize: '12.5px', color: '#6f658d', marginTop: '2px' }}>
                Find quick answers ({FAQS.length} topics)
              </div>
            </div>
          </button>
        </div>

        {/* Main 2-Column Content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '22px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Raise a Support Ticket + My Support Log */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {/* Raise a Support Ticket */}
            <form
              ref={ticketSectionRef}
              onSubmit={handleSubmitTicket}
              style={{
                background: '#ffffff',
                border: '1px solid #e6e0f5',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 6px 20px rgba(42, 19, 115, 0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #f0ebfa',
                  marginBottom: '18px',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '11px',
                    background: '#f0ebfc',
                    color: '#2A1373',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: '#1D1538' }}>
                    Raise a Support Ticket
                  </h2>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#6f658d' }}>
                    Fill in the details and we&apos;ll get back to you.
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: '#7c719a',
                    marginBottom: '6px',
                  }}
                >
                  ISSUE SUBJECT
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Unable to track carrier parcel"
                  style={{
                    width: '100%',
                    padding: '11px 16px',
                    borderRadius: '999px',
                    border: '1px solid #e3dcf5',
                    background: '#fdfcff',
                    fontSize: '13.5px',
                    color: '#1D1538',
                    outline: 'none',
                  }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: '#7c719a',
                    marginBottom: '6px',
                  }}
                >
                  PRIORITY
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '11px 16px',
                    borderRadius: '999px',
                    border: '1px solid #e3dcf5',
                    background: '#fdfcff',
                    fontSize: '13.5px',
                    color: '#1D1538',
                    outline: 'none',
                  }}
                >
                  <option value="Low - General Question">Low - General Question</option>
                  <option value="Medium - Performance/Glitch">Medium - Performance/Glitch</option>
                  <option value="High - Payment/Booking Issue">High - Payment/Booking Issue</option>
                </select>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: '#7c719a',
                    marginBottom: '6px',
                  }}
                >
                  DETAILED EXPLANATION
                </label>
                <textarea
                  required
                  rows={4}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Please describe exactly what you were doing, what went wrong, and how our support specialists can assist you."
                  style={{
                    width: '100%',
                    padding: '13px 16px',
                    borderRadius: '18px',
                    border: '1px solid #e3dcf5',
                    background: '#fdfcff',
                    fontSize: '13.5px',
                    color: '#1D1538',
                    resize: 'vertical',
                    outline: 'none',
                  }}
                />
              </div>

              {ticketNotice && (
                <div
                  style={{
                    marginBottom: '12px',
                    padding: '9px 14px',
                    borderRadius: '10px',
                    background: '#ede8fb',
                    color: '#2A1373',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  {ticketNotice}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setAttachedFileName(file ? file.name : '');
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    background: '#ffffff',
                    border: '1px solid #e3dcf5',
                    borderRadius: '999px',
                    padding: '10px 18px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#1D1538',
                    cursor: 'pointer',
                  }}
                >
                  <Paperclip size={14} />
                  <span>{attachedFileName ? attachedFileName : 'Attach file (optional)'}</span>
                </button>

                <button
                  type="submit"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#2A1373',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '10px 22px',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 8px 18px rgba(42, 19, 115, 0.24)',
                  }}
                >
                  <Send size={14} />
                  <span>Submit Ticket</span>
                </button>
              </div>
            </form>

            {/* My Support Log (Image 3) */}
            <div
              ref={supportLogRef}
              style={{
                background: '#ffffff',
                border: '1px solid #e6e0f5',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 6px 20px rgba(42, 19, 115, 0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #f0ebfa',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      background: '#f0ebfc',
                      color: '#2A1373',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ClipboardList size={18} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#1D1538' }}>
                      My Support Log
                    </h3>
                    <p style={{ margin: 0, fontSize: '12px', color: '#6f658d' }}>
                      Track the status of your submitted tickets.
                    </p>
                  </div>
                </div>

                <span
                  style={{
                    background: '#f3effd',
                    color: '#2A1373',
                    fontSize: '11px',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {tickets.length} LOGGED
                </span>
              </div>

              {tickets.length === 0 ? (
                <div
                  style={{
                    border: '1.5px dashed #e2daf5',
                    borderRadius: '16px',
                    padding: '34px 20px',
                    textAlign: 'center',
                    color: '#7e739e',
                    fontSize: '13.5px',
                  }}
                >
                  No filed tickets detected in your system history.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      style={{
                        border: '1px solid #ece6fa',
                        borderLeft: '4px solid #f59e0b',
                        borderRadius: '14px',
                        padding: '14px 16px',
                        background: '#fcfbff',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          marginBottom: '6px',
                        }}
                      >
                        <strong style={{ fontSize: '14.5px', color: '#1D1538' }}>
                          {ticket.subject}
                        </strong>
                        <span
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 800,
                            padding: '3px 9px',
                            borderRadius: '999px',
                            background: '#fef3c7',
                            color: '#b45309',
                          }}
                        >
                          {ticket.priority}
                        </span>
                      </div>
                      <p
                        style={{
                          margin: '0 0 10px',
                          fontSize: '13px',
                          color: '#5c527a',
                          lineHeight: 1.45,
                        }}
                      >
                        {ticket.explanation}
                      </p>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '11.5px',
                          color: '#8a80a8',
                          borderTop: '1px solid #f0ebfa',
                          paddingTop: '8px',
                        }}
                      >
                        <span>{ticket.id}</span>
                        <span>{ticket.createdAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: FAQs + Direct Support Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            {/* Frequently Asked Questions */}
            <div
              ref={faqSectionRef}
              style={{
                background: '#ffffff',
                border: '1px solid #e6e0f5',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 6px 20px rgba(42, 19, 115, 0.04)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #f0ebfa',
                  marginBottom: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      background: '#f0ebfc',
                      color: '#2A1373',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '16px',
                    }}
                  >
                    ?
                  </div>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: '#1D1538' }}>
                      Frequently Asked Questions
                    </h2>
                    <p style={{ margin: 0, fontSize: '12.5px', color: '#6f658d' }}>
                      Find quick answers
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllFaqs((prev) => !prev)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#2A1373',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {showAllFaqs ? 'Show less' : `View all (${FAQS.length})`}
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      style={{
                        border: '1px solid #ece6fa',
                        borderRadius: '14px',
                        padding: '14px 16px',
                        background: isOpen ? '#faf8fe' : '#ffffff',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          background: 'transparent',
                          border: 'none',
                          textAlign: 'left',
                          cursor: 'pointer',
                          padding: 0,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontSize: '10.5px',
                              fontWeight: 800,
                              letterSpacing: '0.06em',
                              color: '#5b3cc4',
                              marginBottom: '4px',
                            }}
                          >
                            {faq.category}
                          </div>
                          <div
                            style={{
                              fontSize: '14px',
                              fontWeight: 700,
                              color: isOpen ? '#2A1373' : '#1D1538',
                            }}
                          >
                            {faq.question}
                          </div>
                        </div>
                        <span style={{ color: '#8b80a8', flexShrink: 0 }}>
                          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </span>
                      </button>

                      {isOpen && (
                        <p
                          style={{
                            margin: '10px 0 0',
                            fontSize: '13px',
                            lineHeight: 1.55,
                            color: '#5c527a',
                          }}
                        >
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Support Channels (Light #2A1373 Theme) */}
            <div
              style={{
                background: 'linear-gradient(135deg, #f3effd 0%, #ebe4fb 100%)',
                border: '1px solid #dcd2f5',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 10px 26px rgba(42, 19, 115, 0.08)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid #dfd6f6',
                  marginBottom: '14px',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '11px',
                    background: '#2A1373',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Headphones size={18} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#1D1538' }}>
                    Direct Support Channels
                  </h3>
                  <p style={{ margin: 0, fontSize: '12px', color: '#5c527a' }}>
                    Get in touch directly via our channels below.
                  </p>
                </div>
              </div>

              <p
                style={{
                  margin: '0 0 16px',
                  fontSize: '13px',
                  lineHeight: 1.55,
                  color: '#463b6b',
                }}
              >
                Need instant answers or have specialized account queries? Get in touch directly via our channels below.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    background: '#ffffff',
                    border: '1px solid #e2daf5',
                    borderRadius: '14px',
                    padding: '14px 16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: '#f0ebfc',
                        color: '#2A1373',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Mail size={16} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          color: '#5b3cc4',
                        }}
                      >
                        EMAIL SUPPORT
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1D1538' }}>
                        support@sartmobility.com
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={openEmailCompose}
                    style={{
                      background: '#f0ebfc',
                      color: '#2A1373',
                      border: '1px solid #d5c9f5',
                      borderRadius: '999px',
                      padding: '6px 14px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    24/7 Support
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    background: '#ffffff',
                    border: '1px solid #e2daf5',
                    borderRadius: '14px',
                    padding: '14px 16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        background: '#f0ebfc',
                        color: '#2A1373',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Globe size={16} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '10.5px',
                          fontWeight: 800,
                          letterSpacing: '0.06em',
                          color: '#5b3cc4',
                        }}
                      >
                        OFFICIAL PORTAL
                      </div>
                      <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#1D1538' }}>
                        sartmobility.com
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('dashboard')}
                    style={{
                      background: '#e7f6ee',
                      color: '#198754',
                      border: '1px solid #bfe6d0',
                      borderRadius: '999px',
                      padding: '6px 14px',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Visit Portal
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compose Email Docked Window (Right End) */}
      {showEmailModal && (
        <div
          style={{
            position: 'fixed',
            bottom: '8px',
            right: '8px',
            zIndex: 9999,
            width: 'min(580px, calc(100vw - 16px))',
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              border: '1px solid #e2daf5',
              boxShadow: '0 24px 48px rgba(42, 19, 115, 0.22)',
              width: '100%',
              overflow: 'visible',
              position: 'relative',
            }}
          >
            {/* Modal Top Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 18px',
                borderBottom: '1px solid #f0ebfa',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  background: '#f3effd',
                  borderRadius: '10px',
                  padding: '3px',
                  gap: '2px',
                }}
              >
                {['Mail', 'Casbox'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setEmailTab(t)}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '5px 14px',
                      fontSize: '13px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: emailTab === t ? '#ffffff' : 'transparent',
                      color: emailTab === t ? '#2A1373' : '#6b618a',
                      boxShadow: emailTab === t ? '0 1px 4px rgba(42,19,115,0.1)' : 'none',
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowEmailModal(false)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: '18px',
                  color: '#6b618a',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                  alignItems: 'center',
                }}
                aria-label="Close compose"
              >
                <X size={18} />
              </button>
            </div>

            {/* To Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '11px 18px',
                borderBottom: '1px solid #f0ebfa',
                fontSize: '13.5px',
              }}
            >
              <span style={{ color: '#6b618a', fontWeight: 500 }}>To</span>
              {emailTo ? (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#f3effd',
                    color: '#2A1373',
                    border: '1px solid #dcd2f5',
                    borderRadius: '999px',
                    padding: '4px 12px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                  }}
                >
                  <span>{emailTo}</span>
                  <button
                    type="button"
                    onClick={() => setEmailTo('')}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: '#2A1373',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'inline-flex',
                    }}
                  >
                    <X size={13} />
                  </button>
                </span>
              ) : (
                <input
                  type="email"
                  value={emailTo}
                  onChange={(e) => setEmailTo(e.target.value)}
                  placeholder="support@sartmobility.com"
                  style={{
                    border: 'none',
                    outline: 'none',
                    flex: 1,
                    fontSize: '13.5px',
                    color: '#1D1538',
                  }}
                />
              )}
            </div>

            {/* Subject Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '11px 18px',
                borderBottom: '1px solid #f0ebfa',
                fontSize: '13.5px',
              }}
            >
              <span style={{ color: '#6b618a', fontWeight: 500 }}>Subject:</span>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                placeholder="SART Support Inquiry"
                style={{
                  border: 'none',
                  outline: 'none',
                  flex: 1,
                  fontSize: '13.5px',
                  color: '#1D1538',
                }}
              />
            </div>

            {/* Body */}
            <div style={{ padding: '14px 18px' }}>
              <textarea
                rows={7}
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                placeholder="Type your message here..."
                style={{
                  width: '100%',
                  border: 'none',
                  outline: 'none',
                  resize: 'none',
                  fontSize: '14px',
                  color: '#1D1538',
                  lineHeight: 1.55,
                }}
              />
              {emailNotice && (
                <div
                  style={{
                    marginTop: '8px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: '#ede8fb',
                    color: '#2A1373',
                    fontSize: '12.5px',
                    fontWeight: 600,
                  }}
                >
                  {emailNotice}
                </div>
              )}
            </div>

            {/* Footer with Split Send Email + Schedule Send Popover */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 18px 16px',
                position: 'relative',
              }}
            >
              <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'stretch' }}>
                <button
                  type="button"
                  onClick={() => {
                    setEmailNotice(`Email sent to ${emailTo || 'support@sartmobility.com'}!`);
                    window.setTimeout(() => {
                      setEmailNotice('');
                      setShowEmailModal(false);
                      setEmailBody('');
                    }, 1200);
                  }}
                  style={{
                    background: '#2A1373',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '999px 0 0 999px',
                    height: '38px',
                    padding: '0 16px',
                    fontSize: '13px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Send Email</span>
                  <Send size={13} />
                </button>
                <button
                  type="button"
                  aria-label="Schedule send options"
                  onClick={() => {
                    setShowScheduleMenu((prev) => !prev);
                    setScheduleStep('presets');
                  }}
                  style={{
                    background: '#3B1E96',
                    color: '#ffffff',
                    border: 'none',
                    borderLeft: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '0 999px 999px 0',
                    height: '38px',
                    padding: '0 12px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <ChevronDown size={15} />
                </button>

                {/* Schedule Send Popover (Images 1 & 2) */}
                {showScheduleMenu && (
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '48px',
                      left: 0,
                      width: '295px',
                      background: '#ffffff',
                      borderRadius: '16px',
                      border: '1px solid #e2daf5',
                      boxShadow: '0 18px 36px rgba(42, 19, 115, 0.2)',
                      padding: '14px 16px',
                      zIndex: 10000,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingBottom: '10px',
                        borderBottom: '1px solid #f0ebfa',
                        marginBottom: '10px',
                      }}
                    >
                      <strong style={{ fontSize: '14px', color: '#1D1538' }}>Schedule send</strong>
                      <button
                        type="button"
                        onClick={() => setShowScheduleMenu(false)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#6b618a',
                          cursor: 'pointer',
                          padding: 0,
                          display: 'flex',
                        }}
                      >
                        <X size={15} />
                      </button>
                    </div>

                    {scheduleStep === 'presets' ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {[
                          { label: 'Later today', time: 'Fri, 6:00 PM' },
                          { label: 'Tomorrow morning', time: 'Sat, 8:00 AM' },
                          { label: 'Monday morning', time: 'Mon, 8:00 AM' },
                        ].map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => {
                              setShowScheduleMenu(false);
                              setEmailNotice(`Scheduled for ${opt.label} (${opt.time})`);
                            }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '9px 10px',
                              borderRadius: '10px',
                              border: 'none',
                              background: 'transparent',
                              cursor: 'pointer',
                              fontSize: '13px',
                              color: '#1D1538',
                              textAlign: 'left',
                            }}
                          >
                            <span style={{ fontWeight: 500 }}>{opt.label}</span>
                            <span style={{ fontSize: '12px', color: '#8a80a8' }}>{opt.time}</span>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setScheduleStep('custom')}
                          style={{
                            marginTop: '6px',
                            padding: '10px 12px',
                            borderRadius: '10px',
                            border: 'none',
                            background: '#f3effd',
                            color: '#2A1373',
                            fontSize: '13px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          Select date &amp; time
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div
                          style={{
                            fontSize: '12.5px',
                            color: '#6b618a',
                            marginBottom: '8px',
                            fontWeight: 500,
                          }}
                        >
                          Select Date &amp; Time
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            border: '1px solid #dcd2f5',
                            borderRadius: '999px',
                            padding: '7px 12px',
                            marginBottom: '14px',
                          }}
                        >
                          <Calendar size={14} style={{ color: '#2A1373' }} />
                          <input
                            type="datetime-local"
                            value={scheduleDateTime}
                            onChange={(e) => setScheduleDateTime(e.target.value)}
                            style={{
                              border: 'none',
                              outline: 'none',
                              fontSize: '12.5px',
                              color: '#1D1538',
                              flex: 1,
                              background: 'transparent',
                            }}
                          />
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            gap: '12px',
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setScheduleStep('presets')}
                            style={{
                              border: 'none',
                              background: 'transparent',
                              color: '#5c527a',
                              fontSize: '13px',
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setShowScheduleMenu(false);
                              setEmailNotice(
                                `Scheduled for ${new Date(scheduleDateTime).toLocaleString()}`
                              );
                            }}
                            style={{
                              background: '#2A1373',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '999px',
                              padding: '8px 18px',
                              fontSize: '13px',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            Schedule
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setEmailBody('');
                  setEmailSubject('');
                  setShowEmailModal(false);
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#dc2626',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <Trash2 size={14} />
                <span>Discard</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
