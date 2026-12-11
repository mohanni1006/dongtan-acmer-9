// =========================================================
// 아크메르 동탄 (ACMER Dongtan) VIP 랜딩페이지 스크립트
// =========================================================

const WORKER_ENDPOINT = "https://dongtan-acmer-9.mohanni1006.workers.dev/";

// 1. 번지별 평면도 데이터 (분양가 제외, 핵심 제원 중심)
const UNIT_DATA = {
  "95": [
    {
      type: "84㎡C",
      image: "images/95) 84 C.png",
      households: "총 180세대",
      exclusive: "84.9970㎡ (25.71평)",
      actualUse: "127.0767㎡ (38.44평)",
      feature: "이면개방 타워형 · 침실 3 · 욕실 2 · 대형 드레스룸"
    },
    {
      type: "84㎡F",
      image: "images/95) 84 F.png",
      households: "총 90세대",
      exclusive: "84.9998㎡ (25.71평)",
      actualUse: "120.6540㎡ (36.50평)",
      feature: "와이드 거실 특화 · 침실 3 · 욕실 2 · 현관창고"
    },
    {
      type: "116㎡A",
      image: "images/95) 116 A.png",
      households: "총 92세대",
      exclusive: "116.9981㎡ (35.39평)",
      actualUse: "186.1362㎡ (56.31평)",
      feature: "판상형 맞통풍 · 침실 4(알파룸) · 대형 팬트리"
    },
    {
      type: "116㎡B",
      image: "images/95) 116 B.png",
      households: "총 180세대",
      exclusive: "116.9987㎡ (35.39평)",
      actualUse: "178.4450㎡ (53.98평)",
      feature: "이면개방 파노라마뷰 · 침실 4(알파룸) · 드레스룸"
    },
    {
      type: "128㎡A",
      image: "images/95) 128 A.png",
      households: "총 90세대",
      exclusive: "128.9983㎡ (39.02평)",
      actualUse: "182.2868㎡ (55.14평)",
      feature: "하이엔드 판상형 · 침실 4(알파룸) · 주방 팬트리"
    },
    {
      type: "129㎡B",
      image: "images/95) 129B.png",
      households: "총 176세대",
      exclusive: "129.9995㎡ (39.32평)",
      actualUse: "190.1615㎡ (57.52평)",
      feature: "9.07m 초광폭 LDK · 침실 4 · 서브마스터존"
    },
    {
      type: "PH184㎡B",
      image: "images/95) 184 B.png",
      households: "총 2세대 (49F 펜트하우스)",
      exclusive: "184.9968㎡ (55.96평)",
      actualUse: "388.4932㎡ (117.52평 · 테라스 33.31평 포함)",
      feature: "최상층 49F 펜트 · 침실 5 · 욕실 3 · 초대형 3면 테라스"
    },
    {
      type: "PH188㎡A",
      image: "images/95) 188A.png",
      households: "총 2세대 (49F 펜트하우스)",
      exclusive: "188.9949㎡ (57.17평)",
      actualUse: "311.3798㎡ (94.19평 · 테라스 11.56평 포함)",
      feature: "최상층 49F 펜트 · 2현관 세대분리형 · 침실 5 · 욕실 3"
    }
  ],
  "99": [
    {
      type: "84㎡A",
      image: "images/99) 84 A.png",
      households: "총 334세대",
      exclusive: "84.9916㎡ (25.71평)",
      actualUse: "138.4800㎡ (41.89평)",
      feature: "4Bay 판상형 맞통풍 · 침실 3+알파룸 · 드레스룸"
    },
    {
      type: "84㎡B",
      image: "images/99) 84 B.png",
      households: "총 84세대",
      exclusive: "84.9979㎡ (25.71평)",
      actualUse: "140.2087㎡ (42.41평)",
      feature: "4Bay 판상형 맞통풍 · 침실 3+알파룸 · 현관창고"
    },
    {
      type: "84㎡C",
      image: "images/99) 84 C.png",
      households: "총 166세대",
      exclusive: "84.9970㎡ (25.71평)",
      actualUse: "127.0767㎡ (38.44평)",
      feature: "이면개방 타워형 · 침실 3 · 욕실 2 · 드레스룸"
    },
    {
      type: "84㎡D",
      image: "images/99) 84 D.png",
      households: "총 164세대",
      exclusive: "84.9948㎡ (25.71평)",
      actualUse: "123.2482㎡ (37.28평)",
      feature: "개방형 LDK 타워형 · 침실 3 · 욕실 2 · 현관창고"
    },
    {
      type: "84㎡E",
      image: "images/99) 84 E.png",
      households: "총 164세대",
      exclusive: "84.9975㎡ (25.71평)",
      actualUse: "120.6517㎡ (36.50평)",
      feature: "와이드 거실 뷰 특화 · 침실 3 · 욕실 2 · 드레스룸"
    },
    {
      type: "99㎡A",
      image: "images/99) 99 A.png",
      households: "총 78세대",
      exclusive: "99.9965㎡ (30.25평)",
      actualUse: "156.1069㎡ (47.22평)",
      feature: "희소 중대형 · 침실 3+알파룸 · 팬트리 · 드레스룸"
    },
    {
      type: "PH148㎡E",
      image: "images/99) 148 E.png",
      households: "총 1세대 (46F 펜트하우스)",
      exclusive: "148.9945㎡ (45.07평)",
      actualUse: "286.2782㎡ (86.60평 · 테라스 17.53평 포함)",
      feature: "단 1세대 희소 펜트 · 침실 4 · 팬트리 · 전용 테라스"
    },
    {
      type: "PH158㎡D",
      image: "images/99) 158 D.png",
      households: "총 1세대 (44F 펜트하우스)",
      exclusive: "158.9937㎡ (48.10평)",
      actualUse: "297.9936㎡ (90.14평 · 테라스 18.12평 포함)",
      feature: "단 1세대 파노라마 펜트 · 침실 4 · 욕실 3 · 대형 테라스"
    },
    {
      type: "PH162㎡C",
      image: "images/99) 162 C.png",
      households: "총 4세대 (44·48F 펜트하우스)",
      exclusive: "162.9999㎡ (49.31평)",
      actualUse: "250.4194㎡ (75.75평 · 테라스 8.65평 포함)",
      feature: "2현관 세대분리형 펜트 · 침실 4 · 욕실 3 · 전용 테라스"
    }
  ]
};

