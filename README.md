# Laravel 10 + React + Inertia.js + Tailwind CSS - Complete Setup Guide

A complete guide to set up a modern web application using Laravel 10, React, Inertia.js, and Tailwind CSS.

## Prerequisites

-   PHP >= 8.1
-   Composer
-   Node.js >= 16
-   NPM or Yarn

## Step-by-Step Installation

### 1. Create New Laravel 10 Project

```bash
composer create-project laravel/laravel:^10.0 my-app
cd my-app
```

### 2. Install Inertia Server-Side

```bash
composer require inertiajs/inertia-laravel
```

### 3. Create Root Blade Template

Create `resources/views/app.blade.php`:

```blade
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    @inertiaHead
  </head>
  <body>
    @inertia
  </body>
</html>
```

### 4. Setup Inertia Middleware

Publish the Inertia middleware:

```bash
php artisan inertia:middleware
```

This creates `app/Http/Middleware/HandleInertiaRequests.php`

Register it in `app/Http/Kernel.php`:

```php
<?php

namespace App\Http;

use Illuminate\Foundation\Http\Kernel as HttpKernel;

class Kernel extends HttpKernel
{
    protected $middlewareGroups = [
        'web' => [
            \App\Http\Middleware\EncryptCookies::class,
            \Illuminate\Cookie\Middleware\AddQueuedCookiesToResponse::class,
            \Illuminate\Session\Middleware\StartSession::class,
            \Illuminate\View\Middleware\ShareErrorsFromSession::class,
            \App\Http\Middleware\VerifyCsrfToken::class,
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
            \App\Http\Middleware\HandleInertiaRequests::class, // Add this line
        ],

        'api' => [
            \Illuminate\Routing\Middleware\ThrottleRequests::class.':api',
            \Illuminate\Routing\Middleware\SubstituteBindings::class,
        ],
    ];
}
```

### 5. Update HandleInertiaRequests Middleware

Edit `app/Http/Middleware/HandleInertiaRequests.php`:

```php
<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'message' => fn () => $request->session()->get('message'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ]);
    }
}
```

### 6. Install React and Inertia Client-Side

```bash
npm install @inertiajs/react react react-dom
npm install -D @vitejs/plugin-react
```

### 7. Install Tailwind CSS

```bash
npm install -D tailwindcss@^3 postcss autoprefixer
npx tailwindcss init -p
```

**Note:** If `npx tailwindcss init -p` doesn't work, create the files manually:

**Create `tailwind.config.js`:**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/**/*.jsx",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};
```

**Create `postcss.config.js`:**

```javascript
export default {
    plugins: {
        tailwindcss: {},
        autoprefixer: {},
    },
};
```

### 8. Create Tailwind CSS File

Create `resources/css/app.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 9. Configure Vite

Update `vite.config.js`:

```javascript
import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [
        laravel({
            input: ["resources/css/app.css", "resources/js/app.jsx"],
            refresh: true,
        }),
        react(),
    ],
});
```

### 10. Create React App Entry Point

Delete `resources/js/app.js` and create `resources/js/app.jsx`:

```jsx
import "../css/app.css";
import "./bootstrap";
import { createRoot } from "react-dom/client";
import { createInertiaApp } from "@inertiajs/react";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";

const appName =
    window.document.getElementsByTagName("title")[0]?.innerText || "Laravel";

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob("./Pages/**/*.jsx")
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        color: "#4B5563",
    },
});
```

### 11. Create Pages Directory and Components

Create the directory:

```bash
mkdir resources/js/Pages
```

**Create `resources/js/Pages/Welcome.jsx`:**

```jsx
import { Head, Link } from "@inertiajs/react";

export default function Welcome({ name }) {
    return (
        <>
            <Head title="Welcome" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                            Welcome to Laravel + React + Inertia!
                        </h1>
                        <p className="text-xl text-gray-600 mb-6">
                            Hello,{" "}
                            <span className="text-indigo-600 font-semibold">
                                {name}
                            </span>
                            !
                        </p>

                        <div className="space-y-4">
                            <Link
                                href="/about"
                                className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition duration-200"
                            >
                                Go to About Page
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-block ml-4 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition duration-200"
                            >
                                Contact Us
                            </Link>

                            <Link
                                href="/test"
                                className="inline-block ml-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition duration-200"
                            >
                                Test Page
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
```

