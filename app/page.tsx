import Pipeline from "../components/Pipeline";
import ActivityTimeline from "../components/ActivityTimeline";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f9fafb] p-8">
      <div className="max-w-[1600px] mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AI CRM Dashboard</h1>
          <p className="text-gray-500 mt-2">Manage opportunities and track real-time AI sentiment.</p>
        </header>
        
        {/* CSS Grid: Pipeline takes up 2/3, Timeline takes up 1/3 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 overflow-hidden">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Deals Pipeline</h2>
              <Pipeline />
            </div>
          </div>

          <div className="lg:col-span-1">
            <ActivityTimeline />
          </div>

        </div>
      </div>
    </main>
  );
}