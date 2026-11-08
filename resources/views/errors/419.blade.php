@extends('errors.layout')

@section('code', '419')
@section('title', 'Page expired!')
@section('message', 'Your session has timed out due to inactivity. Please refresh the page or return to the homepage to continue.')

@section('action-button')
    <button type="button" onclick="window.location.reload();" class="btn-action">Refresh Page</button>
@endsection
