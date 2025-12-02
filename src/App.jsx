import { useState } from 'react'
import { LockKeyhole , UserRound , Mail } from 'lucide-react'
import './App.css'

function App() {
  const [show , setShow] = useState(true)
  const [active , setactive] = useState("")
  const [active2 , setactive2] = useState("")
  const [hide , setHide] = useState("hidden")
  
  
  
  const test = ()=>{
    if(show){
      setactive("active")
      if (hide.length > 0){setHide("")}else{setHide("hidden")}
      setTimeout(()=>setactive2("active2"), 150)
      console.log("hide :" ,hide);
      console.log("active2 :" ,active2);
      setShow(false)
      
    }else{
      setShow(true)
      setactive("")
     if (hide.length > 0){setHide("")}else{setHide("hidden")}
     setTimeout(()=>setactive2(""), 150)
     console.log("hide :" ,hide)
     console.log("active2 :" ,active2)   
    }
    
     
       
       
      
  }
 
  
  return <>
  <div className='w-full m-0 p-0 box-border flex bg-[#081b29] justify-center items-center min-h-[100vh] '>
  <div className={`wrapper relative w-[750px] h-[430px] bg-transparent border-[2px] rounded-[20px] border-solid border-[#9e00fe] overflow-hidden ${active} font-kanchenjunga  `}>
    <span className={`bg-animate ${active} absolute top-[-4px] right-[0] w-[850px] h-[600px] border-b-[3px] border-solid border-[#9e00fe] `}></span>
    <span className={`bg-animate2 ${active} absolute top-[100%] left-[250px] w-[850px] h-[700px] border-t-[3px] border-solid border-[#9e00fe] `}></span>
    <div className='form-box login absolute top-0 w-[50%] h-[100%]  flex flex-col justify-center left-0 pr-[60px] pl-[40px]  '>
      <h2 className={`font-bold text-[32px] text-center text-purple-500 animation  `}  >Login</h2>
      <form action="#">
        <div className={`input-box animation `} style={{"--i":1}}>
          <input type="text" required />
          <label > Username </label>
          <i><UserRound  size={23} /></i>
        </div>
        <div className={`input-box animation `} style={{"--i":2}} >
          <input type="password" required />
          <label> Password </label>
          <i><LockKeyhole size={23} /> </i>
        </div>
        <button type='submit' style={{"--i":3}} className={`btn overflow-hidden animation  relative w-[100%] h-[45px] bg-transparent border-[2px] border-[#9e00fe] outline-none cursor-pointer rounded-[40px] text-white font-semibold text-[16px]`}>Login</button>
        <div style={{"--i":4}} className='logreg-link text-[14.5px] text-white text-center mt-[20px] mb-[10px] animation'>
          <p >Don't have an account? <a className='register text-[#9e00fe] decoration-none font-semibold hover:underline ' href="#" onClick={test}>Sing Up</a></p>
        </div>
      </form>
    </div>
    
    <div  className={` ${active} info-text login absolute top-0 w-[50%] h-full flex flex-col justify-center right-0  text-right pr-[40px] pb-[60px] pl-[150px]   `}>
      <h2 style={{"--i":1}} className={` animation font-bold text-[36px] uppercase text-white leading-[1.3]`}>Welcome Back!</h2>
      <p style={{"--i":2}} className={` animation text-[16px] text-white `}> Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
    </div>

    <div className={` ${active2} form-box register absolute top-0 w-[50%] h-[100%]  flex flex-col justify-center right-0 pr-[40px] pl-[60px]  ${hide} `}>
      <h2 className='font-bold animation text-[32px] text-center text-purple-500 w-[100%] h-[30px] ' style={{"--i":1}}>Sign Up</h2>
      <form action="#" className='animation'>
        <div className='input-box animation ' style={{"--i":2}}>
          <input type="text" required />
          <label > Username </label>
          <i><UserRound  size={23} /></i>
        </div>
        <div className='input-box animation' style={{"--i":3}}>
          <input type="email" required />
          <label > Email </label>
          <i><Mail  size={23} /></i>
        </div>
        <div className='input-box animation' style={{"--i":4}}>
          <input type="password" required />
          <label> Password </label>
          <i><LockKeyhole size={23} /> </i>
        </div>
        <button type='submit'style={{"--i":5}}  className='btn animation overflow-hidden relative w-[100%] h-[45px] bg-transparent border-[2px] border-[#9e00fe] outline-none cursor-pointer rounded-[40px] text-white font-semibold text-[16px]'>Sign Up</button>
        <div style={{"--i":6}} className='logreg-link animation text-[14.5px] text-white text-center mt-[20px] mb-[10px]'>
          <p >Already have an account? <a className='register text-[#9e00fe] decoration-none font-semibold hover:underline ' href="#" onClick={test} >Login</a></p>
        </div>
      </form>
    </div>
     <div className={`${active2} info-text2 login absolute top-[-6px] w-[50%] h-full flex flex-col justify-center left-0  text-left pr-[150px] pb-[60px] pl-[40px] ${hide} `}>
      <h2 style={{"--i":1}} className='animation font-bold text-[36px] uppercase text-white leading-[1.3]'>Welcome Back!</h2>
      <p style={{"--i":2}} className='text-[16px] animation text-white '> Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
    </div>
  </div>
  </div>
  </>
}

export default App
