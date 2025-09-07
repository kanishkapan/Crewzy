export default function EmployeeRegisteredPage() {
    return (
      <main className="min-h-[calc(100vh-0px)] bg-[#F4F7FF] flex items-center justify-center p-6">
        <section className="w-full max-w-xl rounded-2xl border border-[#E2E9F9] bg-white shadow-sm">
          <div className="p-6 md:p-8">
            {/* Header */}
            <h1 className="text-2xl md:text-3xl font-semibold text-[#0F172A] text-balance">Employee Registration</h1>
            <p className="mt-2 text-sm text-slate-600">
              Your employee account has been created. Choose where to go next.
            </p>
  
            {/* Actions */}
            <div className="mt-6 grid gap-3 sm:flex sm:gap-4">
              {/* Go to Dashboard */}
              <a
                href="/hybrid"
                className="inline-flex items-center justify-center rounded-md bg-[#4786FA] px-4 py-2.5 text-white text-sm font-medium shadow-sm hover:bg-[#3a74e4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4786FA] transition"
              >
                Hybrid
              </a>
  
              {/* Back to Login */}
              <a
                href="/office"
                className="inline-flex items-center justify-center rounded-md border border-[#E2E9F9] bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#F4F7FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94a3b8] transition"
              >
                On-Site
              </a>
            </div>
  
            {/* Helper links */}
            <div className="mt-6 text-xs text-slate-500">
              <p>
                Not seeing your data? Make sure you completed your profile after registering. You can do this anytime from
                the dashboard.
              </p>
            </div>
          </div>
        </section>
      </main>
    )
  }
  