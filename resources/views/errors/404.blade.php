@extends('errors.layout')

@section('code', '404')
@section('title', 'Page not found!')
@section('message', "Oops! It looks like the page you're trying to reach is not available. Please check the URL or return to the homepage.")

@section('action-button')
    <a href="/" class="btn-action">Go Homepage</a>
@endsection
