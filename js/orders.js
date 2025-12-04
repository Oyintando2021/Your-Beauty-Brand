document.addEventListener('DOMContentLoaded', function() {

    const orderForm = document.getElementById('orderForm');
    const formMessage = document.getElementById('formMessage');
    const logoUpload = document.getElementById('logoUpload');
    const requestDesignYes = document.getElementById('requestDesignYes');
    const requestDesignNo = document.getElementById('requestDesignNo');

    // Toggle logo upload field based on design request
    function toggleLogoUpload() {
      if (requestDesignYes.checked) {
        logoUpload.disabled = true;
        logoUpload.style.opacity = 0.5;
      } else {
        logoUpload.disabled = false;
        logoUpload.style.opacity = 1;
      }
    }

    requestDesignYes.addEventListener('change', toggleLogoUpload);
    requestDesignNo.addEventListener('change', toggleLogoUpload);
    toggleLogoUpload(); // initial setup

    // Handle form submission
    orderForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const product = document.getElementById('product').value;
      const quantity = document.getElementById('quantity').value;

      if (!name || !email || !product || !quantity) {
        formMessage.style.display = 'block';
        formMessage.style.color = 'red';
        formMessage.textContent = 'Please fill out all required fields.';
        return;
      }

      formMessage.style.display = 'block';
      formMessage.style.color = '#b88b4a';
      formMessage.textContent = 'Thank you! Your order has been submitted. We will contact you shortly.';

      orderForm.reset();
      toggleLogoUpload(); // reset logo field state
    });
  
});
