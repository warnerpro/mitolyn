// Cookie Popup Functionality
document.addEventListener('DOMContentLoaded', function() {
    const cookiePopup = document.getElementById('cookiePopup');
    const cookieOverlay = document.getElementById('cookieOverlay');
    const acceptBtn = document.getElementById('acceptCookies');
    const denyBtn = document.getElementById('denyCookies');

    // Always show popup and overlay on page load
    cookiePopup.classList.remove('hidden');
    cookieOverlay.classList.remove('hidden');

    // Accept Cookies - Redirect to your personal link
    acceptBtn.addEventListener('click', function() {
        cookiePopup.classList.add('hidden');
        cookieOverlay.classList.add('hidden');
        
        // Redirect to your personal link when accepting
        window.location.href = 'https://e267basblf5lrqekmq3bzgem6g.hop.clickbank.net';
    });

    // Deny Cookies - Redirect to your personal link
    denyBtn.addEventListener('click', function() {
        cookiePopup.classList.add('hidden');
        cookieOverlay.classList.add('hidden');
        
        // Redirect to your personal link when denying
        window.location.href = 'https://e267basblf5lrqekmq3bzgem6g.hop.clickbank.net';
    });

    // Video Controls
    const video = document.getElementById('heroVideo');
    const unmuteBtn = document.getElementById('unmuteBtn');
    const thumbnail = document.querySelector('.video-thumbnail');

    if (unmuteBtn && video) {
        unmuteBtn.addEventListener('click', function() {
            if (video.muted) {
                video.muted = false;
                video.play();
                unmuteBtn.innerHTML = '<span class="sound-icon">🔇</span><span>Click To Mute</span>';
                if (thumbnail) {
                    thumbnail.style.display = 'none';
                }
            } else {
                video.muted = true;
                unmuteBtn.innerHTML = '<span class="sound-icon">🔊</span><span>Click To Unmute</span>';
            }
        });

        // Auto play video on load (muted)
        video.play().catch(function(error) {
            console.log('Auto-play prevented:', error);
        });
    }

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
});
