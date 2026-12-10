(function () {
    'use strict';

    const progressTrack = document.querySelector('[data-scroll-progress]');
    const progressBar = progressTrack && progressTrack.querySelector('span');
    const backToTop = document.querySelector('[data-back-to-top]');
    let scrollFrame = 0;

    function updateScrollControls() {
        scrollFrame = 0;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0
            ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
            : 0;

        if (progressBar) {
            progressBar.style.width = progress + '%';
            progressTrack.setAttribute('aria-valuenow', String(Math.round(progress)));
        }

        if (backToTop) {
            backToTop.hidden = window.scrollY < 360;
        }
    }

    function scheduleScrollUpdate() {
        if (!scrollFrame) {
            scrollFrame = window.requestAnimationFrame(updateScrollControls);
        }
    }

    if (progressTrack || backToTop) {
        window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
        window.addEventListener('resize', scheduleScrollUpdate);
        updateScrollControls();
    }

    if (backToTop) {
        backToTop.addEventListener('click', function () {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    }

    const searchDialog = document.getElementById('siteSearchDialog');
    const searchOpen = document.getElementById('siteSearchOpen');
    const searchClose = document.getElementById('siteSearchClose');
    const searchInput = document.getElementById('siteSearchInput');
    const searchResults = document.getElementById('siteSearchResults');
    const searchEmpty = document.getElementById('siteSearchEmpty');

    if (!searchDialog || !searchOpen || !searchClose || !searchInput || !searchResults || !searchEmpty) {
        return;
    }

    const searchableItems = [
        { title: 'تطوير المواقع', description: 'مواقع تعريفية وصفحات هبوط متجاوبة.', href: '#website-service', terms: 'موقع ويب تصميم تطوير صفحة هبوط website landing' },
        { title: 'تطبيقات الويب', description: 'أدوات ولوحات ويب مصممة لاحتياجات المشروع.', href: '#web-apps', terms: 'تطبيق ويب لوحة تحكم حجز تقارير web app' },
        { title: 'NEXUS Life', description: 'معاينة تجريبية لتنظيم الدراسة والمهام والعادات.', href: 'nexus-life.html', terms: 'مشروع تطبيق life دراسة مهام عادة نموذج تجريبي' },
        { title: 'NEXUS Royale', description: 'نموذج تجريبي للعبة ثلاثية الأبعاد.', href: 'battle-royale.html', terms: 'مشروع لعبة royale game نموذج تجريبي' },
        { title: 'مختبر الابتكار', description: 'استكشاف الألعاب والذكاء الاصطناعي والأمن المسؤول.', href: '#innovation', terms: 'خدمات ابتكار لعبة ذكاء اصطناعي امن ai security' },
        { title: 'حاسبة مدة المشروع', description: 'احصل على تقدير أولي لمدة التنفيذ.', href: '#estimator', terms: 'حاسبة تقدير مدة تكلفة estimator' },
        { title: 'الأسئلة الشائعة', description: 'إجابات حول الخدمات والنماذج وطلب مشروع.', href: '#faq', terms: 'faq اسئلة شائعة معلومات' },
        { title: 'تواصل معنا', description: 'أرسل تفاصيل فكرتك إلى NEXUS.', href: '#contact', terms: 'اتصال تواصل طلب مشروع استفسار contact' }
    ];

    function normalize(value) {
        return String(value)
            .toLocaleLowerCase('ar')
            .normalize('NFD')
            .replace(/[\u064B-\u065F\u0670]/g, '')
            .replace(/[أإآ]/g, 'ا')
            .replace(/ى/g, 'ي')
            .trim();
    }

    function renderSearchResults() {
        const query = normalize(searchInput.value);
        const terms = query.split(/\s+/).filter(Boolean);
        searchResults.replaceChildren();

        if (!terms.length) {
            searchEmpty.hidden = false;
            searchEmpty.textContent = 'اكتب اسم خدمة أو مشروع للبحث.';
            return;
        }

        const matches = searchableItems.filter(function (item) {
            const searchableText = normalize(item.title + ' ' + item.description + ' ' + item.terms);
            return terms.every(function (term) {
                return searchableText.includes(term);
            });
        });

        matches.forEach(function (item) {
            const listItem = document.createElement('li');
            const link = document.createElement('a');
            const title = document.createElement('strong');
            const description = document.createElement('span');

            link.href = item.href;
            title.textContent = item.title;
            description.textContent = item.description;
            link.append(title, description);
            link.addEventListener('click', function () {
                searchDialog.close();
            });
            listItem.appendChild(link);
            searchResults.appendChild(listItem);
        });

        searchEmpty.hidden = matches.length > 0;
        searchEmpty.textContent = 'لم نعثر على نتيجة مطابقة. جرّب كلمات أخرى.';
    }

    searchOpen.addEventListener('click', function () {
        searchDialog.showModal();
        renderSearchResults();
        searchInput.focus();
    });

    searchClose.addEventListener('click', function () {
        searchDialog.close();
    });

    searchDialog.addEventListener('cancel', function (event) {
        event.preventDefault();
        searchDialog.close();
    });

    searchDialog.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            event.preventDefault();
            searchDialog.close();
        }
    });

    searchInput.addEventListener('input', renderSearchResults);
    searchDialog.addEventListener('click', function (event) {
        if (event.target === searchDialog) {
            searchDialog.close();
        }
    });
}());
