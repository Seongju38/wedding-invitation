import { useRef } from "react";

import { wedding as w } from "../../config/wedding";

import type { Contact } from "../../types/wedding";

import { useModal } from "../../hooks/useModal";

interface ContactGroupProps {
  title: string;
  contacts: Contact[];
}

function ContactGroup({ title, contacts }: ContactGroupProps) {
  return (
    <div className="contact-group">
      <h3>{title}</h3>

      {contacts.map((contact, index) => {
        const phone = contact.phone.replace(/[^\d+]/g, "");

        return (
          <div className="contact-row" key={`${contact.role}-${index}`}>
            <div className="contact-person">
              <small>{contact.role}</small>
              <strong>{contact.name}</strong>
            </div>

            <div className="contact-actions">
              {phone ? (
                <>
                  <a
                    href={`tel:${phone}`}
                    className="contact-icon"
                    aria-label={`${contact.name}에게 전화하기`}
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>

                  <a
                    href={`sms:${phone}`}
                    className="contact-icon"
                    aria-label={`${contact.name}에게 문자 보내기`}
                  >
                    <svg viewBox="0 0 24 24" fill="none">
                      <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />

                      <path
                        d="m3 7 9 6 9-6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </a>
                </>
              ) : (
                <span className="not-registered">등록 예정</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useModal({
    open,
    dialogRef,
    onClose,
  });

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <div className="eyebrow">CONTACT</div>

            <h2 id="contact-title">연락하기</h2>
          </div>

          <button
            className="modal-close"
            data-dialog-close
            onClick={onClose}
            aria-label="연락처 닫기"
          >
            ×
          </button>
        </div>

        <ContactGroup title="신랑 측" contacts={w.contacts.groom} />

        <ContactGroup title="신부 측" contacts={w.contacts.bride} />

        <button className="outline-button full-width" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}
