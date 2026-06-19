const AnalyticsComponent = (function() {
    
    function init() {
        // 같은 이벤트를 구독
        EventBus.on('cart:item-added', trackAddToCart);
    }
    
    function trackAddToCart(event, data) {
        // 구글 애널리틱스 전송 (예시)
        console.log('Analytics: 장바구니 추가', {
            productId: data.product.id,
            productName: data.product.name,
            timestamp: new Date().toISOString()
        });
        
        // 로컬 스토리지에 저장
        const history = JSON.parse(
            localStorage.getItem('cart-history') || '[]'
        );
        history.push({
            product: data.product,
            timestamp: Date.now()
        });
        localStorage.setItem('cart-history', JSON.stringify(history));
    }
    
    return { init };
})();
