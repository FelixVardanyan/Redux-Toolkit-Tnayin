import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { loadWeatherSlice } from "../../redux/weatherSlice/weatherSlice";

export default function Weather() {
    const [data, setData] = useState({});
    const weatherData = useSelector(state => state.weather.data);

    const dispatch = useDispatch()

    useEffect(() => {
        if (weatherData) {
            setData(weatherData)
        }
    }, [weatherData]);

    useEffect(() => {
        dispatch(loadWeatherSlice("cb36d56d59a6202351fe6cff27d8977a", "moscow"))
    }, [dispatch]);

    console.log(data, "data");

    return (
        <div>
            <h1>HELLO! weather...</h1>
            {data && (
                <div>
                    <p>City: {data?.city?.name}</p>
                    {data?.list?.map((e, i) => {
                        if (i < 19) {
                            return (
                                <div key={i}>
                                    <p>Temperature: {e?.dt_txt} {Math.round(e?.main?.temp - 273.15) + "°C"}</p>

                                </div>)
                        }

                    })}
                </div>
            )
            }
        </div>
    )
}