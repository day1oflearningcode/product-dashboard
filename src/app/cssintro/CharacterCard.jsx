export default function CharacterCard(props) {
  const themeStyles = {
    blue: "border-blue-300 bg-blue-50 text-blue-700 bg-blue-100",
    purple: "border-purple-300 bg-purple-50 text-purple-700 bg-purple-100",
    red: "border-red-300 bg-red-50 text-red-700 bg-red-100",
    orange: "border-orange-300 bg-orange-50 text-orange-700 bg-orange-100",
  };

  const themeClass = themeStyles[props.theme] || "border-gray-200 bg-white text-red-600 bg-red-100";
  const [borderColor, bgColor, textColor, badgeBg] = themeClass.split(" ");

  return (
    <div className={`w-full rounded-2xl border ${borderColor} ${bgColor} p-5 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl`}>
      <img
        src={props.image}
        alt={props.name}
        className="h-48 w-full rounded-xl object-cover border border-gray-200"
      />
      
      <div className="mt-4">
        <h2 className="text-xl font-bold text-gray-800">{props.name}</h2>
        <p className="mt-1 text-sm text-gray-600">
          <span className="font-semibold text-gray-800">Type:</span> {props.type}
        </p>
        <p className="mt-1 text-sm text-gray-600">
          <span className="font-semibold text-gray-800">Power:</span> {props.power}
        </p>
        
        <div className="mt-4 flex items-center justify-between border-t border-gray-200/60 pt-3">
          <span className="text-sm font-medium text-gray-600">Power Level</span>
          <span className={`rounded-full ${badgeBg} ${textColor} px-3 py-1 text-sm font-bold`}>
            {props.level}
          </span>
        </div>
      </div>
    </div>
  );
}