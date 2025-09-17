// spooky popup
(() => {
    const allow = confirm('Caution: Spooky!')
    // expose a small global so the inline initializer can continue or cancel
    window.__spookyAllowed = !!allow
})();
