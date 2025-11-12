// ======= CẤU HÌNH CƠ BẢN =======

// API key cá nhân từ OpenWeatherMap
const apiKey = "897da7bcafbfe7e7f78d4d3a22644957"; 

// URL cơ bản để gọi API
const baseURL = "https://api.openweathermap.org/data/2.5/";


// ======= HÀM CHÍNH: LẤY DỮ LIỆU THỜI TIẾT =======

function getWeather() {
  // Lấy giá trị người dùng nhập trong ô input
  const city = document.getElementById("city").value.trim();

  // Nếu ô trống thì thông báo
  if (city === "") {
    alert("Vui lòng nhập tên thành phố!");
    return;
  }

  // URL API thời tiết hiện tại (Current Weather)
  const currentWeatherURL = `${baseURL}weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

  // URL API dự báo 5 ngày / 3 giờ (Forecast)
  const forecastURL = `${baseURL}forecast?q=${city}&appid=${apiKey}&units=metric&lang=vi`;

  // Gọi API thời tiết hiện tại
  fetch(currentWeatherURL)
    .then(response => {
      if (!response.ok) throw new Error("Không tìm thấy thành phố!");
      return response.json(); // Chuyển dữ liệu sang dạng JSON
    })
.then(data => {
  console.log("Dữ liệu thời tiết hiện tại:", data); //thêm console.log
  displayCurrentWeather(data);
})

    .catch(error => {
      console.error(error);
      alert("Lỗi khi lấy dữ liệu thời tiết!");  // thêm console.log
    });

  // Gọi API dự báo 5 ngày
  fetch(forecastURL)
    .then(response => response.json())
.then(data => {
  console.log("Dữ liệu dự báo:", data);
  displayForecast(data);
})

    .catch(error => console.error("Lỗi forecast:", error));
}


// ======= HIỂN THỊ THỜI TIẾT HIỆN TẠI =======

function displayCurrentWeather(data) {
  // Lấy phần tử HTML cần hiển thị
  const cityName = document.getElementById("cityName");
  const temperature = document.getElementById("temperature");
  
  const description = document.getElementById("description");
  const iconDiv = document.querySelector(".current-weather .icon");

  // Lấy dữ liệu từ JSON
  const name = data.name;
  const temp = Math.round(data.main.temp); // Làm tròn nhiệt độ
  const desc = data.weather[0].description; // Mô tả
  const icon = data.weather[0].icon; // Mã icon của OpenWeatherMap

  // Gán dữ liệu vào HTML
  cityName.textContent = name;
  temperature.textContent = `${temp}°C`;
  description.textContent = desc.charAt(0).toUpperCase() + desc.slice(1); // Viết hoa chữ đầu

  // Hiển thị icon
  iconDiv.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="icon">`;

  // Thay đổi ảnh nền dựa trên điều kiện thời tiết
  changeBackground(data.weather[0].main.toLowerCase());
}


// ======= HIỂN THỊ DỰ BÁO 4 NGÀY =======

function displayForecast(data) {
  // Chọn tất cả khối "day" trong HTML
  const days = document.querySelectorAll(".forecast .day");

  // Lọc dữ liệu lấy 1 bản ghi mỗi 8 khung giờ (tức là mỗi ngày)
  const dailyData = data.list.filter((item, index) => index % 8 === 0);

  dailyData.slice(0, 4).forEach((item, i) => {
    const date = new Date(item.dt * 1000); // Chuyển timestamp sang ngày
    const weekday = date.toLocaleDateString("vi-VN", { weekday: "short" }); // Tên ngày ngắn (T2, T3,…)
    const temp = Math.round(item.main.temp);
    const icon = item.weather[0].icon;

    // Chèn dữ liệu vào từng phần tử
    days[i].querySelector(".weekday").textContent = weekday;
    days[i].querySelector(".temp").textContent = `${temp}°C`;
    days[i].querySelector(".icon").innerHTML = `
      <img src="https://openweathermap.org/img/wn/${icon}.png" alt="icon">
    `;
  });
}


// ======= ĐỔI ẢNH NỀN THEO THỜI TIẾT =======

function changeBackground(condition) {
  // Xoá class nền cũ
  document.body.className = "";

  // Thêm class phù hợp (clear, rain, clouds, snow,…)
  if (condition.includes("clear")) {
    document.body.classList.add("clear");
  } else if (condition.includes("cloud")) {
    document.body.classList.add("clouds");
  } else if (condition.includes("rain")) {
    document.body.classList.add("rain");
  } else if (condition.includes("snow")) {
    document.body.classList.add("snow");
  } else {
    document.body.classList.add("default");
  }
}
