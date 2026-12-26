
// ======================================
// 1. SCROLL REVEAL ANIMATION
// ======================================

const revealElements = document.querySelectorAll('.reveal-item');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ======================================
// 2. NUMBER COUNTER ANIMATION
// ======================================

const counters = document.querySelectorAll('.main-details .icon');

counters.forEach(counter => {

    const originalText = counter.textContent.trim();

    const match = originalText.match(/^(\d+)(.*)$/);

    // Fast jaise text ko animate nahi karna
    if (!match) return;

    const target = Number(match[1]);
    const suffix = match[2];

    let current = 0;

    const increment = Math.max(1, Math.ceil(target / 60));

    const timer = setInterval(() => {

        current = Math.min(current + increment, target);

        counter.textContent = current + suffix;

        if (current >= target) {
            clearInterval(timer);
        }

    }, 25);

});


// ======================================
// 3. MOBILE MENU
// ======================================

const menuBtn = document.getElementById('menu-img');

const anotherPage = document.getElementById('onther-page');

if (menuBtn && anotherPage) {

    menuBtn.addEventListener('click', (e) => {

        e.stopPropagation();

        const isOpen = anotherPage.style.display === 'block';

        anotherPage.style.display = isOpen ? 'none' : 'block';

    });

    // Menu ke bahar click karne par close
    document.addEventListener('click', (e) => {

        if (
            !anotherPage.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {

            anotherPage.style.display = 'none';

        }

    });

    // Menu link click karne par close
    anotherPage.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            anotherPage.style.display = 'none';

        });

    });

}


// 4. CONTACT FORM
// ======================================

const contactForm = document.querySelector('.form');

if (contactForm) {

    contactForm.addEventListener('submit', (e) => {

        e.preventDefault();

        const name = document.querySelector('.input1').value.trim();

        const email = document.querySelector('.input2').value.trim();

        const message = document.querySelector('.input3').value.trim();

        if (!name || !email || !message) {

            alert('Please fill all fields!');

            return;

        }

        const subject = encodeURIComponent(
            `Portfolio Message from ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );

        const mailtoLink =
            `mailto:vanshjoshi982@gmail.com?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;

    });
}

 document.querySelectorAll('.f').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.f').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.f;
  document.querySelectorAll('#designGrid .card').forEach(c =>
    c.style.display = (f === 'all' || c.dataset.c === f) ? '' : 'none');
}));

 const humburgBtn = document.getElementById('menu-img')
      humburgBtn.addEventListener('click', ()=>{
        const anotherpage = document.getElementById('onther-page')
        anotherpage.style.display = 'block'
        anotherpage.addEventListener('click',()=>{
        anotherpage.style.display = 'none'
      })
      })

      document.querySelectorAll('section').forEach(s => { s.classList.add('reveal'); io.observe(s); });
