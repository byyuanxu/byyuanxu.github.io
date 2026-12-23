(() => {
  const $ = id => document.getElementById(id);
  const shelf = $('shelf');
  const search = $('query');
  const field = $('field');
  const pickers = [...shelf.querySelectorAll('.picker')];
  const normalize = text => text.toLowerCase().replace(/\s+/g, ' ').trim();

  // The source lists essays newest first. Index the full essay, including closed notes.
  const entries = [...$('collection').children].map(link => {
    const title = link.querySelector('h2').textContent;
    const topics = link.dataset.topics.split(',');
    const text = normalize([title, link.querySelector('p').textContent,
      ...topics, $(link.dataset.article).textContent].join(' '));
    return { link, title, topics, text };
  });

  const topics = [...new Set(entries.flatMap(entry => entry.topics))].sort();
  for (const topic of topics) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = topic;
    label.append(input, topic);
    $('choices').append(label);
  }

  function layoutChanged() {
    shelf.dispatchEvent(new Event('collectionchange'));
  }

  function filter() {
    const words = normalize(search.value).split(' ');
    const selected = [...$('choices').querySelectorAll(':checked')].map(box => box.value);
    let matches = 0;
    for (const entry of entries) {
      const show = words.every(word => entry.text.includes(word)) &&
        selected.every(topic => entry.topics.includes(topic));
      entry.link.hidden = !show;
      if (show) matches++;
    }
    $('empty').hidden = matches !== 0;
    $('results').textContent = matches === 1 ? '1 essay' : matches + ' essays';
    $('count').textContent = selected.length + ' selected';
    $('keywords').classList.toggle('filtered', !!selected.length);
    $('clear').disabled = !selected.length;
    layoutChanged();
  }

  function showSearch(open) {
    $('find').setAttribute('aria-expanded', String(open));
    field.hidden = !open;
    if (open) search.focus();
    else search.value = '';
    filter();
  }

  function closeSearch() {
    showSearch(false);
    $('find').focus({preventScroll:true});
  }

  $('find').onclick = () => showSearch(field.hidden);
  $('dismiss').onclick = closeSearch;
  search.oninput = filter;
  $('choices').onchange = filter;

  function clearTopics() {
    for (const input of $('choices').querySelectorAll('input')) input.checked = false;
  }
  $('clear').onclick = () => {
    clearTopics();
    filter();
    $('choices').querySelector('input').focus();
  };
  $('reset').onclick = () => {
    clearTopics();
    closeSearch();
  };

  function expand(picker, open) {
    picker.querySelector('.toggle').setAttribute('aria-expanded', String(open));
    picker.querySelector('.panel').hidden = !open;
  }

  for (const picker of pickers) {
    const button = picker.querySelector('.toggle');
    const panel = picker.querySelector('.panel');
    button.onclick = () => expand(picker, panel.hidden);
    picker.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      expand(picker, true);
      const items = [...panel.querySelectorAll('input,button:enabled')];
      const index = items.indexOf(e.target);
      const next = e.key === 'ArrowDown' ? index + 1 : (index <= 0 ? items.length - 1 : index - 1);
      items[next % items.length].focus();
    });
  }

  $('order').onclick = e => {
    const choice = e.target.closest('button');
    if (!choice) return;
    const ordered = entries.slice();
    if (choice.dataset.order === 'oldest') ordered.reverse();
    if (choice.dataset.order === 'title') ordered.sort((a,b) => a.title.localeCompare(b.title));
    $('collection').append(...ordered.map(entry => entry.link));
    for (const option of $('order').children)
      option.setAttribute('aria-pressed', String(option === choice));
    expand(choice.closest('.picker'), false);
    $('sort').focus({preventScroll:true});
    layoutChanged();
  };

  function dismissOutside(e) {
    for (const picker of pickers) {
      if (!picker.contains(e.target)) expand(picker, false);
    }
    // Keep a live query visible while the reader combines it with keywords.
    if (!field.hidden && !search.value && !e.target.closest('.search')) showSearch(false);
  }
  document.addEventListener('click', dismissOutside);
  document.addEventListener('focusin', dismissOutside);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || shelf.inert) return;
    const picker = pickers.find(item => !item.querySelector('.panel').hidden);
    if (picker) {
      expand(picker, false);
      picker.querySelector('.toggle').focus({preventScroll:true});
    } else if (!field.hidden) {
      e.preventDefault();
      closeSearch();
    }
  });

  filter();
})();
