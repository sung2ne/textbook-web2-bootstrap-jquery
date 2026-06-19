$(document).ready(function() {
    let currentPage = 1;
    let isLoading = false;
    let hasMore = true;
    
    $('#loadMoreBtn').on('click', function() {
        if (isLoading || !hasMore) return;
        
        currentPage++;
        isLoading = true;
        
        $(this).prop('disabled', true).html(`
            <span class="spinner-border spinner-border-sm me-2"></span>
            로딩 중...
        `);
        
        // 데이터 로드 (앞의 loadFeed 함수 재사용)
        setTimeout(function() {
            // 데이터 렌더링 후
            isLoading = false;
            
            if (hasMore) {
                $('#loadMoreBtn').prop('disabled', false).text('더 보기');
            } else {
                $('#loadMoreBtn').hide();
                $('#endMessage').removeClass('d-none');
            }
        }, 1000);
    });
});
