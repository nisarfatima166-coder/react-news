import { useState } from "react";
import Nav from "./Nav";


export default function Header({getKeywords}) {

// const onChangeHandler = (event) => {
//     const value = event.target.value === '' ? false : true;
//     setkeywords(event.target.value);
//     setActive(value);
// }
const [active, setActive] = useState(false);
 const [keywords, setkeywords] = useState('');
    return(
        <>
        
        <header style={{background: `${active ? "red":"pink"}`}}>
            <div className="logo">Awesome News</div>
            <input onChange={getKeywords}/>
            {/* <p>The keywords are : {keywords} </p> */}
            <Nav/>
        </header>
        
        </>
    )
}