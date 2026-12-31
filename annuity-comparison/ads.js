/* Annuity landing page tracking (Google Ads campaign).
   Paste the Google Ads IDs here once the conversion actions exist. Nothing else needs to change. */
var GADS_ID = '';            // e.g. 'AW-1234567890'
var GADS_LEAD_LABEL = '';    // label of the "Annuity lead form" conversion
var GADS_CALL_LABEL = '';    // label of the "Click to call" conversion
var GADS_BOOKED_LABEL = '';  // label of the "Call booked" conversion

window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-H8N4L0ZKGY');
if (GADS_ID) gtag('config', GADS_ID);

!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','614281688337041'); fbq('track','PageView');

function adsConversion(label){ if (GADS_ID && label) gtag('event','conversion',{send_to:GADS_ID+'/'+label}); }
function trackLead(){
  gtag('event','generate_lead',{lead_source:'annuity-comparison',site:location.hostname});
  adsConversion(GADS_LEAD_LABEL);
  try{ fbq('track','Lead',{content_name:'annuity-comparison'}); }catch(e){}
}
document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a[href]'):null; if(!a) return;
  var h=a.getAttribute('href')||'';
  if(h.indexOf('tel:')===0){ gtag('event','click_to_call',{site:location.hostname}); adsConversion(GADS_CALL_LABEL); try{fbq('track','Contact');}catch(x){} }
  else if(h.indexOf('calendly.com')>-1){ gtag('event','click_book_call',{site:location.hostname}); }
},true);
window.addEventListener('message',function(e){
  if(!/^https:\/\/([a-z0-9-]+\.)?calendly\.com$/.test(e.origin)) return;
  if(e.data&&e.data.event==='calendly.event_scheduled'){ gtag('event','book_appointment',{site:location.hostname}); adsConversion(GADS_BOOKED_LABEL); try{fbq('track','Schedule');}catch(x){} }
});
