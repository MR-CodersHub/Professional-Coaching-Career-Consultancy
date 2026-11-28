$csharp = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public class ImageUtilsServices {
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

            for (int i = 0; i < rgbValues.Length; i += 4) {
                byte b = rgbValues[i];
                byte g = rgbValues[i + 1];
                byte r = rgbValues[i + 2];
                if (r >= threshold && g >= threshold && b >= threshold) {
                    rgbValues[i + 3] = 0;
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

[ImageUtilsServices]::MakeWhiteTransparent("$brain\services_hero_mentor_1795757947378.jpg", "assets\images\services-hero-mentor.png", 238)
Copy-Item "$brain\resume_mockup_showcase_1795757958354.jpg" "assets\images\resume-mockup-showcase.jpg" -Force
Copy-Item "$brain\mock_interview_session_1795757968892.jpg" "assets\images\mock-interview-session.jpg" -Force

Write-Host "Services assets successfully processed!"
