<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\LoginController;

/*** Login Routes ***/

Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');

/*** Home Routes ***/
Route::get('/', function () {
    return Inertia::render('Home');
});
