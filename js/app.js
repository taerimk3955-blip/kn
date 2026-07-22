// 국립공원 정보와 날씨 데이터를 담는 배열
const parkData = [
    { id: 'seorak',   name: '설악산',    status: 'partial', today: '12°C 비 🌧️',    tomorrow: '15°C 흐림 ☁️' },
    { id: 'odae',     name: '오대산',    status: 'closed',  today: '14°C 구름 🌤️',  tomorrow: '16°C 맑음 ☀️' },
    { id: 'bukhan',   name: '북한산',    status: 'partial', today: '20°C 맑음 ☀️',  tomorrow: '22°C 맑음 ☀️' },
    { id: 'chiak',    name: '치악산',    status: 'partial', today: '18°C 흐림 ☁️',  tomorrow: '17°C 비 🌧️' },
    { id: 'taebaek',  name: '태백산',    status: 'partial', today: '15°C 맑음 ☀️',  tomorrow: '14°C 구름 🌤️' },
    { id: 'sobaek',   name: '소백산',    status: '',        today: '16°C 흐림 ☁️',  tomorrow: '18°C 맑음 ☀️' },
    { id: 'soakri',   name: '속리산',    status: '',        today: '17°C 맑음 ☀️',  tomorrow: '19°C 구름 🌤️' },
    { id: 'worak',    name: '월악산',    status: '',        today: '19°C 구름 🌤️',  tomorrow: '20°C 맑음 ☀️' },
    { id: 'taean',    name: '태안해안',  status: 'partial', today: '21°C 맑음 ☀️',  tomorrow: '23°C 맑음 ☀️' },
    { id: 'gyeryong', name: '계룡산',    status: '',        today: '22°C 맑음 ☀️',  tomorrow: '21°C 흐림 ☁️' },
    { id: 'juwang',   name: '주왕산',    status: '',        today: '20°C 구름 ☁️',  tomorrow: '19°C 비 🌧️' },
    { id: 'palgong',  name: '팔공산',    status: 'partial', today: '23°C 맑음 ☀️',  tomorrow: '24°C 맑음 ☀️' },
    { id: 'deogyu',   name: '덕유산',    status: 'partial', today: '18°C 비 🌧️',   tomorrow: '20°C 구름 🌤️' },
    { id: 'gyeongju', name: '경주',      status: '',        today: '24°C 맑음 ☀️',  tomorrow: '25°C 맑음 ☀️' },
    { id: 'gaya',     name: '가야산',    status: '',        today: '22°C 흐림 ☁️',  tomorrow: '21°C 구름 🌤️' },
    { id: 'byeonsan', name: '변산반도',  status: '',        today: '21°C 구름 🌤️',  tomorrow: '22°C 맑음 ☀️' },
    { id: 'naejang',  name: '내장산',    status: '',        today: '23°C 맑음 ☀️',  tomorrow: '24°C 맑음 ☀️' },
    { id: 'jiri',     name: '지리산',    status: '',        today: '19°C 비 🌧️',   tomorrow: '18°C 비 🌧️' },
    { id: 'mudeung',  name: '무등산',    status: '',        today: '24°C 맑음 ☀️',  tomorrow: '23°C 구름 🌤️' },
    { id: 'wolchul',  name: '월출산',    status: 'closed',  today: '25°C 구름 ☁️',  tomorrow: '26°C 맑음 ☀️' },
    { id: 'hallyeo',  name: '한려해상',  status: 'partial', today: '22°C 맑음 ☀️',  tomorrow: '22°C 구름 🌤️' },
    { id: 'dadohae',  name: '다도해해상',status: 'partial', today: '23°C 흐림 ☁️',  tomorrow: '24°C 맑음 ☀️' },
    { id: 'halla',    name: '한라산',    status: '',        today: '18°C 비 🌧️',   tomorrow: '19°C 흐림 ☁️' },
];

// 컴포넌트 로드 오류 시 표시할 HTML
const COMPONENT_ERROR_HTML = '<p class="component-load-error" role="alert">콘텐츠를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>';