// 2. 커뮤니티 시설 데이터
const COMMUNITY_DATA = [
  {
    tag: "SIGNATURE LOUNGE",
    title: "ACMER CAFE (아크메르 카페)",
    desc: "천연 스톤 아트월과 테라스 라운지가 어우러진 호텔식 입주민 전용 카페",
    image: "images/comm_img05.jpg"
  },
  {
    tag: "WELLNESS & FITNESS",
    title: "하이엔드 피트니스 센터",
    desc: "탁 트인 개방감과 최고급 수입 운동기구를 갖춘 프라이빗 피트니스",
    image: "images/fitness.jpg"
  },
  {
    tag: "GOLF & PUTTING",
    title: "스크린골프 & 실내 퍼팅·벙커존",
    desc: "프라이빗 스크린골프 룸과 정교한 퍼팅·벙커 연습이 가능한 실내 골프클럽",
    image: "images/golf.jpg"
  },
  {
    tag: "PILATES & GX",
    title: "필라테스 & GX 스튜디오",
    desc: "전문 리포머·바렐 기구와 자연 채광을 품은 코어 밸런스 공간",
    image: "images/gx.jpg"
  },
  {
    tag: "BOOK CAFE & STUDY",
    title: "작은도서관 & 프리미엄 독서실",
    desc: "집중 학습을 위한 1인 프라이빗 독서실과 여유로운 우드 북카페 라운지",
    image: "images/comm_img03a.jpg"
  },
  {
    tag: "KIDS & CARE",
    title: "키즈 북라운지 & 친환경 어린이집",
    desc: "아이와 부모가 함께 머무는 원목 마루 키즈라운지 및 보육 특화 공간",
    image: "images/comm_img03a2.jpg"
  }
];

