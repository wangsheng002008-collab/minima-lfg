// ============================================
// Minima 官方网站 JavaScript
// 芯片级验证 · 完全去中心化 · 区块链革命
// ============================================

// 全局变量
let particleCanvas;
let particleCtx;
let particles = [];
let mouseX = 0;
let mouseY = 0;
let animationFrameId;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initEntryPortal();
    initLoader();
    initParticleSystem();
    initNavigation();
    initScrollAnimations();
    initTechInteractions();
    initStatsCounter();
    initBackToTop();
    initSmoothScroll();
});

// ============================================
// 入口特效
// ============================================
function initEntryPortal() {
    const portal = document.getElementById('entryPortal');
    if (!portal) return;

    setTimeout(() => {
        portal.classList.add('hidden');
    }, 1500);
}

// ============================================
// 加载动画
// ============================================
function initLoader() {
    const loader = document.getElementById('loader');
    
    // 模拟加载进度
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 2500);
}

// ============================================
// 粒子系统
// ============================================
function initParticleSystem() {
    particleCanvas = document.getElementById('particleCanvas');
    if (!particleCanvas) return;
    
    particleCtx = particleCanvas.getContext('2d');
    
    // 设置画布尺寸
    function resizeCanvas() {
        particleCanvas.width = window.innerWidth;
        particleCanvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // 创建粒子
    const particleCount = Math.min(100, Math.floor(window.innerWidth / 15));
    
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * particleCanvas.width,
            y: Math.random() * particleCanvas.height,
            radius: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2,
            color: `rgba(0, 212, 255, ${Math.random() * 0.5 + 0.2})`
        });
    }
    
    // 鼠标跟踪
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // 开始动画
    animateParticles();
}

function animateParticles() {
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    
    // 更新和绘制粒子
    particles.forEach((particle, index) => {
        // 更新位置
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // 边界检测
        if (particle.x < 0 || particle.x > particleCanvas.width) {
            particle.speedX *= -1;
        }
        if (particle.y < 0 || particle.y > particleCanvas.height) {
            particle.speedY *= -1;
        }
        
        // 鼠标交互
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
            const force = (100 - distance) / 100;
            particle.x -= (dx / distance) * force * 0.5;
            particle.y -= (dy / distance) * force * 0.5;
        }
        
        // 绘制粒子
        particleCtx.beginPath();
        particleCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        particleCtx.fillStyle = particle.color;
        particleCtx.fill();
        
        // 连接线
        particles.slice(index + 1).forEach(otherParticle => {
            const dx = otherParticle.x - particle.x;
            const dy = otherParticle.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                const opacity = (1 - distance / 150) * 0.2;
                particleCtx.beginPath();
                particleCtx.moveTo(particle.x, particle.y);
                particleCtx.lineTo(otherParticle.x, otherParticle.y);
                particleCtx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                particleCtx.lineWidth = 1;
                particleCtx.stroke();
            }
        });
    });
    
    animationFrameId = requestAnimationFrame(animateParticles);
}

// ============================================
// 导航栏
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    // 滚动时改变导航栏样式
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // 更新活动导航链接
        updateActiveNavLink();
    });
    
    // 移动端菜单切换
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // 点击导航链接时关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// 滚动动画
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animateElements = document.querySelectorAll(
        '.feature-card, .tech-item, .application-card, .partner-card, .community-stat, .omnia-card, .machine-card, .chip-story, .future-card'
    );
    
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// 技术架构交互
// ============================================
function initTechInteractions() {
    const anatomyLayers = document.querySelectorAll('.anatomy-layer');
    const techItems = document.querySelectorAll('.tech-item');
    
    anatomyLayers.forEach(layer => {
        layer.addEventListener('click', () => {
            const layerType = layer.getAttribute('data-layer');
            
            // 移除所有活动状态
            techItems.forEach(item => {
                item.classList.remove('active');
            });
            
            // 激活对应的技术说明
            const targetItem = document.querySelector(`.tech-item[data-tech="${layerType}"]`);
            if (targetItem) {
                targetItem.classList.add('active');
            }
            
            // 高亮对应的层
            anatomyLayers.forEach(l => {
                l.style.borderColor = 'rgba(0, 212, 255, 0.2)';
            });
            layer.style.borderColor = 'var(--primary-color)';
        });
    });
    
    // 默认显示第一个
    if (techItems.length > 0) {
        techItems[0].classList.add('active');
    }
}

