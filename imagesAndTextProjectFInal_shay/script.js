// Select the image by its ID
const mainImage = document.getElementById('mainImage');
const caption = document.getElementById('caption');


// Array of slides (3 images)
const slides = [
	{ src: 'images/image01.JPG',
	 alt: 'nugget',
	 caption: '"Nugget"'

	},
	{ src: 'images/image02.JPG',      
	 alt: 'second',
	 caption: '"Rena-mina"'
	},
	{ src: 'images/image03.JPG',  
	 alt: 'third',
	 caption: '"Little mouse"' 
	},
	{ src: 'images/image04.JPG', 
	 alt: 'fourth',
	 caption: '"Lashes"'

	},
	{ src: 'images/image05.JPG',   
	 alt: 'fifth',
	 caption: '"Squeeky"'
	},
	{ src: 'images/image06.JPG',   
	 alt: 'sixth', 
	 caption: '"Fetch-queen"'
	},
	{ src: 'images/image07.JPG',
	 alt: 'seventh',
	 caption: '"Diva dawg"'
	},
	{ src: 'images/image08.JPG',   
	 alt: 'eighth',
	 caption: '"Sea lion"'
	},
	{ src: 'images/image09.JPG',   
	 alt: 'nineth', 
	 caption: '"Airpod"'
	},
	{ src: 'images/image10.JPG',  
	 alt: 'tenth', 
	 caption: '"Serena"'
	},
];

let currentIndex = 0;

// Preload images
slides.forEach(({ src }) => {
  const i = new Image();
  i.src = src;
});

// Helper to show slide
function showSlide(index) {
  const slide = slides[index];
  mainImage.src = slide.src;
  mainImage.alt = slide.alt;
  caption.textContent = slide.caption; // updates caption text

}

// Advance on click
function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

// Initialize
showSlide(currentIndex);
mainImage.addEventListener('click', nextSlide);
