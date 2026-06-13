/**
 * 新都建設株式会社 - メインJavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  // =============================
  // ヘッダースクロール処理
  // =============================
  const header = document.getElementById('site-header');

  const handleScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =============================
  // ハンバーガーメニュー
  // =============================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = hamburgerBtn.classList.toggle('active');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburgerBtn.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // =============================
  // 施工実績フィルター
  // =============================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // アクティブボタン切り替え
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      workCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // =============================
  // 施工実績カード「詳細を見る」クリック
  // =============================
  document.querySelectorAll('.work-card').forEach(card => {
    const overlay = card.querySelector('.work-overlay');
    if (!overlay) return;
    const link = card.getAttribute('data-link');
    if (!link) return;

    overlay.style.cursor = 'pointer';
    overlay.addEventListener('click', () => {
      window.open(link, '_blank', 'noopener noreferrer');
    });
  });

  // =============================
  // スムーズスクロール（ヘッダー高さ考慮）
  // =============================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth'
      });
    });
  });

  // =============================
  // お問い合わせフォーム
  // =============================
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // バリデーション
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const category = document.getElementById('category').value;
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !category || !message) {
        alert('必須項目をすべてご入力ください。');
        return;
      }

      // メール形式チェック
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('正しいメールアドレスをご入力ください。');
        return;
      }

      // 送信完了演出（実際のバックエンドがないためシミュレーション）
      const submitBtn = contactForm.querySelector('.btn-submit');
      submitBtn.textContent = '送信中...';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = '送信する';
        submitBtn.disabled = false;
        formSuccess.style.display = 'flex';

        // 3秒後に成功メッセージを非表示
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }, 1200);
    });
  }

  // =============================
  // スクロールアニメーション
  // =============================
  const animateElements = document.querySelectorAll(
    '.service-card, .work-card, .monocoto-inner, .about-grid, .contact-inner'
  );

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // =============================
  // アニメーションスタイル追加
  // =============================
  const style = document.createElement('style');
  style.textContent = `
    .animate-in {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

});
