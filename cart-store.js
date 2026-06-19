const cartStore = new Store({
    items: [],
    totalPrice: 0,
    itemCount: 0
});

// 장바구니 액션들
const CartActions = {
    addItem(product) {
        const state = cartStore.getState();
        const existingItem = state.items.find(item => item.id === product.id);
        
        let newItems;
        if (existingItem) {
            // 이미 있으면 수량 증가
            newItems = state.items.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        } else {
            // 새 상품 추가
            newItems = [...state.items, { ...product, quantity: 1 }];
        }
        
        this.updateCart(newItems);
    },
    
    removeItem(productId) {
        const state = cartStore.getState();
        const newItems = state.items.filter(item => item.id !== productId);
        this.updateCart(newItems);
    },
    
    updateQuantity(productId, quantity) {
        const state = cartStore.getState();
        const newItems = state.items.map(item =>
            item.id === productId
                ? { ...item, quantity: Math.max(0, quantity) }
                : item
        ).filter(item => item.quantity > 0);
        
        this.updateCart(newItems);
    },
    
    updateCart(items) {
        const totalPrice = items.reduce(
            (sum, item) => sum + (item.price * item.quantity), 0
        );
        const itemCount = items.reduce(
            (sum, item) => sum + item.quantity, 0
        );
        
        cartStore.setState({
            items,
            totalPrice,
            itemCount
        });
    }
};
