<?php

use function Pest\Laravel\get;

it('displays the home page', function () {
    get('/')->assertSuccessful();
});

it('displays the catalog page', function () {
    get('/catalog')->assertSuccessful();
});

it('displays the cart page', function () {
    get('/cart')->assertSuccessful();
});

it('displays the contacts page', function () {
    get('/contacts')->assertSuccessful();
});

it('displays the about page', function () {
    get('/about')->assertSuccessful();
});

it('displays the delivery page', function () {
    get('/delivery')->assertSuccessful();
});

it('displays the sales page', function () {
    get('/sales')->assertSuccessful();
});
