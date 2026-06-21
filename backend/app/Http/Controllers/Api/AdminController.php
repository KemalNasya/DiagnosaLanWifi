<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Gejala;
use App\Models\Penyakit;
use App\Models\Rule;
use App\Models\RiwayatKonsultasi;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    /**
     * Fetch stats dashboard counts.
     */
    public function dashboardStats()
    {
        $totalGejala = Gejala::count();
        $totalPenyakit = Penyakit::count();
        $totalRule = Rule::count();
        $totalKonsultasi = RiwayatKonsultasi::count();

        $recentKonsultasi = RiwayatKonsultasi::orderBy('created_at', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'total_gejala' => $totalGejala,
                'total_penyakit' => $totalPenyakit,
                'total_rule' => $totalRule,
                'total_konsultasi' => $totalKonsultasi,
                'recent_konsultasi' => $recentKonsultasi
            ]
        ]);
    }

    // ==========================================
    // GEJALA CRUD
    // ==========================================

    public function indexGejala()
    {
        return response()->json([
            'success' => true,
            'data' => Gejala::orderBy('kode_gejala', 'asc')->get()
        ]);
    }

    public function storeGejala(Request $request)
    {
        $request->validate([
            'kode_gejala' => 'required|string|unique:gejalas,kode_gejala',
            'nama_gejala' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
        ]);

        $gejala = Gejala::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Gejala berhasil ditambahkan.',
            'data' => $gejala
        ], 201);
    }

    public function updateGejala(Request $request, $id)
    {
        $gejala = Gejala::findOrFail($id);

        $request->validate([
            'kode_gejala' => 'required|string|unique:gejalas,kode_gejala,' . $id,
            'nama_gejala' => 'required|string|max:255',
            'deskripsi' => 'nullable|string',
        ]);

        $gejala->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Gejala berhasil diubah.',
            'data' => $gejala
        ]);
    }

    public function destroyGejala($id)
    {
        $gejala = Gejala::findOrFail($id);
        $gejala->delete();

        return response()->json([
            'success' => true,
            'message' => 'Gejala berhasil dihapus.'
        ]);
    }

    // ==========================================
    // PENYAKIT CRUD
    // ==========================================

    public function indexPenyakit()
    {
        return response()->json([
            'success' => true,
            'data' => Penyakit::orderBy('kode_penyakit', 'asc')->get()
        ]);
    }

    public function storePenyakit(Request $request)
    {
        $request->validate([
            'kode_penyakit' => 'required|string|unique:penyakits,kode_penyakit',
            'nama_penyakit' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'solusi' => 'required|string',
        ]);

        $penyakit = Penyakit::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Penyakit/Kerusakan berhasil ditambahkan.',
            'data' => $penyakit
        ], 201);
    }

    public function updatePenyakit(Request $request, $id)
    {
        $penyakit = Penyakit::findOrFail($id);

        $request->validate([
            'kode_penyakit' => 'required|string|unique:penyakits,kode_penyakit,' . $id,
            'nama_penyakit' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'solusi' => 'required|string',
        ]);

        $penyakit->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Penyakit/Kerusakan berhasil diubah.',
            'data' => $penyakit
        ]);
    }

    public function destroyPenyakit($id)
    {
        $penyakit = Penyakit::findOrFail($id);
        $penyakit->delete();

        return response()->json([
            'success' => true,
            'message' => 'Penyakit/Kerusakan berhasil dihapus.'
        ]);
    }

    // ==========================================
    // RULE CRUD
    // ==========================================

    public function indexRule()
    {
        $rules = Rule::with(['penyakit', 'gejala'])->get();
        return response()->json([
            'success' => true,
            'data' => $rules
        ]);
    }

    public function storeRule(Request $request)
    {
        $request->validate([
            'kode_penyakit' => 'required|string|exists:penyakits,kode_penyakit',
            'kode_gejala' => 'required|string|exists:gejalas,kode_gejala',
        ]);

        // Prevent duplicate rule mappings
        $exists = Rule::where('kode_penyakit', $request->kode_penyakit)
            ->where('kode_gejala', $request->kode_gejala)
            ->exists();

        if ($exists) {
            return response()->json([
                'success' => false,
                'message' => 'Aturan (rule) ini sudah terdaftar.'
            ], 400);
        }

        $rule = Rule::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Aturan berhasil ditambahkan.',
            'data' => $rule
        ], 201);
    }

    public function destroyRule($id)
    {
        $rule = Rule::findOrFail($id);
        $rule->delete();

        return response()->json([
            'success' => true,
            'message' => 'Aturan berhasil dihapus.'
        ]);
    }

    /**
     * Batch synchronizes symptoms for a specific disease.
     */
    public function syncRules(Request $request)
    {
        $request->validate([
            'kode_penyakit' => 'required|string|exists:penyakits,kode_penyakit',
            'gejala_codes' => 'present|array',
            'gejala_codes.*' => 'string|exists:gejalas,kode_gejala',
        ]);

        $kodePenyakit = $request->kode_penyakit;
        $gejalaCodes = $request->gejala_codes;

        // Clear existing mappings
        Rule::where('kode_penyakit', $kodePenyakit)->delete();

        // Create new mappings
        $created = [];
        foreach ($gejalaCodes as $code) {
            $created[] = Rule::create([
                'kode_penyakit' => $kodePenyakit,
                'kode_gejala' => $code
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Aturan basis pengetahuan berhasil disinkronisasi.',
            'data' => $created
        ]);
    }
}