// =========================================================
// 초기화 실행
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initStickyHeader();
  initMapTabs();
  initUnitSlider();
  initCommunitySlider();
  initReservationForm();
});

// 헤더 스크롤 효과
function initStickyHeader() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });
}

// 입지·배치도 탭 전환
function initMapTabs() {
  const tabs = document.querySelectorAll(".map-tab");
  const mapImg = document.getElementById("activeMapImg");
  const mapCaption = document.getElementById("activeMapCaption");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      mapImg.src = encodeURI(`images/${tab.dataset.map}`);
      mapCaption.textContent = tab.dataset.caption;
    });
  });
}

// 번지별 평면도 단일 이미지 가로 슬라이더
function initUnitSlider() {
  let currentBlock = "95";
  let currentIndex = 0;

  const blockBtns = document.querySelectorAll(".block-btn");
  const pillsContainer = document.getElementById("unitTypePills");
  const track = document.getElementById("unitTrack");
  const specBar = document.getElementById("unitSpecBar");
  const prevBtn = document.getElementById("unitPrevBtn");
  const nextBtn = document.getElementById("unitNextBtn");
  const viewport = document.getElementById("unitViewport");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function renderBlock(block) {
    currentBlock = block;
    currentIndex = 0;
    const list = UNIT_DATA[block];

    // 타입 칩 렌더링
    pillsContainer.innerHTML = list
      .map(
        (item, idx) =>
          `<button type="button" class="type-pill ${idx === 0 ? "active" : ""}" data-index="${idx}">${item.type}</button>`
      )
      .join("");

    // 슬라이드 렌더링 (한 화면에 1개씩 가로 배치)
    track.innerHTML = list
      .map(
        (item) => `
        <div class="slide-item unit-slide">
          <span class="zoom-badge">클릭 시 도면 확대</span>
          <img src="${encodeURI(item.image)}" alt="${block}번지 ${item.type} 평면도" data-title="아크메르 동탄 ${block}번지 · ${item.type}" />
        </div>
      `
      )
      .join("");

    // 칩 클릭 이벤트
    pillsContainer.querySelectorAll(".type-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        goToSlide(Number(pill.dataset.index));
      });
    });

    // 이미지 클릭 시 확대 모달
    track.querySelectorAll("img").forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxTitle.textContent = img.dataset.title;
        lightboxModal.classList.add("open");
      });
    });

    updateSlideUI();
  }

  function goToSlide(index) {
    const list = UNIT_DATA[currentBlock];
    if (index < 0) index = list.length - 1;
    if (index >= list.length) index = 0;
    currentIndex = index;
    updateSlideUI();
  }

  function updateSlideUI() {
    const list = UNIT_DATA[currentBlock];
    const item = list[currentIndex];
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    pillsContainer.querySelectorAll(".type-pill").forEach((pill, idx) => {
      pill.classList.toggle("active", idx === currentIndex);
    });

    specBar.innerHTML = `
      <div class="spec-main">
        <h3>${currentBlock}번지 · ${item.type}</h3>
        <p>${item.feature}</p>
      </div>
      <div class="spec-numbers">
        <div>
          <span>공급 규모</span>
          <strong>${item.households}</strong>
        </div>
        <div>
          <span>전용면적</span>
          <strong>${item.exclusive}</strong>
        </div>
        <div>
          <span>실사용면적</span>
          <strong>${item.actualUse}</strong>
        </div>
      </div>
    `;
  }

  blockBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      blockBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderBlock(btn.dataset.block);
    });
  });

  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  // 모바일 터치 스와이프 지원
  attachSwipe(viewport, () => goToSlide(currentIndex + 1), () => goToSlide(currentIndex - 1));

  lightboxClose.addEventListener("click", () => lightboxModal.classList.remove("open"));
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove("open");
  });

  renderBlock("95");
}

