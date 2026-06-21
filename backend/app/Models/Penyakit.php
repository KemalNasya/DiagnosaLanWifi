<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Penyakit extends Model
{
    use HasFactory;

    protected $fillable = [
        'kode_penyakit',
        'nama_penyakit',
        'deskripsi',
        'solusi',
    ];

    public function gejalas()
    {
        return $this->belongsToMany(
            Gejala::class,
            'rules',
            'kode_penyakit',
            'kode_gejala',
            'kode_penyakit',
            'kode_gejala'
        );
    }
}
