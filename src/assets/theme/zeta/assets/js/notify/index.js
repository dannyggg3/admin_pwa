'use strict';


function runMyScript(alertText,type,icon="fa fa-check") {


  var notify = $.notify('<i class="'+icon+'"></i><strong>' + alertText + '</strong>...', {
    type: type,
    allow_dismiss: true,
    delay: 2000,
    showProgressbar: false,
    timer: 300,
    animate: {
      enter: 'animated fadeInDown',
      exit: 'animated fadeOutUp'
    }
  });


}


