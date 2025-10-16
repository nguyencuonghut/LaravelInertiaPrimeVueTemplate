<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Role;
use App\Models\Permission;
use App\Http\Resources\RoleResource;
use App\Http\Resources\PermissionResource;
use App\Http\Requests\StoreRoleRequest;
use App\Http\Requests\UpdateRoleRequest;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $roles = RoleResource::collection(
            Role::with('permissions')->withCount(['permissions', 'users'])->latest()->get()
        )->resolve();

        $permissions = PermissionResource::collection(
            Permission::all()
        )->resolve();

        return inertia('RoleIndex', compact('roles', 'permissions'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $permissions = PermissionResource::collection(
            Permission::all()
        )->resolve();

        return inertia('RoleCreate', compact('permissions'));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRoleRequest $request)
    {
        $validated = $request->validated();

        $role = Role::create(['name' => $validated['name']]);

        if (isset($validated['permissions'])) {
            $role->syncPermissions($validated['permissions']);
        }

        activity()
            ->performedOn($role)
            ->causedBy(Auth::user())
            ->log('Created role: ' . $role->name);

        return redirect()->route('roles.index')->with([
            'message' => 'roles.createSuccess',
            'type' => 'success'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Role $role)
    {
        $role->load('permissions', 'users');

        return inertia('RoleShow', [
            'role' => new RoleResource($role),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Role $role)
    {
        $role->load('permissions');

        $permissions = PermissionResource::collection(
            Permission::all()
        )->resolve();

        return inertia('RoleEdit', [
            'role' => new RoleResource($role),
            'permissions' => $permissions,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateRoleRequest $request, Role $role)
    {
        $validated = $request->validated();

        $role->update(['name' => $validated['name']]);

        if (isset($validated['permissions'])) {
            $role->syncPermissions($validated['permissions']);
        }

        activity()
            ->performedOn($role)
            ->causedBy(Auth::user())
            ->log('Updated role: ' . $role->name);

        return redirect()->route('roles.index')->with([
            'message' => 'roles.updateSuccess',
            'type' => 'success'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Role $role)
    {
        // Prevent deleting system roles
        $systemRoles = ['Super Admin', 'Admin'];
        if (in_array($role->name, $systemRoles)) {
            return redirect()->route('roles.index')->with([
                'message' => 'Không thể xóa vai trò hệ thống!',
                'type' => 'error'
            ]);
        }

        $roleName = $role->name;
        $role->delete();

        activity()
            ->causedBy(Auth::user())
            ->log('Deleted role: ' . $roleName);

        return redirect()->route('roles.index')->with([
            'message' => 'Xóa vai trò thành công!',
            'type' => 'success'
        ]);
    }

    /**
     * Remove multiple resources from storage.
     */
    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:roles,id'
        ]);

        // Prevent deleting system roles
        $systemRoles = ['Super Admin', 'Admin'];
        $rolesToDelete = Role::whereIn('id', $request->ids)
            ->whereNotIn('name', $systemRoles)
            ->get();

        if ($rolesToDelete->isEmpty()) {
            return redirect()->route('roles.index')->with([
                'message' => 'Không thể xóa vai trò hệ thống!',
                'type' => 'error'
            ]);
        }

        foreach ($rolesToDelete as $role) {
            activity()
                ->causedBy(Auth::user())
                ->log('Bulk deleted role: ' . $role->name);
        }

        $rolesToDelete->each->delete();

        return redirect()->route('roles.index')->with([
            'message' => 'Xóa các vai trò thành công!',
            'type' => 'success'
        ]);
    }
}
