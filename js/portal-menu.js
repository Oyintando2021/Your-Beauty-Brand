document.addEventListener("DOMContentLoaded", () => {
  // ===== Get modal elements =====
  const loginModal = document.getElementById('loginModal');
  const registerModal = document.getElementById('registerModal');

  // ===== Get buttons =====
  const loginBtn = document.getElementById('loginBtn');
  const registerBtn = document.getElementById('registerBtn');

  // ===== Get close buttons =====
  const closeLogin = document.getElementById('closeLogin');
  const closeRegister = document.getElementById('closeRegister');

  // ===== Open modals =====
  loginBtn.addEventListener('click', () => {
    loginModal.style.display = 'flex';
  });

  registerBtn.addEventListener('click', () => {
    registerModal.style.display = 'flex';
  });

  // ===== Close modals =====
  closeLogin.addEventListener('click', () => {
    loginModal.style.display = 'none';
  });

  closeRegister.addEventListener('click', () => {
    registerModal.style.display = 'none';
  });

  // ===== Close when clicking outside modal =====
  window.addEventListener('click', (e) => {
    if (e.target === loginModal) loginModal.style.display = 'none';
    if (e.target === registerModal) registerModal.style.display = 'none';
  });

  // ===== Close on Escape key =====
  window.addEventListener('keydown', (e) => {
    if (e.key === "Escape") {
      loginModal.style.display = 'none';
      registerModal.style.display = 'none';
    }
  });
});
