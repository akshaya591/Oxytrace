"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Settings, Save, RotateCcw } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

interface ThresholdConfig {
  ward: string
  oxygenCritical: number
  oxygenWarning: number
  pressureMin: number
  pressureMax: number
  flowRateMin: number
  flowRateMax: number
  cylinderWeightCritical: number
  cylinderWeightWarning: number
}

export function ThresholdSettings() {
  const { toast } = useToast()
  const [selectedWard, setSelectedWard] = useState("general")
  const [thresholds, setThresholds] = useState<Record<string, ThresholdConfig>>({
    general: {
      ward: "General Ward",
      oxygenCritical: 80,
      oxygenWarning: 85,
      pressureMin: 1800,
      pressureMax: 2200,
      flowRateMin: 1.0,
      flowRateMax: 5.0,
      cylinderWeightCritical: 30,
      cylinderWeightWarning: 50,
    },
    icu: {
      ward: "ICU",
      oxygenCritical: 85,
      oxygenWarning: 90,
      pressureMin: 1900,
      pressureMax: 2100,
      flowRateMin: 1.5,
      flowRateMax: 4.0,
      cylinderWeightCritical: 40,
      cylinderWeightWarning: 60,
    },
    emergency: {
      ward: "Emergency Room",
      oxygenCritical: 90,
      oxygenWarning: 95,
      pressureMin: 2000,
      pressureMax: 2200,
      flowRateMin: 2.0,
      flowRateMax: 6.0,
      cylinderWeightCritical: 50,
      cylinderWeightWarning: 70,
    },
  })

  const currentThreshold = thresholds[selectedWard]

  const updateThreshold = (field: keyof ThresholdConfig, value: number) => {
    setThresholds((prev) => ({
      ...prev,
      [selectedWard]: {
        ...prev[selectedWard],
        [field]: value,
      },
    }))
  }

  const saveSettings = () => {
    // In a real app, this would save to backend
    toast({
      title: "Settings Saved",
      description: `Threshold settings for ${currentThreshold.ward} have been updated.`,
    })
  }

  const resetToDefaults = () => {
    const defaults = {
      general: {
        ward: "General Ward",
        oxygenCritical: 80,
        oxygenWarning: 85,
        pressureMin: 1800,
        pressureMax: 2200,
        flowRateMin: 1.0,
        flowRateMax: 5.0,
        cylinderWeightCritical: 30,
        cylinderWeightWarning: 50,
      },
      icu: {
        ward: "ICU",
        oxygenCritical: 85,
        oxygenWarning: 90,
        pressureMin: 1900,
        pressureMax: 2100,
        flowRateMin: 1.5,
        flowRateMax: 4.0,
        cylinderWeightCritical: 40,
        cylinderWeightWarning: 60,
      },
      emergency: {
        ward: "Emergency Room",
        oxygenCritical: 90,
        oxygenWarning: 95,
        pressureMin: 2000,
        pressureMax: 2200,
        flowRateMin: 2.0,
        flowRateMax: 6.0,
        cylinderWeightCritical: 50,
        cylinderWeightWarning: 70,
      },
    }
    setThresholds(defaults)
    toast({
      title: "Reset Complete",
      description: "All threshold settings have been reset to default values.",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Threshold Settings
        </CardTitle>
        <CardDescription>Configure alert thresholds for different hospital areas</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Ward Selection */}
        <div className="space-y-2">
          <Label>Hospital Ward/Area</Label>
          <Select value={selectedWard} onValueChange={setSelectedWard}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">General Ward</SelectItem>
              <SelectItem value="icu">ICU</SelectItem>
              <SelectItem value="emergency">Emergency Room</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Oxygen Level Thresholds */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Oxygen Level Thresholds (%)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">Critical Level</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={currentThreshold.oxygenCritical}
                  onChange={(e) => updateThreshold("oxygenCritical", Number(e.target.value))}
                  min="0"
                  max="100"
                />
                <Badge className="bg-chart-3 text-white">Critical</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Warning Level</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={currentThreshold.oxygenWarning}
                  onChange={(e) => updateThreshold("oxygenWarning", Number(e.target.value))}
                  min="0"
                  max="100"
                />
                <Badge className="bg-chart-1 text-black">Warning</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Pressure Thresholds */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Pressure Range (PSI)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">Minimum Pressure</Label>
              <Input
                type="number"
                value={currentThreshold.pressureMin}
                onChange={(e) => updateThreshold("pressureMin", Number(e.target.value))}
                min="0"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Maximum Pressure</Label>
              <Input
                type="number"
                value={currentThreshold.pressureMax}
                onChange={(e) => updateThreshold("pressureMax", Number(e.target.value))}
                min="0"
              />
            </div>
          </div>
        </div>

        {/* Flow Rate Thresholds */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Flow Rate Range (L/min)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">Minimum Flow</Label>
              <Input
                type="number"
                step="0.1"
                value={currentThreshold.flowRateMin}
                onChange={(e) => updateThreshold("flowRateMin", Number(e.target.value))}
                min="0"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Maximum Flow</Label>
              <Input
                type="number"
                step="0.1"
                value={currentThreshold.flowRateMax}
                onChange={(e) => updateThreshold("flowRateMax", Number(e.target.value))}
                min="0"
              />
            </div>
          </div>
        </div>

        {/* Cylinder Weight Thresholds */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Cylinder Weight Thresholds (%)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">Critical Weight</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={currentThreshold.cylinderWeightCritical}
                  onChange={(e) => updateThreshold("cylinderWeightCritical", Number(e.target.value))}
                  min="0"
                  max="100"
                />
                <Badge className="bg-chart-3 text-white">Critical</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Warning Weight</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={currentThreshold.cylinderWeightWarning}
                  onChange={(e) => updateThreshold("cylinderWeightWarning", Number(e.target.value))}
                  min="0"
                  max="100"
                />
                <Badge className="bg-chart-1 text-black">Warning</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4">
          <Button onClick={saveSettings} className="flex-1">
            <Save className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
          <Button variant="outline" onClick={resetToDefaults}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
