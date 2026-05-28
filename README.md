# Rascals Wanted

## 1. 프로젝트 개요


## 2. 역할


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
| class | villain_terminal | index.html | 악당모드 터미널 섹션 | 이해성 |
| id | villain_terminal | index.html | 악당모드 터미널 섹션 선택자 | 이해성 |
| class | terminal_window | index.html | 터미널 창 영역 | 이해성 |
| class | terminal_top_bar | index.html | 터미널 상단 바 | 이해성 |
| class | terminal_dots | index.html | 터미널 상단 점 표시 영역 | 이해성 |
| class | terminal_title | index.html | 터미널 제목 텍스트 | 이해성 |
| class | terminal_body | index.html | 터미널 본문 영역 | 이해성 |
| class | terminal_command | index.html | 터미널 명령어 문구 | 이해성 |
| class | rascals_ascii | index.html | 라스칼 ASCII 아트 영역 | 이해성 |
| class | terminal_log | index.html | 터미널 로그 문구 영역 | 이해성 |
| class | terminal_actions | index.html | 터미널 버튼 그룹 | 이해성 |
| class | terminal_primary_link | index.html | 터미널 주요 이동 버튼 | 이해성 |
| class | terminal_secondary_link | index.html | 터미널 보조 이동 버튼 | 이해성 |
| class | villain_mode | body | 악당모드 활성화 상태 클래스 | 이해성 |

## 4. 최종 완성 결과물 완성 기준 확인
