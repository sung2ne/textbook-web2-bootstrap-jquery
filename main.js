$(document).ready(function() {
    // 디버그 모드 활성화 (개발 중)
    window.DEBUG_MODE = true;
    
    // 모든 컴포넌트 초기화
    CartComponent.init();
    HeaderComponent.init();
    AnalyticsComponent.init();
    
    console.log('모든 컴포넌트가 초기화되었습니다');
});
