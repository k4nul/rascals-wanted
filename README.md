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
| id/class |  |  |  |  |

## 4. 최종 완성 결과물 완성 기준 확인
