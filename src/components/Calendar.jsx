export default function Calendar({ date = "16/11/1966" }) {
  let day = Number(date?.split("/")[0]);
  let year = Number(date?.split("/")[2]);
  let month = Number(date?.split("/")[1]);
  let firstDay = new Date(year, month - 1, 1).getDay();
  let totalDays = new Date(year, month, 0).getDate();
  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  let days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push({ dayVal: null, date: null });
  }

  for (let i = 1; i <= totalDays; i++) {
    days.push({
      dayVal: new Date(year, month - 1, i).getDay(),
      date: i,
    });
  }

  return (
    <div className="border p-5">
      <div>
        <div className="text-center text-xl mb-5 flex gap-3 justify-center">
          <span>{monthNames[month - 1]}</span> <span> {year}</span>
        </div>
        <div className="flex gap-5 pb-5 justify-around">
          {weekDays.map((day, index) => (
            <div key={index} className="flex items-center justify-center">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-5">
          {days.map((item, index) => (
            <div key={index} className={`flex items-center justify-center ${item.date === day && "bg-pink-500 text-white rounded-full w-10 h-10"}`}>
              {item.date}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
