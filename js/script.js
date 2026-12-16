'use strict';

/*
 * AUTOCARE - Front-end configuration
 * Enter the business phone number in international format using digits only.
 * Iranian example: 98912XXXXXXX (without the leading 0 or + sign).
 */
const BUSINESS_PHONE = '98912345678';

// Mobile navigation
const menuToggle = document.querySelector('#menuToggle');
const navMenu = document.querySelector('#navMenu');

if (menuToggle && navMenu) {
    const closeMenu = () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'باز کردن منو');
    };

    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'بستن منو' : 'باز کردن منو'
        );
    });

    navMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) closeMenu();
    });
}

// Contact form - opens the visitor's SMS app with a prepared message.
const contactForm = document.querySelector('#contactForm');
const formMessage = document.querySelector('#formMessage');

if (contactForm && formMessage) {
    const nameInput = contactForm.querySelector('#name');
    const phoneInput = contactForm.querySelector('#phone');
    const messageInput = contactForm.querySelector('#message');

    const toEnglishDigits = (value) => value
        .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
        .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

    const showFormMessage = (message, type = 'info') => {
        formMessage.textContent = message;
        formMessage.dataset.state = type;
    };

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = nameInput.value.trim();
        const rawPhone = toEnglishDigits(phoneInput.value.trim());
        const phone = rawPhone.replace(/[\s()-]/g, '');
        const message = messageInput.value.trim();
        const phoneDigits = phone.replace(/\D/g, '');

        if (name.length < 2) {
            showFormMessage('لطفاً نام و نام خانوادگی معتبر وارد کنید.', 'error');
            nameInput.focus();
            return;
        }

        if (!/^\+?\d{8,15}$/.test(phone) || phoneDigits.length < 8) {
            showFormMessage('لطفاً شماره تماس معتبر وارد کنید.', 'error');
            phoneInput.focus();
            return;
        }

        if (!/^\d{10,15}$/.test(BUSINESS_PHONE)) {
            showFormMessage(
                'برای فعال‌سازی پیامک، شماره موبایل تعمیرگاه را در متغیر BUSINESS_PHONE در ابتدای فایل js/script.js وارد کنید.',
                'info'
            );
            return;
        }

        const requestText = [
            'سلام، برای دریافت خدمات خودرو درخواست تماس دارم.',
            `نام: ${name}`,
            `شماره تماس: ${phone}`,
            message ? `توضیحات: ${message}` : ''
        ].filter(Boolean).join('\n');

        const encodedMessage = encodeURIComponent(requestText);
        const isAppleDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);
        const smsSeparator = isAppleDevice ? '&' : '?';
        const smsUrl = `sms:${BUSINESS_PHONE}${smsSeparator}body=${encodedMessage}`;

        showFormMessage(
            'برنامه پیامک در حال باز شدن است. لطفاً پیام آماده‌شده را بررسی و خودتان ارسال کنید.',
            'success'
        );

        // The website opens the SMS composer; the visitor must tap Send.
        window.location.href = smsUrl;
    });
}
