(async function () {
    async function searchBarcode(barcode) {
        let resp = await fetch('/api/barcodes/searchAsset.php', {
            method: 'POST',
            body: JSON.stringify({
                term: barcode,
            }),
            headers: {
                'content-type': 'application/json',
            },
        });
        if (!resp.ok) return null;
        let { result, response } = await resp.json();
        if (!result) return null;
        const asset = response[0];

        resp = await fetch('/api/assets/searchType.php', {
            method: 'POST',
            body: JSON.stringify({
                term: asset.assetTypes_name,
            }),
            headers: {
                'content-type': 'application/json',
            },
        });
        if (!resp.ok) return null;
        response = await resp.json();
        result = response.result;
        response = response.response;
        if (!result) return null;

        let type = null;
        for (const assetType of response) {
            if (assetType.manufacturers_name === asset.manufacturers_name) {
                type = assetType;
            }
        }

        if (!type) return null;

        return { asset, type };
    }

    const barcodeScannerNav = document.querySelector('.nav-item:has(a[href="https://dash.adam-rms.com/maintenance/barcode.php"])');
    const ele = document.createElement('li');
    ele.classList.add('nav-item');
    const searchBox = document.createElement('input');
    searchBox.classList.add('form-control');
    searchBox.placeholder = 'Scan barcode to go to asset';
    searchBox.addEventListener('keydown', async function (event) {
        if (event.key !== 'Enter') return;
        searchBox.disabled = true;

        const result = await searchBarcode(searchBox.value);

        if (!result) {
            alert('Could not find that asset!');
        } else {
            const { asset, type } = result;
            const url = `/asset.php?${new URLSearchParams({
                id: type.assetTypes_id,
                asset: asset.assets_id,
            })}`;
            window.location = url;
        }

        searchBox.disabled = false;
    });
    ele.appendChild(searchBox);
    barcodeScannerNav.parentElement.insertBefore(ele, barcodeScannerNav.nextSibling);
})();
