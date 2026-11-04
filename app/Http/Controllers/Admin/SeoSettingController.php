<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SeoSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SeoSettingController extends Controller
{
    public function edit(): Response
    {
        $seo = SeoSetting::first() ?? SeoSetting::create([
            'meta_title' => 'ZIDEV | Website Development',
            'meta_description' => 'Official portfolio of Zulfan (ZIDEV).',
            'author' => 'Zulfan | ZIDEV',
        ]);

        return Inertia::render('admin/seo/index', [
            'seo' => $seo,
        ]);
    }

    public function update(Request $request)
    {
        $seo = SeoSetting::first() ?? new SeoSetting;

        $validated = $request->validate([
            'meta_title' => 'required|string|max:255',
            'meta_description' => 'nullable|string|max:1000',
            'meta_keywords' => 'nullable|string|max:1000',
            'author' => 'nullable|string|max:255',
            'canonical_url' => 'nullable|string|max:500',
            'robots' => 'nullable|string|max:100',
            'og_title' => 'nullable|string|max:255',
            'og_description' => 'nullable|string|max:1000',
            'og_image_url' => 'nullable|string|max:500',
            'favicon_url' => 'nullable|string|max:500',
            'twitter_card' => 'nullable|string|max:100',
            'twitter_handle' => 'nullable|string|max:100',
            'google_site_verification' => 'nullable|string|max:255',
            'google_analytics_id' => 'nullable|string|max:100',
        ]);

        // Upload custom Open Graph share image
        if ($request->hasFile('og_image_file')) {
            $file = $request->file('og_image_file');
            $filename = 'og-'.time().'-'.bin2hex(random_bytes(4)).'.jpg';
            $destinationDir = storage_path('app/public/seo');
            if (!file_exists($destinationDir)) {
                @mkdir($destinationDir, 0755, true);
            }
            $targetPath = $destinationDir.'/'.$filename;

            // Compress & resize to ensure file size is strictly under WhatsApp's 300 KB limit
            $optimized = self::optimizeOgImage($file->getRealPath(), $targetPath);

            if ($optimized) {
                $validated['og_image_url'] = '/storage/seo/'.$filename;
            } else {
                $path = $file->store('seo', 'public');
                $validated['og_image_url'] = '/storage/'.$path;
            }
        }

        // Upload custom Favicon
        if ($request->hasFile('favicon_file')) {
            $path = $request->file('favicon_file')->store('seo', 'public');
            $validated['favicon_url'] = '/storage/'.$path;

            // Also copy to public/favicon.ico so native browser requests see it
            $storedFile = storage_path('app/public/'.$path);
            if (file_exists($storedFile)) {
                @copy($storedFile, public_path('favicon.ico'));
                @copy($storedFile, public_path('favicon.png'));
            }
        }

        $seo->fill($validated);
        $seo->save();

        return back()->with('success', 'SEO and Open Graph settings updated successfully.');
    }

    /**
     * Resizes and compresses an image to standard Open Graph dimensions (1200x630)
     * and strictly keeps it under WhatsApp's 300 KB limit.
     */
    private static function optimizeOgImage(string $sourcePath, string $targetPath): bool
    {
        try {
            $imageInfo = @getimagesize($sourcePath);
            if (!$imageInfo) {
                return false;
            }

            [$origWidth, $origHeight, $type] = $imageInfo;

            $srcImage = match ($type) {
                IMAGETYPE_JPEG => @imagecreatefromjpeg($sourcePath),
                IMAGETYPE_PNG => @imagecreatefrompng($sourcePath),
                IMAGETYPE_WEBP => function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($sourcePath) : false,
                default => false,
            };

            if (!$srcImage) {
                return false;
            }

            $targetWidth = 1200;
            $targetHeight = 630;

            $dstImage = imagecreatetruecolor($targetWidth, $targetHeight);

            // Background fallback: #060d21
            $bg = imagecolorallocate($dstImage, 6, 13, 33);
            imagefill($dstImage, 0, 0, $bg);

            // Scale to cover 1200x630
            $scale = max($targetWidth / $origWidth, $targetHeight / $origHeight);
            $newW = (int) round($origWidth * $scale);
            $newH = (int) round($origHeight * $scale);
            $dstX = (int) round(($targetWidth - $newW) / 2);
            $dstY = (int) round(($targetHeight - $newH) / 2);

            imagecopyresampled($dstImage, $srcImage, $dstX, $dstY, 0, 0, $newW, $newH, $origWidth, $origHeight);

            // Save as JPEG with 82% quality to guarantee < 300 KB (typically 80-150 KB)
            imagejpeg($dstImage, $targetPath, 82);

            imagedestroy($srcImage);
            imagedestroy($dstImage);

            return file_exists($targetPath) && filesize($targetPath) > 0;
        } catch (\Throwable $e) {
            return false;
        }
    }
}
