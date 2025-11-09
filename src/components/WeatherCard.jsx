function WeatherCard({ data }) {
  // 🔒 تحقق من وجود كل المفاتيح قبل العرض
  if (
    !data ||
    !data.sys ||
    !data.weather ||
    !data.main ||
    !data.wind
  ) {
    console.log(data);
    console.log(data.sys);
    console.log(data.weather);
    console.log(data.main);
    console.log(data.windta);
    return <p>جاري تحميل البيانات...</p>;
  }

  return (
    <div className="card">
      <h2>
        {data.name}, {data.sys?.country || "—"}
      </h2>
      <img
        src={`https://openweathermap.org/img/wn/${data.weather?.[0]?.icon}@2x.png`}
        alt={data.weather?.[0]?.description || ""}
      />
      <h3>{Math.round(data.main?.temp)}°C</h3>
      <p>{data.weather?.[0]?.description}</p>
      <p>💧 الرطوبة: {data.main?.humidity}%</p>
      <p>🌬️ الرياح: {data.wind?.speed} م/ث</p>
    </div>
  );
}

export default WeatherCard;
