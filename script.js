const WHATSAPP_NUMBER = '593982276587';

// Cada botón prepara un mensaje con el color del producto seleccionado.
document.querySelectorAll('.buy-button').forEach((button) => {
  button.addEventListener('click', () => {
    const color = button.dataset.color;
    const message = `Hola, Man's Diary. Estoy interesado en la Camiseta cuello redondo Ralph Lauren color ${color}. Me gustaría recibir más información de este producto.`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
});
