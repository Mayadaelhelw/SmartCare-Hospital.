 var navLink = document.getElementById("nav-links");
 function hidemenu(){
            navLink.style.right="-200px"
        }
        function showmenu(){
            navLink.style.right="0px"
        }



//  patients
  const searchInput = document.getElementById('patientSearch');
  const table = document.getElementById('patientsTable');
  const rows = table.getElementsByTagName('tr');

  searchInput.addEventListener('keyup', function () {
    const filter = searchInput.value.toLowerCase();

    for (let i = 1; i < rows.length; i++) {
      const idCell = rows[i].getElementsByTagName('td')[0]; // Patient ID
      const nameCell = rows[i].getElementsByTagName('td')[1]; // Patient Name

      if (idCell && nameCell) {
        const idText = idCell.textContent.toLowerCase();
        const nameText = nameCell.textContent.toLowerCase();

        if (idText.indexOf(filter) > -1 || nameText.indexOf(filter) > -1) {
          rows[i].style.display = "";
        } else {
          rows[i].style.display = "none";
        }
      }
    }
  });

// Counter animation for patient status numbers
const counters = document.querySelectorAll('.status-number');

counters.forEach(counter => {
  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText;
    const increment = Math.ceil(target / 80); // السرعة

    if (current < target) {
      counter.innerText = current + increment;
      setTimeout(updateCounter, 25);
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
});

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// Star rating logic
const stars = document.querySelectorAll('.rating-stars i');
const ratingInput = document.getElementById('rating-value');

stars.forEach(star => {
  star.addEventListener('click', () => {
    const value = star.getAttribute('data-value');
    ratingInput.value = value;

    stars.forEach(s => {
      s.classList.remove('active');
      if (+s.getAttribute('data-value') <= +value) {
        s.classList.add('active');
      }
    });
  });
});

// Fake form submit (front-end only)
const feedbackForm = document.querySelector('.feedback-form');
const successMsg = document.querySelector('.feedback-success');

feedbackForm.addEventListener('submit', (e) => {
  e.preventDefault(); // مفيش باك إند حاليًا
  feedbackForm.reset();
  stars.forEach(s => s.classList.remove('active'));
  ratingInput.value = 0;
  successMsg.style.display = 'block';

  setTimeout(() => {
    successMsg.style.display = 'none';
  }, 3000);
});