// 커뮤니티 단일 이미지 가로 슬라이더
function initCommunitySlider() {
  let commIndex = 0;
  const track = document.getElementById("commTrack");
  const dotsWrap = document.getElementById("commDots");
  const prevBtn = document.getElementById("commPrevBtn");
  const nextBtn = document.getElementById("commNextBtn");
  const viewport = document.getElementById("commViewport");

  track.innerHTML = COMMUNITY_DATA.map(
    (item) => `
      <div class="slide-item comm-slide">
        <img src="${encodeURI(item.image)}" alt="${item.title}" />
        <div class="comm-caption-overlay">
          <span>${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </div>
    `
  ).join("");

  dotsWrap.innerHTML = COMMUNITY_DATA.map(
    (_, idx) =>
      `<button type="button" class="comm-dot ${idx === 0 ? "active" : ""}" data-idx="${idx}" aria-label="커뮤니티 ${idx + 1}"></button>`
  ).join("");

  function goToComm(index) {
    if (index < 0) index = COMMUNITY_DATA.length - 1;
    if (index >= COMMUNITY_DATA.length) index = 0;
    commIndex = index;
    track.style.transform = `translateX(-${commIndex * 100}%)`;
    dotsWrap.querySelectorAll(".comm-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === commIndex);
    });
  }

  prevBtn.addEventListener("click", () => goToComm(commIndex - 1));
  nextBtn.addEventListener("click", () => goToComm(commIndex + 1));

  dotsWrap.querySelectorAll(".comm-dot").forEach((dot) => {
    dot.addEventListener("click", () => goToComm(Number(dot.dataset.idx)));
  });

  attachSwipe(viewport, () => goToComm(commIndex + 1), () => goToComm(commIndex - 1));
}

// 터치 스와이프 헬퍼
function attachSwipe(element, onSwipeLeft, onSwipeRight) {
  let startX = 0;
  element.addEventListener(
    "touchstart",
    (e) => {
      startX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  element.addEventListener(
    "touchend",
    (e) => {
      const diff = startX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) onSwipeLeft();
        else onSwipeRight();
      }
    },
    { passive: true }
  );
}

