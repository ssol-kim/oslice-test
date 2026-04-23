/**
 * 3번: 가로 슬라이스 + 네이밍 + 컴포넌트 지정
 *
 * 특징:
 * - flex-col 기반 수직 흐름 레이아웃
 * - 의미 있는 영역 분리: Body, TextArea, Content, Row
 * - 재사용 가능한 컴포넌트 추출: ShortcutButton, ChatInput, Keyboard
 * - 컴포넌트 props로 변형 제어 가능
 * - 실제 프로덕션 코드에 가장 가까운 구조
 */

import React from "react";

// ─── 아이콘 컴포넌트 ───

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

function SparklesHouseIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <path
        d="M9 2L3 8v7a1 1 0 001 1h10a1 1 0 001-1V8L9 2z"
        stroke="#00a1ff"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d="M12 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z"
        fill="#00a1ff"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none">
      <rect x={3} y={3} width={12} height={5} rx={1} stroke="#00a1ff" strokeWidth={1.5} />
      <rect x={3} y={10} width={12} height={5} rx={1} stroke="#00a1ff" strokeWidth={1.5} />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 12 12" fill="none">
      <path
        d="M4.5 2.5l3.5 3.5-3.5 3.5"
        stroke="#8c8c8c"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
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

// ─── [SpaceAI] AI Styling Chat Shortcut Button (아이콘 + 텍스트) ───

interface ShortcutButtonWithIconProps {
  icon: React.ReactNode;
  text: string;
  onClick?: () => void;
}

function ShortcutButtonWithIcon({
  icon,
  text,
  onClick,
}: ShortcutButtonWithIconProps) {
  return (
    <button
      onClick={onClick}
      style={{
        height: 40,
        background: "#f0f8fc",
        borderRadius: 99,
        border: "none",
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "8px 16px 8px 12px",
        cursor: "pointer",
      }}
    >
      {icon}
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
    </button>
  );
}

// ─── [SpaceAI] AI Styling Chat Shortcut Button (텍스트 + 화살표) ───

interface ShortcutButtonWithArrowProps {
  text: string;
  onClick?: () => void;
}

function ShortcutButtonWithArrow({
  text,
  onClick,
}: ShortcutButtonWithArrowProps) {
  return (
    <button
      onClick={onClick}
      style={{
        height: 40,
        background: "#f0f8fc",
        borderRadius: 99,
        border: "none",
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "8px 12px 8px 16px",
        cursor: "pointer",
      }}
    >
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
      <ChevronRightIcon />
    </button>
  );
}

// ─── [SpaceAI] AI Styling Chat Input ───

interface ChatInputProps {
  placeholder?: string;
}

function ChatInput({
  placeholder = "원하는 스타일, 조건을 입력해보세요",
}: ChatInputProps) {
  return (
    <div
      style={{
        background: "#f5f5f5",
        borderRadius: 99,
        height: 44,
        display: "flex",
        alignItems: "center",
        padding: "10px 12px",
        width: "100%",
      }}
    >
      <span
        style={{
          fontFamily: "Pretendard, sans-serif",
          fontWeight: 400,
          fontSize: 16,
          lineHeight: "24px",
          color: "#8c8c8c",
          letterSpacing: -0.3,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          flex: 1,
        }}
      >
        {placeholder}
      </span>
    </div>
  );
}

// ─── Keyboard (iOS) ───

