<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RiwayatKonsultasi;
use App\Models\Gejala;
use App\Services\InferenceEngine;
use Illuminate\Http\Request;

class KonsultasiController extends Controller
{
    protected $inferenceEngine;

    public function __construct(InferenceEngine $inferenceEngine)
    {
        $this->inferenceEngine = $inferenceEngine;
    }

    /**
     * Get list of all symptoms. (Public – no auth required)
     */
    public function getGejalaList()
    {
        $gejalas = Gejala::orderBy('kode_gejala', 'asc')->get();
        return response()->json([
            'success' => true,
            'data' => $gejalas
        ]);
    }

    /**
     * Run diagnostics and save anonymous history. (Public – no auth required)
     */
    public function diagnosa(Request $request)
    {
        // Support both request param names
        $selectedCodes = $request->input('kode_gejala') ?? $request->input('gejala_dipilih') ?? [];

        if (empty($selectedCodes) || !is_array($selectedCodes)) {
            return response()->json([
                'success' => false,
                'message' => 'Silakan pilih minimal satu gejala untuk melakukan diagnosa.'
            ], 400);
        }

        // Validate that all codes exist in gejalas table
        $validGejalaCount = Gejala::whereIn('kode_gejala', $selectedCodes)->count();
        if ($validGejalaCount !== count(array_unique($selectedCodes))) {
            return response()->json([
                'success' => false,
                'message' => 'Beberapa gejala yang Anda pilih tidak valid.'
            ], 400);
        }

        // Execute inference engine
        $diagnosisResult = $this->inferenceEngine->diagnose($selectedCodes);

        if (!$diagnosisResult['success']) {
            return response()->json([
                'success' => false,
                'message' => $diagnosisResult['message']
            ], 400);
        }

        // Save anonymous history to database (no user_id)
        $riwayat = RiwayatKonsultasi::create([
            'gejala_dipilih' => $selectedCodes,
            'hasil_diagnosa' => $diagnosisResult['results'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Diagnosa berhasil diselesaikan.',
            'riwayat_id' => $riwayat->id,
            'diagnosa_utama' => $diagnosisResult['diagnosa_utama'],
            'semua_kecocokan' => $diagnosisResult['results'],
            'created_at' => $riwayat->created_at,
        ], 201);
    }

    /**
     * Retrieve all anonymous consultation history. (Public – no auth required)
     */
    public function riwayat(Request $request)
    {
        $riwayats = RiwayatKonsultasi::orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $riwayats
        ]);
    }

    /**
     * Retrieve single consultation detail. (Public – no auth required)
     */
    public function riwayatDetail(Request $request, $id)
    {
        $riwayat = RiwayatKonsultasi::findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $riwayat
        ]);
    }
}
