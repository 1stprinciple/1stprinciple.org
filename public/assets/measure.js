const reportHeight = () => {
  parent.postMessage({type:'artifact-height', height:Math.ceil(document.body.getBoundingClientRect().height)}, '*');
};
new ResizeObserver(reportHeight).observe(document.body);
reportHeight();
