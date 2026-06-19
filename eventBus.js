(function(window) {
    'use strict';
    
    // 전역 이벤트 버스 생성
    window.EventBus = $({});
    
    // 디버깅을 위한 로깅 기능
    if (window.DEBUG_MODE) {
        const originalTrigger = EventBus.trigger;
        EventBus.trigger = function(eventName, data) {
            console.log('[EventBus] 발생:', eventName, data);
            return originalTrigger.apply(this, arguments);
        };
    }
    
})(window);
