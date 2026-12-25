window.addEventListener('message', event => {
  const message = event.data;
  if (message?.type !== 'artifact-height' || !Number.isSafeInteger(message.height) || message.height < 1) return;
  for (const frame of document.querySelectorAll('iframe.artifact')) {
    if (frame.contentWindow === event.source) frame.style.height = Math.min(message.height,100000)+'px';
  }
});
