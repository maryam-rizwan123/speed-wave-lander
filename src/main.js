  $(document).ready(function() {
   $('.accordion-btn').click(function() {

  var $currentContent = $(this).next('.accordion-content');
  var $currentArrow = $(this).find('.arrow-icon');

  // Close all other contents
  $('.accordion-content').not($currentContent).slideUp(300);

  // Reset all other arrows
  $('.arrow-icon').not($currentArrow).css('transform', 'rotate(0deg)');

  // Toggle current content
  $currentContent.slideToggle(300);

  // Toggle current arrow
  if ($currentArrow.css('transform') === 'none' || 
      $currentArrow.css('transform') === 'matrix(1, 0, 0, 1, 0, 0)') {
    $currentArrow.css('transform', 'rotate(180deg)');
  } else {
    $currentArrow.css('transform', 'rotate(0deg)');
  }

});


    // Plus and minus button click
  $('.plus-btn').click(function() {
    var $quantity = $(this).siblings('.quantity');
    var currentValue = parseInt($quantity.text());
    $quantity.text(currentValue + 1);
  });
  $('.minus-btn').click(function() {
    var $quantity = $(this).siblings('.quantity');
    var currentValue = parseInt($quantity.text());
    if (currentValue > 1) {
      $quantity.text(currentValue - 1);
    }
  });



   $(".faq-answer").hide(); // force close on load
  $(".faq-icon").text("+"); // force plus on load

  $(".faq-question").click(function(){

    var parent = $(this).closest(".faq-item");
    var answer = parent.find(".faq-answer");
    var icon = parent.find(".faq-icon");

    // Close others
    $(".faq-answer").not(answer).slideUp();
    $(".faq-icon").not(icon).text("+");

    // Toggle current
    answer.slideToggle();

    icon.text(icon.text() == "+" ? "−" : "+");

  });



  });