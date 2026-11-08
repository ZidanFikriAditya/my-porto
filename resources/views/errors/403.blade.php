@extends('errors.layout')

@section('code', '403')
@section('title', 'Access restricted!')
@section('message', 'You do not have permission to view this resource. Please return to the homepage or contact the administrator.')

@section('action-button')
    <a href="/" class="btn-action">Go Homepage</a>
@endsection
