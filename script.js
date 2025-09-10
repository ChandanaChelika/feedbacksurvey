document.addEventListener('DOMContentLoaded', function () {
  const forms = document.querySelectorAll('.feedback-form');
  forms.forEach(form => {
    const radios = form.querySelectorAll('input[type="radio"][name="rating"], input[type="radio"][name="stay"], input[type="radio"][name="service"], input[type="radio"][name="quality"], input[type="radio"][name="teaching"]');
    radios.forEach(radio => {
      radio.addEventListener('change', () => {
        const reasonBox = form.querySelector('.reason-box');
        const checked = form.querySelector('input[type="radio"][name="rating"]:checked');
        if (reasonBox) {
          if (checked && (checked.value === '1' || checked.value === '2')) {
            reasonBox.style.display = 'block';
          } else {
            reasonBox.style.display = 'none';
          }
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('.submit-btn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';
      setTimeout(() => {
        alert('Thank you for your valuable feedback');
        form.reset();
        const reasonBox = form.querySelector('.reason-box');
        if (reasonBox) reasonBox.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit';
      }, 700);
    });
  });
});