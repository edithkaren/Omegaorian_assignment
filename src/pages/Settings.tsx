import { motion } from 'motion/react';
import { Settings as SettingsIcon, Bell, Shield, Globe, Moon, Database } from 'lucide-react';

export default function Settings() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-gray-900 text-white rounded-xl">
          <SettingsIcon size={24} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {[
          { icon: Bell, title: 'Notifications', desc: 'Manage how you receive alerts and updates', toggle: true },
          { icon: Shield, title: 'Security', desc: 'Two-factor authentication and password management', toggle: false },
          { icon: Globe, title: 'Language & Region', desc: 'Set your preferred language and timezone', value: 'English (US)' },
          { icon: Moon, title: 'Appearance', desc: 'Customize the look and feel of your dashboard', value: 'Light Mode' },
          { icon: Database, title: 'Data Management', desc: 'Export your data or manage storage', toggle: false },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:border-gray-200 transition-all cursor-pointer group">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-gray-900 group-hover:text-white transition-all">
                <item.icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
            
            {item.toggle !== undefined ? (
              <div className={`w-12 h-6 rounded-full p-1 transition-colors ${item.toggle ? 'bg-green-500' : 'bg-gray-200'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${item.toggle ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            ) : (
              <span className="text-sm font-medium text-gray-400">{item.value}</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
