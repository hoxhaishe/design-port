document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
});

// Shto klasen 'reveal' elementeve që dëshiron të animosh
document.querySelectorAll('.card, .portfolio-item, .testimonial-card').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
});
document.querySelector('.brand').addEventListener('click', function (e) {
    e.preventDefault(); // Ndalon kërcimin e menjëhershëm të faqes
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // Kjo krijon rrëshqitjen e butë lart
    });
});
// Selektojmë logon me klasën .brand
const logo = document.querySelector('.brand');

logo.addEventListener('click', function (e) {
    // Parandalojmë sjelljen e paracaktuar (kërcimin e menjëhershëm)
    e.preventDefault(); 
    
    // Bëjmë lëvizjen e butë drejt majës së faqes
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".hero-text h1");
    const subTitle = document.querySelector(".hero-sub");
    const cta = document.querySelector(".hero-cta");

    // Shfaq titullin pas 300ms
    setTimeout(() => {
        title.classList.add("hero-visible");
    }, 300);

    // Shfaq nëntitullin pas 600ms
    setTimeout(() => {
        subTitle.classList.add("hero-visible");
    }, 600);

    // Shfaq butonat pas 900ms
    setTimeout(() => {
        cta.classList.add("hero-visible");
    }, 900);
});


document.getElementById('loadMoreBtn').addEventListener('click', function() {
    const hiddenItems = document.querySelectorAll('.portfolio-item.hidden-logic'); // Klasë e re për kontroll
    const btn = this;

    if (btn.innerText === "Shiko më shumë") {
        // HAPJA: Shfaq fotot e fshehura
        hiddenItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.remove('hidden');
                item.classList.add('fade-in-item');
            }, index * 200);
        });
        btn.innerText = "Shiko më pak"; // Ndryshon tekstin e butonit
    } else {
        // MBYLLJA: Fsheh fotot përsëri
        hiddenItems.forEach((item) => {
            item.classList.add('hidden');
            item.classList.remove('fade-in-item');
        });
        btn.innerText = "Shiko më shumë";
        
        // Opsionale: e çon faqen pak lart te fillimi i portofolit
        document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    }
});

