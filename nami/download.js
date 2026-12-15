// Keep the latest release page as a fallback if GitHub rate-limits the request.
fetch('https://api.github.com/repos/subdiox/nami/releases/latest')
  .then(response => response.ok ? response.json() : null)
  .then(release => {
    const installer = release?.assets.find(asset => /^Nami-Setup-.*\.exe$/i.test(asset.name))
    if (installer) document.querySelector('.btn').href =
      'https://github.com/subdiox/nami/releases/latest/download/' + encodeURIComponent(installer.name)
  })
  .catch(() => {})
