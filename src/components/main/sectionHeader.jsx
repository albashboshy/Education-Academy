import React from 'react'

export default function SectionHeader({title, description }) {
  return (
    <div className='section-header'>
        <span> pratice advice</span>
        <h1>{title}</h1>
        <p>{description}</p>
    </div>
  )
}
