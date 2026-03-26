import { BarChart, Activity, PieChart, ArrowRight } from 'lucide-react';

const Analytics = () => {
  return (
    <section className="py-24 bg-white px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-2 bg-[#FFF7ED] px-4 py-2 rounded-full mb-6">
            <Activity size={18} className="text-[#FFA500]" />
            <span className="text-[#FFA500] font-bold text-sm uppercase tracking-wider">Live Monitoring</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[#1A2B3C] mb-8 leading-tight">
            Advanced Analytics for <br /> Precise Decision Making
          </h2>
          
          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            Gain a competitive edge with our integrated data engine. Whether you are tracking 
            resort bookings or medical research data, our platform translates complex 
            metrics into actionable visual insights.
          </p>

          <ul className="space-y-6 mb-10">
            {[
              "Real-time data synchronization with Firestore",
              "Customizable Recharts integration for deep insights",
              "Automated weekly performance reporting"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-[#2D3E50] font-medium">
                <div className="w-6 h-6 bg-[#FFA500] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                {item}
              </li>
            ))}
          </ul>

          <button className="flex items-center gap-2 text-[#FFA500] font-bold text-lg group">
            Explore Documentation 
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#FFA500]/10 rounded-full blur-3xl"></div>
          
         
          <div className="relative bg-[#F8FAFC] border border-gray-200 rounded-[32px] shadow-2xl p-6 overflow-hidden">
            
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-[#1A2B3C] flex flex-col items-center py-8 gap-8">
              <div className="w-8 h-8 bg-[#FFA500] rounded-lg"></div>
              <BarChart className="text-gray-400" size={20} />
              <PieChart className="text-gray-400" size={20} />
              <Activity className="text-[#FFA500]" size={20} />
            </div>

            
            <div className="ml-16">
              <div className="flex justify-between items-center mb-8">
                <h4 className="font-bold text-[#1A2B3C]">Performance Overview</h4>
                <div className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-xs font-bold">+12.5%</div>
              </div>

              
              <div className="flex items-end gap-3 h-48 mb-6">
                {[40, 70, 45, 90, 65, 80, 55].map((height, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-gradient-to-t from-[#FFA500] to-[#FFB84D] rounded-t-lg transition-all duration-1000 hover:brightness-110" 
                    style={{ height: `${height}%` }}
                  ></div>
                ))}
              </div>

       
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-xs text-gray-400 font-medium">Daily Active Users</p>
                  <p className="text-xl font-bold text-[#1A2B3C]">2,840</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                  <p className="text-xs text-gray-400 font-medium">Conversion Rate</p>
                  <p className="text-xl font-bold text-[#1A2B3C]">14.2%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-xl border border-white/40 p-5 rounded-[24px] shadow-xl max-w-[200px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-gray-400 uppercase">AI Recommendation</span>
            </div>
            <p className="text-xs font-semibold text-[#1A2B3C]">Increase resort capacity by 15% for June peak.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Analytics;