// ============================================
// 数字计数动画
// ============================================
function initStatsCounter() {
    const statValues = document.querySelectorAll('.stat-value[data-target]');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateValue(entry.target);
            }
        });
    }, observerOptions);
    
    statValues.forEach(stat => {
        observer.observe(stat);
    });
}

function animateValue(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString();
        } else if (target < 1) {
            element.textContent = current.toFixed(3);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// ============================================
// 返回顶部按钮
// ============================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// 平滑滚动
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// Hero按钮交互
// ============================================
document.getElementById('exploreBtn')?.addEventListener('click', () => {
    document.getElementById('features')?.scrollIntoView({
        behavior: 'smooth'
    });
});

// ============================================
// 3D芯片鼠标交互
// ============================================
const chip3D = document.getElementById('chip3D');
if (chip3D) {
    chip3D.addEventListener('mousemove', (e) => {
        const rect = chip3D.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        chip3D.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });
    
    chip3D.addEventListener('mouseleave', () => {
        chip3D.style.transform = '';
    });
}

// ============================================
// 特性卡片悬停效果增强
// ============================================
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ============================================
// 性能优化：节流函数
// ============================================
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化滚动事件
window.addEventListener('scroll', throttle(() => {
    updateActiveNavLink();
}, 100));

// ============================================
// 页面可见性API - 暂停/恢复动画
// ============================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
    } else {
        if (particleCanvas) {
            animateParticles();
        }
    }
});

// ============================================
// 错误处理
// ============================================
window.addEventListener('error', (e) => {
    console.error('页面错误:', e.error);
});

// ============================================
// 控制台欢迎信息
// ============================================
console.log('%cMINIMA', 'font-size: 50px; font-weight: bold; color: #00D4FF; text-shadow: 0 0 20px #00D4FF;');
console.log('%c芯片级验证 · 完全去中心化 · 区块链革命', 'font-size: 16px; color: #7B2CBF;');
console.log('%c欢迎来到Minima官方网站！', 'font-size: 14px; color: #B0B0C0;');

// ============================================
// Google 翻译初始化
// ============================================
window.googleTranslateElementInit = function() {
    if (!window.google || !google.translate) return;
    new google.translate.TranslateElement({
        pageLanguage: 'zh-CN',
        includedLanguages: 'zh-CN,en,ja,ko,fr,de,es,ru',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
};

// ============================================
// 语言切换功能
// ============================================
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    const langModal = document.getElementById('langModal');
    const langClose = document.querySelector('.lang-close');
    const langOptions = document.querySelectorAll('.lang-option');
    const googleTranslateElement = document.getElementById('google_translate_element');
    
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            langModal.style.display = 'flex';
        });
    }
    
    if (langClose) {
        langClose.addEventListener('click', () => {
            langModal.style.display = 'none';
        });
    }
    
    // 点击模态框外部关闭
    if (langModal) {
        langModal.addEventListener('click', (e) => {
            if (e.target === langModal) {
                langModal.style.display = 'none';
            }
        });
    }
    
    // 语言选项点击
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            langOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            
            const lang = option.getAttribute('data-lang');
            
            // 更新按钮文本
            const langText = document.querySelector('.lang-text');
            if (langText) {
                langText.textContent = lang === 'en' ? '中文' : 'EN';
            }
            
            langModal.style.display = 'none';
            
            // 立即执行翻译 - 使用最可靠的方法
            if (lang === 'en') {
                // 切换到英文 - 使用Google翻译网页版（最可靠）
                const currentUrl = window.location.href;
                // 如果已经在翻译页面，先获取原始URL
                let originalUrl = currentUrl;
                if (currentUrl.includes('translate.google.com')) {
                    const urlParams = new URLSearchParams(window.location.search);
                    const uParam = urlParams.get('u');
                    if (uParam) {
                        originalUrl = decodeURIComponent(uParam);
                    }
                }
                const translateUrl = `https://translate.google.com/translate?sl=zh-CN&tl=en&u=${encodeURIComponent(originalUrl)}`;
                window.location.href = translateUrl;
            } else {
                // 切换回中文
                if (window.location.href.includes('translate.google.com')) {
                    const urlParams = new URLSearchParams(window.location.search);
                    const originalUrl = urlParams.get('u');
                    if (originalUrl) {
                        window.location.href = decodeURIComponent(originalUrl);
                    } else {
                        // 尝试从referrer获取
                        if (document.referrer) {
                            window.location.href = document.referrer;
                        }
                    }
                } else {
                    // 尝试使用Google翻译元素
                    translatePage('zh-CN');
                }
            }
        });
    });
}

