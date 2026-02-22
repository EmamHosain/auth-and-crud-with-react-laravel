<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class ProductController extends Controller
{
    /**
     * GET /api/products
     */
    public function index()
    {
        try {
            $products = Product::latest()->paginate(5);
            return response()->json([
                'success' => true,
                'data' => ProductResource::collection($products),
                'meta' => [
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                    'per_page' => $products->perPage(),
                    'total' => $products->total(),
                ],
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'success' => false,
                'message' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * POST /api/products
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'   => 'required|string|max:255',
            'price'  => 'required|numeric|min:0',
            'image'  => 'required|image|mimes:jpg,jpeg,png,webp|max:2048',
            'status' => 'required|in:0,1',
        ]);

        try {
            /** IMAGE UPLOAD → public/uploads/products */
            $imageName = time() . '.' . $request->image->extension();
            $request->image->move(public_path('uploads/products'), $imageName);

            $product = Product::create([
                'name'   => $request->name,
                'price'  => $request->price,
                'image'  => 'uploads/products/' . $imageName,
                'status' => $request->status,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Product created successfully',
                'product' => new ProductResource($product),
            ], 201);
        } catch (\Throwable $th) {
            return response()->json([
                'success' => false,
                'message' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * GET /api/products/{id}/edit
     */
    public function edit($id)
    {
        try {
            $product = Product::findOrFail($id);

            return response()->json([
                'success' => true,
                'product' => new ProductResource($product),
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'success' => false,
                'product' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * PUT /api/products/{id}
     */
    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $request->validate([
            'name'   => 'required|string|max:255',
            'price'  => 'required|numeric|min:0',
            'image'  => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'status' => 'nullable|boolean',
        ]);

        try {
            /** IMAGE UPDATE */
            if ($request->hasFile('image')) {
                if (File::exists(public_path($product->image))) {
                    File::delete(public_path($product->image));
                }

                $imageName = time() . '.' . $request->image->extension();
                $request->image->move(public_path('uploads/products'), $imageName);
                $product->image = 'uploads/products/' . $imageName;
            }

            $product->update([
                'name'   => $request->name,
                'price'  => $request->price,
                'status' => $request->status,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Product updated successfully',
                'product' => new ProductResource($product),
            ]);
        } catch (\Throwable $th) {
            return response()->json([
                'success' => false,
                'message' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * DELETE /api/products/{id}
     */
    public function delete($id)
    {
        try {
            $product = Product::findOrFail($id);

            if (File::exists(public_path($product->image))) {
                File::delete(public_path($product->image));
            }

            $product->delete();

            return response()->json([
                'success' => true,
                'message' => 'Product deleted successfully',
            ], 204);
        } catch (\Throwable $th) {
            return response()->json([
                'success' => false,
                'message' => $th->getMessage()
            ], 500);
        }
    }
}
