import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Thermometer, Fish, AlertTriangle } from "lucide-react";

interface HeatMapProps {
  title: string;
  type: "fish" | "temperature" | "disaster";
  showAlerts?: boolean;
}

const OceanHeatMap = ({ title, type, showAlerts = false }: HeatMapProps) => {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Mock data for different zones
  const zones = [
    { id: "zone1", name: "Arabian Sea North", temp: 28.5, fishDensity: "High", lat: 20.5, lng: 69.2, alert: null },
    { id: "zone2", name: "Arabian Sea Central", temp: 30.2, fishDensity: "Medium", lat: 18.0, lng: 70.1, alert: "Cyclone Warning" },
    { id: "zone3", name: "Bay of Bengal", temp: 29.8, fishDensity: "High", lat: 16.5, lng: 82.3, alert: null },
    { id: "zone4", name: "Indian Ocean South", temp: 26.1, fishDensity: "Low", lat: 8.2, lng: 76.8, alert: "High Waves" },
    { id: "zone5", name: "Lakshadweep Sea", temp: 31.0, fishDensity: "Medium", lat: 12.3, lng: 71.7, alert: null },
  ];

  const getZoneColor = (zone: any) => {
    if (type === "fish") {
      return zone.fishDensity === "High" ? "bg-fish-high" : 
             zone.fishDensity === "Medium" ? "bg-fish-medium" : "bg-fish-low";
    }
    if (type === "temperature") {
      return zone.temp > 30 ? "bg-red-500" : zone.temp > 28 ? "bg-orange-400" : "bg-blue-400";
    }
    return zone.alert ? "bg-alert-danger" : "bg-ocean-light";
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {type === "fish" && <Fish className="w-5 h-5" />}
          {type === "temperature" && <Thermometer className="w-5 h-5" />}
          {type === "disaster" && <AlertTriangle className="w-5 h-5" />}
          {title}
        </CardTitle>
        <CardDescription>
          Interactive heat map showing {type === "fish" ? "fish population density" : type === "temperature" ? "sea surface temperature" : "disaster alerts"} across Indian waters
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative bg-gradient-to-b from-ocean-light to-ocean-deep rounded-lg h-80 overflow-hidden">
          {/* Mock map background with Indian coastline outline */}
          <div className="absolute inset-0 opacity-20">
            <svg viewBox="0 0 400 300" className="w-full h-full">
              {/* Simplified Indian coastline */}
              <path
                d="M80,50 Q120,60 140,80 L160,120 Q180,140 200,160 L220,200 Q200,220 180,240 L120,250 Q100,230 90,200 L80,160 Q70,100 80,50Z"
                fill="currentColor"
                className="text-muted-foreground"
              />
            </svg>
          </div>
          
          {/* Heat map zones */}
          {zones.map((zone) => (
            <div
              key={zone.id}
              className={`absolute w-12 h-12 rounded-full cursor-pointer transition-all duration-300 ${getZoneColor(zone)} ${
                selectedZone === zone.id ? "scale-125 ring-4 ring-primary/50" : "hover:scale-110"
              }`}
              style={{
                left: `${((zone.lng - 68) / (85 - 68)) * 100}%`,
                top: `${((25 - zone.lat) / (25 - 8)) * 100}%`,
              }}
              onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white drop-shadow-lg" />
              </div>
              {zone.alert && showAlerts && (
                <AlertTriangle className="w-4 h-4 text-alert-danger absolute -top-1 -right-1" />
              )}
            </div>
          ))}
          
          {/* Selected zone info */}
          {selectedZone && (
            <div className="absolute bottom-4 left-4 right-4">
              <Card className="bg-card/90 backdrop-blur-sm">
                <CardContent className="p-3">
                  {(() => {
                    const zone = zones.find(z => z.id === selectedZone);
                    if (!zone) return null;
                    return (
                      <div className="space-y-2">
                        <h4 className="font-semibold">{zone.name}</h4>
                        <div className="flex flex-wrap gap-2 text-sm">
                          <Badge variant="secondary">
                            Temp: {zone.temp}°C
                          </Badge>
                          <Badge variant={zone.fishDensity === "High" ? "default" : "outline"}>
                            Fish: {zone.fishDensity}
                          </Badge>
                          {zone.alert && (
                            <Badge variant="destructive">
                              {zone.alert}
                            </Badge>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Real-time
            </Button>
            <Button variant="ghost" size="sm">
              Historical
            </Button>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {type === "fish" && (
              <>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-fish-high rounded-full"></div>
                  <span>High</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-fish-medium rounded-full"></div>
                  <span>Medium</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-fish-low rounded-full"></div>
                  <span>Low</span>
                </div>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OceanHeatMap;