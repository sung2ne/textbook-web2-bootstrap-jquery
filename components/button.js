class CustomButton {
    constructor(options = {}) {
        this.text = options.text || '버튼';
        this.type = options.type || 'primary';
        this.size = options.size || 'medium';
        this.onClick = options.onClick || function() {};
        this.disabled = options.disabled || false;
    }
    
    render() {
        const sizeClass = {
            'small': 'btn-sm',
            'medium': '',
            'large': 'btn-lg'
        };
        
        const button = $(`
            <button class="btn btn-${this.type} ${sizeClass[this.size]}" 
                    ${this.disabled ? 'disabled' : ''}>
                ${this.text}
            </button>
        `);
        
        if (!this.disabled) {
            button.on('click', this.onClick);
        }
        
        return button;
    }
}
