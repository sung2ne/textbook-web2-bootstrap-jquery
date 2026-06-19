class HistoryRouter {
    constructor() {
        this.routes = {};

        // 뒤로가기/앞으로가기 처리
        window.addEventListener('popstate', (e) => {
            this.handleRouteChange(window.location.pathname);
        });

        // 링크 클릭 가로채기
        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-route]')) {
                e.preventDefault();
                const path = e.target.getAttribute('data-route');
                this.navigate(path);
            }
        });

        // 초기 로드
        this.handleRouteChange(window.location.pathname);
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
        return this;
    }

    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleRouteChange(path);
    }

    handleRouteChange(path) {
        const route = this.routes[path] || this.routes['/404'];
        if (route) {
            route();
        }
    }
}

// 사용 예시 (HTML에서 data-route 속성 사용)
// <a data-route="/about" class="nav-link">소개</a>
