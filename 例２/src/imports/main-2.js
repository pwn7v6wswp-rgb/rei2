/**
 * 新都建設株式会社 - メインJavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  // JS読み込み完了フラグ → このクラスがある場合のみアニメーション適用
  document.documentElement.classList.add('js-ready');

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
  const mobileNav    = document.getElementById('mobile-nav');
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
  const workCards   = document.querySelectorAll('.work-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      workCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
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
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  // =============================
  // スクロールアニメーション
  // ※ opacity:0 は CSS側に持たせず、クラス付与だけ行う
  //   → 要素が永久に非表示になるリスクをゼロにする
  // =============================
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -32px 0px' });

    document.querySelectorAll('.fade-target').forEach(el => observer.observe(el));
  } else {
    // フォールバック：すべて即表示
    document.querySelectorAll('.fade-target').forEach(el => el.classList.add('in-view'));
  }

  // =============================
  // お問い合わせフォーム
  // =============================
  const contactForm = document.getElementById('contact-form');
  const formSuccess  = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const name     = document.getElementById('name').value.trim();
      const email    = document.getElementById('email').value.trim();
      const category = document.getElementById('category').value;
      const message  = document.getElementById('message').value.trim();

      if (!name || !email || !category || !message) {
        alert('必須項目をすべてご入力ください。');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('正しいメールアドレスをご入力ください。');
        return;
      }

      const submitBtn = contactForm.querySelector('.btn-submit');
      submitBtn.textContent = '送信中...';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = '送信する';
        submitBtn.disabled = false;
        formSuccess.style.display = 'flex';
        setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
      }, 1200);
    });
  }

});
