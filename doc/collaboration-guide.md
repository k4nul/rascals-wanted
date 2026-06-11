# Rascals Wanted

## 1. 프로젝트 개요


## 2. 역할

| 팀 | 담당 영역 | main 담당자 | sub 담당자 | 브랜치 |
| --- | --- | --- | --- | --- |
| game 제작팀 | game 제작 | 이명준 | 최윤지 | `feature/game` |
| main 화면 제작팀 | main 화면 제작 | 이해성 | 최윤지 | `feature/main-screen` |
| team, form 제작팀 | team, form 제작 | 허진형 |  | `feature/team-form` |
| CSS 제작팀 | CSS 제작 | 허진형 |  | `style/css` |


## 3. 공통 규칙

### 커밋 규칙

커밋 메시지는 아래 형식을 따른다.

```text
<type>(<scope>): <summary>
```

#### type

| type | 의미 |
| --- | --- |
| feat | 새로운 기능 추가 |
| fix | 버그 수정 |
| refactor | 기능 변화 없는 코드 개선 |
| style | 포맷팅, 세미콜론, 공백 등 |
| docs | 문서 수정 |
| test | 테스트 추가/수정 |
| chore | 설정, 빌드, 패키지 등 기타 작업 |

#### scope

scope에는 변경한 대상에 대한 설명을 작성한다.

- `index.html` 수정이면 `index.html`이라고 작성한다.
- 이미지 추가이면 `images`라고 작성한다.

#### summary

- 50글자 이내로 작성한다.
- 마침표는 붙이지 않는다.

#### 커밋 단위

- 한 커밋에서는 하나의 변경 목적만 담는다.
- 수정 과정에서 헤더를 수정하고 버튼 이벤트를 수정했다면 헤더 수정과 버튼 이벤트는 따로 커밋한다.

### 코딩 규칙

- 함수는 하나의 책임만 가지도록 작성한다.
- 함수 이름만 보고 역할을 알 수 있어야 한다.
- 주석은 최소한으로 작성한다.
- 코드만 보고 기능을 알기 어려운 경우에만 주석을 작성한다.
- 변수명은 `snake_case`로 작성한다.
- 함수 외부에서 사용할 때 넣어야 할 변수 타입을 쉽게 알 수 있도록 주석으로 타입을 명시한다.
- HTML 담당자가 `id`와 `class` 이름을 정하고, 정한 이름은 README.md의 `id/class 이름 목록`에 작성한다.

```js
/**
 * @param {string} user_name
 * @param {number} age
 * @param {boolean} is_admin
 * @returns {Object}
 */
function create_user(user_name, age, is_admin) {
  return {
    user_name,
    age,
    is_admin,
  };
}
```

### id/class 이름 목록

