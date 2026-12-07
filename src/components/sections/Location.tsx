import { wedding as w } from "../../config/wedding";

import type { CopyHandler } from "../../types/wedding";

import Heading from "../common/Heading";

interface LocationProps {
  onCopy: CopyHandler;
  onNotify: (message: string) => void;
}

export default function Location({ onCopy, onNotify }: LocationProps) {
  return (
    <section id="location" className="scroll-reveal">
      <Heading en="LOCATION">오시는 길</Heading>

      <div className="venue">
        <strong>{w.venue}</strong>
        <p>{w.hall}</p>
      </div>

      <div className="address">
        <span>{w.address}</span>

        <button
          className="small-button"
          onClick={() => onCopy(w.address, "주소가 복사되었습니다.")}
          disabled={!w.address || w.address === "예식장 주소 입력 예정"}
        >
          복사
        </button>
      </div>

      <div className="map-placeholder">
        <span className="map-pin">◎</span>
        <strong>{w.venue}</strong>
        <small>지도 연동 예정</small>
      </div>

      <div className="map-actions">
        {["네이버지도", "카카오맵", "티맵"].map((name) => (
          <button key={name} onClick={() => onNotify("지도 연동 예정입니다.")}>
            {name}
          </button>
        ))}
      </div>

      <div className="travel">
        <div className="travel-item">
          <strong>지하철</strong>
          <p>{w.transport.subway}</p>
        </div>

        <div className="travel-item">
          <strong>버스</strong>
          <p>{w.transport.bus}</p>
        </div>

        <div className="travel-item">
          <strong>자가용 및 주차 안내</strong>
          <p>{w.transport.parking}</p>
        </div>
      </div>
    </section>
  );
}
