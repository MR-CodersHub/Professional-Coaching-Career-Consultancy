Add-Type -AssemblyName System.Drawing

$srcDir = "C:\Users\selva\.gemini\antigravity\brain\f6be0d84-8d6f-44aa-8c24-b6b66ea0653e"
$destDir = "C:\Users\selva\OneDrive\Desktop\CareerSpring\assets\images"
if (-not (Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir -Force }

$mapping = [ordered]@{
    "audience_student*.jpg" = "audience-student.png"
    "audience_graduate*.jpg" = "audience-graduate.png"
    "audience_professional*.jpg" = "audience-professional.png"
    "audience_executive*.jpg" = "audience-executive.png"
    "why_us_leader*.jpg" = "why-us-leader.png"
    "why_us_team*.jpg" = "why-us-team.png"
}

foreach ($pattern in $mapping.Keys) {
    $file = Get-ChildItem -Path $srcDir -Filter $pattern | Select-Object -First 1
    if ($file) {
        $destPath = Join-Path $destDir $mapping[$pattern]
        $bmp = [System.Drawing.Bitmap]::FromFile($file.FullName)
        $outBmp = New-Object System.Drawing.Bitmap($bmp.Width, $bmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        
        $rect = New-Object System.Drawing.Rectangle(0, 0, $bmp.Width, $bmp.Height)
        $bmpData = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppRgb)
        $outData = $outBmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::WriteOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        
        $bytes = [Math]::Abs($bmpData.Stride) * $bmp.Height
        $rgbValues = New-Object byte[] $bytes
        $outValues = New-Object byte[] $bytes
        
        [System.Runtime.InteropServices.Marshal]::Copy($bmpData.Scan0, $rgbValues, 0, $bytes)
        
        for ($i = 0; $i -lt $bytes; $i += 4) {
            $b = $rgbValues[$i]
            $g = $rgbValues[$i+1]
            $r = $rgbValues[$i+2]
            
            # White background threshold
            if ($r -gt 240 -and $g -gt 240 -and $b -gt 240) {
                $outValues[$i] = 0
                $outValues[$i+1] = 0
                $outValues[$i+2] = 0
                $outValues[$i+3] = 0
            } elseif ($r -gt 220 -and $g -gt 220 -and $b -gt 220) {
                $minVal = [Math]::Min($r, [Math]::Min($g, $b))
                $alpha = [byte](255 * (240 - $minVal) / 20)
                $outValues[$i] = $b
                $outValues[$i+1] = $g
                $outValues[$i+2] = $r
                $outValues[$i+3] = $alpha
            } else {
                $outValues[$i] = $b
                $outValues[$i+1] = $g
                $outValues[$i+2] = $r
                $outValues[$i+3] = 255
            }
        }
        
        [System.Runtime.InteropServices.Marshal]::Copy($outValues, 0, $outData.Scan0, $bytes)
        $bmp.UnlockBits($bmpData)
        $outBmp.UnlockBits($outData)
        $bmp.Dispose()
        
        $outBmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
        $outBmp.Dispose()
        Write-Output "Created transparent PNG: $destPath"
    } else {
        Write-Output "File matching $pattern not found"
    }
}
