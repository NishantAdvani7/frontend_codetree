import { UserVerification } from "./userVerification.js";

const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
    });


  let check=new UserVerification();
  let checkDone=await check.verifyToken();
  
  if(checkDone==false){
      window.location.href="./login.html"
  }
  

// Hide scroll hint when user scrolls down, show when back at top
(function () {
  const hint = document.getElementById('scrollHint');
  if (!hint) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      hint.classList.add('hidden');
    } else {
      hint.classList.remove('hidden');
    }
  }, { passive: true });
})();

(function(){
      const input = document.getElementById('videoSearch');
      const clearBtn = document.getElementById('searchClear');
      const noResults = document.getElementById('noResults');
      const subjects = Array.from(document.querySelectorAll('.subject'));

      function filter(){
        const q = input.value.trim().toLowerCase();
        clearBtn.classList.toggle('show', q.length > 0);

        let anyVisible = false;

        subjects.forEach(subject => {
          const subjectName = (subject.dataset.subject || '').toLowerCase();
          const cards = Array.from(subject.querySelectorAll('.material-card'));
          let subjectHasMatch = false;

          cards.forEach(card => {
            const haystack = (
              card.dataset.search ||
              (card.querySelector('h3') ? card.querySelector('h3').textContent : '')
            ).toLowerCase();

            const matches = q === '' || haystack.includes(q) || subjectName.includes(q);
            card.classList.toggle('hidden-by-search', !matches);
            if(matches){ subjectHasMatch = true; anyVisible = true; }
          });

          subject.classList.toggle('hidden-by-search', !subjectHasMatch);
        });

        noResults.classList.toggle('show', !anyVisible);
      }

      input.addEventListener('input', filter);
      clearBtn.addEventListener('click', () => {
        input.value = '';
        filter();
        input.focus();
      });
    })();