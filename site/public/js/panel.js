// Working notification panel (dummy data), rebuilt to the shipped state model:
//   unread  → solid action, tab dot
//   read    → greyed, outline action (still in the list)
//   action  → leaves the list, recorded in History as "Actioned"
//   ×       → leaves the list, recorded in History as "Dismissed"
//   empty   → "You're all caught up"
// Renders into every [data-live-panel].
(function () {
  const icons = {
    invite: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1.5" y="3" width="11" height="10.5" rx="1.5"/><path d="M1.5 6.5h11M4.5 1.5v3M9.5 1.5v3"/><path d="M12 1.2l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" fill="currentColor" stroke="none"/></svg>',
    message: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1.5" y="3" width="13" height="10" rx="1.5"/><path d="M2 4l6 4.5L14 4"/></svg>',
    disposal: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 1.8L15 14H1z" stroke-linejoin="round"/><path d="M8 6.2v3.6M8 11.6v.4" stroke-linecap="round"/></svg>',
  };
  const bell = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 16V11a6 6 0 1112 0v5l1.5 2h-15z" stroke-linejoin="round"/><path d="M10 20a2 2 0 004 0"/></svg>';
  const x = '<svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.5"><path d="M2 2l8 8M10 2l-8 8"/></svg>';
  const feet = {
    All: 'Notifications stay here until you take action or dismiss them.',
    Invites: 'Invites stay here until you respond.',
    Messages: 'Messages stay here until you dismiss them.',
    History: 'Recent history.',
  };
  const seed = () => ({
    active: [
      { id: 1, type: 'invite', tab: 'Invites', h: 'Maya Ellison wants to collaborate', p: 'Maya Ellison (Fernhill Partners) has invited you to join a shared interest schedule', meta: '4th Floor, 18 Larkspur Row, London W1S', time: '6m ago', cta: 'Review invite', unread: true },
      { id: 2, type: 'message', tab: 'Messages', h: 'Message from Theo Marsh (Halden & Pike)', p: 'Theo sent you a message about Unit 3, Copperfield Yard, N1.', time: '18m ago', cta: 'View message', unread: true },
      { id: 3, type: 'disposal', tab: 'Listings', h: 'Marketplace disposal for "The Granary, 52 Wexley Road" is due for review', p: "There's been no recent activity. Review this disposal to make sure the information on Marketplace is still current.", time: '2h ago', cta: 'Review disposal', unread: true },
      { id: 4, type: 'invite', tab: 'Invites', h: 'Rowan Hale wants to collaborate', p: 'Rowan Hale (Brightwater Estates) has invited you to join a shared interest schedule', meta: 'Meridian Court, 9 Quayside Walk, E14', time: '3d ago', cta: 'Review invite', unread: false },
      { id: 5, type: 'message', tab: 'Messages', h: 'Message from Isla Brennan (Ashcombe Lane)', p: 'Isla sent you a message about 12 Thistledown Way, WC1.', time: '1d ago', cta: 'View message', unread: false },
    ],
    history: [
      { type: 'message', h: 'Message from Callum Reeve (Northbrook Property)', p: 'Callum sent you a message about 40 Pemberley Street, W1W.', time: '4d ago', badge: 'Actioned' },
      { type: 'disposal', h: 'Marketplace disposal for "Kestrel House, 2 Ferrymead Road" is due for review', p: "There's been no recent activity. Review this disposal to make sure the information on Marketplace is still current.", time: '5d ago', badge: 'Actioned' },
      { type: 'invite', h: 'Ellie Vaughan wants to collaborate', p: 'Ellie Vaughan (Stonebridge Commercial) has invited you to join a shared interest schedule', meta: 'The Weavery, 14 Bramling Walk, E1', time: '6d ago', badge: 'Dismissed' },
      { type: 'disposal', h: 'Some of your Marketplace disposals are due for review', p: 'They’ve had no recent activity. Review them to make sure the information on Marketplace is still current.', time: '17 Oct', badge: 'Expired' },
    ],
  });

  function mount(root) {
    let s = seed();
    let tab = 'All';
    const tabs = ['All', 'Invites', 'Messages', 'History'];
    const inTab = (i, t) => t === 'All' || i.tab === t;
    const unreadIn = (t) => s.active.some((i) => i.unread && inTab(i, t));

    const row = (i) => `
      <li class="np__row ${i.unread ? '' : 'is-read'}" data-id="${i.id}" data-type="${i.type}">
        <span class="np__icon" aria-hidden="true">${icons[i.type]}</span>
        <div>
          <p class="np__h">${i.h}</p>
          <p class="np__p">${i.p}</p>
          ${i.meta ? `<p class="np__meta">${i.meta}</p>` : ''}
          <p class="np__time">${i.time}</p>
          <button class="np__cta ${i.unread ? '' : 'np__cta--ghost'}" data-act="${i.id}">${i.cta}</button>
        </div>
        <button class="np__x" data-x="${i.id}" aria-label="Dismiss">${x}</button>
      </li>`;
    const hist = (i) => `
      <li class="np__row np__row--hist" data-type="${i.type}">
        <span class="np__icon" aria-hidden="true">${icons[i.type]}</span>
        <div>
          <p class="np__h">${i.h}</p>
          <p class="np__p">${i.p}</p>
          ${i.meta ? `<p class="np__meta">${i.meta}</p>` : ''}
          <span class="np__badge np__badge--${i.badge.toLowerCase()}">${i.badge}</span>
        </div>
        <span class="np__when">${i.time}</span>
      </li>`;

    function render() {
      const list = tab === 'History' ? s.history : s.active.filter((i) => inTab(i, tab));
      const empty = !list.length;
      root.innerHTML = `
        <div class="np" role="region" aria-label="Notifications">
          <p class="np__title">Notifications</p>
          <div class="np__tabs" role="tablist">${tabs.map((t) => `
            <button class="np__tab" role="tab" aria-selected="${t === tab}" data-tab="${t}">${t}${t !== 'History' ? `<span class="np__dot" ${unreadIn(t) ? '' : 'hidden'}></span>` : ''}</button>`).join('')}
          </div>
          <ul class="np__list">${empty
            ? `<li class="np__empty">${bell}<b>You’re all caught up</b>No new notifications right now</li>`
            : list.map(tab === 'History' ? hist : row).join('')}
          </ul>
          <p class="np__foot">${feet[tab]}</p>
        </div>`;
    }

    function leave(id, badge) {
      const i = s.active.find((n) => n.id === id);
      const el = root.querySelector(`[data-id="${id}"]`);
      el?.classList.add('is-out');
      setTimeout(() => {
        s.active = s.active.filter((n) => n !== i);
        s.history.unshift({ ...i, time: 'Just now', badge });
        render();
      }, 260);
    }

    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) { tab = t.dataset.tab; return render(); }
      const a = e.target.closest('[data-act]');
      if (a) return leave(+a.dataset.act, 'Actioned');
      const d = e.target.closest('[data-x]');
      if (d) return leave(+d.dataset.x, 'Dismissed');
    });
    render();
  }
  document.querySelectorAll('[data-live-panel]').forEach(mount);
})();