// 방문예약 달력 제한(어제 이전 선택 불가) 및 Cloudflare Worker 전송
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  const dateInput = document.getElementById("visitDate");
  const dateTrigger = document.getElementById("datePickerTrigger");
  const phoneInput = document.getElementById("guestPhone");
  const privacyToggleBtn = document.getElementById("privacyToggleBtn");
  const privacyDetail = document.getElementById("privacyDetail");
  const submitBtn = document.getElementById("submitBtn");

  const confirmModal = document.getElementById("confirmModal");
  const confirmSummary = document.getElementById("confirmSummary");
  const confirmCloseBtn = document.getElementById("confirmCloseBtn");

  // 오늘 날짜 구하기 (로컬 타임존 YYYY-MM-DD) -> 어제 이전 선택 원천 차단
  function getTodayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const todayStr = getTodayString();
  dateInput.setAttribute("min", todayStr);
  dateInput.value = todayStr;

  // 달력 영역 클릭 시 즉시 달력 열기
  dateTrigger.addEventListener("click", () => {
    if (typeof dateInput.showPicker === "function") {
      try {
        dateInput.showPicker();
      } catch (_) {}
    } else {
      dateInput.focus();
    }
  });

  // 수동 입력 등으로 과거 날짜 선택 시 즉시 오늘 날짜로 보정
  dateInput.addEventListener("change", () => {
    if (dateInput.value && dateInput.value < getTodayString()) {
      alert("예약 당일 이전 날짜는 선택하실 수 없습니다.");
      dateInput.value = getTodayString();
    }
  });

  // 휴대폰 번호 자동 하이픈
  phoneInput.addEventListener("input", (e) => {
    const nums = e.target.value.replace(/[^0-9]/g, "");
    if (nums.length <= 3) {
      e.target.value = nums;
    } else if (nums.length <= 7) {
      e.target.value = `${nums.slice(0, 3)}-${nums.slice(3)}`;
    } else {
      e.target.value = `${nums.slice(0, 3)}-${nums.slice(3, 7)}-${nums.slice(7, 11)}`;
    }
  });

  // 개인정보 처리방침 상세 토글
  privacyToggleBtn.addEventListener("click", () => {
    privacyDetail.classList.toggle("open");
    privacyToggleBtn.textContent = privacyDetail.classList.contains("open") ? "닫기" : "내용보기";
  });

  // 폼 제출 -> Cloudflare Worker 전송
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const phone = phoneInput.value.trim();
    const block = document.getElementById("interestBlock").value;
    const unitType = document.getElementById("interestType").value;
    const visitDate = dateInput.value;
    const visitTime = document.getElementById("visitTime").value;
    const memo = document.getElementById("guestMemo").value.trim();
    const agreed = document.getElementById("privacyAgree").checked;

    if (!name) {
      alert("성함을 입력해 주세요.");
      document.getElementById("guestName").focus();
      return;
    }
    if (phone.replace(/[^0-9]/g, "").length < 10) {
      alert("올바른 연락처를 입력해 주세요.");
      phoneInput.focus();
      return;
    }
    if (!visitDate || visitDate < getTodayString()) {
      alert("방문 희망 날짜는 오늘 이후 날짜로 선택해 주세요.");
      dateInput.focus();
      return;
    }
    if (!visitTime) {
      alert("방문 희망 시간대를 선택해 주세요.");
      document.getElementById("visitTime").focus();
      return;
    }
    if (!agreed) {
      alert("개인정보 수집 및 이용에 동의해 주세요.");
      document.getElementById("privacyAgree").focus();
      return;
    }

    const requestBody = {
      discordPayload: {
        username: "ACMER 동탄 VIP 예약알림",
        embeds: [
          {
            title: "🏛️ 아크메르 동탄 VIP 방문예약 접수",
            color: 12951641,
            fields: [
              { name: "고객 성함", value: name, inline: true },
              { name: "연락처", value: phone, inline: true },
              { name: "관심 단지", value: block, inline: true },
              { name: "관심 평형", value: unitType, inline: true },
              { name: "방문 희망일", value: visitDate, inline: true },
              { name: "방문 시간대", value: visitTime, inline: true },
              { name: "요청사항", value: memo || "없음", inline: false }
            ],
            timestamp: new Date().toISOString()
          }
        ]
      },
      smsPayload: {
        name,
        phone,
        block,
        unitType,
        visitDate,
        visitTime,
        memo: memo || "없음",
        message: `[아크메르 동탄 VIP 방문예약]\n성함: ${name}\n연락처: ${phone}\n관심: ${block} (${unitType})\n일시: ${visitDate} / ${visitTime}`,
        text: `[아크메르 동탄 VIP 방문예약] ${name} / ${phone} / ${block} ${unitType} / ${visitDate} ${visitTime}`
      }
    };

    submitBtn.disabled = true;
    submitBtn.innerHTML = "<span>예약 접수 중...</span>";

    try {
      const response = await fetch(WORKER_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error("서버 응답 오류");
      }

      confirmSummary.innerHTML = `
        <strong>${name}</strong> 고객님 (${phone})<br />
        관심 상품: <strong>${block} · ${unitType}</strong><br />
        방문 일시: <strong>${visitDate} (${visitTime})</strong><br /><br />
        전담 VIP 매니저가 배정 후 신속히 안내해 드리겠습니다.
      `;
      confirmModal.classList.add("open");
      form.reset();
      dateInput.value = getTodayString();
    } catch (err) {
      alert("예약 접수 중 일시적인 통신 오류가 발생했습니다. 대표번호(1555-0031)로 문의해 주시면 즉시 도와드리겠습니다.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = "<span>VIP 방문예약 확정하기</span>";
    }
  });

  confirmCloseBtn.addEventListener("click", () => {
    confirmModal.classList.remove("open");
  });
}
