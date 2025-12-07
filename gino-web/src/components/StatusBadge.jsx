export function StatusBadge({ status }) {
  const styles = {
    Submitted: "bg-green-100 text-green-800",
    "Ready for submission": "bg-orange-100 text-orange-800",
    Processing: "bg-blue-100 text-blue-800",
  };

  const defaultStyle = "bg-gray-100 text-gray-700";

  return (
    <span
      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide whitespace-nowrap ${
        styles[status] || defaultStyle
      }`}
    >
      {status}
    </span>
  );
}
