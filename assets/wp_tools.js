(function(){
  'use strict';
  var T={
    rising:['רטיבות עולה מהקרקע','מים מהקרקע עולים בנימיות בקיר, בדרך כלל עד גובה מוגבל מעל הרצפה. סימנים מוכרים: קו גבול ברור, מלחים לבנים וטיח שמתפורר. זה נפוץ בקומת קרקע ובבתים ישנים.','case-rising.html','מקרה טיפוסי: רטיבות עולה בקיר חיצוני'],
    rain:['חדירת גשם דרך המעטפת','מים נכנסים דרך הקיר החיצוני, סביב חלונות, במפגשים או דרך סדקים. הרטיבות מחמירה אחרי גשם, במיוחד עם רוח, ומתייבשת בהדרגה אחריו.','s-facades.html','קירות מסך, חלונות וקירות חיצוניים'],
    pipe:['נזילה מצנרת','צנרת מים בלחץ או צנרת ניקוז דולפת. הכתם מופיע ליד חדר רטוב או מטבח, מתרחב לאורך זמן ולא קשור לגשם. מד מים שזז כשהכול סגור הוא רמז חזק.','s-leak.html','איתור נזילות'],
    cond:['עיבוי (קונדנסציה)','אדי מים מהאוויר מתעבים על משטח קר: פינות של קירות חיצוניים, תקרה מתחת לגג, מסגרות חלונות. מופיע בעיקר בחורף, בחדרים סגורים, ולרוב מלווה בכתמי עובש מפוזרים.','a-condensation.html','עיבוי או נזילה? איך מבדילים'],
    above:['דליפה מלמעלה: גג, מרפסת או דירה עליונה','מים מגיעים מהגג, ממרפסת פתוחה או מחדר רטוב בדירה שמעל. הכתם בתקרה, לפעמים עם טבעות, ומחמיר אחרי גשם או אחרי שימוש במים אצל השכן.','case-balcony.html','מקרה טיפוסי: דליפה ממרפסת לדירה שמתחת'],
    ground:['מים מהקרקע במרתף (מי תהום או מי נגר)','מים חודרים לקירות ולרצפה של חלל תת־קרקעי. לפעמים מדובר במי תהום, ולפעמים במי נגר שמצטברים ליד הקיר אחרי גשם.','case-basement.html','מקרה טיפוסי: מרתף עם מי תהום']
  };
  var f=document.getElementById('damp-quiz');
  if(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var s={},k,answered=0;
      for(k in T){s[k]=0;}
      var ins=f.querySelectorAll('input[type=radio]:checked');
      for(var i=0;i<ins.length;i++){
        answered++;
        var w=(ins[i].getAttribute('data-w')||'').split(' ');
        for(var j=0;j<w.length;j++){if(w[j]&&s.hasOwnProperty(w[j])){s[w[j]]++;}}
      }
      var out=document.getElementById('damp-result');
      if(answered<3){
        out.innerHTML='<p><strong>כדי לקבל כיוון, ענו על שלוש שאלות לפחות.</strong></p>';
        out.focus();return;
      }
      var arr=[];for(k in s){arr.push([k,s[k]]);}
      arr.sort(function(a,b){return b[1]-a[1];});
      var html='';
      if(arr[0][1]===0){
        html='<p><strong>התשובות לא מצביעות על כיוון ברור.</strong> זה קורה כשיש יותר ממקור אחד. מומלץ לבצע בדיקה בשטח.</p>';
      }else{
        var a=T[arr[0][0]];
        html='<h3>הכיוון הסביר: '+a[0]+'</h3><p>'+a[1]+'</p><p><a href="'+a[2]+'">להמשך קריאה: '+a[3]+'</a></p>';
        if(arr[1][1]>0&&arr[1][1]>=arr[0][1]-1){
          var b=T[arr[1][0]];
          html+='<h3>כיוון נוסף לבדוק: '+b[0]+'</h3><p>'+b[1]+'</p><p><a href="'+b[2]+'">להמשך קריאה: '+b[3]+'</a></p>';
        }
      }
      html+='<p class="fine">זהו כיוון ראשוני בלבד, על סמך התשובות שלכם. רק בדיקה בשטח, עם מדידות, יכולה לקבוע את המקור. התשובות לא נשלחות לשום מקום.</p><p><a class="btn btn-primary" href="contact.html">לקבלת הצעת מחיר לבדיקה</a></p>';
      out.innerHTML=html;out.focus();
    });
    f.addEventListener('reset',function(){var out=document.getElementById('damp-result');out.innerHTML='';});
  }
  var hc=document.getElementById('hc-form');
  if(hc){
    var KEY='rz_wp_hc',boxes=hc.querySelectorAll('input[type=checkbox]'),cnt=document.getElementById('hc-count');
    var saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){saved={};}
    function upd(){
      var n=0,st={};
      for(var i=0;i<boxes.length;i++){if(boxes[i].checked){n++;st[boxes[i].id]=1;}}
      cnt.textContent='סימנתם '+n+' מתוך '+boxes.length+' סעיפים.';
      try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}
    }
    for(var i=0;i<boxes.length;i++){
      if(saved[boxes[i].id]){boxes[i].checked=true;}
      boxes[i].addEventListener('change',upd);
    }
    upd();
    var pr=document.querySelectorAll('.js-print');
    for(var p=0;p<pr.length;p++){pr[p].addEventListener('click',function(){window.print();});}
    var rs=document.getElementById('hc-reset');
    if(rs){rs.addEventListener('click',function(){for(var i=0;i<boxes.length;i++){boxes[i].checked=false;}upd();});}
  }
})();
