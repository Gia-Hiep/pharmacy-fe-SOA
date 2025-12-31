# Base src path
$src = "src"

# Directories to create
$dirs = @(
    "$src/pages/admin",
    "$src/components/dashboard",
    "$src/api"
)

foreach ($dir in $dirs) {
    if (-Not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
        Write-Host "Created directory: $dir"
    }
}

# Files to create
$files = @(
    "$src/pages/admin/AdminDashboardPage.jsx",

    "$src/components/dashboard/KpiCard.jsx",
    "$src/components/dashboard/AlertList.jsx",
    "$src/components/dashboard/QuickActions.jsx",

    "$src/api/dashboardApi.js"
)

foreach ($file in $files) {
    if (-Not (Test-Path $file)) {
        New-Item -ItemType File -Path $file -Force | Out-Null
        Write-Host "Created file: $file"
    }
}

Write-Host "✅ FE Admin Dashboard structure created successfully!"
