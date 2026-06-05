<?php

use Illuminate\Support\Facades\Route;

// Storefront SPA catch-all — Vue Router handles all frontend routing
Route::get('/{any}', function () {
    return response()->json(['message' => 'FreshBasket API — use /api/v1/ endpoints.']);
})->where('any', '.*');
