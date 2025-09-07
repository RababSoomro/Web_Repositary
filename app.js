
   
document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
});

AOS.init({
  duration: 1000, // animation speed in ms
  once:false,     // ek hi dafa trigger ho scroll par
});

// Reset animations jab element viewport se bahar jaye
document.addEventListener('aos:out', ({ detail }) => {
  detail.classList.remove('aos-animate');
});


 // Button ke liye temporary bg effect
    document.addEventListener("aos:in", (e) => {
    if (e.detail.id === "quote-btn-wrapper") {
      const btn = document.getElementById("quote-btn");
      btn.classList.add("bg-lime-300", "text-black");
      setTimeout(() => {
        btn.classList.remove("bg-lime-300", "text-black");
        btn.classList.add("bg-white");
      }, 1500);
    }
  });
  
  //Scroll-based Animation Script 
  const formObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        // Animate left side (form)
        const left = document.getElementById('formLeft');
        left.classList.remove('opacity-0', '-translate-x-20');
        left.classList.add('opacity-100', 'translate-x-0');

        // Animate right side (image)
        const right = document.getElementById('formRight');
        right.classList.remove('opacity-0', 'translate-x-20');
        right.classList.add('opacity-100', 'translate-x-0');

        observer.unobserve(entry.target); // animate only once
      }
    });
  }, {threshold: 0.2});

  formObserver.observe(document.getElementById('contactSection'));
 
