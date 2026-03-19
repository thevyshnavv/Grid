import React, { useState } from 'react'

function App() {
  const [grid, setGrid] = useState([])
  const handleClick = (id) => {
    if(id===4)return
    if(grid.includes(id))return

    const updatedGrid = [...grid,id]
    setGrid(updatedGrid)

    if(grid.length===7){
      handleReverse(updatedGrid)
    }

  }

  const handleReverse = (stack) => {
    let i=stack.length-1
    const intervel = setInterval(() => {
      setGrid(prev=>{
        const Arr = prev.slice(0,-1)
        return Arr
      })
    }, 300);
  }
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,100px)',gap:'10px' }}>
        {[...Array(9)].map((_, index) => {
          if (index === 4) {
            return <div style={{ height: '100px' }}></div>
          }return(
            <div key={index}
            onClick={()=>handleClick(index)}
            style={{
              height:'100px',
              border:'1px solid black',
              backgroundColor:grid.includes(index)?'green':'white'
            }}
            >

            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App