/* ========== MOBILE NAVIGATION ========== */
// Get DOM elements for mobile menu functionality
let navbar = document.querySelector('.header .flex .navbar');
let menuBtn = document.querySelector('#menu-btn');
let header = document.querySelector('.header');

// Toggle mobile menu when menu button is clicked
menuBtn.onclick = () =>{
   navbar.classList.toggle('active');
   menuBtn.classList.toggle('fa-times');
}

// Handle scroll events for header background and close mobile menu
window.onscroll = () =>{
   navbar.classList.remove('active');
   menuBtn.classList.remove('fa-times');

   // Add background to header when scrolling
   if(window.scrollY > 0){
      header.classList.add('active');
   }else{
      header.classList.remove('active');
   }
}

/* ========== FAQ ACCORDION ========== */
// Handle expandable FAQ questions
let faqBox = document.querySelectorAll('.faq .box-container .box');

faqBox.forEach(box =>{

    box.onclick = () =>{
        
        let content = box.querySelector('.content');
        let icon = box.querySelector('i');

        if(content.classList.contains('active')){
            content.classList.remove('active');
        }else{
            document.querySelectorAll('.faq .box-container .box .content').forEach(contents => {
               contents.classList.remove('active');
            });
            content.classList.add('active');
        }

        if(icon.classList.contains('fa-minus')){
            icon.classList.replace('fa-minus', 'fa-plus');
        }else{
            document.querySelectorAll('.faq .box-container .box .fa-minus').forEach(icons => {
               icons.classList.replace('fa-minus', 'fa-plus');
            });
            icon.classList.replace('fa-plus', 'fa-minus');
        }
        
    }

});

// Comic navigation functionality
let currentPanel = 1;
const totalPanels = 6; // Based on your comic story

const prevButton = document.querySelector('#prev-panel');
const nextButton = document.querySelector('#next-panel');
const comicPanel = document.querySelector('.comic-panel');
const restartContainer = document.querySelector('#restart-container');
const restartButton = document.querySelector('#restart-btn');

if (prevButton && nextButton && comicPanel && restartContainer && restartButton) {
    prevButton.onclick = () => {
        if (currentPanel > 1) {
            currentPanel--;
            updateComicPanel();
        }
    };

    nextButton.onclick = () => {
        if (currentPanel < totalPanels) {
            currentPanel++;
            updateComicPanel();
        }
    };

    restartButton.onclick = () => {
        currentPanel = 1;
        updateComicPanel();
    };

    function updateComicPanel() {
        // For now, just display the panel number
        // Later you can replace this with actual comic panel images
        comicPanel.innerHTML = `
            <div style="text-align: center; color: var(--white); font-size: 3rem;">
                <h3>Panel ${currentPanel}</h3>
                <p style="font-size: 1.8rem; margin-top: 2rem; color: var(--light-white);">Comic panel ${currentPanel} will go here</p>
            </div>
        `;
        
        // Update button states
        prevButton.style.opacity = currentPanel === 1 ? '0.5' : '1';
        nextButton.style.opacity = currentPanel === totalPanels ? '0.5' : '1';
        prevButton.style.cursor = currentPanel === 1 ? 'not-allowed' : 'pointer';
        nextButton.style.cursor = currentPanel === totalPanels ? 'not-allowed' : 'pointer';
        
        // Show restart button only on the last panel
        if (currentPanel === totalPanels) {
            restartContainer.style.display = 'block';
        } else {
            restartContainer.style.display = 'none';
        }
    }

    // Initialize the comic panel
    updateComicPanel();
}