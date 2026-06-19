$(document).ready(function() {
    
    // 기능 감지 (Feature Detection)
    function checkBrowserSupport() {
        const support = {
            fetch: typeof fetch !== 'undefined',
            promise: typeof Promise !== 'undefined',
            arrow: false,
            localStorage: typeof localStorage !== 'undefined'
        };
        
        // 화살표 함수 지원 확인
        try {
            eval('() => {}');
            support.arrow = true;
        } catch (e) {
            support.arrow = false;
        }
        
        return support;
    }
    
    // 브라우저 지원 현황 출력
    const support = checkBrowserSupport();
    console.log('브라우저 지원 현황:', support);
    
    // fetch 폴백 처리
    function getData(url) {
        if (typeof fetch !== 'undefined') {
            // fetch 지원
            return fetch(url)
                .then(function(response) {
                    return response.json();
                })
                .catch(function(error) {
                    console.error('Fetch 오류:', error);
                    throw error;
                });
        } else {
            // jQuery AJAX 폴백
            return $.ajax({
                url: url,
                method: 'GET',
                dataType: 'json'
            });
        }
    }
    
    // 이벤트 리스너 호환성 처리
    $('#testBtn').on('click', function() {
        const $result = $('#result');
        $result.html('<div class="spinner-border" role="status"></div>');
        
        // JSONPlaceholder API 사용
        getData('https://jsonplaceholder.typicode.com/posts/1')
            .then(function(data) {
                const html = `
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${data.title}</h5>
                            <p class="card-text">${data.body}</p>
                        </div>
                    </div>
                `;
                $result.html(html);
            })
            .catch(function(error) {
                $result.html(`
                    <div class="alert alert-danger">
                        데이터를 가져오는데 실패했습니다: ${error.message}
                    </div>
                `);
            });
    });
    
    // CSS 벤더 프리픽스 처리 예시
    function addVendorPrefix(element, property, value) {
        const prefixes = ['webkit', 'moz', 'ms', 'o'];
        const $el = $(element);
        
        // 표준 속성
        $el.css(property, value);
        
        // 벤더 프리픽스 추가
        prefixes.forEach(function(prefix) {
            const prefixedProperty = '-' + prefix + '-' + property;
            $el.css(prefixedProperty, value);
        });
    }
    
    // 사용 예시
    addVendorPrefix('.my-element', 'transform', 'rotate(45deg)');
    
    // localStorage 폴백 처리
    const storage = {
        set: function(key, value) {
            if (typeof localStorage !== 'undefined') {
                try {
                    localStorage.setItem(key, JSON.stringify(value));
                    return true;
                } catch (e) {
                    console.warn('localStorage 저장 실패:', e);
                    return false;
                }
            } else {
                // 쿠키로 폴백
                document.cookie = key + '=' + JSON.stringify(value);
                return true;
            }
        },
        
        get: function(key) {
            if (typeof localStorage !== 'undefined') {
                try {
                    const item = localStorage.getItem(key);
                    return item ? JSON.parse(item) : null;
                } catch (e) {
                    console.warn('localStorage 읽기 실패:', e);
                    return null;
                }
            } else {
                // 쿠키에서 읽기
                const matches = document.cookie.match(new RegExp(key + '=([^;]+)'));
                return matches ? JSON.parse(matches[1]) : null;
            }
        }
    };
    
    // 사용 예시
    storage.set('user', { name: '김개발', level: 2 });
    console.log('저장된 데이터:', storage.get('user'));
});
