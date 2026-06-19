(function($) {
    $.fn.highlight = function(options) {
        // 기본 설정
        var defaults = {
            color: '#ffff00',
            duration: 500,
            className: 'highlighted'
        };
        
        // 설정 병합
        var settings = $.extend({}, defaults, options);
        
        // 각 요소에 적용
        return this.each(function() {
            var $element = $(this);
            
            // 하이라이트 적용
            $element
                .addClass(settings.className)
                .css({
                    'background-color': settings.color,
                    'transition': 'background-color ' + settings.duration + 'ms'
                });
        });
    };
})(jQuery);
