<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\Http;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
        ]);

        $user = User::create($request->only('name', 'email', 'password'));

        return response()->json([
            'message' => 'Register berhasil',
            'user' => $user
        ]);
    }

public function login(Request $request)
{
    // ✅ validasi captcha
    $response = Http::asForm()->post('https://www.google.com/recaptcha/api/siteverify', [
        'secret' => '6Le9LZYsAAAAAJMu4rvh6SgQ7vzl3hwc_JG_F3jO',
        'response' => $request->captcha,
    ]);

    if (!$response->json()['success']) {
        return response()->json(['message' => 'Captcha tidak valid'], 400);
    }

    // login biasa
    if (!Auth::attempt($request->only('email', 'password'))) {
        return response()->json(['message' => 'Login gagal'], 401);
    }

    $user = User::where('email', $request->email)->first();

    $token = $user->createToken('token')->plainTextToken;

    return response()->json([
        'message' => 'Login berhasil',
        'user' => $user,
        'token' => $token
    ]);
}

    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json(['message' => 'Logout berhasil']);
    }
}