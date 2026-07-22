// ─────────────────────────────────────────────
// 지도 마커 및 날씨 카드
// 국립공원 마커를 생성하고, 클릭 시 날씨 카드를 표시합니다.
// ─────────────────────────────────────────────
// parkData를 id로 빠르게 조회하기 위한 Map (initMap 최초 호출 시 1회 생성)
let parkDataMap;

function initMap() {
    const mapArea = document.querySelector('.map-container__image-area');
    if (!mapArea) return;

    // guide 요소는 루프 밖에서 1회만 조회합니다.
    const mapGuide = mapArea.querySelector('.map-container__guide');
    const labels = parkData.map((park) => {
        const label = document.createElement('button');
        label.className = 'park-marker';
        label.dataset.parkId = park.id;
        if (park.status) label.dataset.status = park.status;
        label.textContent = park.name;

        if (mapGuide) {
            mapArea.insertBefore(label, mapGuide);
        } else {
            mapArea.appendChild(label);
        }

        return label;
    });

    const weatherCard = document.createElement('div');
    weatherCard.className = 'weather-card';
    mapArea.appendChild(weatherCard);

    // parkDataMap이 아직 생성되지 않았다면 (최초 호출) 1회만 빌드합니다.
    if (!parkDataMap) {
        parkDataMap = new Map(parkData.map((p) => [p.id, p]));
    }

    labels.forEach((label) => {
        label.addEventListener('click', () => toggleWeatherCard(label, labels, weatherCard, mapArea));
    });
}

function toggleWeatherCard(label, labels, weatherCard, mapArea) {
    const isActive = label.classList.contains('park-marker--active');
    labels.forEach((item) => item.classList.remove('park-marker--active'));

    if (isActive) {
        weatherCard.classList.remove('weather-card--visible');
        return;
    }

    const park = parkDataMap?.get(label.dataset.parkId);
    label.classList.add('park-marker--active');
    weatherCard.innerHTML = `
        <div class="weather-row">오늘 : ${park?.today || '-'}</div>
        <div class="weather-row">내일 : ${park?.tomorrow || '-'}</div>
    `;

    const mapRect = mapArea.getBoundingClientRect();
    const labelRect = label.getBoundingClientRect();
    weatherCard.style.left = `${((labelRect.left - mapRect.left + labelRect.width / 2) / mapRect.width) * 100}%`;
    weatherCard.style.top  = `${((labelRect.bottom - mapRect.top) / mapRect.height) * 100}%`;
    weatherCard.classList.add('weather-card--visible');
}

// ─────────────────────────────────────────────
// 공지사항 탭 전환
// display 조작을 CSS 클래스(.notice__list--hidden)로 위임합니다.
// ─────────────────────────────────────────────
function initNoticeTabs() {
    const tabs = document.querySelectorAll('.notice__tab');
    const lists = document.querySelectorAll('.notice__list');

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.tab;
            if (!target) return;

            tabs.forEach((t) => t.classList.remove('notice__tab--active'));
            tab.classList.add('notice__tab--active');

            lists.forEach((list) => {
                list.classList.toggle('notice__list--hidden', list.dataset.list !== target);
            });
        });
    });
}

// ─────────────────────────────────────────────
// 추천 국립공원 비디오 호버 재생 및 일시정지 제어
// IntersectionObserver로 뷰포트 근처에 진입한 카드만 초기화합니다.
// ─────────────────────────────────────────────
function initParkVideos() {
    const cards = document.querySelectorAll('.park-card');
    if (!cards.length) return;

    if (!('IntersectionObserver' in window)) {
        cards.forEach(initParkVideoCard);
        return;
    }

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            initParkVideoCard(entry.target);
            videoObserver.unobserve(entry.target);
        });
    }, { rootMargin: '200px 0px' });

    cards.forEach((card) => videoObserver.observe(card));
}

function initParkVideoCard(card) {
    const video = card.querySelector('.park-card__video');
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    card.addEventListener('mouseenter', () => {
        video.currentTime = 0;
        video.play().catch((error) => {
            console.log('비디오 재생 보류 (브라우저 사용자 제약):', error);
        });
    });

    card.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
    });
}

