import { CheckCircle2, MapPinned, Thermometer, Truck } from "lucide-react";

export function LogisticsTrackingPreview() {
  const checkpoints = ["RFQ approved", "Truck assigned", "Cargo loaded", "In transit", "Warehouse delivery"];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-premium">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Live shipment</p>
          <h3 className="mt-2 text-2xl font-bold text-best-navy">Port Sudan to Riyadh Market</h3>
        </div>
        <Truck className="h-9 w-9 text-best-green" />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-best-mist p-4"><MapPinned className="h-5 w-5 text-best-red" /><p className="mt-2 text-sm font-bold">GPS active</p><p className="text-2xl font-bold text-best-navy">782 km</p></div>
        <div className="rounded-lg bg-best-mist p-4"><Thermometer className="h-5 w-5 text-best-green" /><p className="mt-2 text-sm font-bold">Temperature</p><p className="text-2xl font-bold text-best-navy">3.8 C</p></div>
        <div className="rounded-lg bg-best-mist p-4"><CheckCircle2 className="h-5 w-5 text-best-gold" /><p className="mt-2 text-sm font-bold">Cargo status</p><p className="text-2xl font-bold text-best-navy">Stable</p></div>
      </div>
      <div className="mt-6 space-y-3">
        {checkpoints.map((checkpoint, index) => (
          <div key={checkpoint} className="flex items-center gap-3">
            <span className={`h-3 w-3 rounded-full ${index < 3 ? "bg-best-green" : "bg-slate-300"}`} />
            <span className="font-semibold text-slate-700">{checkpoint}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
