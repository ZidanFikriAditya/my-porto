@extends('errors.layout')

@section('code', '503')
@section('title', 'Service unavailable!')
@section('message', 'The portfolio is temporarily offline for routine updates. Please check back in a few moments.')

@section('action-button')
    <button type="button" onclick="window.location.reload();" class="btn-action">Try Again</button>
@endsection
