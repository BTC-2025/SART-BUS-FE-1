import React, { useMemo, useRef, useState } from 'react';
import { Bookmark, ClipboardList, Mail, MessageSquare, Search } from 'lucide-react';
import HelpAndSupportComposeEmail from './HelpAndSupportComposeEmail';
import HelpAndSupportSections from './HelpAndSupportSections';
import { HELP_FAQS, HELP_QUICK_SEARCHES } from './HelpAndSupportData';
import './HelpAndSupportView.css';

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
      ? HELP_FAQS.filter(
          (f) =>
            f.question.toLowerCase().includes(q) ||
            f.answer.toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
        )
      : HELP_FAQS;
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
    <div className="sart-help-page">
      <div className="sart-help-container">
        {/* Hero Banner */}
        <div className="sart-help-hero">
          <div className="sart-help-hero-visual">
            <div className="sart-help-hero-mail">
              <Mail size={36} />
            </div>
            <div className="sart-help-hero-orb-top" />
            <div className="sart-help-hero-orb-bottom" />
          </div>

          <div style={{ flex: '1 1 420px' }}>
            <h1 className="sart-help-hero-title">How can we help you today? 👋</h1>
            <p className="sart-help-hero-sub">
              Search our knowledge base or raise a ticket directly to our support team.
            </p>

            <div className="sart-help-search-wrap">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for help articles, guides or topics..."
                className="sart-help-search-input"
              />
              <button
                type="button"
                onClick={() => scrollTo(faqSectionRef)}
                aria-label="Search FAQs"
                className="sart-help-search-btn"
              >
                <Search size={16} />
              </button>
            </div>

            <div className="sart-help-quick-row">
              <span>Quick searches:</span>
              {HELP_QUICK_SEARCHES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setSearchQuery(chip);
                    scrollTo(faqSectionRef);
                  }}
                  className="sart-help-quick-chip"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Quick Action Cards */}
        <div className="sart-help-actions-grid">
          <button
            type="button"
            onClick={() => scrollTo(ticketSectionRef)}
            className="sart-help-action-card"
          >
            <div
              className="sart-help-action-icon"
              style={{ background: '#f0ebfc', color: '#2A1373' }}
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
            className="sart-help-action-card"
          >
            <div
              className="sart-help-action-icon"
              style={{ background: '#ebe6fb', color: '#2A1373' }}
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
            className="sart-help-action-card"
          >
            <div
              className="sart-help-action-icon"
              style={{ background: '#e7f6ee', color: '#198754' }}
            >
              <Bookmark size={19} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '15px', color: '#1D1538' }}>
                Browse FAQs
              </div>
              <div style={{ fontSize: '12.5px', color: '#6f658d', marginTop: '2px' }}>
                Find quick answers ({HELP_FAQS.length} topics)
              </div>
            </div>
          </button>
        </div>

        {/* Main 2-Column Content */}
        <HelpAndSupportSections
          ticketSectionRef={ticketSectionRef}
          supportLogRef={supportLogRef}
          faqSectionRef={faqSectionRef}
          fileInputRef={fileInputRef}
          subject={subject}
          setSubject={setSubject}
          priority={priority}
          setPriority={setPriority}
          explanation={explanation}
          setExplanation={setExplanation}
          attachedFileName={attachedFileName}
          setAttachedFileName={setAttachedFileName}
          ticketNotice={ticketNotice}
          handleSubmitTicket={handleSubmitTicket}
          tickets={tickets}
          filteredFaqs={filteredFaqs}
          openFaqIndex={openFaqIndex}
          setOpenFaqIndex={setOpenFaqIndex}
          showAllFaqs={showAllFaqs}
          setShowAllFaqs={setShowAllFaqs}
          openEmailCompose={openEmailCompose}
          onNavigate={onNavigate}
        />
      </div>

      {/* Compose Email Docked Window (Right End) */}
      <HelpAndSupportComposeEmail
        showEmailModal={showEmailModal}
        setShowEmailModal={setShowEmailModal}
        emailTab={emailTab}
        setEmailTab={setEmailTab}
        emailTo={emailTo}
        setEmailTo={setEmailTo}
        emailSubject={emailSubject}
        setEmailSubject={setEmailSubject}
        emailBody={emailBody}
        setEmailBody={setEmailBody}
        showScheduleMenu={showScheduleMenu}
        setShowScheduleMenu={setShowScheduleMenu}
        scheduleStep={scheduleStep}
        setScheduleStep={setScheduleStep}
        scheduleDateTime={scheduleDateTime}
        setScheduleDateTime={setScheduleDateTime}
        emailNotice={emailNotice}
        setEmailNotice={setEmailNotice}
      />
    </div>
  );
}
