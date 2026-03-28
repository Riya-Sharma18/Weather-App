import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
export default function InfoBox({info}){
    if (!info) {
        return <h3>Loading...</h3>;
    }

     const INIT_URL="https://images.unsplash.com/photo-1502082553048-f009c37129b9";
     const HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";   // hot
     const RAIN_URL = "https://images.unsplash.com/photo-1613739118925-cde1e8f5d65b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJhaW4lMjB3ZWF0aGVyfGVufDB8fDB8fHww"; // cold
     const COLD_URL = "https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; // rain
    return(
        <div className="InfoBox"> 
            <div className='card'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
  sx={{ height: 140 }}
  image={
    info.humidity > 80
      ? RAIN_URL
      : info.temp > 15
      ? HOT_URL
      : COLD_URL
  }
  title="weather image"
/>
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
   Temperature = {info.temp}°
   <br />
   Humidity = {info.humidity}
   <br />
   Min Temp = {info.tempMin}°
   <br />
   Max Temp = {info.tempMax}°
   <br />
   Weather: <i>{info.weather}</i> feels like {info.feelslike}°
</Typography>
      </CardContent>
    </Card>
    </div>

        </div>
    );
}