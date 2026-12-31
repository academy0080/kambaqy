/* عامل الخدمة لـ«كم باقي؟»: يعرض الإشعارات على الجوال ويفتح الصفحة عند الضغط. ما يخزّن أي بيانات. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>'focus' in c);return w?w.focus():self.clients.openWindow('./kam-baqi-page.html')}))});
