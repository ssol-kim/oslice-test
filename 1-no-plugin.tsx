/**
 * 1번: 아무것도 적용하지 않음
 *
 * 특징:
 * - 모든 요소가 absolute 포지셔닝으로 배치
 * - 부모-자식 관계 없이 평탄한 구조
 * - 반응형 대응 불가 (고정 좌표)
 * - 컴포넌트 분리 없음
 */

import React from "react";

// 아이콘/이미지 에셋 (Figma에서 추출)
const imgBackground =
  "https://www.figma.com/api/mcp/asset/71d023e7-1d9f-4ae0-8131-caa42c8c991a";
const imgSearchIcon =
  "https://www.figma.com/api/mcp/asset/dcec4349-d715-4cf3-a428-f698c11c46b0";
const imgBackArrow =
  "https://www.figma.com/api/mcp/asset/e1c89845-d210-4a84-a0a0-792af2ed1ba3";

export default function NoPluginScreen() {
  return (
    <div
      style={{
        position: "relative",
        width: 375,
        height: 812,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Status Bar - absolute */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 375,
          height: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 14px 0 21px",
        }}
      >
        <span
          style={{
            fontFamily: "'SF Pro Text', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: -0.28,
          }}
        >
          9:41
        </span>
        <img src={imgBackArrow} alt="" style={{ width: 68, height: 50 }} />
      </div>

      {/* Top Navigation - absolute */}
      <div
        style={{
          position: "absolute",
          top: 50,
          left: 0,
          width: 375,
          height: 44,
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{ position: "absolute", left: 16, top: 10, cursor: "pointer" }}
        >
          <img src={imgBackArrow} alt="뒤로" width={24} height={24} />
        </div>
        <span
          style={{
            fontFamily: "Pretendard, sans-serif",
            fontWeight: 700,
            fontSize: 16,
            lineHeight: "20px",
            color: "#2f3438",
            letterSpacing: -0.3,
          }}
        >
          오늘의집 AI
        </span>
        <div
          style={{
            position: "absolute",
            right: 16,
            top: 10,
            display: "flex",
            gap: 14,
          }}
        >
          <div style={{ width: 24, height: 24 }} />
          <div style={{ width: 24, height: 24 }} />
        </div>
      </div>

      {/* 인사말 텍스트 - absolute */}
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 23,
          fontFamily: "Pretendard, sans-serif",
          fontWeight: 500,
          fontSize: 24,
          lineHeight: "32px",
          color: "#141414",
          letterSpacing: -0.3,
        }}
      >
        <p style={{ margin: 0 }}>안녕하세요.</p>
        <p style={{ margin: 0 }}>무엇을 도와드릴까요?</p>
      </div>

      {/* 추천 칩 1 - absolute */}
      <div
        style={{
          position: "absolute",
          top: 206,
          left: 21,
          height: 44,
          background: "#f0f8fc",
          borderRadius: 99,
          display: "flex",
          alignItems: "center",
          padding: "10px 16px 10px 12px",
          gap: 6,
        }}
      >
        <SearchIcon />
        <span style={chipTextStyle}>너비 800이상 1200 이하 책상 찾아줘</span>
      </div>

      {/* 추천 칩 2 - absolute */}
      <div
        style={{
          position: "absolute",
          top: 258,
          left: 21,
          height: 44,
          background: "#f0f8fc",
          borderRadius: 99,
          display: "flex",
          alignItems: "center",
          padding: "10px 16px 10px 12px",
          gap: 6,
        }}
      >
        <SearchIcon />
        <span style={chipTextStyle}>12평대 화이트 인테리어에 맞는 소파</span>
      </div>

      {/* 추천 칩 3 - absolute */}
      <div
        style={{
          position: "absolute",
          top: 310,
          left: 21,
          height: 44,
          background: "#f0f8fc",
          borderRadius: 99,
          display: "flex",
          alignItems: "center",
          padding: "10px 16px 10px 12px",
          gap: 6,
        }}
      >
        <SearchIcon />
        <span style={chipTextStyle}>수납장 추천해줘</span>
      </div>

      {/* 입력 필드 - absolute */}
      <div
        style={{
          position: "absolute",
          top: 458,
          left: 0,
          width: 375,
          display: "flex",
          justifyContent: "center",
          padding: "8px 0",
          background: "#fff",
        }}
      >
        <div
          style={{
            width: 343,
            height: 44,
            background: "#f5f5f5",
            borderRadius: 99,
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
          }}
        >
          <div
            style={{
              width: 1,
              height: 22,
              background: "#00a1ff",
              marginRight: 8,
            }}
          />
          <span
            style={{
              fontFamily: "Pretendard, sans-serif",
              fontSize: 15,
              color: "#8c8c8c",
              lineHeight: "24px",
              letterSpacing: -0.3,
            }}
          >
            무엇이든 물어보세요
          </span>
        </div>
      </div>

      {/* 배경 이미지 - absolute */}
      <div
        style={{
          position: "absolute",
          top: 518,
          left: 0,
          width: 375,
          height: 293,
          borderRadius: "24px 24px 0 0",
          overflow: "hidden",
        }}
      >
        <img
          src={imgBackground}
          alt=""
          style={{
            width: "100%",
            position: "absolute",
            top: "-177%",
          }}
        />
      </div>

      {/* Home Indicator - absolute */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 375,
          height: 34,
          background: "#fff",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          paddingBottom: 8,
        }}
      >
        <div
          style={{
            width: 134,
            height: 5,
            background: "#000",
            borderRadius: 100,
          }}
        />
      </div>
    </div>
  );
}

const chipTextStyle: React.CSSProperties = {
  fontFamily: "Pretendard, sans-serif",
  fontWeight: 400,
  fontSize: 15,
  lineHeight: "24px",
  color: "#141414",
  letterSpacing: -0.3,
  whiteSpace: "nowrap",
};

function SearchIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <circle cx={8} cy={8} r={5.5} stroke="#00a1ff" strokeWidth={1.5} />
      <line
        x1={12.5}
        y1={12.5}
        x2={16}
        y2={16}
        stroke="#00a1ff"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}
