(function($) {
    $.fn.textAnimator = function(options) {
        var defaults = {
            effect: 'fadeIn',
            duration: 1000,
            delay: 100,
            easing: 'swing',
            onComplete: function() {},
            onStart: function() {}
        };
        
        var settings = $.extend({}, defaults, options);
        
        return this.each(function() {
            var $element = $(this);
            var text = $element.text();
            var words = text.split(' ');
            
            // 시작 콜백 실행
            settings.onStart.call(this);
            
            // 텍스트를 단어별로 분리
            $element.empty();
            
            $.each(words, function(index, word) {
                var $word = $('<span>')
                    .text(word + ' ')
                    .css('opacity', 0)
                    .appendTo($element);
                
                // 각 단어에 애니메이션 적용
                setTimeout(function() {
                    switch(settings.effect) {
                        case 'fadeIn':
                            $word.animate({opacity: 1}, settings.duration, settings.easing);
                            break;
                        case 'slideDown':
                            $word.css({opacity: 1, transform: 'translateY(-20px)'})
                                 .animate({transform: 'translateY(0)'}, settings.duration);
                            break;
                        case 'bounce':
                            $word.css('opacity', 1)
                                 .animate({transform: 'scale(1.2)'}, settings.duration/2)
                                 .animate({transform: 'scale(1)'}, settings.duration/2);
                            break;
                    }
                    
                    // 마지막 단어 애니메이션 완료 시 콜백 실행
                    if (index === words.length - 1) {
                        setTimeout(function() {
                            settings.onComplete.call($element[0]);
                        }, settings.duration);
                    }
                }, index * settings.delay);
            });
        });
    };
})(jQuery);
