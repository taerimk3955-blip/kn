// ─────────────────────────────────────────────
// 메인 정보 배너 슬라이더 (미사용 백업)
// 자동 재생 및 도트 클릭으로 슬라이드 이동을 처리합니다.
// ─────────────────────────────────────────────
function initInfoSlider() {
    const sliderItems = document.querySelectorAll('.info-banner__slide');
    const dots = document.querySelectorAll('.info-banner__dot');
    if (!sliderItems.length || !dots.length) return;

    let currentIndex = 0;
    let sliderInterval = setInterval(showNextSlide, 4000);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(sliderInterval);
            showSlide(index);
            sliderInterval = setInterval(showNextSlide, 4000);
        });
    });

    function showNextSlide() {
        showSlide((currentIndex + 1) % sliderItems.length);
    }

    function showSlide(nextIndex) {
        sliderItems[currentIndex].classList.remove('info-banner__slide--active');
        dots[currentIndex].classList.remove('info-banner__dot--active');
        currentIndex = nextIndex;
        sliderItems[currentIndex].classList.add('info-banner__slide--active');
        dots[currentIndex].classList.add('info-banner__dot--active');
    }
}
