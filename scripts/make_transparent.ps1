Add-Type -AssemblyName System.Drawing

function Convert-WhiteToTransparent {
    param(
        [string]$inputPath,
        [string]$outputPath,
        [int]$threshold = 240
    )
    $src = [System.Drawing.Image]::FromFile($inputPath)
    $bmp = New-Object System.Drawing.Bitmap($src.Width, $src.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.DrawImage($src, 0, 0, $src.Width, $src.Height)
    $g.Dispose()
    $src.Dispose()

    # Flood fill or edge scan to make outer background transparent
    $width = $bmp.Width
    $height = $bmp.Height
    $visited = New-Object 'bool[,]' $width, $height
    $queue = New-Object System.Collections.Generic.Queue[System.Drawing.Point]

    # Add border pixels to queue if they are bright/white
    for ($x = 0; $x -lt $width; $x++) {
        $cTop = $bmp.GetPixel($x, 0)
        if ($cTop.R -ge $threshold -and $cTop.G -ge $threshold -and $cTop.B -ge $threshold) {
            $queue.Enqueue((New-Object System.Drawing.Point($x, 0)))
            $visited[$x, 0] = $true
        }
        $cBot = $bmp.GetPixel($x, $height - 1)
        if ($cBot.R -ge $threshold -and $cBot.G -ge $threshold -and $cBot.B -ge $threshold) {
            $queue.Enqueue((New-Object System.Drawing.Point($x, $height - 1)))
            $visited[$x, $height - 1] = $true
        }
    }
    for ($y = 0; $y -lt $height; $y++) {
        $cLeft = $bmp.GetPixel(0, $y)
        if ($cLeft.R -ge $threshold -and $cLeft.G -ge $threshold -and $cLeft.B -ge $threshold) {
            if (-not $visited[0, $y]) {
                $queue.Enqueue((New-Object System.Drawing.Point(0, $y)))
                $visited[0, $y] = $true
            }
        }
        $cRight = $bmp.GetPixel($width - 1, $y)
        if ($cRight.R -ge $threshold -and $cRight.G -ge $threshold -and $cRight.B -ge $threshold) {
            if (-not $visited[$width - 1, $y]) {
                $queue.Enqueue((New-Object System.Drawing.Point($width - 1, $y)))
                $visited[$width - 1, $y] = $true
            }
        }
    }

    $transparent = [System.Drawing.Color]::FromArgb(0, 0, 0, 0)

    while ($queue.Count -gt 0) {
        $pt = $queue.Dequeue()
        $bmp.SetPixel($pt.X, $pt.Y, $transparent)

        $neighbors = @(
            (New-Object System.Drawing.Point($pt.X + 1, $pt.Y)),
            (New-Object System.Drawing.Point($pt.X - 1, $pt.Y)),
            (New-Object System.Drawing.Point($pt.X, $pt.Y + 1)),
            (New-Object System.Drawing.Point($pt.X, $pt.Y - 1))
        )

        foreach ($n in $neighbors) {
            if ($n.X -ge 0 -and $n.X -lt $width -and $n.Y -ge 0 -and $n.Y -lt $height) {
                if (-not $visited[$n.X, $n.Y]) {
                    $visited[$n.X, $n.Y] = $true
                    $col = $bmp.GetPixel($n.X, $n.Y)
                    if ($col.R -ge $threshold -and $col.G -ge $threshold -and $col.B -ge $threshold) {
                        $queue.Enqueue($n)
                    }
                }
            }
        }
    }

    $bmp.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    Write-Host "Saved transparent PNG: $outputPath"
}

$brain = "C:\Users\selva\.gemini\antigravity\brain\f6be0d84-8d6f-44aa-8c24-b6b66ea0653e"
Convert-WhiteToTransparent "$brain\programs_hero_mentor_1795754348984.jpg" "assets\images\programs-hero-mentor.png" 242
Convert-WhiteToTransparent "$brain\grad_cap_float_1795754359550.jpg" "assets\images\grad-cap-float.png" 240
Convert-WhiteToTransparent "$brain\certificate_badge_float_1795754370393.jpg" "assets\images\certificate-badge-float.png" 240

Copy-Item "$brain\learning_path_direction_1795754284439.jpg" "assets\images\learning-path-direction.jpg" -Force
Copy-Item "$brain\learning_path_skills_1795754293949.jpg" "assets\images\learning-path-skills.jpg" -Force
Copy-Item "$brain\learning_path_prep_1795754307975.jpg" "assets\images\learning-path-prep.jpg" -Force
Copy-Item "$brain\why_choose_mentor_scene_1795754320776.jpg" "assets\images\why-choose-mentor-scene.jpg" -Force
Write-Host "All assets prepared!"
