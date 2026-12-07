import { wedding as w } from "../../config/wedding";

import type { Account as AccountInfo, CopyHandler } from "../../types/wedding";

import Heading from "../common/Heading";

interface AccountGroupProps {
  title: string;
  accounts: AccountInfo[];
  onCopy: CopyHandler;
}

function AccountGroup({ title, accounts, onCopy }: AccountGroupProps) {
  return (
    <details className="account-group">
      <summary>
        <span>{title}</span>
        <span className="chevron">⌄</span>
      </summary>

      <div className="account-content">
        {accounts.map((account, index) => (
          <div className="account-row" key={`${account.role}-${index}`}>
            <div className="account-info">
              <small>
                {account.role} · {account.name}
              </small>

              <p>{account.bank}</p>

              <p className="account-number">{account.number || "등록 예정"}</p>
            </div>

            <button
              className="small-button"
              disabled={!account.number}
              onClick={() =>
                onCopy(account.number, "계좌번호가 복사되었습니다.")
              }
            >
              복사
            </button>
          </div>
        ))}
      </div>
    </details>
  );
}

interface AccountProps {
  onCopy: CopyHandler;
}

export default function Account({ onCopy }: AccountProps) {
  return (
    <section className="tinted scroll-reveal">
      <Heading en="WITH LOVE">마음 전하실 곳</Heading>

      <p className="account-greeting">
        멀리서도 축하의 마음을 전해주시는
        <br />
        모든 분들께 깊이 감사드립니다.
      </p>

      <AccountGroup
        title="신랑 측 계좌번호"
        accounts={w.accounts.groom}
        onCopy={onCopy}
      />

      <AccountGroup
        title="신부 측 계좌번호"
        accounts={w.accounts.bride}
        onCopy={onCopy}
      />
    </section>
  );
}
