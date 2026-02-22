<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Requests\auth\LoginRequest;
use Illuminate\Support\Facades\Auth;
use App\Http\Requests\auth\RegisterRequest;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Symfony\Component\HttpFoundation\Response;
use Illuminate\Http\JsonResponse;
use Illuminate\Testing\Fluent\Concerns\Has;

class UserAuthController extends Controller
{

    public function getAuthUserWithToken(Request $request): JsonResponse
    {
        try {
            $user = auth()->user();
            return response()->json([
                'user' => $user,
                'success' => true,
                'token' => $request->bearerToken()
            ], Response::HTTP_OK);
        } catch (\Throwable $th) {
            return response()->json([
                'success' => false,
                'message' => $th->getMessage(),
                'status code' => $th->getCode()
            ], Response::HTTP_BAD_REQUEST);
        }
    }

    public function register(RegisterRequest $request)
    {
        // Validate the incoming request using the rules in RegisterRequest
        $validatedData = $request->validated();
        // Create a new user
        $user = User::create([
            'name' => $validatedData['name'],
            'email' => $validatedData['email'],
            'password' => Hash::make($validatedData['password']),
        ]);

        Auth::login($user);
        $token = $user->createToken('auth_token')->plainTextToken;

        // Return a response with the created user and access token
        return response()->json([
            'user' => $user,
            'token' => $token,
            'token_type' => 'Bearer',
            'message' => 'Register successful',
        ]);
    }


    public function login(LoginRequest $loginRequest)
    {

        // Validate the incoming request using the rules in LoginRequest
        $credentials = $loginRequest->validated();


        // Attempt to log in the user
        if (!Auth::attempt($credentials)) {
            return response()->json([
                'message' => 'Invalid email or password',
            ], 401);
        }

        // 3️⃣ Authentication successful
        $user = Auth::user();

        // 4️⃣ Create a Sanctum token for SPA / React
        $token = $user->createToken('auth_token')->plainTextToken;

        // 5️⃣ Return user info + token
        return response()->json([
            'user' => $user,
            'token' => $token,
            'token_type' => 'Bearer',
            'message' => 'Login successful',
        ]);
    }


    public function logout(Request $request)
    {
        // Get the authenticated user
        $user = Auth::user();

        // Revoke the token that was used to authenticate the current request
        $user->tokens()->delete();

        // Return a response indicating the user has been logged out
        return response()->json([
            'message' => 'User successfully logged out',
        ], 200);
    }
}
