// import iconDown from '../assets/images/icon-chevron-down.svg'
export function LiveMarkets() {
  return (
    <div className="flex items-center text-[10px] overflow-x-auto">
      {/* live markets */}
      <div className="flex shrink-0 border-r border-neutral-500">
        <div className="bg-lime-500 px-3 py-2">Live Markets</div>
        <div className="text-red-500 bg-neutral-700 px-3 py-2">▼ −0.14%</div>
      </div>
      <div className="flex shrink-0 border-r border-neutral-500">
        {/* Currency pair */}
        <div className="bg-neutral-700 text-neutral-50 px-3 py-2">USD/JPY</div>
        {/* Exchange rate */}
        <div className="bg-neutral-700 text-neutral-200  px-3 py-2">157.91</div>
        {/* Exchange rate in percentage*/}
        <div className="bg-neutral-700 text-green-500 px-3 py-2">▲ +0.04%</div>
      </div>

      <div className="flex shrink-0 border-r border-neutral-500">
        <div className="bg-neutral-700 text-neutral-50 px-3 py-2">USD/JPY</div>
        <div className="bg-neutral-700 text-neutral-200  px-3 py-2">157.91</div>
        <div className="bg-neutral-700 text-green-500 px-3 py-2">▲ +0.04%</div>
      </div>
    </div>
  );
}