**Create `resources/js/Pages/About.jsx`:**

```jsx
import { Head, Link } from "@inertiajs/react";

export default function About() {
    return (
        <>
            <Head title="About" />

            <div className="min-h-screen bg-gray-100">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                            About Us
                        </h1>
                        <p className="text-lg text-gray-600 mb-6">
                            This is the about page built with Inertia.js and
                            styled with Tailwind CSS.
                        </p>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                            <p className="text-blue-700">
                                Tailwind CSS is working perfectly! 🎨
                            </p>
                        </div>

                        <Link
                            href="/"
                            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
```

**Create `resources/js/Pages/Contact.jsx`:**

```jsx
import { Head, Link, useForm } from "@inertiajs/react";

export default function Contact({ flash }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        message: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post("/contact");
    };

    return (
        <>
            <Head title="Contact" />

            <div className="min-h-screen bg-gray-100 py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-6">
                            Contact Us
                        </h1>

                        {flash?.message && (
                            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                                {flash.message}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                                {errors.name && (
                                    <div className="mt-1 text-sm text-red-600">
                                        {errors.name}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                                {errors.email && (
                                    <div className="mt-1 text-sm text-red-600">
                                        {errors.email}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    value={data.message}
                                    onChange={(e) =>
                                        setData("message", e.target.value)
                                    }
                                    rows="4"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                />
                                {errors.message && (
                                    <div className="mt-1 text-sm text-red-600">
                                        {errors.message}
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-between">
                                <Link
                                    href="/"
                                    className="text-gray-600 hover:text-gray-800"
                                >
                                    ← Back
                                </Link>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                                >
                                    {processing ? "Sending..." : "Send Message"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
```

**Create `resources/js/Pages/Test.jsx`:**

```jsx
import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function Test({ serverMessage }) {
    const [count, setCount] = useState(0);

    return (
        <>
            <Head title="Test Page" />

            <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500">
                <div className="container mx-auto px-4 py-16">
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="bg-white rounded-lg shadow-2xl p-8 mb-6">
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">
                                🚀 Everything is Working!
                            </h1>
                            <p className="text-gray-600">
                                Let's test all the components of your stack
                            </p>
                        </div>

                        {/* Laravel Test */}
                        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-green-600 mb-3 flex items-center">
                                ✅ Laravel
                            </h2>
                            <p className="text-gray-700">
                                Message from Laravel:{" "}
                                <span className="font-semibold text-green-600">
                                    {serverMessage}
                                </span>
                            </p>
                        </div>

                        {/* React Test */}
                        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-blue-600 mb-3 flex items-center">
                                ✅ React
                            </h2>
                            <p className="text-gray-700 mb-4">
                                React state management is working! Click the
                                button:
                            </p>
                            <button
                                onClick={() => setCount(count + 1)}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 transform hover:scale-105"
                            >
                                Count: {count}
                            </button>
                        </div>

                        {/* Inertia Test */}
                        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-indigo-600 mb-3 flex items-center">
                                ✅ Inertia.js
                            </h2>
                            <p className="text-gray-700 mb-4">
                                Navigation without page reload:
                            </p>
                            <div className="space-x-4">
                                <Link
                                    href="/"
                                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                                >
                                    Go Home
                                </Link>
                                <Link
                                    href="/about"
                                    className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                                >
                                    Go About
                                </Link>
                                <Link
                                    href="/test"
                                    className="inline-block bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition duration-200"
                                >
                                    Reload Test
                                </Link>
                            </div>
                        </div>

                        {/* Tailwind Test */}
                        <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg shadow-lg p-6 mb-6">
                            <h2 className="text-2xl font-bold text-white mb-3 flex items-center">
                                ✅ Tailwind CSS
                            </h2>
                            <p className="text-white mb-4">
                                Gradients, hover effects, responsive design -
                                all working!
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded p-4 text-white text-center hover:bg-opacity-30 transition">
                                    <div className="text-3xl mb-2">🎨</div>
                                    <div className="font-semibold">Colors</div>
                                </div>
                                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded p-4 text-white text-center hover:bg-opacity-30 transition">
                                    <div className="text-3xl mb-2">📱</div>
                                    <div className="font-semibold">
                                        Responsive
                                    </div>
                                </div>
                                <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded p-4 text-white text-center hover:bg-opacity-30 transition">
                                    <div className="text-3xl mb-2">✨</div>
                                    <div className="font-semibold">Effects</div>
                                </div>
                            </div>
                        </div>

                        {/* Success Message */}
                        <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                            <div className="flex items-center">
                                <div className="text-4xl mr-4">🎉</div>
                                <div>
                                    <h3 className="text-xl font-bold text-green-800 mb-1">
                                        Congratulations!
                                    </h3>
                                    <p className="text-green-700">
                                        Your Laravel 10 + React + Inertia.js +
                                        Tailwind CSS stack is fully operational!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
```

