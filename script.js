/* ========================================
   个人作品集 - 交互脚本
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== 导航栏滚动 =====
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ===== 移动端菜单 =====
    const toggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (toggle && navLinks) {
        toggle.addEventListener('click', () => navLinks.classList.toggle('active'));
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navLinks.classList.remove('active'));
        });
    }

    // ===== 截图画廊切换 =====
    const allThumbs = document.querySelectorAll('.gallery-thumbs');
    allThumbs.forEach(thumbsContainer => {
        const thumbs = thumbsContainer.querySelectorAll('.thumb');
        const mainImgId = thumbs[0]?.getAttribute('onclick')?.match(/switchImage\('(\w+)'/)?.[1];
        if (!mainImgId) return;

        // 点击缩略图切换主图
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                const mainImg = document.getElementById(mainImgId);
                if (mainImg) mainImg.src = thumb.src;
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    });
});

// 全局函数：切换图片（兼容 onclick 属性）
function switchImage(mainImgId, thumb) {
    const mainImg = document.getElementById(mainImgId);
    if (mainImg) mainImg.src = thumb.src;

    // 更新 active
    const container = thumb.parentElement;
    if (container) {
        container.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
    }
}
