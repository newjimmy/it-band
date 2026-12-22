(() => {
  const form = document.querySelector('#inquiry-form');
  const fields = document.querySelector('#inquiry-fields');
  const draft = document.querySelector('#inquiry-draft');
  const draftText = document.querySelector('#draft-text');
  const openDraft = document.querySelector('#open-draft');
  const copyDraft = document.querySelector('#copy-draft');
  const copyStatus = document.querySelector('#copy-status');
  const draftTitle = document.querySelector('#draft-title');
  if (!(form instanceof HTMLFormElement) || !(fields instanceof HTMLFieldSetElement) ||
      !(draftText instanceof HTMLTextAreaElement) || !draft || !openDraft || !copyDraft || !copyStatus || !draftTitle) return;

  const topic = new URLSearchParams(location.search).get('topic');
  const topicSelect = form.elements.namedItem('topic');
  const engagementSelect = form.elements.namedItem('engagement');
  if (topicSelect instanceof HTMLSelectElement) {
    const matching = Array.from(topicSelect.options).find(option => option.dataset.topic === topic);
    if (matching) topicSelect.value = matching.value;
    if (topic === 'advisory' || topic === 'recovery') topicSelect.value = 'Technical assessment / optimization';
    if (topic === 'devops') {
      topicSelect.value = 'Hourly / part-time DevOps support';
      if (engagementSelect instanceof HTMLSelectElement) engagementSelect.value = 'Hourly / part-time support';
    }
    if (topic === 'fractional') {
      topicSelect.value = 'Team extension / delivery support';
      if (engagementSelect instanceof HTMLSelectElement) engagementSelect.value = 'Fractional architecture';
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const get = key => String(data.get(key) || '').trim();
    const subject = '[IT Band inquiry] ' + (get('topic') || 'Project conversation');
    const details = [
      ['Name', 'name'], ['Email', 'email'], ['Company', 'company'],
      ['Preferred contact', 'contact'], ['Topic', 'topic'],
      ['Preferred engagement', 'engagement'], ['Current environment', 'environment'], ['Timeline', 'timeline']
    ].filter(([, key]) => get(key)).map(([label, key]) => label + ': ' + get(key));
    const body = [...details, '', 'Short problem summary:', get('summary'),
      ...(get('constraints') ? ['', 'Useful constraints:', get('constraints')] : [])].join('\r\n');
    const recipient = form.dataset.recipient;
    draftText.value = 'To: ' + recipient + '\nSubject: ' + subject + '\n\n' + body;
    const mailto = 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    // Long mailto URLs can be truncated by clients; copying retains the full message.
    openDraft.href = mailto.length <= 1800 ? mailto : 'mailto:' + recipient + '?subject=' + encodeURIComponent(subject);
    copyStatus.textContent = mailto.length > 1800 ? 'This message is long. Copy the full text before opening your email app.' : '';
    draft.hidden = false;
    draftTitle.focus();
  });
  function invalidateDraft(event) {
    if (event.target !== draftText) draft.hidden = true;
  }
  form.addEventListener('input', invalidateDraft);
  form.addEventListener('change', invalidateDraft);
  copyDraft.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      copyStatus.textContent = 'Draft copied.';
    } catch {
      draftText.focus();
      draftText.select();
      copyStatus.textContent = 'Select Copy in your browser or press Ctrl/Cmd+C.';
    }
  });
  // Enable only after the submit handler is in place; no accidental native submission.
  fields.disabled = false;
})();
