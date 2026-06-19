const HeaderComponent = (function() {
    
    function init() {
        // 이벤트 구독
        EventBus.on('cart:item-added', updateCartBadge);
        EventBus.on('cart:cleared', clearCartBadge);
    }
    
    function updateCartBadge(event, data) {
        const $badge = $('.cart-badge');
        
        // 배지 업데이트
        $badge.text(data.totalCount);
        
        // 애니메이션 효과
        $badge.addClass('badge-pulse');
        setTimeout(() => {
            $badge.removeClass('badge-pulse');
        }, 300);
        
        // 가격 업데이트
        $('.cart-total-price').text(
            data.totalPrice.toLocaleString() + '원'
        );
    }
    
    function clearCartBadge() {
        $('.cart-badge').text('0');
        $('.cart-total-price').text('0원');
    }
    
    return { init };
})();
