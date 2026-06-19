class CustomCard {
    constructor(options = {}) {
        this.title = options.title || '제목';
        this.content = options.content || '내용';
        this.image = options.image || null;
        this.buttons = options.buttons || [];
        this.className = options.className || '';
    }
    
    render() {
        const imageHtml = this.image ? 
            `<img src="${this.image}" class="card-img-top" alt="${this.title}">` : '';
        
        const buttonsHtml = this.buttons.map(buttonConfig => {
            const btn = new CustomButton(buttonConfig);
            return btn.render()[0].outerHTML;
        }).join(' ');
        
        const card = $(`
            <div class="card ${this.className}">
                ${imageHtml}
                <div class="card-body">
                    <h5 class="card-title">${this.title}</h5>
                    <p class="card-text">${this.content}</p>
                    <div class="card-buttons">
                        ${buttonsHtml}
                    </div>
                </div>
            </div>
        `);
        
        // 버튼 이벤트 재연결
        this.buttons.forEach((buttonConfig, index) => {
            if (buttonConfig.onClick) {
                card.find('.card-buttons button').eq(index).on('click', buttonConfig.onClick);
            }
        });
        
        return card;
    }
}
