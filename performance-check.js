// Google PageSpeed Insights API 활용
async function checkPerformance() {
    const url = 'https://your-site.netlify.app';
    const apiKey = 'YOUR_API_KEY';
    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${url}&key=${apiKey}`;
    
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        console.log('성능 점수:', data.lighthouseResult.categories.performance.score * 100);
        console.log('첫 콘텐츠 표시:', data.lighthouseResult.audits['first-contentful-paint'].displayValue);
        console.log('최대 콘텐츠 표시:', data.lighthouseResult.audits['largest-contentful-paint'].displayValue);
    } catch (error) {
        console.error('성능 체크 실패:', error);
    }
}
