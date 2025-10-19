import './SpaceMission.css'
const shipName: string = 'Apollo 11';
let crewCount: number = 3;
let isMissionStarted: boolean = true ;
const crewNames: string[] = ['Neil Armstrong', 'Edwin Buzz Aldrin', 'Michael Collins'];
let captain: [string, number] = ['Neil Armstrong, ', 38];

export default function SpaceMission() {

    return(
        <div>
        <h2>{shipName}</h2>
            <h3>Капитан: {captain}</h3>
        <p>Количество членов экипажа: {crewCount}</p>
        <ul>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Neil_Armstrong_pose.jpg/384px-Neil_Armstrong_pose.jpg" alt={crewNames[0]} />
            <li>{crewNames[0]}</li>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Buzz_Aldrin_%28Apollo_11%29.jpg/338px-Buzz_Aldrin_%28Apollo_11%29.jpg" alt={crewNames[1]} />
            <li>{crewNames[1]}</li>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Michael_Collins_%28S69-31742%29.jpg/384px-Michael_Collins_%28S69-31742%29.jpg" alt={crewNames[2]} />
            <li>{crewNames[2]}</li>
        </ul>
        <h3>Миссия {shipName} {isMissionStarted ? 'началась!' : 'отложена.'}</h3>
        </div>
      

    )
}

