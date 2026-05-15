'use client';

import { DeveloperThemePanel } from '@/components/theme-provider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { themes } from '@/lib/themes';
import { Eye, Smartphone, Monitor, Tablet } from 'lucide-react';

export default function ThemeSettingsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Theme Settings</h1>
        <p className="text-muted-foreground">
          Customize the look and feel of your marketplace with different visual designs
        </p>
      </div>

      {/* Theme Panel */}
      <DeveloperThemePanel />

      {/* Theme Previews */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="w-5 h-5" />
            Theme Previews
          </CardTitle>
          <CardDescription>
            See how each theme transforms your marketplace design
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="safari" className="w-full">
            <TabsList className="grid grid-cols-4 w-full max-w-md">
              {themes.map((theme) => (
                <TabsTrigger key={theme.id} value={theme.id}>
                  {theme.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {themes.map((theme) => (
              <TabsContent key={theme.id} value={theme.id} className="mt-6">
                <div className="grid gap-6">
                  {/* Theme info */}
                  <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-xl">
                    <div className="flex gap-2">
                      {Object.values(theme.preview).map((color, i) => (
                        <div
                          key={i}
                          className="w-10 h-10 rounded-lg"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{theme.name}</h3>
                      <p className="text-muted-foreground">{theme.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <Badge variant="secondary">Card: {theme.styles.cardStyle}</Badge>
                        <Badge variant="secondary">Button: {theme.styles.buttonStyle}</Badge>
                        <Badge variant="secondary">Layout: {theme.styles.layoutStyle}</Badge>
                        <Badge variant="secondary">Hero: {theme.styles.heroStyle}</Badge>
                        <Badge variant="secondary">Font: {theme.styles.fontStyle}</Badge>
                      </div>
                    </div>
                  </div>

                  {/* Mock preview */}
                  <div className="border rounded-xl overflow-hidden">
                    <div className="bg-muted/30 px-4 py-2 border-b flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <div className="flex-1 mx-4">
                        <div className="bg-background rounded-md px-3 py-1 text-sm text-center text-muted-foreground">
                          soko-tanzania.vercel.app
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Monitor className="w-4 h-4 text-muted-foreground" />
                        <Tablet className="w-4 h-4 text-muted-foreground" />
                        <Smartphone className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </div>

                    {/* Preview content based on theme */}
                    <div className="p-6 min-h-[400px]" style={{
                      background: theme.id === 'safari' ? 'linear-gradient(to bottom right, rgba(139,90,43,0.05), white, rgba(74,124,89,0.05))' :
                                 theme.id === 'ocean' ? 'linear-gradient(to bottom right, rgba(30,96,145,0.1), white, rgba(46,139,139,0.1))' :
                                 theme.id === 'kilimanjaro' ? '#1a1a1a' :
                                 'linear-gradient(to bottom, rgba(34,139,34,0.05), white)'
                    }}>
                      {theme.id === 'safari' && <SafariPreview colors={theme.preview} />}
                      {theme.id === 'ocean' && <OceanPreview colors={theme.preview} />}
                      {theme.id === 'kilimanjaro' && <KilimanjaroPreview colors={theme.preview} />}
                      {theme.id === 'serengeti' && <SerengetiPreview colors={theme.preview} />}
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Theme Features */}
      <Card>
        <CardHeader>
          <CardTitle>Theme Features Guide</CardTitle>
          <CardDescription>What changes with each theme selection</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="font-semibold">Visual Elements</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Color scheme (primary, secondary, accent colors)
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Card and button border radius
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Shadow and elevation styles
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  Typography and font weights
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold">Layout Changes</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Hero section design and positioning
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Product card layouts and spacing
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Navigation and header styles
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  Grid density and gaps
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Theme preview components
function SafariPreview({ colors }: { colors: { primary: string; secondary: string; accent: string } }) {
  return (
    <div className="space-y-4">
      <div className="text-center py-8">
        <div className="inline-block px-3 py-1 rounded-md text-xs mb-3" style={{ backgroundColor: colors.secondary, color: colors.primary }}>
          Karibu Soko Tanzania
        </div>
        <h2 className="text-2xl font-bold mb-2">Buy & Sell <span style={{ color: colors.primary }}>Anything</span></h2>
        <p className="text-sm text-gray-500">Tanzania&apos;s largest online marketplace</p>
      </div>
      <div className="flex gap-2 justify-center">
        <div className="px-4 py-2 rounded-lg text-white text-sm" style={{ backgroundColor: colors.primary }}>
          Search
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl p-3 shadow-sm">
            <div className="aspect-square bg-gray-100 rounded-lg mb-2" />
            <div className="text-sm font-bold" style={{ color: colors.primary }}>TZS 150,000</div>
            <div className="text-xs text-gray-500">Product Name</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OceanPreview({ colors }: { colors: { primary: string; secondary: string; accent: string } }) {
  return (
    <div className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs mb-4" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
          <span>Tanzania&apos;s #1 Marketplace</span>
        </div>
        <h2 className="text-2xl font-light mb-2">
          Discover Amazing
          <span className="block font-bold" style={{ 
            background: `linear-gradient(to right, ${colors.primary}, ${colors.accent})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Products & Services</span>
        </h2>
        <div className="flex gap-2 mt-4">
          <div className="px-4 py-2 rounded-full text-white text-sm" style={{ backgroundColor: colors.primary }}>
            Start Exploring
          </div>
        </div>
      </div>
      <div className="p-4 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(10px)' }}>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2].map((i) => (
            <div key={i} className="text-center p-3 rounded-xl bg-white/50">
              <div className="text-xl font-bold" style={{ color: colors.primary }}>{i === 1 ? '100K+' : '50K+'}</div>
              <div className="text-xs text-gray-500">{i === 1 ? 'Users' : 'Listings'}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KilimanjaroPreview({ colors }: { colors: { primary: string; secondary: string; accent: string } }) {
  return (
    <div className="text-white py-6">
      <div className="inline-block px-4 py-2 mb-4" style={{ backgroundColor: colors.primary }}>
        <span className="text-xs font-bold uppercase tracking-wider">Tanzania Marketplace</span>
      </div>
      <h2 className="text-4xl font-black uppercase tracking-tight leading-none mb-4">
        Buy.<br />Sell.<br />
        <span style={{ color: colors.primary }}>Win.</span>
      </h2>
      <p className="text-white/60 text-sm mb-6">The boldest marketplace in East Africa.</p>
      <div className="flex gap-2">
        <div className="px-6 py-3 font-bold uppercase text-sm" style={{ backgroundColor: colors.primary }}>
          Shop Now
        </div>
      </div>
      <div className="grid grid-cols-4 gap-0 mt-6 border-t pt-4" style={{ borderColor: colors.primary }}>
        {['50K+', '100K+', '26', '24/7'].map((val, i) => (
          <div key={i} className="text-center border-r border-white/20 last:border-0">
            <div className="text-xl font-black" style={{ color: colors.primary }}>{val}</div>
            <div className="text-xs text-white/50 uppercase">{['Products', 'Users', 'Regions', 'Support'][i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SerengetiPreview({ colors }: { colors: { primary: string; secondary: string; accent: string } }) {
  return (
    <div className="text-center py-8">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: `${colors.primary}15` }}>
        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.primary }} />
        <span className="text-sm" style={{ color: colors.primary }}>Live in All 26 Regions</span>
      </div>
      <h2 className="text-2xl font-bold mb-2">
        Your Marketplace for
        <span className="block" style={{ color: colors.primary }}>Authentic Tanzania</span>
      </h2>
      <p className="text-sm text-gray-500 mb-6">Connect with real people, find genuine products</p>
      <div className="max-w-xs mx-auto flex items-center gap-2 p-2 bg-white rounded-full shadow-lg">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="flex-1 px-4 py-2 text-sm border-0 outline-none"
        />
        <div className="px-4 py-2 rounded-full text-white text-sm" style={{ backgroundColor: colors.primary }}>
          Search
        </div>
      </div>
    </div>
  );
}
