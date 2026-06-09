(function () {
    const SCRIPT_ID = 'rmsutils--barcode-script';
    if (document.getElementById(SCRIPT_ID)) {
        window.location.reload();
    }

    const ele = document.createElement('script');
    ele.src = chrome.runtime.getURL('src/content.js');
    ele.id = SCRIPT_ID;
    document.body.appendChild(ele);
})();
