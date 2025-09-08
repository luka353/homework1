import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search, Settings, Bell } from "lucide-react";
import { motion } from "framer-motion";

export default function BankDashSettings() {
  const [currency, setCurrency] = useState("USD");
  const [timezone, setTimezone] = useState("(GMT-12:00) International Date Line West");
  const [notifications, setNotifications] = useState({
    digitalCurrency: true,
    merchantOrder: false,
    recommendations: true,
  });

  const handleToggle = (key) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r shadow-sm">
        <div className="p-4 text-xl font-bold text-purple-700">BankDash.</div>
        <nav className="space-y-2 px-4">
          {["Dashboard","Transactions","Accounts","Investments","Credit Cards","Loans","Services","My Privileges"].map((item) => (
            <div key={item} className="text-gray-500 hover:text-purple-600 cursor-pointer flex items-center gap-2">
              <span>{item}</span>
            </div>
          ))}
          <div className="text-purple-700 font-semibold cursor-pointer mt-6 flex items-center gap-2">
            <Settings size={16}/> Setting
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Setting</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 text-gray-400" size={18} />
              <Input placeholder="Search for something" className="pl-8 w-64" />
            </div>
            <Settings className="text-gray-600" />
            <Bell className="text-gray-600" />
            <img src="https://i.pravatar.cc/40" alt="user" className="rounded-full w-10 h-10" />
          </div>
        </div>

        {/* Preferences Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="p-4">
            <Tabs defaultValue="preferences">
              <TabsList className="flex gap-4 border-b">
                <TabsTrigger value="edit">Edit Profile</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="preferences">
                <CardContent className="space-y-6 pt-4">
                  <div className="flex gap-6">
                    <div className="flex-1">
                      <label className="block text-gray-600 text-sm mb-1">Currency</label>
                      <Input value={currency} onChange={(e) => setCurrency(e.target.value)} />
                    </div>
                    <div className="flex-1">
                      <label className="block text-gray-600 text-sm mb-1">Time Zone</label>
                      <Input value={timezone} onChange={(e) => setTimezone(e.target.value)} />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Notification</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Switch checked={notifications.digitalCurrency} onCheckedChange={() => handleToggle("digitalCurrency")} />
                        <span>I send or receive digital currency</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Switch checked={notifications.merchantOrder} onCheckedChange={() => handleToggle("merchantOrder")} />
                        <span>I receive merchant order</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Switch checked={notifications.recommendations} onCheckedChange={() => handleToggle("recommendations")} />
                        <span>There are recommendations for my account</span>
                      </div>
                    </div>
                  </div>

                  <Button className="bg-purple-600 hover:bg-purple-700">Save</Button>
                </CardContent>
              </TabsContent>
            </Tabs>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
