$(document).ready(function() {
  // 3D 카드 마우스 추적 효과
  $('.custom-3d-card').on('mousemove', function(e) {
    const card = $(this);
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.css('transform', 
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    );
  });
  
  $('.custom-3d-card').on('mouseleave', function() {
    $(this).css('transform', 'perspective(1000px) rotateX(0) rotateY(0)');
  });
});
