# 피그마 → 코드 변환 품질 비교: 플러그인 적용 단계별 테스트

## 테스트 개요

동일한 디자인(오늘의집 AI 진입 화면)을 피그마 구조만 다르게 설정한 3가지 버전으로 비교합니다.
AI(Claude) + Figma MCP를 통해 디자인을 코드로 변환했을 때, **피그마 레이어 구조가 코드 품질에 얼마나 영향을 주는지** 확인하는 것이 목적입니다.

---

## 테스트 조건

| 단계 | 피그마 설정 | 설명 |
|------|------------|------|
| **1번** | 아무것도 적용하지 않음 | 디자이너가 자유롭게 배치한 원본 상태 |
| **2번** | 가로 슬라이스만 적용 | 플러그인으로 수평 영역을 분리 |
| **3번** | 가로 슬라이스 + 네이밍 + 컴포넌트 지정 | 영역 분리 + 의미 있는 이름 + 재사용 컴포넌트 |

AI에게는 동일한 프롬프트("이 디자인을 코드로 구현해줘")를 사용했습니다.

---

## 1번: 아무것도 적용하지 않음

### 피그마에서 받은 코드의 특징

```
모든 요소 → position: absolute + top/left 고정 좌표
```

**MCP가 반환한 구조:**
- 최상위 `div`에 `relative`, 내부 모든 요소에 `absolute`
- `top: 130px`, `left: 23px` 같은 하드코딩 좌표
- 요소 간 부모-자식 관계 없음 (완전 평탄)
- 칩 3개가 각각 독립적으로 `top: 206px`, `258px`, `310px`에 배치

**AI가 구현한 코드:**
- absolute 좌표를 그대로 옮길 수밖에 없음
- 칩 컴포넌트를 재사용하고 싶어도, 원본 구조에 gap/flex 정보가 없어서 추론 필요
- 반응형 대응 불가 (375px 고정)
- 요소 추가/삭제 시 모든 좌표 재계산 필요

### 코드 품질 평가

| 항목 | 점수 | 비고 |
|------|------|------|
| 레이아웃 정확도 | ⭐⭐⭐⭐⭐ | 좌표 그대로라 픽셀 퍼펙트 |
| 유지보수성 | ⭐ | 수정 시 전체 좌표 재계산 |
| 컴포넌트 재사용 | ⭐ | 분리 근거 없음 |
| 반응형 대응 | ⭐ | 불가능 |
| 코드 가독성 | ⭐⭐ | 구조 파악 어려움 |

---

## 2번: 가로 슬라이스만 적용

### 피그마에서 받은 코드의 특징

```
최상위 → display: flex; flex-direction: column;
각 행 → 자연스러운 문서 흐름으로 배치
```

**MCP가 반환한 구조:**
- 최상위가 `flex flex-col`로 변경
- Status Bar → Top Nav → 인사말 → 칩 목록 → 입력 → 배경 → 홈 인디케이터 순서
- 칩 3개가 하나의 컨테이너 안에 `gap: 8px`로 묶임
- absolute 포지셔닝 대폭 감소

**AI가 구현한 코드:**
- flex-col 기반으로 자연스러운 흐름
- 칩 목록을 배열로 관리 가능
- 요소 추가/삭제가 간단
- 하지만 컴포넌트 이름/분리 기준이 없어서 하나의 모노리식 컴포넌트

### 코드 품질 평가

| 항목 | 점수 | 비고 |
|------|------|------|
| 레이아웃 정확도 | ⭐⭐⭐⭐⭐ | 흐름 기반이라 오히려 안정적 |
| 유지보수성 | ⭐⭐⭐ | 흐름 기반이라 수정 용이 |
| 컴포넌트 재사용 | ⭐⭐ | AI가 ChipItem을 분리하긴 했지만 추론 기반 |
| 반응형 대응 | ⭐⭐⭐ | flex 기반이라 부분적 대응 가능 |
| 코드 가독성 | ⭐⭐⭐ | 순서는 명확, 이름은 부재 |

---

## 3번: 가로 슬라이스 + 네이밍 + 컴포넌트 지정

### 피그마에서 받은 코드의 특징

```
영역 분리: Body > TextArea + Content
컴포넌트: Keyboard, ChatInput, ShortcutButton
네이밍: "Text Area", "Content", "Row", "AI Styling Chat Input Area"
```

