import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Layout, Users, Shield } from "lucide-react";

export default async function LandingPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="bg-white min-h-screen">
      <header className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-indigo-600">Nexus</h1>
        <div className="flex gap-4 items-center">
          <Link href="/dashboard" className="text-slate-600 hover:text-slate-900 font-medium">Log in</Link>
          <Link href="/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
            Get Started
          </Link>
        </div>
      </header>

      <main>
        <section className="py-20 px-6 max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Where teams <span className="text-indigo-600">collaborate</span> in real-time.
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-10">
            The all-in-one workspace for your documents. Experience seamless real-time editing, 
            presence tracking, and powerful management tools.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/dashboard" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-200">
              Create your workspace <ArrowRight size={20} />
            </Link>
          </div>
        </section>

        <section className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-6 text-indigo-600">
                <Layout size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Intuitive Editor</h3>
              <p className="text-slate-600">Beautiful rich-text editor with support for blocks, formatting, and auto-save.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-600">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Sync</h3>
              <p className="text-slate-600">See live cursors and online members. No more version conflicts, ever.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Auth</h3>
              <p className="text-slate-600">Enterprise-grade security powered by Clerk. Your data is always protected.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
