class SimpleRouter {
    constructor() {
        this.routes = {};
        this.currentRoute = '';

        // 해시 변경 감지
        window.addEventListener('hashchange', () => {
            this.handleRouteChange();
        });

        // 초기 로드시 라우팅
        window.addEventListener('load', () => {
            this.handleRouteChange();
        });
    }

    // 라우트 등록
    addRoute(path, handler) {
        this.routes[path] = handler;
        return this;
    }

    // 라우트 변경 처리
    handleRouteChange() {
        const hash = window.location.hash.slice(1) || '/';
        const route = this.routes[hash];

        if (route) {
            this.currentRoute = hash;
            route();
        } else {
            // 404 처리
            this.render404();
        }
    }

    // 404 페이지 렌더링
    render404() {
        document.getElementById('app-content').innerHTML = `
            <div class="alert alert-warning">
                <h4>페이지를 찾을 수 없습니다</h4>
                <p>요청하신 페이지가 존재하지 않습니다.</p>
                <a href="#/" class="btn btn-primary">홈으로 돌아가기</a>
            </div>
        `;
    }
}

// 라우터 인스턴스 생성
const router = new SimpleRouter();

// 각 페이지 컴포넌트 정의
const HomePage = () => {
    document.getElementById('app-content').innerHTML = `
        <div class="row">
            <div class="col-12">
                <h1>환영합니다! 🏠</h1>
                <p class="lead">Simple Router를 이용한 SPA 데모입니다.</p>
                <div class="alert alert-info">
                    현재 라우트: <strong>${router.currentRoute}</strong>
                </div>
            </div>
        </div>
    `;
};

const AboutPage = () => {
    document.getElementById('app-content').innerHTML = `
        <div class="row">
            <div class="col-12">
                <h1>소개 📋</h1>
                <p>이 애플리케이션은 클라이언트 사이드 라우팅을 구현한 예제입니다.</p>
                <ul class="list-group">
                    <li class="list-group-item">✅ Hash 기반 라우팅</li>
                    <li class="list-group-item">✅ 동적 콘텐츠 렌더링</li>
                    <li class="list-group-item">✅ 404 에러 처리</li>
                </ul>
            </div>
        </div>
    `;
};

const ContactPage = () => {
    document.getElementById('app-content').innerHTML = `
        <div class="row">
            <div class="col-md-8">
                <h1>연락처 📞</h1>
                <form class="mt-3">
                    <div class="mb-3">
                        <label class="form-label">이름</label>
                        <input type="text" class="form-control">
                    </div>
                    <div class="mb-3">
                        <label class="form-label">이메일</label>
                        <input type="email" class="form-control">
                    </div>
                    <div class="mb-3">
                        <label class="form-label">메시지</label>
                        <textarea class="form-control" rows="4"></textarea>
                    </div>
                    <button type="button" class="btn btn-primary" onclick="alert('메시지가 전송되었습니다!')">
                        전송하기
                    </button>
                </form>
            </div>
        </div>
    `;
};

// 라우트 등록
router
    .addRoute('/', HomePage)
    .addRoute('/about', AboutPage)
    .addRoute('/contact', ContactPage);
