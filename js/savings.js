/* Labor savings calculator on property-managers.html. Plain arithmetic on the visitor's inputs. */
(function(){
  var DAYS=260, $=function(id){return document.getElementById(id);};
  if(!$('calcForm')) return;
  function hrs(h){return h.toFixed(1)+' hrs / day';}
  function run(){
    var p=+$('cP').value, m=+$('cM').value, w=+$('cW').value, f=+$('cF').value/100;
    var now=p*m/60, saved=now*f;
    $('oP').textContent=p; $('oM').textContent=m+' min'; $('oW').textContent='$'+w; $('oF').textContent=Math.round(f*100)+'%';
    $('rA').textContent=hrs(now); $('rB').textContent=hrs(now-saved);
    $('rC').textContent=Math.round(saved*DAYS).toLocaleString('en-US')+' hrs / year';
    $('rY').textContent='$'+Math.round(saved*DAYS*w).toLocaleString('en-US');
  }
  $('calcForm').addEventListener('input',run); run();
})();
