function matchImageHeights() {
  document.querySelectorAll('.project-images-two, .project-images-three, .project-images-four').forEach(group => {

    const images = [...group.querySelectorAll('img')];

    if (!images.length) return;

    // reset images to their natural size
    images.forEach(img => {
      img.style.height = 'auto';
      img.style.width = '100%';
      img.style.objectFit = 'initial';
    });

    // determine the height of the smallest image
    const minHeight = Math.min(
      ...images.map(img => img.getBoundingClientRect().height)
    );

    // refit all images to the smallest height
    images.forEach(img => {

      const ratio = img.naturalWidth / img.naturalHeight;

      img.style.height = `${minHeight}px`;
      img.style.width = `${minHeight * ratio}px`;
      img.style.objectFit = 'initial';
      img.style.justifySelf = 'center';

    });
  });
}

async function loadSections() {
  const spots = [...document.querySelectorAll('[data-include]')];

  await Promise.all(spots.map(async spot => {
    const file = spot.dataset.include;
    const response = await fetch(file, { cache: 'no-cache' });
    if (!response.ok) return console.error(`Could not load ${file}`);
    spot.outerHTML = await response.text();
  }));

  // wait for the new images before sizing them
  await Promise.all([...document.images].map(img => img.complete ||
    new Promise(done => { img.onload = img.onerror = done; })));
  matchImageHeights();

  // keeps links like /#cadgallery working
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

loadSections();

window.addEventListener('resize', matchImageHeights);
