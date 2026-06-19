class ImageGallery {
    constructor(element, options) {
        this.element = element;
        this.options = {
            autoPlay: false,
            interval: 3000,
            showThumbnails: true,
            showControls: true,
            ...options
        };
        
        this.currentIndex = 0;
        this.images = [];
        this.isPlaying = false;
        
        this.init();
    }
    
    init() {
        this.collectImages();
        this.createGallery();
        this.bindEvents();
        
        if (this.options.autoPlay) {
            this.play();
        }
    }
    
    collectImages() {
        this.images = Array.from(this.element.querySelectorAll('img')).map(img => ({
            src: img.src,
            alt: img.alt || '',
            caption: img.dataset.caption || ''
        }));
    }
    
    createGallery() {
        const galleryHTML = `
            <div class="image-gallery">
                <div class="gallery-main">
                    <img src="${this.images[0].src}" alt="${this.images[0].alt}" class="gallery-image">
                    ${this.options.showControls ? `
                        <button class="gallery-prev btn btn-light">&lt;</button>
                        <button class="gallery-next btn btn-light">&gt;</button>
                        <button class="gallery-play btn btn-primary">재생</button>
                    ` : ''}
                </div>
                ${this.options.showThumbnails ? this.createThumbnails() : ''}
                <div class="gallery-caption">${this.images[0].caption}</div>
            </div>
        `;
        
        this.element.innerHTML = galleryHTML;
    }
    
    createThumbnails() {
        const thumbnails = this.images.map((img, index) => 
            `<img src="${img.src}" alt="${img.alt}" class="gallery-thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">`
        ).join('');
        
        return `<div class="gallery-thumbnails">${thumbnails}</div>`;
    }
    
    bindEvents() {
        // 이전/다음 버튼
        this.element.querySelector('.gallery-prev')?.addEventListener('click', () => this.prev());
        this.element.querySelector('.gallery-next')?.addEventListener('click', () => this.next());
        
        // 재생/일시정지 버튼
        const playBtn = this.element.querySelector('.gallery-play');
        playBtn?.addEventListener('click', () => {
            if (this.isPlaying) {
                this.pause();
                playBtn.textContent = '재생';
            } else {
                this.play();
                playBtn.textContent = '일시정지';
            }
        });
        
        // 썸네일 클릭
        this.element.querySelectorAll('.gallery-thumbnail').forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                this.goTo(parseInt(e.target.dataset.index));
            });
        });
    }
    
    goTo(index) {
        if (index < 0 || index >= this.images.length) return;
        
        this.currentIndex = index;
        const mainImg = this.element.querySelector('.gallery-image');
        const caption = this.element.querySelector('.gallery-caption');
        
        mainImg.src = this.images[index].src;
        mainImg.alt = this.images[index].alt;
        caption.textContent = this.images[index].caption;
        
        // 썸네일 활성화 상태 업데이트
        this.element.querySelectorAll('.gallery-thumbnail').forEach((thumb, i) => {
            thumb.classList.toggle('active', i === index);
        });
        
        // 커스텀 이벤트 발생
        this.element.dispatchEvent(new CustomEvent('slide.image.gallery', {
            detail: { index, image: this.images[index] }
        }));
    }
    
    next() {
        this.goTo((this.currentIndex + 1) % this.images.length);
    }
    
    prev() {
        this.goTo((this.currentIndex - 1 + this.images.length) % this.images.length);
    }
    
    play() {
        this.isPlaying = true;
        this.interval = setInterval(() => this.next(), this.options.interval);
    }
    
    pause() {
        this.isPlaying = false;
        clearInterval(this.interval);
    }
}
