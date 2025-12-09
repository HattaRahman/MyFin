<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::get('/', function () {
    return redirect()->away('https://www.figma.com/proto/jCFnPZv0gJMcJTCDrD7DDy/MyFin-Sistem-Kewangan-Bersepadu?node-id=72-2226&m=dev&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=72%3A2226');
});
