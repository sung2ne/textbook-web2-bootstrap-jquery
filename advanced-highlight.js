(function($) {
    $.fn.smartHighlight = function(options) {
        var defaults = {
            color: '#ffff00',
            duration: 500,
            className: 'smart-highlighted',
            toggle: false,
            onHighlight: function() {},
            onRemove: function() {}
        };
        
        var settings = $.extend({}, defaults, options);
        
        return this.each(function() {
            var $element = $(this);
            var isHighlighted = $element.hasClass(settings.className);
            
            if (settings.toggle && isHighlighted) {
                // 하이라이트 제거
                $element
                    .removeClass(settings.className)
                    .css('background-color', '');
                settings.onRemove.call(this);
            } else {
                // 하이라이트 적용
                $element
                    .addClass(settings.className)
                    .css({
                        'background-color': settings.color,
                        'transition': 'background-color ' + settings.duration + 'ms'
                    });
                settings.onHighlight.call(this);
            }
        });
    };
})(jQuery);
