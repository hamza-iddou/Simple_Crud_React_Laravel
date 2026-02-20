<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;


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

    $imageName = Str::random() . "." . $request->image->getClientOriginalExtension();

    Storage::disk('public')->putFileAs('product/image', $request->image, $imageName);

    Product::create([
        'title' => $request->title,
        'descreption' => $request->descreption,
        'image' => $imageName
    ]);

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
        'image' => 'nullable|image'
    ]);

    $product->title = $request->title;
    $product->descreption = $request->descreption;

    if ($request->hasFile('image')) {

        // delete old image
        if ($product->image && Storage::disk('public')->exists("product/image/{$product->image}")) {
            Storage::disk('public')->delete("product/image/{$product->image}");
        }

        // store new image
        $imageName = Str::random() . "." . $request->image->getClientOriginalExtension();

        Storage::disk('public')->putFileAs('product/image', $request->image, $imageName);

        $product->image = $imageName;
    }

    $product->save();

    return response()->json([
        'message' => 'Item updated successfully'
    ]);
}


    public function destroy(Product $product)
{
    if ($product->image && Storage::disk('public')->exists("product/image/{$product->image}")) {
        Storage::disk('public')->delete("product/image/{$product->image}");
    }

    $product->delete();

    return response()->json([
        'message' => 'Item deleted successfully'
    ]);
}
}
