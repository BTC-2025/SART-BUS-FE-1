import React from 'react';
import { Calendar, ChevronDown, Send, Trash2, X } from 'lucide-react';

const SCHEDULE_PRESETS = [
  { label: 'Later today', time: 'Fri, 6:00 PM' },
  { label: 'Tomorrow morning', time: 'Sat, 8:00 AM' },
  { label: 'Monday morning', time: 'Mon, 8:00 AM' },
];

export default function HelpAndSupportComposeEmail({
  showEmailModal,
  setShowEmailModal,
  emailTab,
  setEmailTab,
  emailTo,
  setEmailTo,
  emailSubject,
  setEmailSubject,
  emailBody,
  setEmailBody,
  showScheduleMenu,
  setShowScheduleMenu,
  scheduleStep,
  setScheduleStep,
  scheduleDateTime,
  setScheduleDateTime,
  emailNotice,
  setEmailNotice,
}) {
  if (!showEmailModal) return null;

  return (
    <div className="sart-help-compose-dock">
      <div className="sart-help-compose-card">
        {/* Top Bar */}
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
            <div className="sart-help-notice" style={{ marginTop: '8px', marginBottom: 0 }}>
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
          <div className="sart-help-split-send">
            <button
              type="button"
              className="sart-help-split-main"
              onClick={() => {
                setEmailNotice(`Email sent to ${emailTo || 'support@sartmobility.com'}!`);
                window.setTimeout(() => {
                  setEmailNotice('');
                  setShowEmailModal(false);
                  setEmailBody('');
                }, 1200);
              }}
            >
              <span>Send Email</span>
              <Send size={13} />
            </button>
            <button
              type="button"
              aria-label="Schedule send options"
              className="sart-help-split-arrow"
              onClick={() => {
                setShowScheduleMenu((prev) => !prev);
                setScheduleStep('presets');
              }}
            >
              <ChevronDown size={15} />
            </button>

            {showScheduleMenu && (
              <div className="sart-help-schedule-popover">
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
                    {SCHEDULE_PRESETS.map((opt) => (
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
  );
}