| 구분 | 이름 | 사용 위치 | 설명 | 작성자 |
| --- | --- | --- | --- | --- |
| class | site_header | index.html | 메인 페이지 상단 헤더 영역 | 이해성 |
| class | site_logo | index.html | 사이트 로고 링크 | 이해성 |
| class | site_logo_mark | index.html | 로고 마크 텍스트 | 이해성 |
| class | site_logo_text | index.html | 로고 이름 텍스트 | 이해성 |
| class | site_nav | index.html | 주요 메뉴 영역 | 이해성 |
| class | site_nav_link | index.html | 주요 메뉴 링크 | 이해성 |
| class | site_nav_cta | index.html | 지원 페이지 이동 강조 링크 | 이해성 |
| class | main_page | index.html | 메인 페이지 전체 콘텐츠 영역 | 이해성 |
| id | hero | index.html | 첫 화면 섹션 | 이해성 |
| class | hero_section | index.html | 첫 화면 전체 영역 | 이해성 |
| class | hero_content | index.html | 첫 화면 텍스트 콘텐츠 영역 | 이해성 |
| class | hero_badge | index.html | 첫 화면 보조 배지 문구 | 이해성 |
| class | hero_title | index.html | 첫 화면 메인 제목 | 이해성 |
| class | hero_description | index.html | 첫 화면 설명 문구 | 이해성 |
| class | hero_button_group | index.html | 첫 화면 버튼 그룹 | 이해성 |
| class | primary_button | index.html | 주요 동작 버튼 | 이해성 |
| class | secondary_button | index.html | 보조 동작 버튼 | 이해성 |
| class | wanted_card | index.html | 라스칼 모집 안내 카드 | 이해성 |
| class | wanted_label | index.html | 모집 카드 라벨 | 이해성 |
| class | wanted_title | index.html | 모집 카드 제목 | 이해성 |
| class | wanted_text | index.html | 모집 카드 설명 | 이해성 |
| class | wanted_list | index.html | 모집 조건 목록 | 이해성 |
| class | story_section | index.html | 프로젝트 컨셉 소개 영역 | 이해성 |
| class | reveal_section | index.html | 스크롤 등장 효과 적용 대상 영역 | 이해성 |
| id | about | index.html | 프로젝트 소개 섹션 | 이해성 |
| class | section_kicker | index.html | 섹션 보조 제목 | 이해성 |
| class | section_title | index.html | 섹션 제목 | 이해성 |
| class | section_description | index.html | 섹션 설명 문구 | 이해성 |
| id | flow | index.html | 사이트 흐름 소개 섹션 | 이해성 |
| class | flow_section | index.html | 사이트 흐름 영역 | 이해성 |
| class | flow_grid | index.html | 사이트 흐름 카드 목록 영역 | 이해성 |
| class | flow_card | index.html | 사이트 흐름 카드 | 이해성 |
| class | flow_number | index.html | 사이트 흐름 순서 번호 | 이해성 |
| id | departments | index.html | 라스칼 부서 소개 섹션 | 이해성 |
| class | department_section | index.html | 부서 소개 영역 | 이해성 |
| class | department_grid | index.html | 부서 카드 목록 영역 | 이해성 |
| class | department_card | index.html | 부서 소개 카드 | 이해성 |
| id | start | index.html | 입단 테스트 유도 섹션 | 이해성 |
| class | cta_section | index.html | 최종 입단 테스트 유도 영역 | 이해성 |
| class | cta_button_group | index.html | 최종 버튼 그룹 | 이해성 |
| class | text_button | index.html | 텍스트형 이동 버튼 | 이해성 |
| class | site_footer | index.html | 메인 페이지 하단 영역 | 이해성 |
| class | villain_mode_button | index.html | 악당모드 전환 버튼 | 이해성 |
| id | villain_mode_button | index.html | 악당모드 전환 버튼 선택자 | 이해성 |
| class | villain_overlay | index.html | 악당모드 해킹 전환 오버레이 | 이해성 |
| id | villain_overlay | index.html | 악당모드 오버레이 선택자 | 이해성 |
| class | villain_noise | index.html | 해킹 화면 노이즈 효과 | 이해성 |
| class | villain_scanline | index.html | 해킹 화면 스캔라인 효과 | 이해성 |
| class | hack_panel | index.html | 해킹 터미널 패널 | 이해성 |
| class | hack_panel_header | index.html | 해킹 터미널 상단 영역 | 이해성 |
| class | hack_dots | index.html | 해킹 터미널 상단 점 표시 | 이해성 |
| class | hack_panel_title | index.html | 해킹 터미널 제목 | 이해성 |
| class | hack_panel_status | index.html | 해킹 터미널 상태 표시 | 이해성 |
| id | hack_panel_status | index.html | 해킹 상태 표시 선택자 | 이해성 |
| class | hack_panel_body | index.html | 해킹 터미널 본문 영역 | 이해성 |
| class | hack_left | index.html | 해킹 로그 및 ASCII 영역 | 이해성 |
| class | hack_command | index.html | 해킹 명령어 표시 문구 | 이해성 |
| id | hack_command | index.html | 해킹 명령어 선택자 | 이해성 |
| class | rascals_ascii | index.html | RASCALS ASCII 아트 | 이해성 |
| id | rascals_ascii | index.html | RASCALS ASCII 아트 선택자 | 이해성 |
| class | hack_log | index.html | 실시간 해킹 로그 출력 영역 | 이해성 |
| id | hack_log | index.html | 실시간 해킹 로그 선택자 | 이해성 |
| class | hack_right | index.html | 해킹 보조 정보 패널 | 이해성 |
| class | wanted_stamp | index.html | WANTED 스탬프 표시 | 이해성 |
| class | security_grid | index.html | 보안 시스템 항목 목록 | 이해성 |
| class | access_meter | index.html | 접근률 게이지 영역 | 이해성 |
| class | access_meter_track | index.html | 접근률 게이지 트랙 | 이해성 |
| class | access_meter_bar | index.html | 접근률 게이지 바 | 이해성 |
| id | access_meter_bar | index.html | 접근률 게이지 바 선택자 | 이해성 |
| id | access_meter_text | index.html | 접근률 수치 선택자 | 이해성 |
| class | villain_booting | body | 악당모드 부팅 중 상태 클래스 | 이해성 |
| class | villain_mode | body | 악당모드 적용 상태 클래스 | 이해성 |
| class | is_closing | villain_overlay | 오버레이 종료 애니메이션 상태 | 이해성 |
| class | is_visible | rascals_ascii | ASCII 아트 표시 상태 | 이해성 |
| class | hack_log_line | js/main.js | JS로 생성되는 해킹 로그 한 줄 | 이해성 |
| class | is_typing | js/main.js | 해킹 로그 입력 중 커서 상태 | 이해성 |
| class | is_normal | js/main.js | 일반 해킹 로그 상태 | 이해성 |
| class | is_warning | js/main.js | 경고 해킹 로그 상태 | 이해성 |
| class | is_danger | js/main.js | 위험 해킹 로그 상태 | 이해성 |
| class | is_success | js/main.js | 성공 해킹 로그 상태 | 이해성 |

## 4. 최종 완성 결과물 완성 기준 확인
