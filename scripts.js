// scripts.js – stack centered in viewport, gap in px

$(function () {
  updateLabelPositions();
  $(window).on('scroll resize', updateLabelPositions);
});

$(function () {
  initMorphTicker();
  updateLabelPositions();
  $(window).on('scroll resize', updateLabelPositions);
});

function initMorphTicker() {
  var $track = $('.morph-track');
  var $items = $track.find('.morph-item');
  if (!$track.length || $items.length === 0) return;

  var index = 0;
  var itemCount = $items.length;
  var itemHeight = $items.first().outerHeight(true); // px per word row

  // Ensure track is at start
  $track.css('transform', 'translateY(0)');

  setInterval(function () {
    index++;
    if (index >= itemCount) {
      // Loop back to start: first snap to top, then slide to second item
      index = 0;
      $track.css('transform', 'translateY(0)');
      // small delay to allow snap, then move to second item for seamless loop
      setTimeout(function () {
        index = 1;
        $track.css('transform', 'translateY(' + (-itemHeight * index) + 'px)');
      }, 20);
    } else {
      // Normal step down to next word
      $track.css('transform', 'translateY(' + (-itemHeight * index) + 'px)');
    }
  }, 1700); // total time per word (including slide) – tweak this for speed
}

function updateLabelPositions() {
  // 1. Disable stacking on mobile
  if (window.matchMedia("(max-width: 767px)").matches) {
    resetLabels();
    return;
  }

  var scrollTop = $(window).scrollTop();

  // 2. Stack configuration
  var numProjects = $('.project').length; // total labels in the stack
  var labelHeight = 24;                   // height of each label row in px (roughly)
  var stackGap = 4;                      // gap between labels in px (tweak this)
  var perLabel = labelHeight + stackGap;  // vertical space per label

  // 3. Compute baseTop so the stack is centered
  var vh = window.innerHeight;            // viewport height in px
  var stackHeight = numProjects * perLabel;
  var baseTop = (vh - stackHeight) / 2;   // top of first label so stack center = viewport center

  // Clear previous positioning
  $('.label .name').css({ position: '', top: '', zIndex: '' });

  // 4. For each project, pin once label would cross its slot
  $('.project').each(function (index) {
    var $project = $(this);
    var $name = $project.find('.label .name');

    // Natural position of this label
    var labelDocTop = $name.offset().top;
    var labelViewportTop = labelDocTop - scrollTop;

    // Target slot for this label
    var slotTop = baseTop + index * perLabel;

    // When the label's natural viewport position would go above its slot,
    // freeze it at that slot.
    if (labelViewportTop <= slotTop) {
      $name.css({
        position: 'fixed',
        top: slotTop + 'px',
        zIndex: 10
      });
    }
  });
}

function resetLabels() {
  $('.label .name').css({ position: '', top: '', zIndex: '' });
}
