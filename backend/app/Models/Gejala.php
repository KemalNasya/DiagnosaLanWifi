<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gejala extends Model
{
    use HasFactory;

    protected $fillable = [
        'kode_gejala',
        'nama_gejala',
        'deskripsi',
    ];

    public function penyakits()
    {
        return $this->belongsToMany(
            Penyakit::class,
            'rules',
            'kode_gejala',
            'kode_penyakit',
            'kode_gejala',
            'kode_penyakit'
        );
    }
}
