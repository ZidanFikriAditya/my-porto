<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('code') - @yield('title') - ZIDEV</title>
    <link rel="icon" href="/images/zidev-logo.png">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            background-color: #060d21;
            color: #ffffff;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: center;
            padding: 2rem 1rem;
            position: relative;
            overflow-x: hidden;
        }
        .header {
            width: 100%;
            max-width: 896px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 0.75rem;
            color: #64748b;
            position: relative;
            z-index: 10;
        }
        .header a {
            color: #94a3b8;
            text-decoration: none;
            transition: color 0.15s ease;
        }
        .header a:hover {
            color: #ffffff;
        }
        .main-container {
            width: 100%;
            max-width: 576px;
            margin: auto;
            position: relative;
            z-index: 10;
            text-align: center;
            padding: 2rem 0;
        }
        .tag {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 0.375rem;
            background: #0a1638;
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #cbd5e1;
            font-family: monospace;
            font-size: 0.75rem;
            letter-spacing: 0.05em;
        }
        h1 {
            font-size: clamp(1.85rem, 5vw, 2.75rem);
            font-weight: 700;
            margin-top: 1.5rem;
            margin-bottom: 0.75rem;
            letter-spacing: -0.025em;
            color: #ffffff;
        }
        p.subtitle {
            color: #94a3b8;
            font-size: 0.95rem;
            line-height: 1.6;
            max-width: 440px;
            margin-left: auto;
            margin-right: auto;
            margin-bottom: 2rem;
        }
        .btn-action {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 0.65rem 1.5rem;
            border-radius: 0.5rem;
            background: #0c183d;
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #ffffff;
            font-weight: 500;
            font-size: 0.875rem;
            text-decoration: none;
            transition: all 0.2s ease;
            cursor: pointer;
        }
        .btn-action:hover {
            background: #12245c;
        }
        .help-text {
            margin-top: 1.5rem;
            font-size: 0.75rem;
            color: #64748b;
        }
        .help-text a {
            color: #e2e8f0;
            text-underline-offset: 4px;
            text-decoration: underline;
            transition: color 0.15s ease;
        }
        .help-text a:hover {
            color: #ffffff;
        }
        footer {
            position: relative;
            z-index: 10;
            color: #64748b;
            font-size: 0.75rem;
            text-align: center;
        }
        .watermark-left, .watermark-right {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 320px;
            height: 480px;
            pointer-events: none;
            opacity: 0.25;
        }
        .watermark-left { left: 0; }
        .watermark-right { right: 0; transform: translateY(-50%) scaleX(-1); }
        @media (max-width: 640px) {
            .watermark-left, .watermark-right { display: none; }
        }
    </style>
</head>
<body>
    <!-- Geometric framing on the sides matching user screenshot -->
    <svg class="watermark-left" viewBox="0 0 240 480" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,60 80,120 40,240 0,200" fill="#0e2358" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
        <polygon points="80,120 180,180 140,300 40,240" fill="#0b1a44" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
        <polygon points="0,200 40,240 0,360" fill="#081333" stroke="rgba(255,255,255,0.04)" stroke-width="1" />
        <polygon points="40,240 140,300 80,420 0,360" fill="#0c1e4e" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
    </svg>
    <svg class="watermark-right" viewBox="0 0 240 480" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="0,60 80,120 40,240 0,200" fill="#0e2358" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
        <polygon points="80,120 180,180 140,300 40,240" fill="#0b1a44" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
        <polygon points="0,200 40,240 0,360" fill="#081333" stroke="rgba(255,255,255,0.04)" stroke-width="1" />
        <polygon points="40,240 140,300 80,420 0,360" fill="#0c1e4e" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
    </svg>

    <header class="header">
        <a href="/">ZIDEV</a>
        <span>Website Development</span>
    </header>

    <main class="main-container">
        <div class="tag">@yield('code')</div>
        <h1>@yield('title')</h1>
        <p class="subtitle">@yield('message')</p>
        <div>
            @yield('action-button')
        </div>
        <p class="help-text">
            Need help? <a href="/#contact">Contact Us</a>
        </p>
    </main>

    <footer>
        &copy; {{ date('Y') }} ZIDEV. All rights reserved.
    </footer>
</body>
</html>
