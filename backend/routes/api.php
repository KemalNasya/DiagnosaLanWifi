<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\KonsultasiController;
use App\Http\Controllers\Api\AdminController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// ==========================================
// Public Routes (no authentication required)
// ==========================================
Route::prefix('auth')->group(function () {
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
});

// Public consultation routes – no login needed
Route::prefix('konsultasi')->group(function () {
    Route::get('gejala', [KonsultasiController::class, 'getGejalaList']);
    Route::post('diagnosa', [KonsultasiController::class, 'diagnosa']);
    Route::get('riwayat', [KonsultasiController::class, 'riwayat']);
    Route::get('riwayat/{id}', [KonsultasiController::class, 'riwayatDetail']);
});

// ==========================================
// Protected Admin Routes (Auth + Admin check)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {

    // Auth profile (admin)
    Route::prefix('auth')->group(function () {
        Route::get('me', [AuthController::class, 'me']);
        Route::post('logout', [AuthController::class, 'logout']);
    });

    Route::middleware('admin')->prefix('admin')->group(function () {
        // Dashboard Stats
        Route::get('dashboard', [AdminController::class, 'dashboardStats']);

        // Gejala CRUD
        Route::get('gejala', [AdminController::class, 'indexGejala']);
        Route::post('gejala', [AdminController::class, 'storeGejala']);
        Route::put('gejala/{id}', [AdminController::class, 'updateGejala']);
        Route::delete('gejala/{id}', [AdminController::class, 'destroyGejala']);

        // Penyakit CRUD
        Route::get('penyakit', [AdminController::class, 'indexPenyakit']);
        Route::post('penyakit', [AdminController::class, 'storePenyakit']);
        Route::put('penyakit/{id}', [AdminController::class, 'updatePenyakit']);
        Route::delete('penyakit/{id}', [AdminController::class, 'destroyPenyakit']);

        // Rule CRUD
        Route::get('rule', [AdminController::class, 'indexRule']);
        Route::post('rule', [AdminController::class, 'storeRule']);
        Route::delete('rule/{id}', [AdminController::class, 'destroyRule']);
        Route::post('rule/sync', [AdminController::class, 'syncRules']);
    });
});

