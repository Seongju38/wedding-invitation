import { wedding as w } from "../../config/wedding";

import type { CopyHandler } from "../../types/wedding";

import Heading from "../common/Heading";
import KakaoMap from "../common/KakaoMap";
import NavigationButtons from "../common/NavigationButtons";

interface LocationProps {
  onCopy: CopyHandler;
  onNotify: (message: string) => void;
}

export default function Location({ onCopy, onNotify }: LocationProps) {
  return (
    <section id="location" className="scroll-reveal">
      <Heading en="LOCATION">오시는 길</Heading>

      {/* 예식장 정보 */}

      <div className="venue">
        <strong>{w.venue}</strong>
        <p>{w.hall}</p>
      </div>

      {/* 주소 및 복사 */}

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

      {/* 카카오맵 */}

      <KakaoMap
        latitude={w.location.latitude}
        longitude={w.location.longitude}
        level={w.location.level}
        title={w.venue}
      />

      {/* 내비게이션 */}

      <NavigationButtons
        destination={{
          name: w.venue,
          address: w.address,
          latitude: w.location.latitude,
          longitude: w.location.longitude,
        }}
        onNotify={onNotify}
      />

      {/* 교통 안내 */}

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