// 페이지에 로드할 컴포넌트 목록 (init은 함수명 문자열로 지정 — window[init]() 호출)
const components = [
    { id: 'header-placeholder',              url: './components/common/header.html',              init: 'initHeader' },
    { id: 'footer-placeholder',              url: './components/common/footer.html',              init: 'initFooter' },
    { id: 'about-top-placeholder',           url: './components/about/about.top.html' },
    { id: 'about-bottom-placeholder',        url: './components/about/about_bottom.html' },
    { id: 'reservation-top-placeholder',     url: './components/reservation/reser_top.html' },
    { id: 'reservation-bottom-placeholder',  url: './components/reservation/reser_bottom.html' },
    { id: 'resource-top-placeholder',        url: './components/resources/re_top.html' },
    { id: 'resource-center-placeholder',     url: './components/resources/re_center.html' },
    { id: 'resource-bottom-placeholder',     url: './components/resources/re_bottom.html' },
    { id: 'service-top-placeholder',         url: './components/service/ser_top.html' },
    { id: 'service-center-placeholder',      url: './components/service/ser_center.html' },
    { id: 'service-bottom-placeholder',      url: './components/service/ser_bottom.html' },
    { id: 'media-placeholder',               url: './components/media/me.html' },
    { id: 'main-banner-placeholder',         url: './components/index/main-banner.html' },
    { id: 'map-placeholder',                 url: './components/index/map-content.html',          init: 'initMap' },
    { id: 'recommended-courses-placeholder', url: './components/index/recommended-courses.html', init: 'initCourseSlider' },
    { id: 'recommended-parks-placeholder',   url: './components/index/recommended-parks.html',   init: 'initParkVideos' },
    { id: 'quick-menu-placeholder',          url: './components/index/quick-menu.html' },
    { id: 'notice-placeholder',              url: './components/index/notice.html',               init: 'initNoticeTabs' },
    { id: 'ur-placeholder', url: './components/index/ur.html', init: 'initUR' },
];

// DOM이 로드되면 SVG 스프라이트와 컴포넌트를 순차적으로 로드하고 전역 이벤트 핸들러를 등록합니다.
document.addEventListener('DOMContentLoaded', async () => {
    await loadSvgSprite();
    await loadComponents();
    initGlobalClickHandler();
});

// 독립 SVG 스프라이트 파일을 먼저 로드하여 <use> 참조가 모든 컴포넌트에서 동작하도록 합니다.
async function loadSvgSprite() {
    try {
        const response = await fetch('./components/common/svg-sprite.html');
        if (!response.ok) throw new Error(`svg-sprite load failed (${response.status})`);

        const text = await response.text();
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.width = '0';
        wrapper.style.height = '0';
        wrapper.style.overflow = 'hidden';
        wrapper.innerHTML = text;
        document.body.prepend(wrapper);
    } catch (error) {
        console.error('[svg-sprite]', error);
    }
}

// 컴포넌트 목록을 순회하며 실제로 페이지에 존재하는 placeholder만 로드합니다.
function loadComponents() {
    return Promise.allSettled(
        components
            .filter(({ id }) => document.getElementById(id))
            .map(loadComponent)
    );
}

// 개별 컴포넌트를 fetch로 불러와 placeholder에 삽입합니다.
// init이 문자열이면 window[init]()로 호출합니다 (페이지별로 선택적 로드).
async function loadComponent({ id, url, init }) {
    const placeholder = document.getElementById(id);

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`${url} load failed (${response.status})`);

        placeholder.innerHTML = await response.text();

        // init이 문자열이면 window[init]()을 통해 호출 (함수가 정의되지 않아도 에러 방지)
        if (typeof init === 'string' && typeof window[init] === 'function') {
            window[init]();
        }
    } catch (error) {
        console.error(`[component] ${id}`, error);
        placeholder.innerHTML = COMPONENT_ERROR_HTML;
    }
}

// 전역 클릭 이벤트 핸들러 (GNB 서브메뉴 + 패밀리사이트 닫기)
// 관련 요소가 있는 페이지에서만 document 리스너를 등록해 불필요한 클릭 스캔을 줄입니다.
function initGlobalClickHandler() {
    const hasGnb = !!document.querySelector('.gnb');
    const hasFamilySite = !!document.querySelector('.family-site-wrap');
    if (!hasGnb && !hasFamilySite) return;

    const openGnbItems = () => document.querySelectorAll('.gnb > li.active');
    const openFamilyLists = () => document.querySelectorAll('.family-site-list--open');
    const openFamilyBtns = () => document.querySelectorAll('.family-site-btn--open');

    document.addEventListener('click', (e) => {
        // GNB 영역 밖 클릭 시 열린 서브메뉴 닫기
        if (hasGnb && !e.target.closest('.gnb > li')) {
            openGnbItems().forEach((item) => {
                item.classList.remove('active');
                item.querySelector('.sub-menu')?.style.removeProperty('--submenu-top');
            });
        }

        // 패밀리사이트 영역 밖 클릭 시 드롭다운 닫기
        if (hasFamilySite && !e.target.closest('.family-site-wrap')) {
            openFamilyLists().forEach((l) => l.classList.remove('family-site-list--open'));
            openFamilyBtns().forEach((b) => b.classList.remove('family-site-btn--open'));
        }
    });
}

// debounce 유틸리티
function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}