// 翻译页面函数 - 使用最可靠的方法
function translatePage(targetLang) {
    console.log('🌐 开始翻译到:', targetLang);
    
    // 方法1: 直接操作Google翻译的select元素
    const trySelectTranslate = () => {
        // 尝试多种选择器
        const selectors = [
            '#google_translate_element select',
            '.goog-te-combo',
            'select.goog-te-combo',
            '[id*="google_translate"] select'
        ];
        
        for (const selector of selectors) {
            const select = document.querySelector(selector);
            if (select && select.options && select.options.length > 0) {
                console.log('找到翻译选择器:', selector);
                // 查找目标语言
                for (let i = 0; i < select.options.length; i++) {
                    const option = select.options[i];
                    if (option.value === targetLang || option.text.toLowerCase().includes(targetLang.toLowerCase())) {
                        select.selectedIndex = i;
                        // 触发所有可能的事件
                        ['change', 'input', 'click'].forEach(eventType => {
                            const event = new Event(eventType, { bubbles: true, cancelable: true });
                            select.dispatchEvent(event);
                        });
                        // 也尝试直接调用
                        if (select.onchange) select.onchange();
                        console.log('✅ 已触发翻译到:', targetLang);
                        return true;
                    }
                }
            }
        }
        return false;
    };
    
    // 方法2: 使用Google翻译iframe
    const tryIframeTranslate = () => {
        const iframe = document.querySelector('iframe[src*="translate.google.com"]');
        if (iframe) {
            try {
                const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                const iframeSelect = iframeDoc.querySelector('select');
                if (iframeSelect) {
                    iframeSelect.value = targetLang;
                    iframeSelect.dispatchEvent(new Event('change', { bubbles: true }));
                    console.log('✅ 通过iframe触发翻译');
                    return true;
                }
            } catch(e) {
                console.log('iframe访问受限，使用其他方法');
            }
        }
        return false;
    };
    
    // 方法3: 直接跳转到Google翻译网页版（最可靠）
    const useWebTranslate = () => {
        const currentUrl = window.location.href;
        const translateUrl = `https://translate.google.com/translate?sl=zh-CN&tl=${targetLang}&u=${encodeURIComponent(currentUrl)}`;
        console.log('🔄 使用Google翻译网页版');
        window.location.href = translateUrl;
    };
    
    // 立即尝试方法1和2
    if (trySelectTranslate() || tryIframeTranslate()) {
        return;
    }
    
    // 等待Google翻译加载
    let retries = 0;
    const maxRetries = 15;
    const retryInterval = setInterval(() => {
        retries++;
        if (trySelectTranslate() || tryIframeTranslate()) {
            clearInterval(retryInterval);
            console.log('✅ 翻译成功');
        } else if (retries >= maxRetries) {
            clearInterval(retryInterval);
            console.log('⚠️ Google翻译元素未找到，使用网页版翻译');
            useWebTranslate();
        }
    }, 200);
}

// 在初始化时调用
document.addEventListener('DOMContentLoaded', () => {
    initLanguageToggle();
    
    // 如果在Google翻译页面，添加切换按钮
    if (window.location.href.includes('translate.google.com')) {
        // 检查是否已有切换按钮
        if (!document.getElementById('minima-lang-switcher')) {
            const switcher = document.createElement('div');
            switcher.id = 'minima-lang-switcher';
            switcher.style.cssText = 'position:fixed;top:20px;right:20px;z-index:99999;padding:10px 20px;background:rgba(0,212,255,0.9);border-radius:25px;cursor:pointer;color:#050508;font-weight:700;box-shadow:0 0 20px rgba(0,212,255,0.5);';
            switcher.textContent = '切换中文';
            switcher.onclick = () => {
                const urlParams = new URLSearchParams(window.location.search);
                const originalUrl = urlParams.get('u');
                if (originalUrl) {
                    window.location.href = decodeURIComponent(originalUrl);
                }
            };
            document.body.appendChild(switcher);
        }
    }
});

