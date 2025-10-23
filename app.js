// app.js - modal + login usando alert nativo del navegador (versión MÁS simple)
document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('loginBtn');
  const loginModal = document.getElementById('loginModal');
  const closeModal = document.getElementById('closeModal');
  const form = document.getElementById('formLogin');
  const userNameSpan = document.getElementById('userName');

  if (loginBtn && loginModal && closeModal) {
    loginBtn.onclick = () => loginModal.style.display = 'block';
    closeModal.onclick = () => loginModal.style.display = 'none';
    window.onclick = (e) => { if (e.target === loginModal) loginModal.style.display = 'none'; };
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const login = document.getElementById('login').value.trim();
      const contrasena = document.getElementById('password').value.trim();

      try {
        const res = await fetch('http://localhost:3000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cuenta: login, contrasena: contrasena })
        });

        let data = {};
        try { data = await res.json(); } catch {}

        if (res.ok) {
          alert('Acceso permitido');
          userNameSpan.textContent = data.usuario.cuenta;
          loginModal.style.display = 'none';
          document.getElementById('login').value = '';
          document.getElementById('password').value = '';
        } else {
          alert('Credenciales inválidas');
        }
      } catch(err) {
        alert('Error de conexión con el servidor');
      }
    });
  }
});
