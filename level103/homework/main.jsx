import React, { useState } from "react";

export default function BankFlowSettings() {
  const [currency, setCurrency] = useState("EUR");
  const [timezone, setTimezone] = useState("(GMT+03:00) Tbilisi");
  const [notifications, setNotifications] = useState({
    digitalCurrency: false,
    merchantOrder: true,
    recommendations: true,
  });
  const [dark, setDark] = useState(false);

  const toggle = (key) => setNotifications((s) => ({ ...s, [key]: !s[key] }));

  return (
    <div className={"min-h-screen flex bg-gray-50 " + (dark ? "dark" : "")}> 
      <aside className="w-64 bg-white dark:bg-gray-800 border-r p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-md bg-teal-500 flex items-center justify-center text-white font-bold">BF</div>
          <div>
            <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">BankFlow</div>
            <div className="text-xs text-gray-400">Personal</div>
          </div>
        </div>

        <nav className="space-y-3 text-sm">
          <div className="text-gray-600 dark:text-gray-300">Overview</div>
          <div className="text-gray-600 dark:text-gray-300">Transactions</div>
          <div className="text-gray-600 dark:text-gray-300">Accounts</div>
          <div className="text-gray-600 dark:text-gray-300">Investments</div>
          <div className="text-gray-600 dark:text-gray-300">Cards</div>
          <div className="text-gray-600 dark:text-gray-300">Loans</div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">Dark Mode</span>
            <button onClick={() => setDark(d => !d)} className="w-12 h-6 bg-gray-200 rounded-full flex items-center p-1">
              <div className={"w-4 h-4 rounded-full bg-white shadow " + (dark ? "translate-x-6" : "")}></div>
            </button>
          </div>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Settings</h1>
          <div className="flex items-center gap-4">
            <input placeholder="Search for something" className="px-3 py-2 rounded-md border w-64" />
            <div className="w-10 h-10 rounded-full bg-gray-200"></div>
          </div>
        </header>

        <section className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-sm">
          <div className="mb-4 border-b pb-4">
            <nav className="flex gap-6 text-sm text-gray-500">
              <div>Edit Profile</div>
              <div className="text-teal-600 font-medium">Preferences</div>
              <div>Security</div>
            </nav>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Currency</label>
              <input value={currency} onChange={e => setCurrency(e.target.value)} className="w-full px-3 py-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-2">Time Zone</label>
              <input value={timezone} onChange={e => setTimezone(e.target.value)} className="w-full px-3 py-2 border rounded" />
            </div>
          </div>

          <div className="mt-6">
            <h3 className="font-medium mb-3">Notification</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>I send or receive digital currency</span>
                <button onClick={() => toggle("digitalCurrency")} className={"w-12 h-6 rounded-full p-1 " + (notifications.digitalCurrency ? "bg-teal-500" : "bg-gray-200")}>
                  <div className={"w-4 h-4 rounded-full bg-white " + (notifications.digitalCurrency ? "translate-x-6" : "")}></div>
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span>I receive merchant order</span>
                <button onClick={() => toggle("merchantOrder")} className={"w-12 h-6 rounded-full p-1 " + (notifications.merchantOrder ? "bg-teal-500" : "bg-gray-200")}>
                  <div className={"w-4 h-4 rounded-full bg-white " + (notifications.merchantOrder ? "translate-x-6" : "")}></div>
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span>There are recommendations for my account</span>
                <button onClick={() => toggle("recommendations")} className={"w-12 h-6 rounded-full p-1 " + (notifications.recommendations ? "bg-teal-500" : "bg-gray-200")}>
                  <div className={"w-4 h-4 rounded-full bg-white " + (notifications.recommendations ? "translate-x-6" : "")}></div>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button className="px-5 py-2 bg-teal-600 text-white rounded">Save</button>
          </div>
        </section>
      </main>
    </div>
  );
}