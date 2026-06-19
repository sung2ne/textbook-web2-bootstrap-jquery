class Store {
    constructor(initialState = {}) {
        this.state = initialState;
        this.listeners = [];
    }
    
    // 상태 조회
    getState() {
        return { ...this.state }; // 복사본 반환
    }
    
    // 상태 변경
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.notify();
    }
    
    // 구독자 등록
    subscribe(listener) {
        this.listeners.push(listener);
        // 구독 해제 함수 반환
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
    
    // 모든 구독자에게 알림
    notify() {
        this.listeners.forEach(listener => {
            listener(this.state);
        });
    }
}