**MCP가 반환한 구조:**
- 명시적 컴포넌트 분리: `Keyboard`, `SpaceAiAiStylingChatInput`, `KeysLayoutAlphabeticEnglishDefault`, `ComponentHomeIndicatorSection`
- props 기반 변형: `filled`, `max`, `subAgentChip`, `type`
- 의미 있는 영역명: `Body`, `Text Area`, `Content`, `Row`
- 두 종류의 ShortcutButton 패턴 구분 (아이콘+텍스트 vs 텍스트+화살표)

**AI가 구현한 코드:**
- 피그마 구조를 그대로 반영한 컴포넌트 트리
- `ShortcutButtonWithIcon`, `ShortcutButtonWithArrow` 분리
- `ChatInput`이 독립 컴포넌트로 props 확장 가능
- `Keyboard`가 완전히 분리되어 다른 화면에서도 재사용 가능
- 영역별 주석이 피그마 네이밍과 1:1 매칭

### 코드 품질 평가

| 항목 | 점수 | 비고 |
|------|------|------|
| 레이아웃 정확도 | ⭐⭐⭐⭐⭐ | 흐름 기반 + 구조적 |
| 유지보수성 | ⭐⭐⭐⭐⭐ | 컴포넌트 단위 수정 가능 |
| 컴포넌트 재사용 | ⭐⭐⭐⭐⭐ | 피그마 컴포넌트 = 코드 컴포넌트 |
| 반응형 대응 | ⭐⭐⭐⭐ | flex + 컴포넌트 분리로 대응 용이 |
| 코드 가독성 | ⭐⭐⭐⭐⭐ | 피그마와 코드가 같은 언어 사용 |

---

## 종합 비교

### 생성된 코드 구조 비교

```
1번 (적용 전)              2번 (가로 슬라이스)         3번 (전체 적용)
─────────────────         ─────────────────         ─────────────────
<div relative>            <div flex-col>            <div flex-col>
  <div abs top=0/>          <StatusBar/>              <StatusBar/>
  <div abs top=50/>         <TopNav/>                 <TopNav/>
  <div abs top=130/>        <Greeting/>               <Body>
  <div abs top=206/>        <ChipList>                  <TextArea/>
  <div abs top=258/>          <chip/>                   <Content>
  <div abs top=310/>          <chip/>                     <Row> <!-- 아이콘 버튼 -->
  <div abs top=458/>          <chip/>                       <ShortcutBtnIcon/>
  <div abs top=518/>        </ChipList>                     <ShortcutBtnIcon/>
  <div abs bottom=0/>       <Input/>                      </Row>
</div>                      <BgImage/>                    <Row> <!-- 검색 버튼 -->
                            <HomeIndicator/>                <ShortcutBtnArrow/>
                          </div>                            <ShortcutBtnArrow/>
                                                          </Row>
                                                          ...
                                                        </Content>
                                                      </Body>
                                                      <ChatInputArea>
                                                        <ChatInput/>
                                                      </ChatInputArea>
                                                      <Keyboard/>
                                                    </div>
```

### 핵심 수치

| 지표 | 1번 | 2번 | 3번 |
|------|-----|-----|-----|
| absolute 사용 | 10개 | 2개 (nav title, status bar) | 2개 (nav title, status bar) |
| 추출된 컴포넌트 | 0개 | 0개 (AI가 1개 추론) | 4개 (피그마에서 명시) |
| 명명된 영역 | 0개 | 0개 | 5개 (Body, TextArea, Content, Row, ChatInputArea) |
| 코드 라인 수 (React) | ~180 | ~170 | ~300 (컴포넌트 분리 포함) |
| 수정 용이성 | 하 | 중 | 상 |

---

## 결론

> **피그마의 레이어 구조가 곧 코드의 품질이다.**

1. **가로 슬라이스**만으로도 absolute → flex 전환이 일어나면서 코드 품질이 대폭 개선됨
2. **네이밍 + 컴포넌트 지정**까지 적용하면, AI가 "추론"이 아닌 "반영"을 하게 됨
3. 디자이너가 10분 투자해서 구조를 정리하면, 개발자가 1시간 절약하는 효과

플러그인의 가치는 단순히 "예쁜 레이어 정리"가 아니라, **AI 코드 변환의 입력 품질을 근본적으로 개선하는 것**에 있습니다.

---

## 파일 목록

| 파일 | 설명 |
|------|------|
| `1-no-plugin.tsx` | React: 적용 전 |
| `1-no-plugin.html` | HTML: 적용 전 |
| `2-horizontal-slice.tsx` | React: 가로 슬라이스 |
| `2-horizontal-slice.html` | HTML: 가로 슬라이스 |
| `3-full-plugin.tsx` | React: 전체 적용 |
| `3-full-plugin.html` | HTML: 전체 적용 |
