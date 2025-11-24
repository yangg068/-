// 모바일 메뉴 토글
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 메뉴 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 스크롤 시 네비게이션 스타일 변경
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
});

// 스무스 스크롤 (네비게이션 링크)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Contact 폼 제출 처리
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // 폼 데이터 가져오기
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };
    
    // 여기서 실제로는 서버로 데이터를 전송합니다
    // 예시: console.log로 데이터 확인
    console.log('폼 제출:', formData);
    
    // 성공 메시지 표시
    const submitButton = contactForm.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = '전송 완료!';
    submitButton.style.background = 'linear-gradient(135deg, #43e97b, #38f9d7)';
    
    // 폼 초기화
    contactForm.reset();
    
    // 3초 후 원래 상태로 복원
    setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
    }, 3000);
    
    // 실제 프로젝트에서는 다음과 같이 사용할 수 있습니다:
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => {
    //     // 성공 처리
    // })
    // .catch(error => {
    //     // 에러 처리
    // });
});

// 스크롤 애니메이션 (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 프로젝트 데이터 로드 및 렌더링
async function loadProjects() {
    try {
        const response = await fetch('projects.json');
        const data = await response.json();
        renderProjects(data.projects);
    } catch (error) {
        console.error('프로젝트를 불러오는 중 오류가 발생했습니다:', error);
        const projectsGrid = document.getElementById('projectsGrid');
        projectsGrid.innerHTML = '<p style="text-align: center; color: var(--text-light);">프로젝트를 불러올 수 없습니다.</p>';
    }
}

// 프로젝트 카드 렌더링
function renderProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projects || projects.length === 0) {
        projectsGrid.innerHTML = '<p style="text-align: center; color: var(--text-light);">표시할 프로젝트가 없습니다.</p>';
        return;
    }

    projectsGrid.innerHTML = projects.map((project, index) => {
        const gradientId = `gradient${project.id}`;
        const tagsHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
        
        return `
            <div class="project-card" data-index="${index}">
                <div class="project-image">
                    <div class="project-image-placeholder">
                        <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="400" height="300" fill="url(#${gradientId})"/>
                            <defs>
                                <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style="stop-color:${project.gradient.start};stop-opacity:1" />
                                    <stop offset="100%" style="stop-color:${project.gradient.end};stop-opacity:1" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>
                </div>
                <div class="project-content">
                    ${project.subject ? `<span class="project-subject">${project.subject}</span>` : ''}
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">${tagsHTML}</div>
                    <a href="${project.link}" class="project-link">자세히 보기 →</a>
                </div>
            </div>
        `;
    }).join('');

    // 렌더링 후 애니메이션 적용
    applyProjectAnimations();
}

// 프로젝트 카드에 애니메이션 적용
function applyProjectAnimations() {
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

// 페이지 로드 시 프로젝트 로드
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
});

// 페이지 로드 시 히어로 섹션 애니메이션
window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }
});


