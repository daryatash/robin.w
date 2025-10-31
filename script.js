document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    handleAnchorLinks();
    initPhotographyGallery();
});

function initMobileMenu() {
    const menuButton = document.querySelector('.header-menu-button');
    const menuList = document.querySelector('.header-menu-list');
    
    if (!menuButton || !menuList) return;
    
    menuButton.addEventListener('click', function(e) {
        e.stopPropagation();
        
        const isActive = menuList.classList.contains('is-active');
        
        if (!isActive) {
            menuList.classList.add('is-active');
            menuButton.classList.add('is-active');
            document.body.style.overflow = 'hidden';
        } else {
            menuList.classList.remove('is-active');
            menuButton.classList.remove('is-active');
            document.body.style.overflow = '';
        }
    });
    
    const menuLinks = document.querySelectorAll('.header-menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu(menuList, menuButton);
        });
    });
    
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.header-menu-list') && 
            !event.target.closest('.header-menu-button') && 
            menuList.classList.contains('is-active')) {
            closeMobileMenu(menuList, menuButton);
        }
    });
}

function closeMobileMenu(menuList, menuButton) {
    menuList.classList.remove('is-active');
    menuButton.classList.remove('is-active');
    document.body.style.overflow = '';
}

function handleAnchorLinks() {
    if (window.location.hash) {
        history.replaceState(null, null, ' ');
    }
}

function initPhotographyGallery() {
    new PhotographyGallery();
}

class PhotographyGallery {
    constructor() {
        this.buttons = document.querySelectorAll('.photography-navigation-button');
        this.galleries = document.querySelectorAll('.photography-gallery');
        
        this.init();
    }
    
    init() {
        this.buttons.forEach(button => {
            button.addEventListener('click', (e) => this.switchGallery(e));
        });
    }
    
    switchGallery(event) {
        const button = event.currentTarget;
        const country = button.getAttribute('data-country');

        this.buttons.forEach(btn => {
            btn.classList.remove('is-current');
        });
        
        button.classList.add('is-current');

        this.galleries.forEach(gallery => {
            gallery.classList.remove('is-active');
        });
        
        const targetGallery = document.querySelector(`[data-gallery="${country}"]`);
        if (targetGallery) {
            targetGallery.classList.add('is-active');
        }
    }
}