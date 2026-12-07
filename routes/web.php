<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'accueil')->name('home');
Route::inertia('/chiots', 'chiots/index')->name('chiots.index');
Route::get('/chiots/{slug}', fn (string $slug) => Inertia::render('chiots/fiche', ['slug' => $slug]))->name('chiots.show');
Route::get('/reserver/{slug}', fn (string $slug) => Inertia::render('reserver', ['slug' => $slug]))->name('reserver');
Route::inertia('/elevage', 'elevage')->name('elevage');
Route::inertia('/fonctionnement', 'fonctionnement')->name('fonctionnement');
Route::inertia('/connexion', 'connexion')->name('connexion');
Route::get('/espace/{role}', fn (string $role) => Inertia::render('espace', ['role' => $role]))
    ->whereIn('role', ['client', 'equipe', 'admin'])
    ->name('espace');
