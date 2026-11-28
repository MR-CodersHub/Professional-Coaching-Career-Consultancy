$csharp = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public class ImageUtils {
    public static void MakeWhiteTransparent(string inputPath, string outputPath, byte threshold = 238) {
        using (Bitmap src = new Bitmap(inputPath)) {
            Bitmap bmp = new Bitmap(src.Width, src.Height, PixelFormat.Format32bppArgb);
            using (Graphics g = Graphics.FromImage(bmp)) {
                g.DrawImage(src, 0, 0, src.Width, src.Height);
            }

            BitmapData data = bmp.LockBits(
                new Rectangle(0, 0, bmp.Width, bmp.Height),
                ImageLockMode.ReadWrite,
                PixelFormat.Format32bppArgb
            );

            int bytes = Math.Abs(data.Stride) * bmp.Height;
            byte[] rgbValues = new byte[bytes];
            Marshal.Copy(data.Scan0, rgbValues, 0, bytes);

            // B, G, R, A in 32bppArgb
            for (int i = 0; i < rgbValues.Length; i += 4) {
                byte b = rgbValues[i];
                byte g = rgbValues[i + 1];
                byte r = rgbValues[i + 2];
                if (r >= threshold && g >= threshold && b >= threshold) {
                    rgbValues[i + 3] = 0; // Alpha = 0 (fully transparent)
                }
            }

            Marshal.Copy(rgbValues, 0, data.Scan0, bytes);
            bmp.UnlockBits(data);

            bmp.Save(outputPath, ImageFormat.Png);
            bmp.Dispose();
        }
    }
}
"@

Add-Type -TypeDefinition $csharp -ReferencedAssemblies "System.Drawing.dll"

$brain = "C:\Users\selva\.gemini\antigravity\brain\f6be0d84-8d6f-44aa-8c24-b6b66ea0653e"

[ImageUtils]::MakeWhiteTransparent("$brain\programs_hero_mentor_1795754348984.jpg", "assets\images\programs-hero-mentor.png", 240)
[ImageUtils]::MakeWhiteTransparent("$brain\grad_cap_float_1795754359550.jpg", "assets\images\grad-cap-float.png", 235)
[ImageUtils]::MakeWhiteTransparent("$brain\certificate_badge_float_1795754370393.jpg", "assets\images\certificate-badge-float.png", 235)

Copy-Item "$brain\learning_path_direction_1795754284439.jpg" "assets\images\learning-path-direction.jpg" -Force
Copy-Item "$brain\learning_path_skills_1795754293949.jpg" "assets\images\learning-path-skills.jpg" -Force
Copy-Item "$brain\learning_path_prep_1795754307975.jpg" "assets\images\learning-path-prep.jpg" -Force
Copy-Item "$brain\why_choose_mentor_scene_1795754320776.jpg" "assets\images\why-choose-mentor-scene.jpg" -Force

Write-Host "Success: All transparent PNGs and JPGs generated and copied!"
