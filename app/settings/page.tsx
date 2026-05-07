"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { User, Bell, Shield, CreditCard, Trash2, Save } from "lucide-react";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
] as const;

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]["id"]>("profile");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [analysisAlerts, setAnalysisAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [autoDelete, setAutoDelete] = useState(true);
  const [dataRetention, setDataRetention] = useState(true);

  const handleSave = () => {
    toast.success("Settings saved");
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex items-end gap-3 mb-1">
            <h1 className="text-3xl font-black tracking-tight">your settings ⚙️</h1>
            <span className="sticker sticker-blue text-[9px] mb-1" style={{ transform: "rotate(3deg)" }}>
              all yours
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            Account, privacy, preferences — the boring stuff made slightly less boring.
          </p>
        </motion.div>

        {/* Folder-card with tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="folder-card"
        >
          {/* Folder tabs — one per settings section */}
          <div className="folder-tabs overflow-x-auto" role="tablist" aria-label="Settings sections">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`settings-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`folder-tab flex items-center gap-1.5 ${activeTab === tab.id ? "folder-tab-active" : ""}`}
                >
                  <Icon className="size-3 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="folder-body">
            {/* Address bar chrome */}
            <div className="address-bar" aria-hidden="true">
              <span className="address-bar-label">Address</span>
              <span className="address-bar-url">
                {`http://blendsense.ai/settings/${activeTab}`}
              </span>
            </div>

          <motion.div
            key={activeTab}
            id={`settings-panel-${activeTab}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="p-6"
          >
            {activeTab === "profile" && (
              <div>
                <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/50 mb-5">Profile settings</p>
                <div className="flex items-center gap-4 mb-8">
                  <Avatar className="size-16">
                    <AvatarFallback className="text-lg bg-[rgba(232,213,183,0.1)] text-[#e8d5b7]">
                      U
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">Change photo</Button>
                    <p className="text-xs text-muted-foreground mt-1.5">JPG or PNG. Max 2 MB.</p>
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs text-muted-foreground mb-1.5 block">First name</Label>
                      <Input className="bg-background" placeholder="First name" />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground mb-1.5 block">Last name</Label>
                      <Input className="bg-background" placeholder="Last name" />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground mb-1.5 block">Email</Label>
                    <Input className="bg-background" type="email" placeholder="hello@example.com" />
                  </div>
                </div>

                <Button className="mt-6 bg-primary text-primary-foreground" onClick={handleSave} type="button">
                  <Save className="size-4" data-icon="inline-start" />
                  Save Changes
                </Button>
              </div>
            )}

            {activeTab === "notifications" && (
              <div>
                <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/50 mb-5">Notification preferences</p>
                <div className="flex flex-col gap-5">
                  {[
                    {
                      label: "Email notifications",
                      description: "Receive analysis summaries and product updates via email",
                      value: emailNotifications,
                      onChange: setEmailNotifications,
                    },
                    {
                      label: "Analysis complete alerts",
                      description: "Get notified when your analysis is ready",
                      value: analysisAlerts,
                      onChange: setAnalysisAlerts,
                    },
                    {
                      label: "Weekly technique digest",
                      description: "Tips and techniques based on your recent analyses",
                      value: weeklyDigest,
                      onChange: setWeeklyDigest,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                      </div>
                      <Switch checked={item.value} onCheckedChange={item.onChange} />
                    </div>
                  ))}
                </div>
                <Button className="mt-6 bg-primary text-primary-foreground" onClick={handleSave}>
                  Save Preferences
                </Button>
              </div>
            )}

            {activeTab === "privacy" && (
              <div>
                <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/50 mb-5">Privacy &amp; data control</p>
                <div className="flex flex-col gap-5">
                  {[
                    {
                      label: "Auto-delete images after analysis",
                      description: "Images are permanently deleted immediately after analysis completes",
                      value: autoDelete,
                      onChange: setAutoDelete,
                      locked: true,
                    },
                    {
                      label: "Save analysis scores",
                      description: "Keep your score history for tracking progress over time",
                      value: dataRetention,
                      onChange: setDataRetention,
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div className="flex-1 pr-6">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium">{item.label}</p>
                          {item.locked && (
                            <Badge className="text-[10px] bg-[rgba(74,222,128,0.1)] text-[#4ade80] border-[rgba(74,222,128,0.2)]">
                              Always On
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                      </div>
                      <Switch
                        checked={item.value}
                        onCheckedChange={item.onChange}
                        disabled={item.locked}
                      />
                    </div>
                  ))}
                </div>

                <Separator className="my-6 opacity-50" />

                <div>
                  <h3 className="text-sm font-medium mb-1">Data Deletion</h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Request permanent deletion of all your data including analysis history.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-destructive/40 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-4" data-icon="inline-start" />
                    Delete All My Data
                  </Button>
                </div>
              </div>
            )}

            {activeTab === "billing" && (
              <div>
                <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/50 mb-5">Billing &amp; plan</p>
                <div className="p-5 rounded-2xl border border-border bg-background mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium">Free Plan</p>
                      <p className="text-xs text-muted-foreground">3 analyses per day</p>
                    </div>
                    <Badge variant="secondary">Current</Badge>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 mb-2">
                    <div className="h-full rounded-full bg-[#e8d5b7]" style={{ width: "66%" }} />
                  </div>
                  <p className="text-xs text-muted-foreground">2 of 3 daily analyses used</p>
                </div>

                <Button className="w-full bg-primary text-primary-foreground" render={<Link href="/pricing" />}>
                  Upgrade to Pro — $9/mo
                </Button>
              </div>
            )}
          </motion.div>

          {/* Settings catalog strip */}
          <div className="catalog-strip" aria-hidden="true">
            <span>® BlendSense Settings</span>
            <span className="catalog-strip-sep">|</span>
            <span>Account · {activeTab.toUpperCase()}</span>
            <span className="catalog-strip-sep">|</span>
            <span>Privacy-first ☺</span>
          </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
