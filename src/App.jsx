import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [first, setfirst] = useState('');
  const [sec, sets] = useState('');
  const [task, settask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ first, sec }); 
    settask(copyTask);

    setfirst('');
    sets('');
  }

  return (
    <>
      <div className='h-full bg-black text-white'>
        <h1 className='text-3xl font-bold px-10 flex items-start bg-amber-50 text-black py-7'>Add Note</h1>

        <form
          onSubmit={submitHandler}
          className='flex items-start gap-50 p-10'
        >
          <div className='flex items-start flex-col gap-4 justify-between w-1/2'>

            <input
              type='text'
              placeholder='Enter notes'
              className='px-5 w-full py-2 border-2 rounded h-15'
              value={first}
              onChange={(e) => setfirst(e.target.value)}
            />

            <textarea
              placeholder='Write details'
              className='px-5 py-2 w-full border-2 rounded h-30'
              value={sec}
              onChange={(e) => sets(e.target.value)}
            ></textarea>

            <button className='active:bg-black bg-white animate-bounce text-black px-10 py-5px rounded h-10 w-full'>
              Submit
            </button>

          </div>

          <img
            src='https://www.pngmart.com/files/7/Note-PNG-Photos.png'
            className='h-60'
          />
        </form>

        <div className='lg:w-1/2 bg-grey-900 p-10'>
          <h1 className='text-4xl font-bold '>Your notes</h1>

          <div className='flex flex-row gap-10 flex-wrap'>

            {task.map((item, index) => (
              <div key={index} className='bg-white text-black rounded-2xl px-3 py-2 h-52 w-40'>
                <h2 className='font-bold'>{item.first}</h2>
                <p>{item.sec}</p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </>
  )
}

export default App;