// ─────────────────────────────────────────────
// 추천 코스 슬라이더
// 화살표 버튼 + 드래그/터치 스와이프로 슬라이드 전환
// ─────────────────────────────────────────────
function initCourseSlider() {
    const track = document.getElementById('course-list');
    const prevBtn = document.querySelector('.carousel-btn--prev');
    const nextBtn = document.querySelector('.carousel-btn--next');
    const dots = document.querySelectorAll('.carousel-dot');
    if (!track || !prevBtn || !nextBtn) return;

    const slides = track.querySelectorAll('.carousel-slide');
    let currentIndex = 0;
    const totalSlides = slides.length;

    // 드래그 및 터치 관련 상태 변수
    let isDragging = false;
    let startX = 0;
    let diffX = 0;

    const SLIDE_GAP = 20;

    function getSlideWidth() {
        return track.parentElement.clientWidth;
    }

    function slideTo(index) {
        currentIndex = Math.max(0, Math.min(index, totalSlides - 1));
        track.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        const slideWidth = getSlideWidth();
        const offset = currentIndex * (slideWidth + SLIDE_GAP);
        track.style.transform = `translateX(-${offset}px)`;
        updateButtons();
        updateDots();
    }

    function updateButtons() {
        prevBtn.disabled = currentIndex <= 0;
        nextBtn.disabled = currentIndex >= totalSlides - 1;
    }

    function updateDots() {
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    }

    // 드래그/터치 핸들러
    function dragStart(e) {
        isDragging = true;
        startX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        diffX = 0;
        track.style.transition = 'none';
    }

    function dragMove(e) {
        if (!isDragging) return;
        const currentX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        diffX = currentX - startX;

        let nextTranslate = -currentIndex * getSlideWidth() + diffX;

        // 끝 경계선 저항 처리 (고무줄 효과)
        if (currentIndex === 0 && diffX > 0) {
            nextTranslate = diffX * 0.3;
        } else if (currentIndex === totalSlides - 1 && diffX < 0) {
            nextTranslate = -currentIndex * getSlideWidth() + diffX * 0.3;
        }

        track.style.transform = `translateX(${nextTranslate}px)`;
    }

    function dragEnd(e) {
        if (!isDragging) return;
        isDragging = false;

        const threshold = 50;

        if (Math.abs(diffX) > 10 && e.cancelable) {
            e.preventDefault();
        }

        if (diffX < -threshold && currentIndex < totalSlides - 1) {
            slideTo(currentIndex + 1);
        } else if (diffX > threshold && currentIndex > 0) {
            slideTo(currentIndex - 1);
        } else {
            slideTo(currentIndex);
        }

        diffX = 0;
    }

    // PC 버튼 클릭
    prevBtn.addEventListener('click', () => slideTo(currentIndex - 1));
    nextBtn.addEventListener('click', () => slideTo(currentIndex + 1));

    // Dot 클릭 전환
    dots.forEach((dot) => {
        dot.addEventListener('click', () => {
            const idx = parseInt(dot.dataset.index, 10);
            if (!isNaN(idx)) slideTo(idx);
        });
    });

    // 이벤트 등록
    track.addEventListener('mousedown', dragStart);
    window.addEventListener('mousemove', dragMove);
    window.addEventListener('mouseup', dragEnd);

    track.addEventListener('touchstart', dragStart, { passive: true });
    track.addEventListener('touchmove', dragMove, { passive: true });
    track.addEventListener('touchend', dragEnd);

    // 리사이즈 대응
    window.addEventListener('resize', debounce(() => {
        slideTo(currentIndex);
    }, 100), { passive: true });

    // 초기화
    slideTo(0);
}

function initUR() {
    // 시설 선택 클릭 스타일 — 활성 제거용 핸들 셋을 1회만 조회합니다.
    const facItems = document.querySelectorAll('.ur__facility-item');
    facItems.forEach((btn) => {
        btn.addEventListener('click', () => {
            facItems.forEach((b) => b.classList.remove('ur__facility-item--active'));
            btn.classList.add('ur__facility-item--active');
        });
    });

    // 지역 선택 클릭 스타일 — 활성 제거용 핸들 셋을 1회만 조회합니다.
    const parkItems = document.querySelectorAll('.ur__park');
    parkItems.forEach((btn) => {
        btn.addEventListener('click', () => {
            parkItems.forEach((b) => b.classList.remove('ur__park--active'));
            btn.classList.add('ur__park--active');
        });
    });

    // 날짜 박스 전체 클릭 시 달력 열기
    document.querySelectorAll('.ur__calendar-group').forEach(group => {
        group.addEventListener('click', function() {
            const input = this.querySelector('.ur__calendar-input');
            if (!input) return;
            try { input.showPicker?.(); } catch(e) { }
            input.focus();
            input.click();
        });
    });

    // 입실일/퇴실일 기본값 설정 및 퇴실일 min 자동 조정
    const dateIn = document.getElementById('ur-date-in');
    const dateOut = document.getElementById('ur-date-out');

    const formatDate = date => date.toISOString().slice(0, 10);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    if (dateIn) {
        dateIn.min = formatDate(today);
        dateIn.value = formatDate(today);
    }

    if (dateOut) {
        dateOut.min = formatDate(tomorrow);
        dateOut.value = formatDate(tomorrow);
    }

    if (dateIn) {
        dateIn.addEventListener('change', () => {
            const val = dateIn.value;
            if (val && dateOut) {
                dateOut.min = val;
                if (dateOut.value && dateOut.value < val) {
                    const nextDay = new Date(val);
                    nextDay.setDate(nextDay.getDate() + 1);
                    dateOut.value = formatDate(nextDay);
                }
            }
        });
    }

    // 인원 증감 버튼
    document.querySelectorAll('.qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            const el = document.getElementById('ur-' + target);
            if (!el) return;
            let val = parseInt(el.textContent, 10);
            if (val > 0) {
                val--;
                el.textContent = val;
            }
        });
    });

    document.querySelectorAll('.qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            const el = document.getElementById('ur-' + target);
            if (!el) return;
            let val = parseInt(el.textContent, 10);
            val++;
            el.textContent = val;
        });
    });
}