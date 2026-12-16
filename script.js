/**
 * River Dee Hair Experts — Concept Demonstration Interactive Script
 * Prepared by MIYONI Technologies
 *
 * Pure Vanilla JavaScript (zero build tools or backend required).
 */

(function () {
  'use strict';

  /**
   * SALON CONFIGURATION
   * Once River Dee Hair Experts confirms its official WhatsApp Business number,
   * enter digits only with country code (e.g., '265999123456') below.
   * Leave empty ('') while unconfirmed so no placeholder number is used.
   */
  var SALON_CONFIG = {
    whatsappNumber: '',
    salonName: 'River Dee Hair Experts'
  };

  document.documentElement.classList.add('js-enabled');

  /* ------------------------------------------------------------------------
     1. Header Scroll State & Active Navigation Highlight
     ------------------------------------------------------------------------ */
  var siteHeader = document.getElementById('site-header');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.desktop-nav .nav-link'));
  var trackedSections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateHeaderOnScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    var scrollPosition = window.scrollY + 130;
    var activeId = '#home';

    for (var i = 0; i < trackedSections.length; i++) {
      var section = trackedSections[i];
      if (section.offsetTop <= scrollPosition) {
        activeId = '#' + section.id;
      }
    }

    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute('href') === activeId;
      link.classList.toggle('is-active', isMatch);
    });
  }

  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');
  var mobileLinks = Array.prototype.slice.call(
    document.querySelectorAll('.mobile-nav__link, .mobile-nav__cta')
  );

  function setMobileMenuOpen(isOpen) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileDrawer.hidden = !isOpen;
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var currentlyOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!currentlyOpen);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Service Quick-Select -> Enquiry Form
     ------------------------------------------------------------------------ */
  var serviceSelect = document.getElementById('requested-service');
  var customerNameInput = document.getElementById('customer-name');
  var enquirySection = document.getElementById('enquiry');
  var messageInput = document.getElementById('additional-message');
  var serviceButtons = Array.prototype.slice.call(
    document.querySelectorAll('[data-select-service]')
  );

  function routeToEnquiry(serviceName, optionalNote) {
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
      clearFieldError(serviceSelect, 'error-service');
    }
    if (messageInput && optionalNote && !messageInput.value.trim()) {
      messageInput.value = optionalNote;
    }

    // Ensure form is visible if confirmation state was previously open
    resetConfirmationView(false);

    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(function () {
      if (customerNameInput) {
        customerNameInput.focus({ preventScroll: true });
      }
    }, 350);
  }

  serviceButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var serviceName = button.getAttribute('data-select-service');
      routeToEnquiry(serviceName, '');
    });
  });

  /* ------------------------------------------------------------------------
     4. Hairstyle Gallery Filtering & Lightbox Viewer
     ------------------------------------------------------------------------ */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var activeFilter = 'all';

  function getVisibleGalleryItems() {
    return galleryItems.filter(function (item) {
      return !item.hidden;
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter') || 'all';

      filterButtons.forEach(function (other) {
        var selected = other === btn;
        other.classList.toggle('is-active', selected);
        other.setAttribute('aria-selected', String(selected));
      });

      galleryItems.forEach(function (item) {
        var category = item.getAttribute('data-category');
        var shouldShow = activeFilter === 'all' || category === activeFilter;
        item.hidden = !shouldShow;
        if (shouldShow) {
          item.classList.add('is-visible');
        }
      });
    });
  });

  // Lightbox Elements
  var lightbox = document.getElementById('gallery-lightbox');
  var lightboxBackdrop = document.getElementById('lightbox-backdrop');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxMeta = document.getElementById('lightbox-meta');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxNotes = document.getElementById('lightbox-notes');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var lightboxEnquire = document.getElementById('lightbox-enquire');

  var currentVisibleList = [];
  var currentLightboxPos = 0;
  var lastFocusedTrigger = null;

  function renderLightboxItem(item) {
    if (!item || !lightboxImg) return;
    var src = item.getAttribute('data-src') || '';
    var title = item.getAttribute('data-title') || '';
    var label = item.getAttribute('data-label') || '';
    var notes = item.getAttribute('data-notes') || '';
    var imgChild = item.querySelector('img');
    var altText = imgChild ? imgChild.getAttribute('alt') || title : title;

    lightboxImg.setAttribute('src', src);
    lightboxImg.setAttribute('alt', altText);
    if (lightboxMeta) lightboxMeta.textContent = label;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxNotes) lightboxNotes.textContent = notes;

    var hasMultiple = currentVisibleList.length > 1;
    if (lightboxPrev) lightboxPrev.disabled = !hasMultiple;
    if (lightboxNext) lightboxNext.disabled = !hasMultiple;
  }

  function openLightbox(triggerItem) {
    if (!lightbox) return;
    lastFocusedTrigger = triggerItem;
    currentVisibleList = getVisibleGalleryItems();
    currentLightboxPos = Math.max(0, currentVisibleList.indexOf(triggerItem));
    renderLightboxItem(currentVisibleList[currentLightboxPos]);

    lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function stepLightbox(direction) {
    if (!currentVisibleList.length) return;
    currentLightboxPos =
      (currentLightboxPos + direction + currentVisibleList.length) % currentVisibleList.length;
    renderLightboxItem(currentVisibleList[currentLightboxPos]);
  }

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      openLightbox(item);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      stepLightbox(-1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      stepLightbox(1);
    });
  }
  if (lightboxEnquire) {
    lightboxEnquire.addEventListener('click', function () {
      var activeItem = currentVisibleList[currentLightboxPos];
      var serviceName = activeItem ? activeItem.getAttribute('data-service') : '';
      var styleTitle = activeItem ? activeItem.getAttribute('data-title') : '';
      closeLightbox();
      routeToEnquiry(
        serviceName,
        styleTitle ? 'Interested in a look similar to: ' + styleTitle + '.' : ''
      );
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      }
      if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
        mobileToggle.focus();
      }
    } else if (lightbox && !lightbox.hidden) {
      if (event.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        stepLightbox(1);
      }
    }
  });

  /* ------------------------------------------------------------------------
     5. WhatsApp Configuration Handler (Honest Demo Mode)
     ------------------------------------------------------------------------ */
  var whatsappBtn = document.getElementById('whatsapp-action-btn');
  var whatsappNotice = document.getElementById('whatsapp-notice');
  var whatsappStatusText = document.getElementById('whatsapp-status-text');

  function sanitizeDigits(value) {
    return String(value || '').replace(/\D/g, '');
  }

  var configuredWhatsapp = sanitizeDigits(SALON_CONFIG.whatsappNumber);
  if (configuredWhatsapp && whatsappBtn && whatsappStatusText) {
    whatsappStatusText.textContent =
      'Direct WhatsApp booking is active for ' + SALON_CONFIG.salonName + '.';
    whatsappBtn.textContent = 'Chat on WhatsApp';
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      var activeNumber = sanitizeDigits(SALON_CONFIG.whatsappNumber);
      if (activeNumber) {
        var greeting = encodeURIComponent(
          'Hello ' +
            SALON_CONFIG.salonName +
            ', I would like to enquire about a salon appointment.'
        );
        window.location.href = 'https://wa.me/' + activeNumber + '?text=' + greeting;
        return;
      }

      if (whatsappNotice) {
        whatsappNotice.hidden = false;
        whatsappNotice.textContent =
          'Demonstration notice: No official WhatsApp number has been added yet. To enable live WhatsApp enquiries, set SALON_CONFIG.whatsappNumber in script.js once confirmed by River Dee Hair Experts.';
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Appointment Enquiry Form Validation & Demonstration Confirmation
     ------------------------------------------------------------------------ */
  var enquiryForm = document.getElementById('enquiry-form');
  var formConfirmation = document.getElementById('form-confirmation');
  var confirmationSummary = document.getElementById('confirmation-summary');
  var resetEnquiryBtn = document.getElementById('reset-enquiry-btn');
  var phoneInput = document.getElementById('customer-phone');
  var dateInput = document.getElementById('appointment-date');

  function getTodayIsoDate() {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  if (dateInput) {
    dateInput.setAttribute('min', getTodayIsoDate());
  }

  function setFieldError(inputEl, errorId, message) {
    var errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorId) {
    var errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
  }

  function validateEnquiryForm() {
    var firstInvalid = null;
    var isValid = true;

    var nameVal = customerNameInput ? customerNameInput.value.trim() : '';
    if (nameVal.length < 2) {
      setFieldError(customerNameInput, 'error-name', 'Please enter your name (at least 2 characters).');
      firstInvalid = firstInvalid || customerNameInput;
      isValid = false;
    } else {
      clearFieldError(customerNameInput, 'error-name');
    }

    var phoneVal = phoneInput ? phoneInput.value.trim() : '';
    var digitCount = sanitizeDigits(phoneVal).length;
    var validPhonePattern = /^[+\d\s()-]{7,22}$/.test(phoneVal);
    if (!validPhonePattern || digitCount < 7) {
      setFieldError(
        phoneInput,
        'error-phone',
        'Please enter a valid phone number (at least 7 digits).'
      );
      firstInvalid = firstInvalid || phoneInput;
      isValid = false;
    } else {
      clearFieldError(phoneInput, 'error-phone');
    }

    var dateVal = dateInput ? dateInput.value : '';
    var todayStr = getTodayIsoDate();
    if (!dateVal) {
      setFieldError(dateInput, 'error-date', 'Please choose a preferred date.');
      firstInvalid = firstInvalid || dateInput;
      isValid = false;
    } else if (dateVal < todayStr) {
      setFieldError(dateInput, 'error-date', 'Please select today or an upcoming date.');
      firstInvalid = firstInvalid || dateInput;
      isValid = false;
    } else {
      clearFieldError(dateInput, 'error-date');
    }

    var serviceVal = serviceSelect ? serviceSelect.value : '';
    if (!serviceVal) {
      setFieldError(serviceSelect, 'error-service', 'Please choose a requested service.');
      firstInvalid = firstInvalid || serviceSelect;
      isValid = false;
    } else {
      clearFieldError(serviceSelect, 'error-service');
    }

    if (firstInvalid && typeof firstInvalid.focus === 'function') {
      firstInvalid.focus();
    }

    return isValid;
  }

  function appendSummaryRow(container, label, value) {
    var row = document.createElement('div');
    row.className = 'form-confirmation__summary-row';

    var dt = document.createElement('dt');
    dt.textContent = label;

    var dd = document.createElement('dd');
    dd.textContent = value;

    row.appendChild(dt);
    row.appendChild(dd);
    container.appendChild(row);
  }

  function resetConfirmationView(clearInputs) {
    if (!enquiryForm || !formConfirmation) return;
    formConfirmation.hidden = true;
    enquiryForm.hidden = false;
    if (clearInputs) {
      enquiryForm.reset();
    }
  }

  if (enquiryForm) {
    [
      [customerNameInput, 'error-name'],
      [phoneInput, 'error-phone'],
      [dateInput, 'error-date'],
      [serviceSelect, 'error-service']
    ].forEach(function (pair) {
      var el = pair[0];
      var errId = pair[1];
      if (!el) return;
      el.addEventListener('input', function () {
        clearFieldError(el, errId);
      });
      el.addEventListener('change', function () {
        clearFieldError(el, errId);
      });
    });

    enquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!validateEnquiryForm()) return;

      if (confirmationSummary) {
        confirmationSummary.textContent = '';
        appendSummaryRow(confirmationSummary, 'Customer Name', customerNameInput.value.trim());
        appendSummaryRow(confirmationSummary, 'Phone Number', phoneInput.value.trim());
        appendSummaryRow(confirmationSummary, 'Requested Service', serviceSelect.value);
        appendSummaryRow(confirmationSummary, 'Preferred Date', dateInput.value);
        var notes = messageInput && messageInput.value.trim() ? messageInput.value.trim() : 'None provided';
        appendSummaryRow(confirmationSummary, 'Notes', notes);
      }

      enquiryForm.hidden = true;
      if (formConfirmation) {
        formConfirmation.hidden = false;
        formConfirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  if (resetEnquiryBtn) {
    resetEnquiryBtn.addEventListener('click', function () {
      resetConfirmationView(true);
      if (customerNameInput) customerNameInput.focus();
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal & Dynamic Footer Year
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var revealTargets = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
