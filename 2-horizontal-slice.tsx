/**
 * 2번: 가로 슬라이스만 적용
 *
 * 특징:
 * - flex-col 기반 수직 흐름 레이아웃
 * - absolute → 자연스러운 문서 흐름으로 전환
 * - 하지만 컴포넌트 분리는 없음 (모노리식)
 * - 네이밍도 없어서 구조 파악이 어려움
 */

import React from "react";

const imgBackground =
  "https://www.figma.com/api/mcp/asset/aa05748d-1528-47b1-8558-155db8fa06b1";

export default function HorizontalSliceScreen() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: 375,
        height: 812,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      {/* Status Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 14px 0 21px",
          height: 50,
          position: "relative",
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
        <div style={{ width: 68, height: 50 }} />
      </div>

      {/* Top Navigation */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 44,
          padding: "0 16px",
          background: "#fff",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", gap: 14 }}>
          <BackArrowIcon />
        </div>
        <span
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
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
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ width: 24, height: 24 }} />
          <div style={{ width: 24, height: 24 }} />
        </div>
      </div>

      {/* 인사말 텍스트 영역 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "36px 16px 12px",
        }}
      >
        <div
          style={{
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
      </div>

      {/* 추천 칩 목록 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "0 16px",
          height: 252,
        }}
      >
        <ChipItem text="너비 800이상 1200 이하 책상 찾아줘" />
        <ChipItem text="12평대 화이트 인테리어에 맞는 소파" />
        <ChipItem text="수납장 추천해줘" />
      </div>

      {/* 입력 필드 */}
      <div
        style={{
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

      {/* 배경 이미지 */}
      <div
        style={{
          width: 375,
          height: 293,
          borderRadius: "24px 24px 0 0",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <img
          src={imgBackground}
          alt=""
          style={{ width: "100%", position: "absolute", top: "-177%" }}
        />
      </div>

      {/* Home Indicator */}
      <div
        style={{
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

function ChipItem({ text }: { text: string }) {
  return (
    <div
      style={{
        height: 44,
        background: "#f0f8fc",
        borderRadius: 99,
        display: "flex",
        alignItems: "center",
        padding: "10px 16px 10px 12px",
        gap: 6,
        flexShrink: 0,
      }}
    >
      <SearchIcon />
      <span
        style={{
          fontFamily: "Pretendard, sans-serif",
          fontWeight: 400,
          fontSize: 15,
          lineHeight: "24px",
          color: "#141414",
          letterSpacing: -0.3,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </div>
  );
}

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

function BackArrowIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <path
        d="M15 19l-7-7 7-7"
        stroke="#141414"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
