import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Globe,
  Headphones,
  Mail,
  MessageSquare,
  Paperclip,
  Send,
} from 'lucide-react';
import { HELP_FAQS } from './HelpAndSupportData';

export default function HelpAndSupportSections({
  ticketSectionRef,
  supportLogRef,
  faqSectionRef,
  fileInputRef,
  subject,
  setSubject,
  priority,
  setPriority,
  explanation,
  setExplanation,
  attachedFileName,
  setAttachedFileName,
  ticketNotice,
  handleSubmitTicket,
  tickets,
  filteredFaqs,
  openFaqIndex,
  setOpenFaqIndex,
  showAllFaqs,
  setShowAllFaqs,
  openEmailCompose,
  onNavigate,
}) {
  return (
    <div className="sart-help-main-grid">
      {/* Left Column: Raise a Support Ticket + My Support Log */}
      <div className="sart-help-col">
        <form ref={ticketSectionRef} onSubmit={handleSubmitTicket} className="sart-help-card">
          <div className="sart-help-card-header" style={{ justifyContent: 'flex-start' }}>
            <div className="sart-help-card-icon">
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
            <label className="sart-help-label">ISSUE SUBJECT</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Unable to track carrier parcel"
              className="sart-help-input-pill"
            />
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label className="sart-help-label">PRIORITY</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="sart-help-input-pill"
            >
              <option value="Low - General Question">Low - General Question</option>
              <option value="Medium - Performance/Glitch">Medium - Performance/Glitch</option>
              <option value="High - Payment/Booking Issue">High - Payment/Booking Issue</option>
            </select>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label className="sart-help-label">DETAILED EXPLANATION</label>
            <textarea
              required
              rows={4}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Please describe exactly what you were doing, what went wrong, and how our support specialists can assist you."
              className="sart-help-textarea"
            />
          </div>

          {ticketNotice && <div className="sart-help-notice">{ticketNotice}</div>}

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
              className="sart-help-attach-btn"
            >
              <Paperclip size={14} />
              <span>{attachedFileName || 'Attach file (optional)'}</span>
            </button>

            <button type="submit" className="sart-help-submit-btn">
              <Send size={14} />
              <span>Submit Ticket</span>
            </button>
          </div>
        </form>

        {/* My Support Log */}
        <div ref={supportLogRef} className="sart-help-card">
          <div className="sart-help-card-header" style={{ paddingBottom: '14px', marginBottom: '16px' }}>
            <div className="sart-help-card-header-left">
              <div className="sart-help-card-icon">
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
                <div key={ticket.id} className="sart-help-ticket-card">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      marginBottom: '6px',
                    }}
                  >
                    <strong style={{ fontSize: '14.5px', color: '#1D1538' }}>{ticket.subject}</strong>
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
                  <p style={{ margin: '0 0 10px', fontSize: '13px', color: '#5c527a', lineHeight: 1.45 }}>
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
      <div className="sart-help-col">
        <div ref={faqSectionRef} className="sart-help-card">
          <div className="sart-help-card-header" style={{ paddingBottom: '14px', marginBottom: '14px' }}>
            <div className="sart-help-card-header-left">
              <div className="sart-help-card-icon" style={{ fontWeight: 800, fontSize: '16px' }}>
                ?
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: '16.5px', fontWeight: 800, color: '#1D1538' }}>
                  Frequently Asked Questions
                </h2>
                <p style={{ margin: 0, fontSize: '12.5px', color: '#6f658d' }}>Find quick answers</p>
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
              {showAllFaqs ? 'Show less' : `View all (${HELP_FAQS.length})`}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className={`sart-help-faq-item ${isOpen ? 'open' : ''}`}>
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
                    <p style={{ margin: '10px 0 0', fontSize: '13px', lineHeight: 1.55, color: '#5c527a' }}>
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct Support Channels */}
        <div className="sart-help-channels-card">
          <div
            className="sart-help-card-header"
            style={{
              justifyContent: 'flex-start',
              paddingBottom: '14px',
              borderBottom: '1px solid #dfd6f6',
              marginBottom: '14px',
            }}
          >
            <div className="sart-help-card-icon" style={{ background: '#2A1373', color: '#ffffff' }}>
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

          <p style={{ margin: '0 0 16px', fontSize: '13px', lineHeight: 1.55, color: '#463b6b' }}>
            Need instant answers or have specialized account queries? Get in touch directly via our channels below.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="sart-help-channel-row">
              <div className="sart-help-card-header-left">
                <div className="sart-help-card-icon" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
                  <Mail size={16} />
                </div>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.06em', color: '#5b3cc4' }}>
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

            <div className="sart-help-channel-row">
              <div className="sart-help-card-header-left">
                <div className="sart-help-card-icon" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
                  <Globe size={16} />
                </div>
                <div>
                  <div style={{ fontSize: '10.5px', fontWeight: 800, letterSpacing: '0.06em', color: '#5b3cc4' }}>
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
  );
}

