const CartComponent = (function() {
    let cartItems = [];
    
    function init() {
        // 상품 추가 버튼 이벤트
        $('.add-to-cart-btn').on('click', function() {
            const productId = $(this).data('product-id');
            const productName = $(this).data('product-name');
            const productPrice = $(this).data('product-price');
            
            addToCart({
                id: productId,
                name: productName,
                price: productPrice
            });
        });
    }
    
    function addToCart(product) {
        cartItems.push(product);
        
        // 이벤트 버스를 통해 알림
        EventBus.trigger('cart:item-added', {
            product: product,
            totalCount: cartItems.length,
            totalPrice: calculateTotal()
        });
        
        showNotification('장바구니에 추가되었습니다');
    }
    
    function calculateTotal() {
        return cartItems.reduce((sum, item) => sum + item.price, 0);
    }
    
    function showNotification(message) {
        // 부트스트랩 토스트 표시
        const toast = `
            <div class="toast" role="alert">
                <div class="toast-body">${message}</div>
            </div>
        `;
        $('.toast-container').append(toast);
        bootstrap.Toast.getOrCreateInstance($('.toast').last()[0]).show();
    }
    
    return { init };
})();