### 12. Create Routes

Update `routes/web.php`:

```php
<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'name' => 'World'
    ]);
});

Route::get('/about', function () {
    return Inertia::render('About');
});

Route::get('/contact', function () {
    return Inertia::render('Contact');
});

Route::post('/contact', function (Request $request) {
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email',
        'message' => 'required|string',
    ]);

    // Handle the form submission here
    // For example: send email, save to database, etc.

    return redirect()->back()->with('message', 'Thanks for contacting us!');
});

Route::get('/test', function () {
    return Inertia::render('Test', [
        'serverMessage' => 'Laravel is working! Data passed from server at ' . now()->format('H:i:s')
    ]);
});
```

### 13. Run Development Servers

Open **two terminal windows**:

**Terminal 1** - Start Laravel:

```bash
php artisan serve
```

**Terminal 2** - Start Vite:

```bash
npm run dev
```

### 14. Test Your Application

Visit the following URLs:

-   Home: `http://localhost:8000`
-   About: `http://localhost:8000/about`
-   Contact: `http://localhost:8000/contact`
-   Test: `http://localhost:8000/test`

## Troubleshooting

### PostCSS/Tailwind Error

If you see an error about `@tailwindcss/postcss`, make sure you installed Tailwind v3:

```bash
npm uninstall tailwindcss
npm install -D tailwindcss@^3 postcss autoprefixer
```

### NPX Command Not Working

If `npx tailwindcss init -p` doesn't work, create the config files manually as shown in step 7.

### Clear Cache

If you encounter issues:

```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Restart dev server
npm run dev
```

On Windows:

```bash
npm cache clean --force
rmdir /s node_modules
del package-lock.json
npm install
npm run dev
```

## Project Structure

```
my-app/
├── app/
│   └── Http/
│       ├── Kernel.php (middleware registration)
│       └── Middleware/
│           └── HandleInertiaRequests.php
├── resources/
│   ├── css/
│   │   └── app.css (Tailwind directives)
│   ├── js/
│   │   ├── app.jsx (React entry point)
│   │   └── Pages/ (React components)
│   │       ├── Welcome.jsx
│   │       ├── About.jsx
│   │       ├── Contact.jsx
│   │       └── Test.jsx
│   └── views/
│       └── app.blade.php (root template)
├── routes/
│   └── web.php
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## Key Concepts

### Inertia Links

Use `<Link>` component for navigation without page reload:

```jsx
import { Link } from "@inertiajs/react";

<Link href="/about">About</Link>;
```

### Inertia Forms

Use `useForm` hook for easy form handling:

```jsx
import { useForm } from "@inertiajs/react";

const { data, setData, post, processing, errors } = useForm({
    name: "",
    email: "",
});
```

### Passing Data from Laravel

```php
return Inertia::render('ComponentName', [
    'prop1' => 'value1',
    'prop2' => 'value2',
]);
```

### Shared Data

Edit `HandleInertiaRequests.php` to share data across all pages:

```php
public function share(Request $request): array
{
    return array_merge(parent::share($request), [
        'auth' => [
            'user' => $request->user(),
        ],
    ]);
}
```

## Optional: Add Tailwind Forms Plugin

For better form styling:

```bash
npm install -D @tailwindcss/forms
```

Update `tailwind.config.js`:

```javascript
export default {
    // ... other config
    plugins: [require("@tailwindcss/forms")],
};
```

## Production Build

When ready for production:

```bash
npm run build
php artisan optimize
```

## License

This is a setup guide. Your project license depends on your choice.

## Resources

-   [Laravel Documentation](https://laravel.com/docs)
-   [Inertia.js Documentation](https://inertiajs.com/)
-   [React Documentation](https://react.dev/)
-   [Tailwind CSS Documentation](https://tailwindcss.com/)

---

**Happy Coding! 🚀**
