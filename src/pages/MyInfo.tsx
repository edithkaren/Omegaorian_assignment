import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Calendar, Shield } from 'lucide-react';

export default function MyInfo() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-50 shadow-md">
            <img 
              src="https://picsum.photos/seed/emily/300/300" 
              alt="Emily Baker" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full shadow-lg">
            <Shield size={20} />
          </div>
        </div>
        
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold text-gray-900">Emily Baker</h1>
          <p className="text-blue-600 font-medium mb-4">Marketing Manager • Admin</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Mail size={16} /> emily.b@core.com
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Phone size={16} /> +1 (555) 000-1234
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Personal Details</h2>
          <div className="space-y-4">
            {[
              { icon: User, label: 'Full Name', value: 'Emily Baker' },
              { icon: Calendar, label: 'Date of Birth', value: 'May 12, 1992' },
              { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
                  <item.icon size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{item.label}</p>
                  <p className="text-sm font-medium text-gray-900">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-semibold text-gray-900 mb-4">Employment</h2>
          <div className="space-y-4">
            {[
              { label: 'Employee ID', value: 'CORE-001' },
              { label: 'Department', value: 'Marketing' },
              { label: 'Join Date', value: 'Jan 15, 2020' },
              { label: 'Manager', value: 'Micheal Shaun' },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-500">{item.label}</span>
                <span className="text-sm font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
