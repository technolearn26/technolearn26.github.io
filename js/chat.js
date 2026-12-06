// ===================== REAL-TIME USER CHAT (FIRESTORE + UNREAD SYNC) =====================
let unsubscribeUserChat = null;

function renderChat(container) {
  if (unsubscribeUserChat) {
    unsubscribeUserChat();
    unsubscribeUserChat = null;
  }

  // تصفير شارة الرسائل غير المقروءة عند فتح المحادثة
  unreadChatCount = 0;
  if (typeof updateNotificationBadges === 'function') updateNotificationBadges();
  if (currentUser?.uid) {
    fbDb.collection('chats').doc(currentUser.uid).update({ unreadByUser: false }).catch(() => {});
  }

  container.innerHTML = `
  <div class="fade-in flex flex-col" style="height: calc(100vh - 155px);">
    <div class="rounded-2xl p-4 border mb-3 flex items-center justify-between gap-3" style="background:var(--bg-card);border-color:var(--border)">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style="background:linear-gradient(135deg,var(--primary),var(--primary-light))">💬</div>
        <div>
          <h3 class="font-bold text-sm" style="color:var(--text-main)">الدعم الفني والإدارة</h3>
          <p class="text-[11px] text-emerald-600 font-medium">متصل — تصلك الردود مباشرة</p>
        </div>
      </div>
      ${('Notification' in window && Notification.permission !== 'granted') ? `<button onclick="requestBrowserNotifications()" class="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-amber-50 text-amber-700">🔔 تفعيل التنبيهات</button>` : ''}
    </div>

    <div id="userChatMessages" class="flex-1 overflow-y-auto rounded-2xl p-4 border space-y-3 mb-3" style="background:var(--bg-card);border-color:var(--border)">
      <p class="text-xs text-center py-8" style="color:var(--text-muted)">جاري تحميل المحادثة...</p>
    </div>

    <div class="flex items-center gap-2">
      <input type="text" id="userChatInput" onkeydown="if(event.key==='Enter')sendUserChatMessage()" class="flex-1 px-4 py-3 border rounded-2xl focus:outline-none text-right text-sm" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)" placeholder="اكتب رسالتك للإدارة...">
      <button onclick="sendUserChatMessage()" class="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg hover:opacity-90 transition-all" style="background:linear-gradient(135deg,var(--primary),var(--primary-light))">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
      </button>
    </div>
  </div>
  `;

  if (!currentUser?.uid) return;

  let firstSnap = true;
  unsubscribeUserChat = fbDb.collection('chats').doc(currentUser.uid)
    .collection('messages')
    .orderBy('createdAt', 'asc')
    .onSnapshot((snap) => {
      const box = document.getElementById('userChatMessages');
      if (!box) return;
      if (snap.empty) {
        box.innerHTML = '<p class="text-xs text-center py-10" style="color:var(--text-muted)">لا توجد رسائل بعد. اكتب رسالتك وسيرد عليك فريق الإدارة مباشرة.</p>';
        firstSnap = false;
        return;
      }

      if (!firstSnap) {
        const lastDoc = snap.docs[snap.docs.length - 1]?.data();
        if (lastDoc && lastDoc.sender === 'admin' && document.hidden) {
          triggerSmartNotification('رد جديد من الإدارة', lastDoc.text, 'chat');
        }
      }
      firstSnap = false;

      box.innerHTML = snap.docs.map(doc => {
        const m = doc.data();
        const isUser = m.sender === 'user';
        return `
        <div class="flex flex-col ${isUser ? 'items-start' : 'items-end'}">
          <div class="max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${isUser ? 'text-white rounded-tr-sm' : 'rounded-tl-sm border'}" style="${isUser ? 'background:var(--primary)' : 'background:var(--bg-page);border-color:var(--border);color:var(--text-main)'}">
            <p>${m.text}</p>
          </div>
          <span class="text-[10px] mt-1 px-1" style="color:var(--text-muted)">${isUser ? 'أنت' : 'الإدارة'} • ${m.timeLabel || ''}</span>
        </div>
        `;
      }).join('');
      box.scrollTop = box.scrollHeight;
    }, (err) => {
      console.error('Chat listen error:', err);
    });
}

async function sendUserChatMessage() {
  const input = document.getElementById('userChatInput');
  if (!input) return;
  const text = input.value.trim();
  if (!text || !currentUser?.uid) return;

  input.value = '';
  const now = Date.now();
  const timeLabel = new Date(now).toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' });

  try {
    const chatRef = fbDb.collection('chats').doc(currentUser.uid);
    await chatRef.set({
      userId: currentUser.uid,
      userName: currentUser.name || 'مستخدم',
      userPhone: currentUser.phone || '',
      userAvatar: currentUser.avatar || null,
      lastMessage: text,
      lastTime: now,
      unreadByAdmin: true,
      unreadByUser: false
    }, { merge: true });

    await chatRef.collection('messages').add({
      sender: 'user',
      text,
      createdAt: now,
      timeLabel
    });
  } catch (err) {
    console.error('Send message error:', err);
    showToast('⚠️ تعذر إرسال الرسالة، تأكد من تحديث قواعد Firestore');
  }
}
