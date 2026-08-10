<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{
    public function index()
    {
        return response()->json(Event::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required',
            'category' => 'required',
            'event_date' => 'required',
            'venue' => 'required',
            'description' => 'required'
        ]);

        $event = Event::create(array_merge($validated, ['registered_count' => 0]));
        return response()->json([
            'message' => 'Event published successfully.',
            'event' => $event
        ], 201);
    }
}
