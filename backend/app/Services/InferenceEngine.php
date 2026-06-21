<?php

namespace App\Services;

use App\Models\Penyakit;
use App\Models\Gejala;

class InferenceEngine
{
    /**
     * Diagnose network issue based on input symptoms.
     *
     * @param array $selectedSymptomCodes Array of selected symptom codes (e.g. ['G01', 'G02'])
     * @return array
     */
    public function diagnose(array $selectedSymptomCodes): array
    {
        if (empty($selectedSymptomCodes)) {
            return [
                'success' => false,
                'message' => 'Silakan pilih minimal satu gejala untuk melakukan diagnosa.',
                'results' => [],
                'diagnosa_utama' => null
            ];
        }

        // Fetch all diseases with their mapped symptoms
        $penyakits = Penyakit::with('gejalas')->get();
        $results = [];

        foreach ($penyakits as $penyakit) {
            // Get required symptom codes for this disease
            $requiredSymptomCodes = $penyakit->gejalas->pluck('kode_gejala')->toArray();
            $totalRequired = count($requiredSymptomCodes);

            if ($totalRequired === 0) {
                continue;
            }

            // Find matching symptoms: intersection of selected and required
            $matchedSymptoms = array_intersect($selectedSymptomCodes, $requiredSymptomCodes);
            $matchedCount = count($matchedSymptoms);

            // Compute match percentage: (matched / required) * 100
            $percentage = ($matchedCount / $totalRequired) * 100;

            // Fetch the details of matching symptoms
            $matchedGejalaDetails = $penyakit->gejalas->filter(function($gejala) use ($matchedSymptoms) {
                return in_array($gejala->kode_gejala, $matchedSymptoms);
            })->map(function($gejala) {
                return [
                    'kode_gejala' => $gejala->kode_gejala,
                    'nama_gejala' => $gejala->nama_gejala,
                ];
            })->values()->toArray();

            $results[] = [
                'kode_penyakit' => $penyakit->kode_penyakit,
                'nama_penyakit' => $penyakit->nama_penyakit,
                'deskripsi' => $penyakit->deskripsi,
                'solusi' => $penyakit->solusi,
                'total_gejala_penyakit' => $totalRequired,
                'total_gejala_cocok' => $matchedCount,
                'gejala_cocok' => $matchedGejalaDetails,
                'persentase' => round($percentage, 2),
            ];
        }

        // Sort results by match percentage descending
        usort($results, function($a, $b) {
            return $b['persentase'] <=> $a['persentase'];
        });

        // Filter out 0% matches to return only relevant possibilities
        $relevantResults = array_filter($results, function($r) {
            return $r['persentase'] > 0;
        });
        $relevantResults = array_values($relevantResults);

        $diagnosaUtama = null;
        if (!empty($relevantResults)) {
            $diagnosaUtama = $relevantResults[0];
        }

        return [
            'success' => true,
            'results' => $relevantResults,
            'diagnosa_utama' => $diagnosaUtama
        ];
    }
}
