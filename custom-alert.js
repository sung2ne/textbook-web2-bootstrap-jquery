class CustomAlert {
    constructor(element, options) {
        this.element = element;
        this.options = {
            type: 'info',
            dismissible: true,
            autoHide: false,
            delay: 3000,
            ...options
        };
        
        this.init();
    }
    
    init() {
        this.createAlert();
        this.bindEvents();
        
        if (this.options.autoHide) {
            this.autoHide();
        }
    }
    
    createAlert() {
        const alertClass = `alert alert-${this.options.type}`;
        const dismissButton = this.options.dismissible ? 
            '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>' : '';
        
        this.element.className = alertClass;
        if (this.options.dismissible) {
            this.element.classList.add('alert-dismissible');
        }
        
        this.element.innerHTML = `
            ${this.element.innerHTML}
            ${dismissButton}
        `;
    }
    
    bindEvents() {
        if (this.options.dismissible) {
            const closeBtn = this.element.querySelector('.btn-close');
            closeBtn?.addEventListener('click', () => this.hide());
        }
    }
    
    show() {
        this.element.style.display = 'block';
        this.element.dispatchEvent(new CustomEvent('shown.custom.alert'));
    }
    
    hide() {
        this.element.style.display = 'none';
        this.element.dispatchEvent(new CustomEvent('hidden.custom.alert'));
    }
    
    autoHide() {
        setTimeout(() => {
            this.hide();
        }, this.options.delay);
    }
}
