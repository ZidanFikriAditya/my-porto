@extends('errors.layout')

@section('code', '500')
@section('title', 'Server error!')
@section('message', 'Something went wrong on our end while processing your request. Please check back shortly or return to the homepage.')

@section('action-button')
    <a href="/" class="btn-action">Go Homepage</a>
@endsection
