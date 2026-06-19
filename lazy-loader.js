class LazyLoader {
    constructor() {
        this.loadedModules = new Set();
        this.loadingModules = new Map();
    }

    // 모듈 지연 로딩
    async loadModule(moduleName, scriptUrl) {
        // 이미 로딩된 모듈이면 바로 반환
        if (this.loadedModules.has(moduleName)) {
            return Promise.resolve();
        }

        // 현재 로딩 중인 모듈이면 기존 Promise 반환
        if (this.loadingModules.has(moduleName)) {
            return this.loadingModules.get(moduleName);
        }

        // 새로운 모듈 로딩 시작
        const loadPromise = this.loadScript(scriptUrl)
            .then(() => {
                this.loadedModules.add(moduleName);
                this.loadingModules.delete(moduleName);
                console.log(`✅ ${moduleName} 모듈 로딩 완료`);
            })
            .catch(error => {
                this.loadingModules.delete(moduleName);
                console.error(`❌ ${moduleName} 모듈 로딩 실패:`, error);
                throw error;
            });

        this.loadingModules.set(moduleName, loadPromise);
        return loadPromise;
    }

    // 스크립트 동적 로딩
    loadScript(url) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = url;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // CSS 동적 로딩
    loadCSS(url) {
        return new Promise((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = url;
            link.onload = resolve;
            link.onerror = reject;
            document.head.appendChild(link);
        });
    }
}

// 전역 지연 로더 인스턴스
const lazyLoader = new LazyLoader();

// 모듈별 로딩 함수들
const ModuleLoaders = {
    // 차트 모듈 로딩
    async loadChartModule() {
        try {
            await lazyLoader.loadModule('chart', 'https://cdn.jsdelivr.net/npm/chart.js');

            // 차트 생성
            const ctx = $('<canvas>').appendTo('#chartContainer')[0].getContext('2d');
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
                    datasets: [{
                        data: [30, 25, 35, 10],
                        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0']
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });

            $('#loadChart').text('차트 로딩 완료!').prop('disabled', true);
        } catch (error) {
            alert('차트 모듈 로딩에 실패했습니다.');
        }
    },

    // 캘린더 모듈 로딩
    async loadCalendarModule() {
        try {
            await Promise.all([
                lazyLoader.loadCSS('https://cdn.jsdelivr.net/npm/flatpickr/dist/flatpickr.min.css'),
                lazyLoader.loadModule('calendar', 'https://cdn.jsdelivr.net/npm/flatpickr')
            ]);

            // 캘린더 생성
            const calendarInput = $('<input type="text" class="form-control" placeholder="날짜를 선택하세요">');
            $('#calendarContainer').append(calendarInput);

            flatpickr(calendarInput[0], {
                inline: true,
                dateFormat: "Y-m-d",
                defaultDate: "today"
            });

            $('#loadCalendar').text('캘린더 로딩 완료!').prop('disabled', true);
        } catch (error) {
            alert('캘린더 모듈 로딩에 실패했습니다.');
        }
    },

    // 에디터 모듈 로딩
    async loadEditorModule() {
        try {
            await lazyLoader.loadModule('editor', 'https://cdn.jsdelivr.net/npm/quill@1.3.7/dist/quill.min.js');
            await lazyLoader.loadCSS('https://cdn.jsdelivr.net/npm/quill@1.3.7/dist/quill.snow.css');

            // 에디터 생성
            const editorDiv = $('<div style="height: 200px;">').appendTo('#editorContainer');

            const quill = new Quill(editorDiv[0], {
                theme: 'snow',
                placeholder: '내용을 입력하세요...',
                modules: {
                    toolbar: [
                        ['bold', 'italic', 'underline'],
                        ['link', 'blockquote'],
                        [{ 'list': 'ordered'}, { 'list': 'bullet' }]
                    ]
                }
            });

            $('#loadEditor').text('에디터 로딩 완료!').prop('disabled', true);
        } catch (error) {
            alert('에디터 모듈 로딩에 실패했습니다.');
        }
    }
};

// 이벤트 리스너 등록
$(document).ready(function() {
    $('#loadChart').click(() => ModuleLoaders.loadChartModule());
    $('#loadCalendar').click(() => ModuleLoaders.loadCalendarModule());
    $('#loadEditor').click(() => ModuleLoaders.loadEditorModule());
});
