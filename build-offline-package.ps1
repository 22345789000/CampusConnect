# Builds one self-contained HTML file that can be sent and opened directly in Chrome.
# No web server, installation, or internet connection is required.

$buildFolder = Join-Path $PSScriptRoot 'offline-review-package'
$outputFile = Join-Path $buildFolder 'CampusConnect-Offline.html'
$zipFile = Join-Path $PSScriptRoot 'CampusConnect-Offline-Review.zip'

New-Item -ItemType Directory -Force -Path $buildFolder | Out-Null

$page = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'index.html')
$styles = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'styles.css')
$script = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot 'app.js')

$page = $page.Replace('<link rel="stylesheet" href="styles.css">', "<style>`n$styles`n</style>")
$page = $page.Replace('    <!-- Uses the browser''s installed system font so this page works without an internet connection. -->' + "`r`n", '')
$page = $page.Replace('    <script src="app.js"></script>', "    <script>`n$script`n</script>")

[System.IO.File]::WriteAllText($outputFile, $page, [System.Text.UTF8Encoding]::new($false))

$instructions = @'
CampusConnect — Offline Review Package

HOW TO REVIEW
1. Extract this ZIP to any folder.
2. Double-click CampusConnect-Offline.html.
3. If it does not open in Google Chrome automatically: right-click the file, choose Open with, then Google Chrome.

The portal works without internet, without a web server, and without installation.
All accounts and changes made while reviewing are stored only in the reviewer's own browser.

Demo login accounts
- Student: student@campus.edu / student
- Administrator: admin@campus.edu / admin

For the best review, sign in as the Administrator and select "Admin dashboard" after logging in.
'@
[System.IO.File]::WriteAllText((Join-Path $buildFolder 'README.txt'), $instructions, [System.Text.UTF8Encoding]::new($false))

Compress-Archive -Path (Join-Path $buildFolder '*') -DestinationPath $zipFile -Force
Write-Host "Created: $zipFile"

