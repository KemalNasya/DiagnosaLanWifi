<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RiwayatKonsultasi extends Model
{
    use HasFactory;

    protected $fillable = [
        'gejala_dipilih',
        'hasil_diagnosa',
    ];

    protected $casts = [
        'gejala_dipilih' => 'array',
        'hasil_diagnosa' => 'array',
    ];
}