function Keyboard() {
  const rows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"],
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        padding: "8px 3px",
        background: "rgba(204, 206, 211, 0.76)",
        backdropFilter: "blur(10px)",
        width: "100%",
      }}
    >
      {rows.map((row, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: 5,
            padding: i === 1 ? "0 18px" : i === 2 ? "0 0" : undefined,
            alignItems: "center",
          }}
        >
          {i === 2 && <KeyboardSpecialKey label="⇧" width={42} />}
          <div
            style={{
              display: "flex",
              gap: 5,
              flex: 1,
              padding: i === 2 ? "0 13px" : undefined,
            }}
          >
            {row.map((key) => (
              <KeyboardKey key={key} label={key} />
            ))}
          </div>
          {i === 2 && (
            <KeyboardSpecialKey label="⌫" width={42} bg="#adb3bc" />
          )}
        </div>
      ))}

      {/* Bottom row */}
      <div style={{ display: "flex", gap: 6 }}>
        <KeyboardSpecialKey label="123" width={87} bg="#adb3bc" />
        <div
          style={{
            flex: 1,
            height: 42,
            background: "#fff",
            borderRadius: 4.6,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0px 1px 0px 0px #898a8d",
          }}
        >
          <span
            style={{
              fontFamily: "'SF Pro Text', sans-serif",
              fontSize: 16,
              lineHeight: "21px",
            }}
          >
            space
          </span>
        </div>
        <KeyboardSpecialKey label="Go" width={88} bg="#adb3bc" />
      </div>

      {/* Home Indicator */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          paddingBottom: 9,
          paddingTop: 1,
        }}
      >
        <div
          style={{
            width: 134,
            height: 5,
            background: "#000",
            borderRadius: 5,
          }}
        />
      </div>
    </div>
  );
}

function KeyboardKey({ label }: { label: string }) {
  return (
    <div
      style={{
        flex: 1,
        height: 42,
        background: "#fff",
        borderRadius: 4.6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0px 1px 0px 0px #898a8d",
      }}
    >
      <span
        style={{
          fontFamily: "'SF Pro Display', sans-serif",
          fontSize: 22,
          lineHeight: "28px",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function KeyboardSpecialKey({
  label,
  width,
  bg = "#fff",
}: {
  label: string;
  width: number;
  bg?: string;
}) {
  return (
    <div
      style={{
        width,
        height: 42,
        background: bg,
        borderRadius: 4.6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0px 1px 0px 0px #898a8d",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          fontFamily: "'SF Pro Text', sans-serif",
          fontSize: 16,
          lineHeight: "21px",
        }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── 메인 화면 ───

export default function FullPluginScreen() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: 375,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      {/* 🪩 Status Bar */}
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

      {/* 🌀🤖 Standard Top Navigation */}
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

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        {/* Text Area */}
        <div
          style={{
            padding: "20px 20px 24px 24px",
            height: 100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: "Pretendard, sans-serif",
              fontWeight: 600,
              fontSize: 20,
              lineHeight: "28px",
              color: "#141414",
              letterSpacing: -0.3,
            }}
          >
            <p style={{ margin: 0 }}>혼자 찾는 건 이제 그만,</p>
            <p style={{ margin: 0 }}>딱 맞는 제품을 찾아드려요.</p>
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            padding: "0 16px 64px",
          }}
        >
          {/* Row - 아이콘 포함 버튼 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              width: 229,
            }}
          >
            <ShortcutButtonWithIcon
              icon={<SparklesHouseIcon />}
              text="방사진 촬영하고 상품 추천받기"
            />
            <ShortcutButtonWithIcon
              icon={<GridIcon />}
              text="내 방 상품 조합 추천받기"
            />
          </div>

          {/* Row - 화살표 포함 버튼들 */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <ShortcutButtonWithArrow text="10만원대 싱글 침대" />
            <ShortcutButtonWithArrow text="원목 가구 추천해줘" />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <ShortcutButtonWithArrow text="20만원 이하 패브릭 소파 추천" />
            <ShortcutButtonWithArrow text="커튼 추천" />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <ShortcutButtonWithArrow text="조명 추천" />
            <ShortcutButtonWithArrow text="좁은 방에 필요한 가구 추천해줘" />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <ShortcutButtonWithArrow text="조명 추천" />
            <ShortcutButtonWithArrow text="좁은 방에 필요한 가구 추천해줘" />
          </div>
        </div>
      </div>

      {/* AI Styling Chat Input Area */}
      <div style={{ padding: 10, background: "#fff" }}>
        <ChatInput />
      </div>

      {/* Keyboard */}
      <Keyboard />
    </div>
  );
}
