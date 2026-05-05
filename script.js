const testimonials = [
  {
    name: 'Tanya Sinclair',
    role: 'UX Engineer',
    quote:
      'I’ve been interested in coding for a while but never taken the jump, until now. I couldn’t recommend this course enough. I’m now in the job of my dreams and so excited about the future.',
    image: 'images/image-tanya.jpg',
    alt: 'Portrait of Tanya Sinclair',
  },
  {
    name: 'John Tarkpor',
    role: 'Junior Front-end Developer',
    quote:
      'If you want to lay the best foundation possible I’d recommend taking this course. The depth the instructors go into is incredible. I now feel so confident about starting up as a professional developer.',
    image: 'images/image-john.jpg',
    alt: 'Portrait of John Tarkpor',
  },
];

const testimonialText = document.getElementById('testimonial-text');
const testimonialName = document.getElementById('testimonial-name');
const testimonialRole = document.getElementById('testimonial-role');
const testimonialImage = document.getElementById('testimonial-image');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const totalSlides = testimonials.length;
let currentIndex = 0;

function updateSlide(index) {
  const slide = testimonials[index];
  testimonialText.textContent = slide.quote;
  testimonialName.textContent = slide.name;
  testimonialRole.textContent = slide.role;
  testimonialImage.src = slide.image;
  testimonialImage.alt = slide.alt;
}

function showPrevious() {
  currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
  updateSlide(currentIndex);
}

function showNext() {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlide(currentIndex);
}

prevButton.addEventListener('click', showPrevious);
nextButton.addEventListener('click', showNext);

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    showPrevious();
  }
  if (event.key === 'ArrowRight') {
    showNext();
  }
});

updateSlide(currentIndex);
