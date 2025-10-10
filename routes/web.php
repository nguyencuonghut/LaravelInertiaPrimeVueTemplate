<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\LoginController;

/*** Login Routes ***/
Route::group(['middleware' => 'guest'], function () {
    Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
    Route::post('/login', [LoginController::class, 'login'])->name('login.attempt');
});

/*** Authenticated Routes ***/
Route::group(['middleware' => 'auth'], function () {
    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
});


Route::group(['middleware' => 'auth'], function () {
    Route::get('/', function () {
        return Inertia::render('Home');
    });

    Route::get('/debug', function () {
        return Inertia::render('Debug');
    });

    Route::post('/debug', function () {
        // Thêm flash message để test
        session()->flash('success', 'Test success message from POST');
        session()->flash('error', 'Test error message from POST');

        return redirect('/debug');
    });
});
