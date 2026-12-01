// Fetch API :

async function getTemperature(lat, lon) {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`,
    );
    console.log(res);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    console.log(data);
    console.log(`Temperature: ${data.current.temperature_2m}°C`);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// Example: Mumbai coordinates
getTemperature(19.076, 72.8777);
