// Inicialización de EmailJS con tu Public Key
document.addEventListener('DOMContentLoaded', () => {
  emailjs.init('ot4lGGB7_8P8h98f0'); // Public Key de EmailJS

  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;

      try {
        // Estado de carga
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Enviando...</span><i class="fas fa-spinner fa-spin"></i>';

        // Envío del formulario
        const response = await emailjs.sendForm(
          'service_opn82m9',      // Service ID
          'template_ph09u95',     // Template ID
          contactForm
        );

        // Éxito
        submitBtn.innerHTML = '<span>¡Enviado! <i class="fas fa-check"></i></span>';
        contactForm.reset();
        
        // Restaurar botón después de 3 segundos
        setTimeout(() => {
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;
        }, 3000);

      } catch (error) {
        // Error
        console.error('Falló el envío:', error);
        submitBtn.innerHTML = '<span>Error <i class="fas fa-times"></i></span>';
        
        // Restaurar botón después de 3 segundos
        setTimeout(() => {
          submitBtn.innerHTML = originalBtnText;
          submitBtn.disabled = false;
        }, 3000);
      }
    });
  }
});