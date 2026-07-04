const input = document.getElementById('imageInput');
const grid = document.getElementById('previewGrid');

if (input && grid) {
  input.addEventListener('change', () => {
    const files = Array.from(input.files || []);
    grid.innerHTML = '';

    if (!files.length) {
      return;
    }

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const card = document.createElement('figure');
        card.className = 'dynamic-card';

        const img = document.createElement('img');
        img.src = event.target?.result || '';
        img.alt = file.name;

        const caption = document.createElement('p');
        caption.textContent = file.name;

        card.appendChild(img);
        card.appendChild(caption);
        grid.appendChild(card);
      };
      reader.readAsDataURL(file);
    });
  });
}
