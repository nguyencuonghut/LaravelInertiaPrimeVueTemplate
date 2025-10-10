<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    public function showLoginForm(Request $request)
    {
        // Set locale from session
        $locale = $request->session()->get('locale', config('app.locale', 'vi'));
        app()->setLocale($locale);

        return inertia('Auth/Login');
    }

    public function login(Request $request)
    {
        // Set locale if provided in request or from session
        $locale = $request->input('locale') ?: $request->session()->get('locale', config('app.locale', 'vi'));
        if (in_array($locale, ['vi', 'en'])) {
            $request->session()->put('locale', $locale);
            app()->setLocale($locale);
        }

        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ], [
            'email.required' => __('validation.emailRequired'),
            'email.email' => __('validation.email'),
            'password.required' => __('validation.passwordRequired'),
        ]);

        // Set locale if provided (legacy logic - can be removed now)
        if ($request->has('locale') && in_array($request->locale, ['vi', 'en'])) {
            $request->session()->put('locale', $request->locale);
            app()->setLocale($request->locale);
        }

        if (Auth::attempt($credentials, $request->boolean('remember'))) {
            $request->session()->regenerate();

            return redirect()->intended('/')->with('success', __('auth.loginSuccess'));
        }

        return back()->withErrors([
            'email' => __('validation.invalidCredentials'),
        ])->withInput()->with('error', __('auth.loginFailed'));
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login')->with('success', __('auth.logoutSuccess'));
    }
}
