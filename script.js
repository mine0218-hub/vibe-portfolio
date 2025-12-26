// 모바일 메뉴 토글 기능
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');

// 햄버거 메뉴 클릭 이벤트
hamburger.addEventListener('click', () => {
    // 메뉴 토글
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // 링크 애니메이션
    navLinksItems.forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
});

// 모바일 메뉴에서 링크 클릭 시 메뉴 닫기
navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        // 링크 애니메이션 초기화
        navLinksItems.forEach(item => {
            item.style.animation = '';
        });
    });
});

// 스크롤 시 헤더 스타일 변경
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // 헤더 높이 고려하여 스크롤 위치 조정
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 폼 제출 처리
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 폼 데이터 가져오기
        const formData = new FormData(this);
        const formValues = Object.fromEntries(formData.entries());
        
        // 실제로는 여기서 서버로 데이터 전송
        console.log('폼 제출됨:', formValues);
        
        // 성공 메시지 표시
        alert('메시지가 성공적으로 전송되었습니다!');
        this.reset();
    });
}

// 스크롤 시 섹션 페이드인 효과
const fadeElements = document.querySelectorAll('.fade-in');

const fadeInOnScroll = () => {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// 초기 로드 시 한 번 실행
document.addEventListener('DOMContentLoaded', () => {
    fadeInOnScroll();
    
    // 모든 섹션에 페이드인 클래스 추가
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
    });
});

// 스크롤 이벤트 리스너 추가
window.addEventListener('scroll', fadeInOnScroll);