/* ════════════════════════════════════════
     부서 데이터
     ════════════════════════════════════════ */
  const DEPT_MAP = {
    info:   { name: '정보잔담부', icon: '◎', color: '#ff2d78', desc: '세력의 뇌를 수집하고 분석한다.', role: '당신은 정보잔담부에 적합한 인재입니다. 세력의 뇌를 수집하고 분석합니다.' },
    hack:   { name: '암호해독부', icon: '⊞', color: '#39ff14', desc: '보안과 디지털 코드를 해독한다.', role: '당신은 암호해독부 소속 디지털 범죄 적성이 높습니다. 보안을 무력화합니다.' },
    ops:    { name: '임무난입부', icon: '⚡', color: '#00e5ff', desc: '영역에 침투하고 혼란을 야한다.', role: '당신은 임무난입부 후보입니다. 영역에 침투하고 혼란을 야기합니다.' },
    escape: { name: '도주전문부', icon: '🏃‍♂️💨', color: '#ffe600', desc: '빠르게 치치고 흔적없이 사라진다.', role: '당신은 도주전문부 후보입니다. 빠르게 움직이고 흔적없이 사라집니다.' },
    weapon: { name: '무장지원부', icon: '⊟', color: '#ff6b00', desc: '거리의 투쟁을 지원하고 소탕한다.', role: '당신은 무장지원부 후보입니다. 무기를 지원하고 전투를 소탕합니다.' },
  };

  const SKILL_DEPT = {
    brain: 'info', speed: 'escape', stealth: 'ops', tech: 'hack', force: 'weapon'
  };

  const FIELD_DEPT = {
    info: 'info', hack: 'hack', ops: 'ops', escape: 'escape', weapon: 'weapon'
  };

  /* ════════════════════════
     점수별 판정
     ════════════════════════ */
  function getVerdict(score) {
    if (score === null || score === '') return null;
    const s = parseInt(score);
    if (s >= 300) return { grade: 'S', label: '최종 면접 대상자로 선정되었습니다.', color: '#39ff14', bar: s };
    if (s >= 150) return { grade: 'B', label: '추가 훈련 후 재지원 바랍니다.', color: '#ffe600', bar: s };
    return { grade: 'F', label: '지원 자격이 충족되지 않았습니다.', color: '#ff2d78', bar: s };
  }

  /* ════════════════════════
     실시간 미리보기 (입력 변경 시)
     ════════════════════════ */
  ['field','skill','score'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updatePreview);
  });

  function updatePreview() {
    const field = document.getElementById('field').value;
    const skill = document.getElementById('skill').value;
    const score = document.getElementById('score').value;

    // 부서 결정: 분야 > 능력 순위
    const deptKey = FIELD_DEPT[field] || SKILL_DEPT[skill] || null;
    if (!deptKey) return;

    const dept = DEPT_MAP[deptKey];
    const verdict = getVerdict(score);

    // 결과 패널 표시
    document.getElementById('result_idle').style.display = 'none';
    document.getElementById('result_output').style.display = 'block';

    // 뱃지
    const badge = document.getElementById('result_dept_badge');
    badge.textContent = dept.icon + ' ' + dept.name;
    badge.style.color = dept.color;
    badge.style.borderColor = dept.color;
    badge.style.boxShadow = `0 0 12px ${dept.color}66`;

    // 부서명
    document.getElementById('result_dept_name').textContent = dept.name;
    document.getElementById('result_dept_name').style.color = dept.color;

    // 역할 설명
    document.getElementById('result_detail').textContent = dept.desc;

    // 점수 판정
    const verdictEl = document.getElementById('result_verdict');
    if (verdict) {
      verdictEl.textContent = verdict.label;
      verdictEl.style.color = verdict.color;
      verdictEl.style.display = 'block';
      // 점수바
      const bar = document.getElementById('result_score_bar');
      bar.style.width = verdict.bar + '%';
      bar.style.background = `linear-gradient(90deg, ${verdict.color}, ${verdict.color}aa)`;
      bar.style.boxShadow = `0 0 8px ${verdict.color}`;
      document.querySelector('.result_score_bar_wrap').style.display = 'block';
    } else {
      verdictEl.style.display = 'none';
      document.querySelector('.result_score_bar_wrap').style.display = 'none';
    }
  }

  /* ════════════════════════
     제출 처리
     ════════════════════════ */
  function handleSubmit() {
    const name    = document.getElementById('name').value.trim();
    const code    = document.getElementById('codename').value.trim();
    const field   = document.getElementById('field').value;
    const skill   = document.getElementById('skill').value;
    const reason  = document.getElementById('reason').value.trim();
    const agree   = document.getElementById('agree').checked;
    const score   = document.getElementById('score').value;

    // 유효성 검사
    if (!name)  { alert('이름을 입력하세요.'); return; }
    if (!code)  { alert('코드네임을 입력하세요.'); return; }
    if (!field) { alert('선호 분야를 선택하세요.'); return; }
    if (!skill) { alert('능력을 선택하세요.'); return; }
    if (!agree) { alert('비밀 유지 동의가 필요합니다.'); return; }
    if (score === '') { alert('게임 점수를 입력하세요.'); return; }

    const s = parseInt(score);
    const deptKey = FIELD_DEPT[field] || SKILL_DEPT[skill];
    const dept = DEPT_MAP[deptKey];
    const verdict = getVerdict(score);

    // 최종 결과 카드
    document.getElementById('final_icon').innerHTML = `<span style="font-size:2.8rem;color:${dept.color}">${dept.icon}</span>`;
    document.getElementById('final_title').textContent = dept.role;
    document.getElementById('final_title').style.color = dept.color;
    document.getElementById('final_msg').textContent = verdict.label;
    document.getElementById('final_msg').style.color = verdict.color;

    let tip = '';
    if (verdict.grade === 'S') tip = `코드네임 [${code}], 최종 면접 일정을 조직 채널로 전달하겠습니다.`;
    else if (verdict.grade === 'B') tip = `코드네임 [${code}], 추가 훈련 프로그램에 배정됩니다.`;
    else tip = `코드네임 [${code}], 게임 점수 150점 이상일 때 재지원 가능합니다.`;
    document.getElementById('final_tip').textContent = tip;

    document.getElementById('result_final_wrap').style.display = 'flex';
  }

  /* 결과 보기 버튼 */
  document.getElementById('view_result_btn').addEventListener('click', function() {
    const field = document.getElementById('field').value;
    const skill = document.getElementById('skill').value;
    const score = document.getElementById('score').value;
    if (!field && !skill) { alert('먼저 분야와 능력을 선택하세요.'); return; }
    if (score === '') { alert('게임 점수를 입력하세요.'); return; }
    handleSubmit();
  });

  function closeFinal() {
    document.getElementById('result_final_wrap').style.display = 'none';
    // 폼 초기화
    ['name','codename','reason','score'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('field').value = '';
    document.getElementById('skill').value = '';
    document.getElementById('agree').checked = false;
    document.getElementById('result_idle').style.display = 'flex';
    document.getElementById('result_output').style.display = 'none';
  }