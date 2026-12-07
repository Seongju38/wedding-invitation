import type { RefObject } from "react";

import { wedding as w } from "../../config/wedding";

import Heading from "../common/Heading";

interface InvitationProps {
  onContact: () => void;

  contactRef: RefObject<HTMLButtonElement | null>;
}

export default function Invitation({ onContact, contactRef }: InvitationProps) {
  return (
    <section className="scroll-reveal">
      <Heading en="INVITATION">소중한 분들을 초대합니다</Heading>

      <div className="floral-symbol">❧</div>

      <div className="greeting">
        {w.greeting.map((line, index) =>
          line ? (
            <div key={index}>{line}</div>
          ) : (
            <div className="greeting-space" key={index} />
          ),
        )}
      </div>

      <div className="parents">
        <p>
          {w.groomParents.join(" · ")}
          <small> 의 아들 </small>
          <strong>{w.groom}</strong>
        </p>

        <p>
          {w.brideParents.join(" · ")}
          <small> 의 딸 </small>
          <strong>{w.bride}</strong>
        </p>
      </div>

      <button className="outline-button" ref={contactRef} onClick={onContact}>
        연락하기
      </button>
    </section>
  );
}
