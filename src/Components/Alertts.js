import React from 'react'

export default function Alertts(props) {
  return (
    <div style={{height:'30px'}}>
      {props.alrts && <div>
        <div className="alert alert-success" role="alert">
          {props.alrts.type} {props.alrts.msg}
          </div>
      </div>
      }
    </div>
  )
}
