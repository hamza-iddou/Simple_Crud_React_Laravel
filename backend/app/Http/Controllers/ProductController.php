<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{

    public function index()
    {
        return  Product::select('id', 'title', 'descreption', 'image')->get();
    }



    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'descreption' => 'required',
            'image' => 'required|image'
        ]);
        $imageName = Str::random() . "." . $request->image->getClientOrginalExtension();
        Storage::disk('public')->putFileAs('product/image', $request->image, $imageName);
        Product::create($request->post() + ['image' => $request->image]);
        return response()->json([
            'message' => 'Item added successfully'
        ]);
    }


    public function show(Product $product)
    {
        return response()->json([
            'product' => $product
        ]);
    }




    public function update(Request $request, Product $product)
    {
        $request->validate([
            'title' => 'required',
            'descreption' => 'required',
            'image' => 'nullable'
        ]);

        $product->fill($request->post())->update();

        if ($request->image) {
            $exists = Storage::disk('public')->exists("product/image/{$request->image}");
            if ($exists) {
                Storage::disk('public')->delete("product/image/{$request->image}");
            }
        }



        $imageName = Str::random() . "." . $request->image->getClientOrginalExtension();
        Storage::disk('public')->putFileAs('product/image', $request->image, $imageName);
        $product->image = $imageName;
        $product->save();
        return response()->json([
            'message' => 'Item updated successfully'
        ]);
    }

   
    public function destroy(Product $product)
    {
        if ($product->image) {
            $exists = Storage::disk('public')->exists("product/image/{$request->image}");
            if ($exists) {
                Storage::disk('public')->delete("product/image/{$request->image}");
            }
        }
        $product->delete();
        return response()->json([
            'message' => 'Item deleted successfully'
        ]);
    }
}
