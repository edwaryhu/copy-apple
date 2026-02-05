/**
 * MacBook Pro Landing Page JavaScript
 * For Shopify Integration
 */

document.addEventListener('DOMContentLoaded', function() {
  // ===== HERO SECTION - Only play when visible =====
  const heroSection = document.querySelector('.section-hero');
  const heroVideo = document.getElementById('hero-video');

  if (heroVideo && heroSection) {
    let heroVideoPlayed = false;

    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !heroVideoPlayed) {
          heroVideo.play().then(() => {
            heroVideoPlayed = true;
          }).catch(e => {
            console.log('Hero video autoplay blocked:', e);
            heroVideo.classList.add('hidden');
          });
        }
      });
    }, { threshold: 0.3 });

    heroObserver.observe(heroSection);

    heroVideo.addEventListener('ended', () => {
      heroVideo.classList.add('ended');
    });
  }

  // ===== HIGHLIGHTS GALLERY =====
  const highlightsSection = document.querySelector('.section-highlights');
  const dotLinks = document.querySelectorAll('.dotnav-link');
  const cards = document.querySelectorAll('.card-container');
  const galleryWrapper = document.querySelector('.media-gallery-wrapper');
  const playPauseBtn = document.querySelector('.play-pause-button');

  if (highlightsSection && dotLinks.length && cards.length && galleryWrapper && playPauseBtn) {
    const AUTOPLAY_DURATION = 5000;
    let currentIndex = 0;
    let isPlaying = false;
    let autoplayTimer = null;
    let isUserScrolling = false;
    let scrollTimeout = null;
    let highlightsInitialized = false;

    document.documentElement.style.setProperty('--autoplay-duration', AUTOPLAY_DURATION + 'ms');

    // Go to specific slide
    function goToSlide(index, smooth = true, scrollGallery = true) {
      currentIndex = index;

      cards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
          void card.offsetWidth;
          card.classList.add('active');
        }
      });

      dotLinks.forEach((link, i) => {
        link.classList.remove('current', 'animating');
        if (i === index) {
          link.classList.add('current');
          void link.offsetWidth;
          if (isPlaying) {
            link.classList.add('animating');
          }
        }
      });

      if (scrollGallery && galleryWrapper) {
        const targetCard = cards[index];
        if (targetCard) {
          isUserScrolling = true;
          const cardRect = targetCard.getBoundingClientRect();
          const wrapperRect = galleryWrapper.getBoundingClientRect();
          const scrollLeft = galleryWrapper.scrollLeft + cardRect.left - wrapperRect.left - (wrapperRect.width - cardRect.width) / 2;

          galleryWrapper.scrollTo({
            left: scrollLeft,
            behavior: smooth ? 'smooth' : 'auto'
          });

          setTimeout(() => {
            isUserScrolling = false;
          }, 500);
        }
      }

      // Handle chip video
      if (index === 0 && highlightsInitialized) {
        playChipVideo();
      } else {
        resetChipVideo();
      }
    }

    function nextSlide() {
      const nextIndex = (currentIndex + 1) % cards.length;
      goToSlide(nextIndex);
    }

    function startAutoplay() {
      stopAutoplay();
      isPlaying = true;
      playPauseBtn.classList.add('playing');
      dotLinks[currentIndex].classList.add('animating');

      autoplayTimer = setInterval(() => {
        nextSlide();
      }, AUTOPLAY_DURATION);
    }

    function stopAutoplay() {
      isPlaying = false;
      playPauseBtn.classList.remove('playing');
      dotLinks.forEach(link => link.classList.remove('animating'));

      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    // Chip video control
    const chipVideo = document.getElementById('chip-video');

    function playChipVideo() {
      if (chipVideo) {
        chipVideo.currentTime = 0;
        chipVideo.classList.remove('ended', 'hidden');
        chipVideo.play().catch(e => console.log('Video play failed:', e));
      }
    }

    function resetChipVideo() {
      if (chipVideo) {
        chipVideo.pause();
        chipVideo.currentTime = 0;
        chipVideo.classList.add('hidden');
      }
    }

    if (chipVideo) {
      chipVideo.addEventListener('ended', () => {
        chipVideo.classList.add('ended');
      });
    }

    // Event listeners
    playPauseBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    dotLinks.forEach((link, index) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        goToSlide(index);
        if (isPlaying) {
          startAutoplay();
        }
      });
    });

    galleryWrapper.addEventListener('scroll', () => {
      if (isUserScrolling) return;

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        let maxVisibility = 0;
        let mostVisibleIndex = 0;

        cards.forEach((card, index) => {
          const rect = card.getBoundingClientRect();
          const wrapperRect = galleryWrapper.getBoundingClientRect();
          const visibleWidth = Math.min(rect.right, wrapperRect.right) - Math.max(rect.left, wrapperRect.left);
          const visibility = visibleWidth / rect.width;

          if (visibility > maxVisibility) {
            maxVisibility = visibility;
            mostVisibleIndex = index;
          }
        });

        if (mostVisibleIndex !== currentIndex) {
          currentIndex = mostVisibleIndex;

          cards.forEach((card, i) => {
            card.classList.remove('active');
            if (i === currentIndex) {
              void card.offsetWidth;
              card.classList.add('active');
            }
          });

          dotLinks.forEach((link, i) => {
            link.classList.remove('current', 'animating');
            if (i === currentIndex) {
              link.classList.add('current');
              if (isPlaying) {
                link.classList.add('animating');
              }
            }
          });

          if (isPlaying) {
            startAutoplay();
          }
        }
      }, 100);
    });

    // Only start highlights when section is visible
    const highlightsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !highlightsInitialized) {
          highlightsInitialized = true;
          goToSlide(0, false, false);
          startAutoplay();
        } else if (!entry.isIntersecting && highlightsInitialized) {
          stopAutoplay();
        } else if (entry.isIntersecting && highlightsInitialized && !isPlaying) {
          startAutoplay();
        }
      });
    }, { threshold: 0.2 });

    highlightsObserver.observe(highlightsSection);

    // Pause on hover
    highlightsSection.addEventListener('mouseenter', () => {
      if (isPlaying && autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    });

    highlightsSection.addEventListener('mouseleave', () => {
      if (isPlaying && !autoplayTimer) {
        autoplayTimer = setInterval(() => {
          nextSlide();
        }, AUTOPLAY_DURATION);
      }
    });
  }

  // ===== MACOS VIDEO CONTROL =====
  const macosVideo = document.getElementById('macos-hero-video');
  const macosHeader = document.getElementById('macos-header');

  if (macosVideo && macosHeader) {
    let lastScrollY = window.scrollY;
    let isExpanded = false;

    const macosObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const currentScrollY = window.scrollY;
        const scrollingUp = currentScrollY < lastScrollY;
        lastScrollY = currentScrollY;

        if (entry.isIntersecting) {
          macosHeader.classList.add('expanded');
          isExpanded = true;
          macosVideo.play().catch(e => {
            console.log('macOS video autoplay blocked:', e);
          });
        } else {
          const rect = macosHeader.getBoundingClientRect();
          const leavingFromTop = rect.top > 0;

          if (leavingFromTop && isExpanded) {
            macosHeader.classList.remove('expanded');
            isExpanded = false;
          }
        }
      });
    }, { threshold: 0.5 });

    macosObserver.observe(macosHeader);

    macosVideo.addEventListener('ended', () => {
      macosVideo.currentTime = 0;
      macosVideo.play();
    });
  }

  // ===== CONNECTIVITY HARDWARE ANIMATION =====
  const connectivityHardware = document.getElementById('connectivity-hardware');
  if (connectivityHardware) {
    let connectivityAnimated = false;

    const startConnectivityObserver = () => {
      const hardwareObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !connectivityAnimated) {
            connectivityHardware.classList.add('animated');
            connectivityAnimated = true;
          } else if (!entry.isIntersecting && connectivityAnimated) {
            const rect = connectivityHardware.getBoundingClientRect();
            if (rect.top > 0) {
              connectivityHardware.classList.remove('animated');
              connectivityAnimated = false;
            }
          }
        });
      }, { threshold: 0.2 });

      hardwareObserver.observe(connectivityHardware);
    };

    // Wait for user to scroll before starting observation
    let scrollHandler = () => {
      window.removeEventListener('scroll', scrollHandler);
      setTimeout(startConnectivityObserver, 50);
    };

    window.addEventListener('scroll', scrollHandler);
  }
});
