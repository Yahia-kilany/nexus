import { UserProfile } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account and workspace preferences.</p>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <UserProfile routing="hash" />
      </div>
    </div>
  );
}
