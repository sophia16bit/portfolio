// Optional: Lightbox effect for gallery images
const images = document.querySelectorAll('.gallery-img');

images.forEach((img) => {
  img.addEventListener('click', () => {
    const src = img.src;
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.position = 'fixed';
    lightbox.style.top = 0;
    lightbox.style.left = 0;
    lightbox.style.width = '100%';
    lightbox.style.height = '100%';
    lightbox.style.background = 'rgba(0,0,0,0.8)';
    lightbox.style.display = 'flex';
    lightbox.style.alignItems = 'center';
    lightbox.style.justifyContent = 'center';
    lightbox.style.cursor = 'pointer';
    lightbox.style.zIndex = '9999';

    const imgElement = document.createElement('img');
    imgElement.src = src;
    imgElement.style.maxWidth = '90%';
    imgElement.style.maxHeight = '90%';
    imgElement.style.borderRadius = '10px';
    lightbox.appendChild(imgElement);

    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', () => {
      document.body.removeChild(lightbox);
    });
  });
});
