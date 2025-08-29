<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\AiGeneration
 *
 * @property int $id
 * @property int $user_id
 * @property string $type
 * @property array $input_data
 * @property string $generated_content
 * @property int $tokens_used
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\User $user
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration query()
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration whereType($value)
 * @method static \Illuminate\Database\Eloquent\Builder|AiGeneration whereUserId($value)
 * @method static \Database\Factories\AiGenerationFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class AiGeneration extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'type',
        'input_data',
        'generated_content',
        'tokens_used',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'input_data' => 'array',
        'tokens_used' => 'integer',
    ];

    /**
     * Get the user that owns the AI generation.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}