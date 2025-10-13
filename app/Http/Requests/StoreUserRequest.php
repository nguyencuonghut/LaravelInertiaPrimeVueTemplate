<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.required' => __('users.nameRequired'),
            'name.string' => __('validation.string'),
            'name.max' => __('validation.max.string'),
            'email.required' => __('users.emailRequired'),
            'email.string' => __('validation.string'),
            'email.email' => __('users.emailInvalid'),
            'email.max' => __('validation.max.string'),
            'email.unique' => __('validation.unique'),
            'password.required' => __('users.passwordRequired'),
            'password.string' => __('validation.string'),
            'password.min' => __('users.passwordMin'),
            'password.confirmed' => __('users.passwordConfirmMismatch'),
        ];
    }
}
