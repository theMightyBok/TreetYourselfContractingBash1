// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.querySelector('i').classList.toggle('fa-bars');
  hamburger.querySelector('i').classList.toggle('fa-times');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.querySelector('i').classList.add('fa-bars');
    hamburger.querySelector('i').classList.remove('fa-times');
  });
});

// Contact Form (mailto)
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const location = document.getElementById("location").value;
  const message = document.getElementById("message").value;

  const subject = encodeURIComponent("New Quote Request – Treet Yourself Contracting");
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nLocation: ${location}\n\nProject Details:\n${message}`
  );

  window.location.href = `mailto:treetyourselves@gmail.com?subject=${subject}&body=${body}`;
});

// Project Modal Data
const projectData = {
  wetlands: {
    title: 'Wetland Restoration',
    hero: 'https://www.doc.govt.nz/thumbs/hero/contentassets/95781541d3ea4f64a595a838795ea485/modern-drain-pipe.jpg',
    blurb: 'Transforming degraded wetland areas into thriving ecosystems with high-survival native planting. Focus on biodiversity, water filtration, and habitat creation across Southland sites.',
    images: [
      'https://www.doc.govt.nz/thumbs/hero/contentassets/95781541d3ea4f64a595a838795ea485/modern-drain-pipe.jpg',
      'https://lookaside.fbsbx.com/lookaside/crawler/media/?media_id=1111189287827917',
      'https://i.ytimg.com/vi/i0PEbGnZrWU/maxresdefault.jpg'
    ],
    species: ['Kahikatea', 'Cabbage Tree (Tī Kōuka)', 'Mānuka', 'Flax (Harakeke)', 'Carex species', 'Toetoe']
  },
  riparian: {
    title: 'Riparian Planting',
    hero: 'https://www.dairynz.co.nz/media/j5cmrnfh/native-planting-media-release-established-carex-sedge-riparian-planting-with-native-flax.jpg?rmode=pad&width=1100',
    blurb: 'Protecting waterways with targeted riparian margins. Reduces sediment runoff, stabilises banks, and enhances water quality for farms and catchment groups.',
    images: [
      'https://www.dairynz.co.nz/media/j5cmrnfh/native-planting-media-release-established-carex-sedge-riparian-planting-with-native-flax.jpg?rmode=pad&width=1100',
      'https://www.nzffa.org.nz/system/assets/5362/tg-2014-11-15-4.jpg',
      'https://www.goughsnurseries.co.nz/cache/content_image/226/riparian_zone3_384_288_e.jpg'
    ],
    species: ['Carex secta', 'Carex virgata', 'Flax (Harakeke)', 'Toetoe', 'Cabbage Tree (Tī Kōuka)', 'Kōwhai', 'Mānuka']
  },
  plantations: {
    title: 'Large-Scale Plantations',
    hero: 'https://nznurseries.co.nz/wp-content/uploads/2022/03/kanuka-hillside-website.jpeg',
    blurb: 'Full-scale native reforestation on hillsides, shelter belts, and private blocks. Pioneer species for long-term carbon sequestration, erosion control, and habitat restoration.',
    images: [
      'https://nznurseries.co.nz/wp-content/uploads/2022/03/kanuka-hillside-website.jpeg',
      'https://mountainvalleyhoney.co.nz/wp-content/uploads/2021/03/Mountain-Valley-Honey-Manuka-3-1024x640.jpg',
      'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgDre7ME08bnoNN7S2A5veP6soFkVpg5YSci44CHpF4XpwpqVboiFWHMWekKLJmxq9RWjOyHFL5UvKPX1I9pgeOOlzZvP66YY8Q8EcP-mgDO1B1ozCWHPAGzBwK4sBNsnD4hQj3ibNwOLM/s1600/800px-Manukaflowers.jpg'
    ],
    species: ['Kānuka', 'Mānuka', 'Tōtara', 'Kahikatea', 'Ribbonwood (Houhere)', 'Broadleaf (Kāpuka)', 'Tree ferns']
  }
};

// Modal Elements
const modal = document.getElementById('project-modal');
const modalHero = document.getElementById('modal-hero');
const modalTitle = document.getElementById('modal-title');
const modalBlurb = document.getElementById('modal-blurb');
const modalImages = document.querySelector('.modal-images');
const modalSpeciesList = document.getElementById('modal-species-list');
const closeBtn = document.querySelector('.close');

// Open Modal
document.querySelectorAll('.project').forEach(project => {
  project.addEventListener('click', () => {
    const id = project.dataset.projectId;
    const data = projectData[id];

    modalTitle.textContent = data.title;
    modalHero.src = data.hero;
    modalBlurb.textContent = data.blurb;

    modalImages.innerHTML = '';
    data.images.forEach(src => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = data.title + ' gallery';
      modalImages.appendChild(img);
    });

    modalSpeciesList.innerHTML = '';
    data.species.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      modalSpeciesList.appendChild(li);
    });

    modal.style.display = 'flex';

    // Start at the top (hero image visible immediately)
    modal.scrollTop = 0;

    // Lock background page scroll
    document.body.style.overflow = 'hidden';
  });
});

// Close Modal - × button
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';  // Unlock scroll
});

// Close Modal - click outside
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';  // Unlock scroll
  }
});