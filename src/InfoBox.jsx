import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";

export default function InfoBox( {info }){
    const INIT_URL = "https://images.unsplash.com/photo-1545134969-8debd725b007?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    
    return(
        <div className="InfoBox">
            <div className='Container'>
            <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INIT_URL }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" color='text.secondary' component={"span"}>
          <p>Temprature = {info.temp}&deg; C</p><br></br>
          <p>Humidity = {info.humidity}</p><br></br>
          <p>Maximum Temp = {info.tempMax}</p><br></br>
          <p>Minimum Temp = {info.tempMin}</p><br></br>
          <p>Temp feels like= {info.feelsLike}&deg;C</p><br></br>
        </Typography>
      </CardContent>
      
    </Card>
    </div>
  </div>
    )
    }
